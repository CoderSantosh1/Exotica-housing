import { Pill, Hl, Label } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="thanks on-dark">
      <div>
        <Label light>Error 404</Label>
        <h1>This page could not be <Hl>found</Hl></h1>
        <div className="row-actions" style={{ justifyContent: "center" }}>
          <Pill href="/" variant="gold">Back to Home</Pill>
          <Pill href="/sitemap" variant="glass">View Sitemap</Pill>
        </div>
      </div>
    </section>
  );
}
