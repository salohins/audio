import { ClipboardCheck, ListChecks, Rocket, SearchCheck, SlidersHorizontal } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { SectionHeading } from "./section-heading";

const process = [
  [SearchCheck, "Potenzialanalyse", "Wir prüfen Leistungen, Region, Website und Wettbewerb."],
  [ClipboardCheck, "Setup", "Wir erstellen Landingpage, Kampagne und Tracking."],
  [Rocket, "Launch", "Die Kampagne startet mit kontrolliertem Budget."],
  [SlidersHorizontal, "Optimierung", "Wir prüfen Suchbegriffe, Leads und Conversion-Daten."],
] as const;

export function ProcessSection() {
  return (
    <section id="ablauf" className="technical-grid bg-[#071a33] py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1600px] px-5 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Zusammenarbeit" title="Ablauf der Zusammenarbeit" light icon={ListChecks} />
        </Reveal>
        <Stagger className="grid auto-rows-fr overflow-hidden rounded-xl border border-white/15 bg-white/[0.04] md:grid-cols-2 xl:grid-cols-4">
          {process.map(([Icon, title, text]) => (
            <StaggerItem key={title} className="h-full">
              <article className="flex h-full min-h-64 flex-col border-white/15 p-8 transition hover:bg-white/[0.06] md:border-r md:last:border-r-0">
                <div className="mb-12 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 bg-white/[0.06] text-[#ffd23f]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-white/70">{text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
