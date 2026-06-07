import { CheckCircle2, CircleSlash, Target } from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading } from "./section-heading";

const goodFit = [
  "Elektroinstallateure",
  "Photovoltaik-Betriebe",
  "Solarinstallateure",
  "Wallbox-Installateure",
  "Batteriespeicher-Anbieter",
  "Gebäudetechnikbetriebe mit Elektro-/PV-Fokus",
  "Betriebe mit 3-30 Mitarbeitenden",
  "Betriebe mit mindestens CHF 1'000 monatlichem Google-Ads-Budget",
  "Firmen, die neue Anfragen aktiv bearbeiten können",
];

const notIdeal = [
  "Betriebe ohne Kapazität für neue Projekte",
  "Firmen, die nur CHF 200-300 pro Monat testen wollen",
  "Betriebe ohne klare Leistungen oder Zielregion",
  "Firmen, die garantierte Kunden ohne Mitwirkung erwarten",
];

function FitList({ title, items, negative = false }: { title: string; items: string[]; negative?: boolean }) {
  return (
    <article className={`rounded-xl border p-8 shadow-sm ${negative ? "border-slate-300 bg-white/45" : "border-slate-200 bg-white"}`}>
      <h3 className="text-2xl font-semibold text-[#071a33]">{title}</h3>
      <ul className="mt-6 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-slate-700">
            {negative ? (
              <CircleSlash className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0057ff]" aria-hidden="true" />
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function FitSection() {
  return (
    <section className="light-grid border-y border-slate-200 bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Eignung" title="Für wen ist das Angebot geeignet?" icon={Target} />
        </Reveal>
        <Reveal className="grid gap-6 lg:grid-cols-2">
          <FitList title="Gute Passung" items={goodFit} />
          <FitList title="Nicht ideal" items={notIdeal} negative />
        </Reveal>
      </div>
    </section>
  );
}
