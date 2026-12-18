"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Close } from "@/components/ui/Icons";
import Field, { fieldProps } from "@/components/forms/Field";
import { useLiveValidation } from "@/components/forms/useLiveValidation";
import { CAREER_FIELDS, LIMITS, RESUME } from "@/lib/validation";
import type { CareerField, FormResponse } from "@/lib/types";

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/** Job application with resume upload. Sends to /api/career, then /thankyou. */
export default function CareerForm({ job }: { job: string }) {
  const router = useRouter();
  const { errors, ok, onBlur, onChange, validateAll, setServerErrors } = useLiveValidation(CAREER_FIELDS);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const id = (k: CareerField) => `cf-${k}`;

  function clearFile() {
    if (fileRef.current) {
      fileRef.current.value = "";
      fileRef.current.dispatchEvent(new Event("change", { bubbles: true }));
    }
    setFile(null);
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    setMsg("");
    if (!validateAll(form)) return;
    const fd = new FormData(form);
    fd.set("job", job);
    fd.set("pageurl", window.location.href);
    setBusy(true);
    try {
      const res = await fetch("/api/career", { method: "POST", body: fd });
      const data = (await res.json().catch(() => null)) as FormResponse<CareerField> | null;
      if (res.ok && data?.status === "success") {
        router.push("/thankyou");
        return;
      }
      if (data?.status === "error" && data.errors) setServerErrors(data.errors);
      setMsg(data?.status === "error" ? data.message : "Your application wasn't sent. Try again, or email info@exoticahousing.in.");
    } catch {
      setMsg("No internet connection. Check it and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form on-dark" onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} noValidate>
      <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form__row form__row--2">
        <Field id={id("name")} label="Name" error={errors.name} ok={ok.name}>
          <input {...fieldProps(id("name"), errors.name)} name="name" placeholder="Your full name" autoComplete="name" maxLength={LIMITS.nameMax} required />
        </Field>
        <Field id={id("phone")} label="Mobile number" error={errors.phone} ok={ok.phone} prefix="+91">
          <input
            {...fieldProps(id("phone"), errors.phone)}
            name="phone"
            type="tel"
            placeholder="10-digit mobile number"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            required
            onInput={(e) => (e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "").slice(0, 10))}
          />
        </Field>
      </div>
      <Field id={id("email")} label="Email" error={errors.email} ok={ok.email}>
        <input {...fieldProps(id("email"), errors.email)} name="email" type="email" placeholder="name@example.com" autoComplete="email" maxLength={LIMITS.emailMax} required />
      </Field>

      <div className={`field ${errors.resume ? "field--err" : ""}`}>
        <span className="field__label" id={`${id("resume")}-label`}>Resume</span>
        <label className={`file-input ${file ? "file-input--has" : ""}`} htmlFor={id("resume")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/upload.svg" alt="" width={20} height={20} />
          <span className="file-input__text">
            {file ? (
              <><b>{file.name}</b> <small>{kb(file.size)}</small></>
            ) : (
              <>Choose a file <small>PDF or Word, up to 5 MB</small></>
            )}
          </span>
          <input
            ref={fileRef}
            id={id("resume")}
            type="file"
            name="resume"
            accept={RESUME.accept}
            aria-labelledby={`${id("resume")}-label`}
            aria-invalid={errors.resume ? true : undefined}
            aria-describedby={errors.resume ? `${id("resume")}-err` : undefined}
            onChange={(e) => {
              const f = e.target.files?.[0];
              setFile(f ? { name: f.name, size: f.size } : null);
            }}
          />
        </label>
        {file && (
          <button type="button" className="file-input__clear" onClick={clearFile}>
            <Close /> Remove file
          </button>
        )}
        {errors.resume && <span className="field__err" id={`${id("resume")}-err`}>{errors.resume}</span>}
      </div>

      <Field id={id("message")} label="Message" optional error={errors.message}>
        <textarea {...fieldProps(id("message"), errors.message)} name="message" placeholder="Anything you'd like us to know" rows={3} maxLength={LIMITS.messageMax} />
      </Field>
      <div className={`agree-wrap ${errors.agreement ? "agree-wrap--err" : ""}`}>
        <label className="agree">
          <input type="checkbox" name="agreement" value="yes" aria-invalid={errors.agreement ? true : undefined} aria-describedby={errors.agreement ? id("agreement") : undefined} />
          <span>I agree that Exotica Housing may contact me about this application, as per the Privacy Policy.</span>
        </label>
        {errors.agreement && <span className="field__err" id={id("agreement")}>{errors.agreement}</span>}
      </div>
      <div className="form__foot">
        <button type="submit" className="btn btn--gold" disabled={busy} aria-busy={busy}>
          <span>{busy ? "Sending…" : "Send application"}</span>
          <ArrowRight className="btn__icon" />
        </button>
        <p className="form__msg form__msg--err" role="alert" aria-live="assertive">{msg}</p>
      </div>
    </form>
  );
}
