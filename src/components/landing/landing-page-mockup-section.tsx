import { LayoutTemplate } from "lucide-react";
import { DemoLandingPageMockup } from "./mockups";
import { Reveal } from "./motion";
import { SectionHeading } from "./section-heading";

export function LandingPageMockupSection() {
  return (
    <section className="light-grid border-y border-slate-200 bg-slate-50 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Landingpage-Demo" title="Beispiel einer PV-Landingpage" icon={LayoutTemplate}>
            <p>
              Die Landingpage wird auf eine konkrete Leistung, Region und Anfrageabsicht ausgerichtet.
              Sie erklärt das Angebot klar, baut Vertrauen auf und führt zur Offertanfrage.
            </p>
          </SectionHeading>
        </Reveal>
        <Reveal delay={0.1}>
          <DemoLandingPageMockup />
        </Reveal>
      </div>
    </section>
  );
}
