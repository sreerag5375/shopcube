"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
import { Check } from "./blocks";

/* -------------------------------------------------------------- submitting */

export type SendState = {
  status: "idle" | "sending" | "sent" | "error";
  error?: string;
};

/**
 * Posts a form's JSON to this site's own /api route, which passes it to ShopCube.
 * "sent" is only reported when ShopCube accepts it; its own error text is shown otherwise.
 */
export function useSend(
  endpoint: string,
  fallback = "Something went wrong sending your message.",
) {
  const [state, setState] = useState<SendState>({ status: "idle" });
  const send = async (body: Record<string, unknown>) => {
    setState({ status: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error || fallback);
      }
      setState({ status: "sent" });
    } catch (e) {
      setState({
        status: "error",
        error: e instanceof Error && e.message ? e.message : fallback,
      });
    }
  };
  return { state, send };
}

/**
 * Field errors that show once a field has been left, or once the form has been submitted,
 * so nobody is told off while still typing.
 */
export function useErrors<K extends string>(errors: Record<K, string | null>) {
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const shown = (k: K) => (submitted || touched[k] ? errors[k] : null);
  const blur = (k: K) => () =>
    setTouched((t) => (t[k] ? t : { ...t, [k]: true }));
  const valid = (Object.values(errors) as (string | null)[]).every((e) => !e);
  return { shown, blur, valid, submit: () => setSubmitted(true) };
}

export const isEmail = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/** Moves focus to the first field that failed, so keyboard and screen reader users land on it. */
export function focusFirstError(form: HTMLFormElement | null) {
  form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}

/* ------------------------------------------------------------------ fields */

const INPUT =
  "w-full rounded-[14px] border bg-white px-4 py-3 text-[16px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/35 focus:border-ink/40 focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--orange)_18%,transparent)]";

type Common = {
  onBlur?: () => void;
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  error?: string | null;
  placeholder?: string;
  hint?: string;
};

function Label({
  id,
  label,
  required,
}: {
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={id} className="mb-2 block text-[14px] font-medium text-ink">
      {label}
      {required && (
        <span className="text-orange" aria-hidden>
          {" "}
          *
        </span>
      )}
    </label>
  );
}

function FieldError({ id, error }: { id: string; error?: string | null }) {
  if (!error) return null;
  return (
    <p
      id={`${id}-error`}
      className="mt-2 text-[13.5px] font-medium text-[#b4232c]"
    >
      {error}
    </p>
  );
}

export function TextField({
  type = "text",
  autoComplete,
  inputMode,
  ...f
}: Common & {
  type?: "text" | "email" | "tel" | "url" | "number";
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "email" | "url";
}) {
  const described =
    [f.error ? `${f.id}-error` : "", f.hint ? `${f.id}-hint` : ""]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <div>
      <Label id={f.id} label={f.label} required={f.required} />
      <input
        id={f.id}
        type={type}
        value={f.value}
        onChange={(e) => f.onChange(e.target.value)}
        onBlur={f.onBlur}
        placeholder={f.placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-required={f.required || undefined}
        aria-invalid={f.error ? true : undefined}
        aria-describedby={described}
        className={`${INPUT} ${f.error ? "border-[#d0434c]" : "border-ink/15"}`}
      />
      {f.hint && (
        <p id={`${f.id}-hint`} className="mt-2 text-[13px] text-muted">
          {f.hint}
        </p>
      )}
      <FieldError id={f.id} error={f.error} />
    </div>
  );
}

export function TextArea({ rows = 5, ...f }: Common & { rows?: number }) {
  return (
    <div>
      <Label id={f.id} label={f.label} required={f.required} />
      <textarea
        id={f.id}
        rows={rows}
        value={f.value}
        onChange={(e) => f.onChange(e.target.value)}
        onBlur={f.onBlur}
        placeholder={f.placeholder}
        aria-required={f.required || undefined}
        aria-invalid={f.error ? true : undefined}
        aria-describedby={f.error ? `${f.id}-error` : undefined}
        className={`${INPUT} resize-y leading-relaxed ${f.error ? "border-[#d0434c]" : "border-ink/15"}`}
      />
      <FieldError id={f.id} error={f.error} />
    </div>
  );
}

/** A set of radio or checkbox cards, grouped in a fieldset with its legend. */
export function Choices({
  id,
  legend,
  type,
  options,
  value,
  onChange,
  required,
  error,
}: {
  id: string;
  legend: string;
  type: "radio" | "checkbox";
  options: { value: string; label: string }[];
  value: string[];
  onChange: (v: string[]) => void;
  required?: boolean;
  error?: string | null;
}) {
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-2 block text-[14px] font-medium text-ink">
        {legend}
        {required && (
          <span className="text-orange" aria-hidden>
            {" "}
            *
          </span>
        )}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => {
          const on = value.includes(o.value);
          return (
            <label
              key={o.value}
              className={`flex cursor-pointer items-center gap-3 rounded-[14px] border px-4 py-3.5 text-[15px] font-medium transition-colors has-[:focus-visible]:shadow-[0_0_0_4px_color-mix(in_srgb,var(--orange)_18%,transparent)] ${
                on
                  ? "border-ink/45 bg-surface text-ink"
                  : "border-ink/15 bg-white text-ink/75 hover:border-ink/30"
              }`}
            >
              <input
                type={type}
                name={id}
                value={o.value}
                checked={on}
                onChange={() =>
                  onChange(
                    type === "radio"
                      ? [o.value]
                      : on
                        ? value.filter((v) => v !== o.value)
                        : [...value, o.value],
                  )
                }
                aria-invalid={error ? true : undefined}
                className="h-4 w-4 accent-[var(--ink)]"
              />
              {o.label}
            </label>
          );
        })}
      </div>
      <FieldError id={id} error={error} />
    </fieldset>
  );
}

/** ShopCube's spam trap: hidden from people, but bots fill it in. Its name matches what the endpoint expects. */
export function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div
      aria-hidden
      className="absolute -left-[9999px] h-px w-px overflow-hidden"
    >
      <label>
        Leave this field empty
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

/* ------------------------------------------------------------- feedback */

export function SubmitButton({
  state,
  label,
}: {
  state: SendState;
  label: string;
}) {
  const busy = state.status === "sending";
  return (
    <button
      type="submit"
      disabled={busy}
      aria-disabled={busy}
      className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
    >
      {busy ? (
        <>
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            aria-hidden
          />
          Sending…
        </>
      ) : (
        label
      )}
    </button>
  );
}

/** The error ShopCube (or the connection) gave back, read out as soon as it appears. */
export function SendError({ state }: { state: SendState }) {
  return (
    <div role="alert" aria-live="assertive">
      {state.status === "error" && (
        <p className="rounded-[14px] border border-[#f0c5c8] bg-[#fdf1f2] px-4 py-3 text-[14.5px] text-[#8f1d24]">
          {state.error} You can also email us at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
    </div>
  );
}

export function Sent({ title, text }: { title: string; text: string }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center px-4 py-10 text-center"
    >
      <span className="grid h-14 w-14 place-items-center rounded-full bg-orange text-on-accent">
        <Check size={24} />
      </span>
      <h3 className="font-display mt-6 text-[26px] font-semibold tracking-[-0.02em] text-ink">
        {title}
      </h3>
      <p className="mt-3 max-w-[420px] text-pretty text-[15.5px] leading-relaxed text-muted">
        {text}
      </p>
    </div>
  );
}
