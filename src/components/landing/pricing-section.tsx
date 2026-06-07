import { BadgeSwissFranc, CheckCircle2, CreditCard } from "lucide-react";
import { ButtonLink } from "./button-link";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { SectionHeading } from "./section-heading";

const prices = [
  ["Pilot Setup", "CHF 2'500", "einmalig", "Setup, Landingpage, Google Ads Setup, Tracking und Launch."],
  ["Pilot Betreuung", "CHF 500", "/ Monat für die ersten 3 Monate", "Optimierung, Reporting und Besprechung der Lead-Qualität."],
  ["Google Ads Budget", "Mindestens CHF 1'000", "/ Monat", "Direkt durch den Kunden an Google bezahlt, nicht an WebX."],
] as const;

export function PricingSection() {
  return (
    <section id="preise" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Pilot-Angebot" title="Pilot-Angebot für die ersten Betriebe" icon={BadgeSwissFranc}>
            <p>Ideal für die ersten Betriebe, die das System als Pilot testen möchten.</p>
          </SectionHeading>
        </Reveal>
        <Stagger className="grid auto-rows-fr gap-4 lg:grid-cols-3">
          {prices.map(([title, price, cadence, text], index) => (
            <StaggerItem key={title} className="h-full">
              <article className={`relative flex h-full min-h-80 flex-col rounded-xl border bg-white p-8 transition duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-200/90 ${index === 1 ? "border-[#0057ff] shadow-2xl shadow-slate-200/80" : "border-slate-200 shadow-sm"}`}>
                {index === 1 ? (
                  <span className="absolute right-5 top-5 rounded-full bg-[#ffd23f] px-3 py-1 text-xs font-semibold text-[#071a33]">
                    Pilot-Fokus
                  </span>
                ) : null}
                <div className="mb-6 grid h-11 w-11 place-items-center rounded-lg bg-[#071a33] text-white">
                  {index === 2 ? <CreditCard className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
                </div>
                <h3 className="text-xl font-semibold text-[#071a33]">{title}</h3>
                <p className="mt-5 text-4xl font-semibold tracking-tight text-[#071a33]">{price}</p>
                <p className="mt-2 text-sm text-slate-500">{cadence}</p>
                <p className="mt-6 leading-7 text-slate-600">{text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-600">
          Das Werbebudget wird direkt über Ihr Google Ads Konto an Google bezahlt. WebX erhält nur
          die Setup- und Betreuungsgebühr. Nach der Pilotphase kann die Betreuung regulär
          weitergeführt werden.
        </p>
        <div className="mt-8">
          <ButtonLink href="#kontakt">Pilotplatz anfragen</ButtonLink>
        </div>
      </div>
    </section>
  );
}
