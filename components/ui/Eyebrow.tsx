export function Eyebrow({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`eyebrow ${tone === "light" ? "text-white/70" : "text-slate"}`}>
      <span aria-hidden className="h-px w-8 bg-brass" />
      {children}
    </p>
  );
}
