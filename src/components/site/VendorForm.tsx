"use client";

import { useRef, useState } from "react";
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

/** shopcube.co.uk's Vendor / Supplier Registration, sent to the same endpoint with the same fields. */
export function VendorForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyRegNumber, setCrn] = useState("");
  const [website, setWebsite] = useState("");
  const [productsDescription, setProducts] = useState("");
  const [company, setCompany] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const { state, send } = useSend(
    "/api/partners-vendor",
    "Something went wrong submitting your application.",
  );

  const v = useErrors({
    name: name.trim() ? null : "Please enter your full name.",
    email: isEmail(email) ? null : "Please enter a valid email address.",
    phone: phone.trim() ? null : "Please enter your phone number.",
    productsDescription: productsDescription.trim()
      ? null
      : "Please provide a brief explanation of your products.",
  });

  if (state.status === "sent")
    return (
      <Sent
        title="Application received"
        text="Thanks for registering your interest in the ShopCube Vendor & Supplier Network. Our team will review your wholesale product range and reach out shortly."
      />
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    v.submit();
    if (!v.valid)
      return requestAnimationFrame(() => focusFirstError(form.current));
    send({
      name,
      email,
      phone,
      companyRegNumber,
      website,
      productsDescription,
      company,
    });
  };

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="relative space-y-5"
      aria-label="Vendor and supplier registration"
    >
      <TextField
        id="vendor-name"
        label="Name (full name)"
        required
        value={name}
        onChange={setName}
        onBlur={v.blur("name")}
        error={v.shown("name")}
        placeholder="Alex Taylor"
        autoComplete="name"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="vendor-email"
          label="Email address"
          type="email"
          required
          value={email}
          onChange={setEmail}
          onBlur={v.blur("email")}
          error={v.shown("email")}
          placeholder="alex@supplier.co.uk"
          autoComplete="email"
          inputMode="email"
        />
        <TextField
          id="vendor-phone"
          label="Phone number"
          type="tel"
          required
          value={phone}
          onChange={setPhone}
          onBlur={v.blur("phone")}
          error={v.shown("phone")}
          placeholder="+44 20 7946 0123"
          autoComplete="tel"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="vendor-crn"
          label="Company ID / Registration Number (UK CRN)"
          value={companyRegNumber}
          onChange={setCrn}
          placeholder="e.g. 12345678"
        />
        <TextField
          id="vendor-website"
          label="Website URL"
          type="url"
          value={website}
          onChange={setWebsite}
          placeholder="https://supplier.co.uk"
          autoComplete="url"
          inputMode="url"
        />
      </div>
      <TextArea
        id="vendor-products"
        label="Brief explanation of products"
        required
        rows={5}
        value={productsDescription}
        onChange={setProducts}
        onBlur={v.blur("productsDescription")}
        error={v.shown("productsDescription")}
        placeholder="e.g. We supply wholesale 10kg/20kg basmati rice sacks, spices, cooking oils, or fresh produce to restaurants across London and the Midlands."
      />
      <Honeypot value={company} onChange={setCompany} />
      <SendError state={state} />
      <SubmitButton state={state} label="Submit application" />
    </form>
  );
}
