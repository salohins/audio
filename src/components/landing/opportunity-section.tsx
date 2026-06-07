import { Search } from "lucide-react";
import { ButtonLink } from "./button-link";
import { MiniFunnel, SearchResultMockup } from "./mockups";
import { Reveal } from "./motion";
import { SectionHeading } from "./section-heading";

export function OpportunitySection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <Reveal delay={0.1} className="order-2 lg:order-1">
          <div className="space-y-4">
            <SearchResultMockup />
            <MiniFunnel />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <div className="lg:pl-8">
            <SectionHeading
              eyebrow="Google-Nachfrage"
              title={
                <>
                  Ihre Kunden suchen bereits auf{" "}
                  <span className="text-[#0057ff]">Google</span>.
                </>
              }
              icon={Search}
            >
              <p>
                Wenn jemand nach &quot;Solaranlage installieren&quot;, &quot;Wallbox
                installieren&quot;, &quot;Photovoltaik Offerte&quot; oder
                &quot;Elektroinstallateur in der Nähe&quot; sucht, besteht die Nachfrage bereits.
                Entscheidend ist, ob Ihr Betrieb professionell erscheint und diese Suche in eine
                seriöse Anfrage verwandelt.
              </p>
            </SectionHeading>

            <ButtonLink href="#kontakt">Potenzial prüfen lassen</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}