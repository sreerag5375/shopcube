"use client";

import { useRef, useState } from "react";
import {
  Choices,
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

/** A numbered part of the form, as on shopcube.co.uk. */
function Part({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-ink/8 pt-8 first:border-0 first:pt-0">
      <h3 className="font-display flex items-center gap-3 text-[18px] font-semibold tracking-[-0.01em] text-ink">
        <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-surface text-[12px] font-semibold tabular-nums text-ink/70">
          {n}
        </span>
        {title}
      </h3>
      <div className="mt-5 space-y-5">{children}</div>
    </div>
  );
}

/** shopcube.co.uk's Consultant Registration, sent to the same endpoint with the same fields. */
export function ConsultantForm() {
  const [applicantType, setType] = useState<"individual" | "company">(
    "individual",
  );
  const [companyName, setCompanyName] = useState("");
  const [companyRegNumber, setCrn] = useState("");
  const [companyOverview, setOverview] = useState("");
  const [industryFocus, setFocus] = useState<string[]>(["hospitality"]);
  const [firstName, setFirst] = useState("");
  const [lastName, setLast] = useState("");
  const [jobTitle, setJob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [businessAddress, setAddress] = useState("");
  const [areasCovered, setAreas] = useState("");
  const [numberOfBranches, setBranches] = useState("");
  const [servicesOffered, setServices] = useState("");
  const [servicesDetails, setDetails] = useState("");
  const [hp, setHp] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const { state, send } = useSend(
    "/api/partners-consultant",
    "Something went wrong submitting your application.",
  );

  const isCompany = applicantType === "company";
  const v = useErrors({
    companyName:
      isCompany && !companyName.trim()
        ? "Please enter your company name."
        : null,
    companyRegNumber:
      isCompany && !companyRegNumber.trim()
        ? "Please enter your UK Company Registration Number."
        : null,
    industryFocus: industryFocus.length
      ? null
      : "Select at least one industry focus.",
    firstName: firstName.trim() ? null : "Please enter your first name.",
    lastName: lastName.trim() ? null : "Please enter your last name.",
    jobTitle: jobTitle.trim() ? null : "Please enter your job title.",
    email: isEmail(email) ? null : "Please enter a valid email address.",
    phone: phone.trim() ? null : "Please enter your phone number.",
    businessAddress: businessAddress.trim()
      ? null
      : "Please enter your business address.",
    areasCovered: areasCovered.trim()
      ? null
      : "Please specify the areas or regions you cover.",
    servicesOffered: servicesOffered.trim()
      ? null
      : "Please list the services you offer.",
  });

  if (state.status === "sent")
    return (
      <Sent
        title="Application received"
        text="Thanks for applying to join the ShopCube Consultant Partner Network. Our partnerships team will review your profile and get back to you shortly."
      />
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    v.submit();
    if (!v.valid)
      return requestAnimationFrame(() => focusFirstError(form.current));
    send({
      applicantType,
      companyName: isCompany ? companyName : undefined,
      companyRegNumber: isCompany ? companyRegNumber : undefined,
      companyOverview: isCompany ? companyOverview : undefined,
      industryFocus,
      firstName,
      lastName,
      jobTitle,
      email,
      phone,
      website,
      businessAddress,
      areasCovered,
      numberOfBranches,
      servicesOffered,
      servicesDetails,
      hp_field: hp,
    });
  };

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="relative space-y-8"
      aria-label="Consultant registration"
    >
      <Part n="01" title="Applicant type">
        <Choices
          id="consultant-type"
          legend="I'm applying as"
          type="radio"
          required
          options={[
            { value: "individual", label: "Individual Consultant" },
            { value: "company", label: "Company / Agency" },
          ]}
          value={[applicantType]}
          onChange={(x) => setType(x[0] as "individual" | "company")}
        />
        {isCompany && (
          <div className="space-y-5 rounded-[20px] bg-surface p-5 sm:p-6">
            <TextField
              id="consultant-company-name"
              label="Company name"
              required
              value={companyName}
              onChange={setCompanyName}
              onBlur={v.blur("companyName")}
              error={v.shown("companyName")}
              placeholder="e.g. SafeKitchen Compliance Ltd"
              autoComplete="organization"
            />
            <TextField
              id="consultant-company-reg"
              label="Company ID / Registration Number (UK CRN)"
              required
              value={companyRegNumber}
              onChange={setCrn}
              onBlur={v.blur("companyRegNumber")}
              error={v.shown("companyRegNumber")}
              placeholder="e.g. 12345678"
            />
            <TextArea
              id="consultant-company-overview"
              label="Company details / overview"
              rows={3}
              value={companyOverview}
              onChange={setOverview}
              placeholder="Briefly describe your consultancy or agency, team size, and background"
            />
          </div>
        )}
      </Part>

      <Part n="02" title="Industry focus">
        <Choices
          id="consultant-industry"
          legend="Sectors you work with"
          type="checkbox"
          required
          options={[
            { value: "hospitality", label: "Hospitality" },
            { value: "retail", label: "Retail" },
          ]}
          value={industryFocus}
          onChange={(x) => {
            setFocus(x);
            v.blur("industryFocus")();
          }}
          error={v.shown("industryFocus")}
        />
      </Part>

      <Part n="03" title="Personal & contact details">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="consultant-first"
            label="First name"
            required
            value={firstName}
            onChange={setFirst}
            onBlur={v.blur("firstName")}
            error={v.shown("firstName")}
            placeholder="Jane"
            autoComplete="given-name"
          />
          <TextField
            id="consultant-last"
            label="Last name"
            required
            value={lastName}
            onChange={setLast}
            onBlur={v.blur("lastName")}
            error={v.shown("lastName")}
            placeholder="Doe"
            autoComplete="family-name"
          />
        </div>
        <TextField
          id="consultant-job"
          label="Job title"
          required
          value={jobTitle}
          onChange={setJob}
          onBlur={v.blur("jobTitle")}
          error={v.shown("jobTitle")}
          placeholder="e.g. Principal Food Safety Consultant"
          autoComplete="organization-title"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="consultant-email"
            label="Email address"
            type="email"
            required
            value={email}
            onChange={setEmail}
            onBlur={v.blur("email")}
            error={v.shown("email")}
            placeholder="jane@example.co.uk"
            autoComplete="email"
            inputMode="email"
          />
          <TextField
            id="consultant-phone"
            label="Phone number"
            type="tel"
            required
            value={phone}
            onChange={setPhone}
            onBlur={v.blur("phone")}
            error={v.shown("phone")}
            placeholder="+44 7700 900123"
            autoComplete="tel"
          />
        </div>
        <TextField
          id="consultant-website"
          label="Website URL"
          type="url"
          value={website}
          onChange={setWebsite}
          placeholder="https://example.co.uk"
          autoComplete="url"
          inputMode="url"
        />
      </Part>

      <Part n="04" title="Location & coverage">
        <TextArea
          id="consultant-address"
          label="Business address"
          required
          rows={3}
          value={businessAddress}
          onChange={setAddress}
          onBlur={v.blur("businessAddress")}
          error={v.shown("businessAddress")}
          placeholder="Street address, city, and postcode"
        />
        <div className="grid gap-5 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <TextField
            id="consultant-areas"
            label="Areas / regions covered"
            required
            value={areasCovered}
            onChange={setAreas}
            onBlur={v.blur("areasCovered")}
            error={v.shown("areasCovered")}
            placeholder="e.g. Greater London, South East, Nationwide"
          />
          <TextField
            id="consultant-branches"
            label="Number of branches"
            type="number"
            inputMode="numeric"
            value={numberOfBranches}
            onChange={setBranches}
            placeholder="e.g. 1"
          />
        </div>
      </Part>

      <Part n="05" title="Expertise & services">
        <TextField
          id="consultant-services"
          label="Services offered"
          required
          value={servicesOffered}
          onChange={setServices}
          onBlur={v.blur("servicesOffered")}
          error={v.shown("servicesOffered")}
          placeholder="e.g. HACCP setup, EHO mock audits, allergen compliance, staff training"
        />
        <TextArea
          id="consultant-details"
          label="Services & specialisation details"
          rows={4}
          value={servicesDetails}
          onChange={setDetails}
          placeholder="Share accreditations (e.g. CIEH, REHIS), venue types you specialise in, or how you work with merchants"
        />
      </Part>

      <Honeypot value={hp} onChange={setHp} />
      <SendError state={state} />
      <SubmitButton state={state} label="Submit application" />
    </form>
  );
}
