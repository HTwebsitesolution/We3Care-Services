"use client";

import { FormEvent, useState } from "react";

type Errors = {
  name?: string;
  contact?: string;
  role?: string;
};

export function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const telephone = String(data.get("telephone") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    const nextErrors: Errors = {};

    if (!name) nextErrors.name = "Enter your name.";
    if (!email && !telephone) {
      nextErrors.contact = "Add an email address or a telephone number.";
    }
    if (!role) nextErrors.role = "Tell us who is enquiring.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("");
      return;
    }

    setStatus(
      "Nothing was sent. This preview has no secure delivery address yet, so your enquiry stayed in this browser. When We3Care confirms an address, the form will send only these contact details.",
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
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
        <select id="role" name="role" defaultValue="" aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? "role-error" : undefined}>
          <option value="">Please choose</option>
          <option>Myself</option>
          <option>A family member or friend</option>
          <option>A social worker, commissioner or other professional</option>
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
      <button className="button" type="submit">
        Discuss your care needs
      </button>
      {status ? (
        <p className="form-status" role="status">
          {status}
        </p>
      ) : null}
    </form>
  );
}
