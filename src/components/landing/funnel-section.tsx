import { ArrowRight, MousePointerClick } from "lucide-react";
import { Stagger, StaggerItem } from "./motion";
import { SectionHeading } from "./section-heading";

const steps = [
  "Ein Hausbesitzer sucht: \"Solaranlage installieren Zug\"",
  "Ihre Anzeige erscheint bei Google.",
  "Der Besucher klickt auf eine spezialisierte Landingpage.",
  "Er sieht Leistungen, Referenzen, Ablauf und Bewertungen.",
  "Er stellt eine Offertanfrage oder ruft direkt an.",
  "Die Anfrage wird gemessen und die Kampagne weiter optimiert.",
];

export function FunnelSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Beispiel-Ablauf" title="So könnte eine Anfrage entstehen" icon={MousePointerClick} />
        <Stagger className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((step, index) => (
            <StaggerItem key={step} className="h-full">
            <article className="group flex h-full min-h-48 flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-200/80">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#ffd23f] font-semibold text-[#071a33]">
                  {index + 1}
                </span>
                {index < steps.length - 1 ? (
                  <ArrowRight className="h-5 w-5 text-[#0057ff] opacity-50 transition group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
                ) : null}
              </div>
              <p className="mt-8 text-lg leading-7 text-[#071a33]">{step}</p>
            </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
