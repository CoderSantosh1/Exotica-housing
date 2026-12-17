"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "@/components/ui/Icons";

export default function CareerForm({ job }: { job: string }) {
  const router = useRouter();
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [fileName, setFileName] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e: Record<string, string> = {};
    if (String(fd.get("name") || "").trim().length < 2) e.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(String(fd.get("phone") || ""))) e.phone = "Please enter a valid 10 digit mobile number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.get("email") || ""))) e.email = "Please enter a valid email";
    const file = fd.get("resume") as File | null;
    if (!file || !file.size) e.resume = "Please upload your resume";
    else if (file.size > 5 * 1024 * 1024) e.resume = "Resume must be under 5 MB";
    else if (!/\.(pdf|docx?)$/i.test(file.name)) e.resume = "Upload a PDF or Word file";
    if (!fd.get("agreement")) e.agreement = "Please accept to continue";
    setErr(e);
    setMsg("");
    if (Object.keys(e).length) return;
    fd.set("job", job);
    fd.set("pageurl", window.location.href);
    setBusy(true);
    try {
      const res = await fetch("/api/career", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.status === "success") {
        router.push("/thankyou");
        return;
      }
      setMsg(data.message || "Something went wrong. Please try again.");
    } catch {
      setMsg("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  const c = (k: string) => (err[k] ? "field field--err" : "field");
  return (
    <form className="form on-dark" onSubmit={onSubmit} noValidate>
      <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form__row--2 form__row">
        <div className={c("name")}><label htmlFor="cf-name">Name</label><input id="cf-name" name="name" placeholder="Name" />{err.name && <span className="field__err">{err.name}</span>}</div>
        <div className={c("phone")}><label htmlFor="cf-phone">Phone Number</label><input id="cf-phone" name="phone" placeholder="Phone Number" inputMode="numeric" maxLength={10} onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""); }} />{err.phone && <span className="field__err">{err.phone}</span>}</div>
      </div>
      <div className={c("email")}><label htmlFor="cf-email">Email</label><input id="cf-email" name="email" type="email" placeholder="Email" />{err.email && <span className="field__err">{err.email}</span>}</div>
      <div className={c("resume")}>
        <label htmlFor="cf-resume">Resume</label>
        <label className="file-input" style={{ background: "rgba(255,255,255,.05)", borderColor: "rgba(255,255,255,.25)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/upload.svg" alt="" width={20} height={20} style={{ filter: "invert(1)" }} />
          <span>{fileName || "Upload Your Resume (PDF / DOC, max 5 MB)"}</span>
          <input id="cf-resume" type="file" name="resume" accept=".pdf,.doc,.docx" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
        </label>
        {err.resume && <span className="field__err">{err.resume}</span>}
      </div>
      <div className="field"><label htmlFor="cf-msg">Message</label><textarea id="cf-msg" name="message" placeholder="Message" rows={3} /></div>
      <div>
        <label className="agree"><input type="checkbox" name="agreement" value="yes" /><span>I agree to the transfer of personal data in accordance with the Privacy Policy</span></label>
        {err.agreement && <span className="field__err">{err.agreement}</span>}
      </div>
      <div className="form__foot">
        <button type="submit" className="btn btn--gold" disabled={busy}><span>{busy ? "Sending…" : "Apply Now"}</span><ArrowRight className="btn__icon" /></button>
        {msg && <span className="form__msg form__msg--err" role="alert">{msg}</span>}
      </div>
    </form>
  );
}
