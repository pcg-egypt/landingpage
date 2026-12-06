"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui/Arrow";
import type { Dictionary } from "@/dictionaries";

type Copy = Dictionary["contact"]["form"];
type Status = "idle" | "sending" | "success" | "error";
type Field = "name" | "email" | "message";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ copy }: { copy: Copy }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Partial<Record<Field, string>> = {};
    if (!data.name?.trim()) next.name = copy.required;
    if (!data.email?.trim()) next.email = copy.required;
    else if (!EMAIL.test(data.email.trim())) next.email = copy.invalidEmail;
    if (!data.message?.trim()) next.message = copy.required;
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-80 flex-col items-start justify-center border-t-2 border-brass bg-sand p-10">
        <svg viewBox="0 0 24 24" className="h-10 w-10 text-brass-600" aria-hidden>
          <path d="M4 12.5 9.5 18 20 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <p className="display mt-6 text-2xl">{copy.success}</p>
        <button type="button" onClick={() => setStatus("idle")} className="link-line mt-8 font-medium">
          {copy.another}
        </button>
      </div>
    );
  }

  const input =
    "mt-2 block w-full cursor-text border border-ink/15 bg-sand px-4 py-3.5 text-base text-ink caret-brass-600 transition-[border-color,background-color,box-shadow] duration-200 hover:border-ink/40 focus:border-ink focus:bg-white focus:shadow-[0_0_0_4px_rgba(201,162,75,0.25)] focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-red-700 aria-[invalid=true]:bg-red-50";

  const fieldError = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-sm text-red-700">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <label className="block">
        <span className="text-sm font-medium text-slate">{copy.name}</span>
        <input
          name="name"
          autoComplete="name"
          className={input}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {fieldError("name")}
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate">{copy.email}</span>
        <input
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          className={`${input} rtl:text-right`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {fieldError("email")}
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate">{copy.phone}</span>
        <input name="phone" type="tel" dir="ltr" autoComplete="tel" className={`${input} rtl:text-right`} />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate">{copy.company}</span>
        <input name="company" autoComplete="organization" className={input} />
      </label>

      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium text-slate">{copy.topic}</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.entries(copy.topics) as [string, string][]).map(([value, label], i) => (
            <label key={value} className="cursor-pointer">
              <input type="radio" name="topic" value={value} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-block border border-ink/15 px-4 py-2.5 text-sm transition-colors duration-300 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass hover:border-ink">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block sm:col-span-2">
        <span className="text-sm font-medium text-slate">{copy.message}</span>
        <textarea
          name="message"
          rows={5}
          className={`${input} resize-none`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {fieldError("message")}
      </label>

      {/* Honeypot — hidden from people, tempting for bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-3 bg-ink px-8 py-4 font-medium text-white transition-colors duration-300 hover:bg-brass hover:text-ink disabled:opacity-60"
        >
          {status === "sending" ? copy.sending : copy.submit}
          <Arrow className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-red-700">
            {copy.error}
          </p>
        )}
      </div>
    </form>
  );
}
