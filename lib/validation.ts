/**
 * Form rules shared by the browser (live checks) and the API routes (final check),
 * so a message the visitor sees is always the same one the server would send.
 */
import type { CareerField, EnquiryField, FieldErrors } from "@/lib/types";

export const LIMITS = { nameMin: 2, nameMax: 60, emailMax: 100, messageMax: 1000 } as const;

export const RESUME = {
  maxBytes: 5 * 1024 * 1024,
  extensions: [".pdf", ".doc", ".docx"],
  accept: ".pdf,.doc,.docx",
} as const;

const NAME_RE = /^[\p{L}][\p{L} .'-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const PHONE_RE = /^[6-9]\d{9}$/;

/** Keeps digits only and drops a leading +91 / 91 / 0, so "+91 98765 43210" becomes "9876543210". */
export function normalizePhone(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
}

/** Collapses repeated spaces and trims. */
export const clean = (v: string) => v.replace(/\s+/g, " ").trim();

export function checkName(v: string): string | undefined {
  const s = clean(v);
  if (!s) return "Enter your name";
  if (s.length < LIMITS.nameMin) return "Name looks too short";
  if (s.length > LIMITS.nameMax) return `Keep your name under ${LIMITS.nameMax} characters`;
  if (!NAME_RE.test(s)) return "Use letters only in your name";
}

export function checkPhone(v: string): string | undefined {
  const d = normalizePhone(v);
  if (!d) return "Enter your mobile number";
  if (!PHONE_RE.test(d)) return "Enter a 10-digit mobile number starting with 6, 7, 8 or 9";
}

export function checkEmail(v: string): string | undefined {
  const s = v.trim();
  if (!s) return "Enter your email address";
  if (s.length > LIMITS.emailMax || !EMAIL_RE.test(s)) return "Enter a valid email, like name@example.com";
}

export function checkMessage(v: string): string | undefined {
  if (v.trim().length > LIMITS.messageMax) return `Keep your message under ${LIMITS.messageMax} characters`;
}

export function checkAgreement(checked: boolean): string | undefined {
  if (!checked) return "Tick the box to agree before sending";
}

/** Works with a browser File or the server's File from formData(). */
export function checkResume(file: { name: string; size: number } | null | undefined): string | undefined {
  if (!file || !file.size) return "Attach your resume";
  const name = file.name.toLowerCase();
  if (!RESUME.extensions.some((ext) => name.endsWith(ext))) return "Attach a PDF or Word file (.pdf, .doc, .docx)";
  if (file.size > RESUME.maxBytes) return "Resume must be 5 MB or smaller";
}

export type EnquiryValues = { name: string; phone: string; email: string; message: string; agreement: boolean };
export type CareerValues = EnquiryValues & { resume: { name: string; size: number } | null };

/** One field at a time (used on blur / while typing). */
export function checkField(field: CareerField, values: Partial<CareerValues>): string | undefined {
  switch (field) {
    case "name":
      return checkName(values.name ?? "");
    case "phone":
      return checkPhone(values.phone ?? "");
    case "email":
      return checkEmail(values.email ?? "");
    case "message":
      return checkMessage(values.message ?? "");
    case "agreement":
      return checkAgreement(Boolean(values.agreement));
    case "resume":
      return checkResume(values.resume);
  }
}

function collect<K extends CareerField>(fields: readonly K[], values: Partial<CareerValues>): FieldErrors<K> {
  const errors: FieldErrors<K> = {};
  for (const f of fields) {
    const e = checkField(f, values);
    if (e) errors[f] = e;
  }
  return errors;
}

export const ENQUIRY_FIELDS = ["name", "phone", "email", "message", "agreement"] as const satisfies readonly EnquiryField[];
export const CAREER_FIELDS = ["name", "phone", "email", "resume", "message", "agreement"] as const satisfies readonly CareerField[];

export const validateEnquiry = (v: Partial<EnquiryValues>) => collect(ENQUIRY_FIELDS, v);
export const validateCareer = (v: Partial<CareerValues>) => collect(CAREER_FIELDS, v);

/** Reads the shared fields from a FormData (browser or server). */
export function readEnquiry(fd: FormData): EnquiryValues {
  return {
    name: clean(String(fd.get("name") ?? "")),
    phone: normalizePhone(String(fd.get("phone") ?? "")),
    email: String(fd.get("email") ?? "").trim().toLowerCase(),
    message: String(fd.get("message") ?? "").trim(),
    agreement: Boolean(fd.get("agreement")),
  };
}
