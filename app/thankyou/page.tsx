import { Pill, Hl, Label } from "@/components/ui";

export const metadata = { title: "Thankyou | Exotica Housing", alternates: { canonical: "/thankyou" }, robots: { index: false } };

export default function Thankyou() {
  return (
    <section className="thanks on-dark">
      <div>
        <Label light>Thank you</Label>
        <h1>We will get in touch with you <Hl>shortly</Hl> to share further details.</h1>
        <Pill href="/" variant="gold">Back to Home</Pill>
      </div>
    </section>
  );
}
