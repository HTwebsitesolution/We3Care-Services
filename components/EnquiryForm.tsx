"use client";

import { FormEvent, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppLink } from "./WhatsAppLink";
import { email, phoneDisplay } from "../lib/contact";

type Errors = {
  name?: string;
  contact?: string;
  role?: string;
};

const roles = [
  "Myself",
  "A family member or friend",
  "A social worker",
  "A commissioner or other professional",
] as const;

export function EnquiryForm({ initialRole = "" }: { initialRole?: string }) {
  const roleValue = roles.includes(initialRole as (typeof roles)[number]) ? initialRole : "";
  const pathname = usePathname();
  const current = !pathname.startsWith("/original");
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const emailAddress = String(data.get("email") ?? "").trim();
    const telephone = String(data.get("telephone") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    const nextErrors: Errors = {};

    if (!name) nextErrors.name = "Enter your name.";
    if (!emailAddress && !telephone) {
      nextErrors.contact = "Add an email address or a telephone number.";
    }
    if (!role) nextErrors.role = "Tell us who is enquiring.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("");
      return;
    }

    setStatus("held");
  }

  return (
    <form
      ref={formRef}
      id="enquiry"
      method="post"
      action="/contact"
      noValidate
      onSubmit={(event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        validate(event.currentTarget);
      }}
    >
      <p className="hint" id="enquiry-hint">
        Please do not include diagnoses, medication or a care history. A few
        lines about the day you want support with is enough.
      </p>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
        {errors.name ? <p className="field-error" id="name-error">{errors.name}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.contact)} aria-describedby={errors.contact ? "contact-error" : undefined} />
      </div>
      <div className="field">
        <label htmlFor="telephone">Telephone</label>
        <input id="telephone" name="telephone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.contact)} aria-describedby={errors.contact ? "contact-error" : undefined} />
        {errors.contact ? <p className="field-error" id="contact-error">{errors.contact}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="role">I am enquiring as</label>
        <select id="role" name="role" defaultValue={roleValue} aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? "role-error" : undefined}>
          <option value="">Please choose</option>
          {roles.map((role) => (
            <option key={role}>{role}</option>
          ))}
        </select>
        {errors.role ? <p className="field-error" id="role-error">{errors.role}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="area">Town or area, if you want to share it</label>
        <input id="area" name="area" type="text" autoComplete="address-level2" />
      </div>
      <div className="field">
        <label htmlFor="message">What would you like to discuss?</label>
        <textarea id="message" name="message" aria-describedby="enquiry-hint" />
      </div>
      <button
        className={current ? "w3-button" : "button"}
        type="submit"
        onClick={(event) => {
          event.preventDefault();
          if (formRef.current) validate(formRef.current);
        }}
      >
        Discuss your care needs
      </button>
      {status ? (
        <p className="form-status" role="status">
          Nothing was sent from this form. Email {email}, call {phoneDisplay}, or{" "}
          <WhatsAppLink>message us on WhatsApp</WhatsAppLink>.
        </p>
      ) : null}
    </form>
  );
}
