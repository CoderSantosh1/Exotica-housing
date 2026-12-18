import { NextResponse } from "next/server";
import { checkResume, readEnquiry, validateCareer } from "@/lib/validation";
import type { CareerField, FormResponse } from "@/lib/types";

/**
 * Receives job applications (with resume). Uses the same rules as the browser (lib/validation.ts).
 * Set CAREER_FORWARD_URL to forward the multipart form (including the resume file)
 * to your existing handler / mail service.
 */
export async function POST(req: Request) {
  const fd = await req.formData().catch(() => null);
  if (!fd) return json({ status: "error", message: "The form couldn't be read. Refresh the page and try again." }, 400);
  if (String(fd.get("website") || "")) return json({ status: "success" });

  const resume = fd.get("resume");
  const file = resume instanceof File ? resume : null;
  const values = { ...readEnquiry(fd), resume: file };
  const errors = validateCareer(values);
  if (!errors.resume) {
    const e = checkResume(file);
    if (e) errors.resume = e;
  }
  const first = Object.values(errors)[0];
  if (first) return json({ status: "error", errors, message: first }, 422);

  // forward the cleaned values with the original file
  const out = new FormData();
  out.set("name", values.name);
  out.set("phone", values.phone);
  out.set("email", values.email);
  out.set("message", values.message);
  out.set("job", String(fd.get("job") || "").slice(0, 120));
  out.set("pageurl", String(fd.get("pageurl") || "").slice(0, 500));
  out.set("agreement", "yes");
  if (file) out.set("resume", file, file.name);

  const target = process.env.CAREER_FORWARD_URL;
  if (target) {
    try {
      const r = await fetch(target, { method: "POST", body: out });
      if (!r.ok) throw new Error(`Forward failed: ${r.status}`);
    } catch (err) {
      console.error("[career] forward error", err);
      return json({ status: "error", message: "Your application wasn't sent. Try again, or email info@exoticahousing.in." }, 502);
    }
  } else {
    console.log("[career]", JSON.stringify({ name: values.name, phone: values.phone, email: values.email, job: out.get("job"), resume: file?.name }));
  }
  return json({ status: "success" });
}

function json(body: FormResponse<CareerField>, status = 200) {
  return NextResponse.json(body, { status });
}
