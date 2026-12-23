"use client";

import { useRef, useState } from "react";
import {
  Honeypot,
  Sent,
  focusFirstError,
  isEmail,
  useErrors,
  useSend,
} from "./forms";

const INPUT =
  "w-full rounded-[14px] border bg-white px-4 py-3 text-[16px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/45 focus:border-ink/40 focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--orange)_18%,transparent)]";

const FIELDS = {
  name: { label: "Name", placeholder: "Your name" },
  email: { label: "Email", placeholder: "you@business.co.uk" },
  message: { label: "Message", placeholder: "Tell us a little about what you're looking for" },
} as const;

const LABEL = "mb-2 block text-[14px] font-medium text-ink";

/**
 * The landing page's enquiry form: three labelled fields and one button, nothing else.
 * It posts to the same ShopCube contact endpoint as the contact page.
 * `wideButton` stretches the button across the form, for the side-by-side layout.
 */
export function EnquiryForm({ wideButton = false }: { wideButton?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const { state, send } = useSend("/api/contact");

  const v = useErrors({
    name: name.trim() ? null : "Please enter your name.",
    email: isEmail(email) ? null : "Please enter a valid email address.",
    message: message.trim() ? null : "Please tell us what you're looking for.",
  });

  if (state.status === "sent")
    return (
      <Sent
        title="Enquiry sent"
        text="Thanks for reaching out — we'll get back to you shortly."
      />
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    v.submit();
    if (!v.valid)
      return requestAnimationFrame(() => focusFirstError(form.current));
    send({ name, email, message, company });
  };

  const busy = state.status === "sending";
  const field = (k: keyof typeof FIELDS) => {
    const error = v.shown(k);
    return {
      id: `enquiry-${k}`,
      placeholder: FIELDS[k].placeholder,
      onBlur: v.blur(k),
      "aria-required": true,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `enquiry-${k}-error` : undefined,
      className: `${INPUT} ${error ? "border-[#d0434c]" : "border-ink/12"}`,
    } as const;
  };
  const note = (k: keyof typeof FIELDS) =>
    v.shown(k) && (
      <p id={`enquiry-${k}-error`} className="mt-2 text-left text-[13.5px] font-medium text-[#b4232c]">
        {v.shown(k)}
      </p>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate className="relative text-left" aria-label="Send an enquiry to ShopCube">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={LABEL}>
            {FIELDS.name.label}
          </label>
          <input {...field("name")} type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          {note("name")}
        </div>
        <div>
          <label htmlFor="enquiry-email" className={LABEL}>
            {FIELDS.email.label}
          </label>
          <input {...field("email")} type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          {note("email")}
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="enquiry-message" className={LABEL}>
          {FIELDS.message.label}
        </label>
        <textarea {...field("message")} rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={`${field("message").className} resize-y leading-relaxed`} />
        {note("message")}
      </div>
      <Honeypot value={company} onChange={setCompany} />
      <div role="alert" aria-live="assertive">
        {state.status === "error" && (
          <p className="mt-3 rounded-[14px] border border-[#f0c5c8] bg-[#fdf1f2] px-4 py-3 text-[14.5px] text-[#8f1d24]">
            {state.error} Please try again.
          </p>
        )}
      </div>
      <div className="mt-5 text-center">
        <button type="submit" disabled={busy} aria-disabled={busy} data-magnetic className={`btn btn-primary w-full disabled:cursor-wait disabled:opacity-70 ${wideButton ? "" : "sm:w-auto"}`}>
          {busy ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
