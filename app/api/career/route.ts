import { NextResponse } from "next/server";

/**
 * Receives job applications (with resume). Set CAREER_FORWARD_URL to forward the multipart
 * form (including the resume file) to your existing handler / mail service.
 */
export async function POST(req: Request) {
  const fd = await req.formData();
  if (String(fd.get("website") || "")) return NextResponse.json({ status: "success" });
  const name = String(fd.get("name") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  const email = String(fd.get("email") || "").trim();
  const resume = fd.get("resume");
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name";
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = "Please enter a valid 10 digit mobile number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a valid email";
  if (!(resume instanceof File) || !resume.size) errors.resume = "Please upload your resume";
  else if (resume.size > 5 * 1024 * 1024) errors.resume = "Resume must be under 5 MB";
  if (Object.keys(errors).length) {
    return NextResponse.json({ status: "error", errors, message: Object.values(errors)[0] }, { status: 422 });
  }
  fd.delete("website");
  const target = process.env.CAREER_FORWARD_URL;
  if (target) {
    try {
      const r = await fetch(target, { method: "POST", body: fd });
      if (!r.ok) throw new Error(`Forward failed: ${r.status}`);
    } catch (err) {
      console.error("[career] forward error", err);
      return NextResponse.json({ status: "error", message: "Could not submit right now. Please email info@exoticahousing.in" }, { status: 502 });
    }
  } else {
    console.log("[career]", JSON.stringify({ name, phone, email, job: fd.get("job"), resume: (resume as File).name }));
  }
  return NextResponse.json({ status: "success" });
}
