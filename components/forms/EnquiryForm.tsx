"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "@/components/ui/Icons";

type Errors = Partial<Record<"name" | "phone" | "email" | "message" | "agreement", string>>;

function validate(fd: FormData): Errors {
  const e: Errors = {};
  const name = String(fd.get("name") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  const email = String(fd.get("email") || "").trim();
  if (name.length < 2) e.name = "Please enter your name";
  if (!/^[6-9]\d{9}$/.test(phone)) e.phone = "Please enter a valid 10 digit mobile number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email";
  if (!fd.get("agreement")) e.agreement = "Please accept to continue";
  return e;
}

export default function EnquiryForm({
  dark = false,
  compact = false,
  submitLabel = "Submit",
  idPrefix = "enq",
}: {
  dark?: boolean;
  compact?: boolean;
  submitLabel?: string;
  idPrefix?: string;
}) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    setServerMsg("");
    if (Object.keys(e).length) return;
    fd.set("pageurl", window.location.href);
    setBusy(true);
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.status === "success") {
        form.reset();
        router.push("/thankyou");
        return;
      }
      setServerMsg(data.message || "Something went wrong. Please try again.");
    } catch {
      setServerMsg("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const f = (k: keyof Errors) => (errors[k] ? "field field--err" : "field");
  const id = (k: string) => `${idPrefix}-${k}`;

  return (
    <form className={`form ${dark ? "on-dark" : ""}`} onSubmit={onSubmit} noValidate>
      <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={compact ? "form" : "form__row"}>
        <div className={f("name")}>
          <label htmlFor={id("name")}>Name</label>
          <input id={id("name")} name="name" placeholder="Name" autoComplete="name" />
          {errors.name && <span className="field__err">{errors.name}</span>}
        </div>
        <div className={f("phone")}>
          <label htmlFor={id("phone")}>Phone Number</label>
          <input id={id("phone")} name="phone" placeholder="Phone Number" inputMode="numeric" maxLength={10} autoComplete="tel"
            onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""); }} />
          {errors.phone && <span className="field__err">{errors.phone}</span>}
        </div>
        <div className={f("email")}>
          <label htmlFor={id("email")}>Email</label>
          <input id={id("email")} name="email" type="email" placeholder="Email" autoComplete="email" />
          {errors.email && <span className="field__err">{errors.email}</span>}
        </div>
      </div>
      <div className="field">
        <label htmlFor={id("message")}>Message</label>
        <textarea id={id("message")} name="message" placeholder="How can we help you?" rows={compact ? 3 : 4} />
      </div>
      <div>
        <label className="agree">
          <input type="checkbox" name="agreement" value="yes" />
          <span>I agree to the transfer of personal data in accordance with the Privacy Policy</span>
        </label>
        {errors.agreement && <span className="field__err">{errors.agreement}</span>}
      </div>
      <div className="form__foot">
        <button type="submit" className="btn btn--gold" disabled={busy}>
          <span>{busy ? "Sending…" : submitLabel}</span>
          <ArrowRight className="btn__icon" />
        </button>
        {serverMsg && <span className="form__msg form__msg--err" role="alert">{serverMsg}</span>}
      </div>
    </form>
  );
}
