import { NextResponse } from "next/server";

/**
 * Receives enquiry forms (contact, lead popup, home form).
 * Set LEAD_FORWARD_URL in the server environment to forward each lead to your CRM / mail script
 * (for example the existing PHP handler). Without it, leads are only logged on the server.
 */
export async function POST(req: Request) {
  const fd = await req.formData();
  if (String(fd.get("website") || "")) {
    return NextResponse.json({ status: "success" }); // honeypot: silently accept bots
  }
  const name = String(fd.get("name") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  const email = String(fd.get("email") || "").trim();
  const message = String(fd.get("message") || "").trim();
  const pageurl = String(fd.get("pageurl") || "");
  const agreement = fd.get("agreement");

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name";
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = "Please enter a valid 10 digit mobile number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a valid email";
  if (!agreement) errors.agreement = "Please accept to continue";
  if (Object.keys(errors).length) {
    return NextResponse.json({ status: "error", errors, message: Object.values(errors)[0] }, { status: 422 });
  }

  const lead = { name, phone, email, message, pageurl, agreement: "yes", source: "website" };
  const target = process.env.LEAD_FORWARD_URL;
  if (target) {
    try {
      const body = new URLSearchParams(lead);
      const r = await fetch(target, { method: "POST", body, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error(`Forward failed: ${r.status}`);
    } catch (err) {
      console.error("[enquiry] forward error", err);
      return NextResponse.json({ status: "error", message: "Could not submit right now. Please call 8010137137." }, { status: 502 });
    }
  } else {
    console.log("[enquiry]", JSON.stringify(lead));
  }
  return NextResponse.json({ status: "success" });
}
