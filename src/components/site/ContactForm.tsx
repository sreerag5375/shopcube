"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Honeypot,
  SendError,
  Sent,
  SubmitButton,
  TextArea,
  TextField,
  focusFirstError,
  isEmail,
  useErrors,
  useSend,
} from "./forms";

/** The opening line of the message when someone arrives from a hardware button. */
function starter(params: URLSearchParams, topic?: string) {
  if ((topic ?? params.get("topic")) === "reseller")
    return "I'd like to join ShopCube as a reseller.\n\nCompany name:\nArea you cover:\nWhat you sell or support today:";
  const quote = params.get("quote")?.slice(0, 120);
  if (quote)
    return `I'd like a quote for the ${quote}.\n\nBusiness name:\nNumber of sites:\nWhat we use now:`;
  if (params.get("topic") === "hardware")
    return "I'd like to talk about hardware for my business.\n\nBusiness name:\nNumber of sites:\nWhat we use now:";
  return "";
}

/** shopcube.co.uk's contact form: the same three fields, sent to the same endpoint. */
export function ContactForm({ topic }: { topic?: string }) {
  const params = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(() => starter(params, topic));
  const [company, setCompany] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const { state, send } = useSend("/api/contact");

  const v = useErrors({
    name: name.trim() ? null : "Please enter your name.",
    email: isEmail(email) ? null : "Please enter a valid email address.",
    message: message.trim()
      ? null
      : "Please tell us a little about your business.",
  });

  if (state.status === "sent")
    return (
      <Sent
        title="Message sent"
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

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="relative space-y-5"
      aria-label="Contact ShopCube"
    >
      <TextField
        id="contact-name"
        label="Your name"
        required
        value={name}
        onChange={setName}
        onBlur={v.blur("name")}
        error={v.shown("name")}
        placeholder="Your name"
        autoComplete="name"
      />
      <TextField
        id="contact-email"
        label="Email address"
        type="email"
        required
        value={email}
        onChange={setEmail}
        onBlur={v.blur("email")}
        error={v.shown("email")}
        placeholder="you@business.co.uk"
        autoComplete="email"
        inputMode="email"
      />
      <TextArea
        id="contact-message"
        label="Message"
        required
        rows={6}
        value={message}
        onChange={setMessage}
        onBlur={v.blur("message")}
        error={v.shown("message")}
        placeholder="Tell us about your business and what you need"
      />
      <Honeypot value={company} onChange={setCompany} />
      <SendError state={state} />
      <SubmitButton state={state} label="Send message" />
    </form>
  );
}
