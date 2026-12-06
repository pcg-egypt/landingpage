const TOPICS = new Set(["leasing", "management", "partnership", "general"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/**
 * Contact form endpoint.
 *
 * Delivery uses Resend (https://resend.com) when these env vars are set:
 *   RESEND_API_KEY      — API key
 *   CONTACT_TO_EMAIL    — inbox that receives enquiries
 *   CONTACT_FROM_EMAIL  — verified sender, e.g. "PCG Website <web@yourdomain.com>"
 * Without them, submissions are logged in development and rejected in production
 * so a misconfigured site never silently drops enquiries.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot filled → pretend success.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const entry = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    company: clean(body.company, 160),
    topic: TOPICS.has(clean(body.topic, 20)) ? clean(body.topic, 20) : "general",
    message: clean(body.message, 5000),
  };

  if (!entry.name || !EMAIL.test(entry.email) || !entry.message) {
    return Response.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email delivery not configured — submission:", entry);
      return Response.json({ ok: true, delivered: false });
    }
    console.error("[contact] Email delivery not configured; rejecting submission.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const text = [
    `Name: ${entry.name}`,
    `Email: ${entry.email}`,
    entry.phone && `Phone: ${entry.phone}`,
    entry.company && `Company: ${entry.company}`,
    `Topic: ${entry.topic}`,
    "",
    entry.message,
  ]
    .filter((line) => line !== "")
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      reply_to: entry.email,
      subject: `Website enquiry (${entry.topic}) — ${entry.name}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true, delivered: true });
}
