import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  PackageCheck,
  Settings,
} from "lucide-react";
import { Reveal } from "./motion";
import { SectionHeading } from "./section-heading";

const setup = [
  "Strategiegespräch",
  "Keyword- und Wettbewerbsanalyse",
  "Google Ads Search Kampagnenstruktur",
  "Landingpage-Konzept, Text und Design",
  "Kontaktformular / Offertanfrage-Flow",
  "Google Tag Manager / GA4",
  "Conversion Tracking",
  "Thank-you Page",
  "Kampagnen-Launch",
];

const monthly = [
  "Suchbegriffe prüfen",
  "Negative Keywords ergänzen",
  "Anzeigen optimieren",
  "Budget und Keywords anpassen",
  "Lead-Qualität besprechen",
  "Monatliches Reporting",
  "Optionaler Review-Call",
];

function FeatureItem({ item }: { item: string }) {
  return (
    <li className="flex items-start gap-3 text-slate-700">
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0057ff]/10 text-[#0057ff]">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="leading-6">{item}</span>
    </li>
  );
}

function PhasePanel({
  phase,
  title,
  subtitle,
  items,
  icon: Icon,
  accent,
}: {
  phase: string;
  title: string;
  subtitle: string;
  items: string[];
  icon: typeof Settings;
  accent: "blue" | "yellow";
}) {
  const isYellow = accent === "yellow";

  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/50 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-300/60">
      <div
        className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl ${isYellow ? "bg-[#ffd23f]/25" : "bg-[#0057ff]/12"
          }`}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="mb-7 flex items-start justify-between gap-6">
          <div>
            <span
              className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${isYellow
                ? "bg-[#ffd23f]/20 text-[#7a5600]"
                : "bg-[#0057ff]/10 text-[#0057ff]"
                }`}
            >
              {phase}
            </span>

            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#071a33]">
              {title}
            </h3>

            <p className="mt-3 max-w-md text-base leading-7 text-slate-600">{subtitle}</p>
          </div>

          <div
            className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${isYellow ? "bg-[#ffd23f] text-[#071a33]" : "bg-[#071a33] text-white"
              }`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        <ul className="grid gap-3">
          {items.map((item) => (
            <FeatureItem key={item} item={item} />
          ))}
        </ul>
      </div>
    </article>
  );
}

export function IncludedSection() {
  return (
    <section id="leistungen" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div
        className="pointer-events-none absolute left-0 top-24 h-96 w-96 rounded-full bg-[#0057ff]/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-24 h-96 w-96 rounded-full bg-[#ffd23f]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="max-w-4xl">
            <SectionHeading
              eyebrow="Leistungsumfang"
              title={
                <>
                  Was wir für Ihr Lead-System{" "}
                  <span className="text-[#0057ff]">konkret aufbauen</span>
                </>
              }
              icon={PackageCheck}
            >
              <p>
                Das Paket besteht aus zwei klaren Teilen: zuerst wird das System sauber aufgebaut,
                danach wird es anhand echter Suchbegriffe, Anfragen und Lead-Qualität laufend
                verbessert.
              </p>
            </SectionHeading>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
            <PhasePanel
              phase="Phase 01"
              title="Setup"
              subtitle="Wir bauen die Grundlage: Kampagne, Landingpage, Anfrageweg und Tracking werden sauber vorbereitet."
              items={setup}
              icon={Settings}
              accent="blue"
            />

            <div className="hidden items-center justify-center lg:flex">
              <div className="grid h-14 w-14 place-items-center rounded-full border border-slate-200 bg-white shadow-xl shadow-slate-200">
                <ArrowRight className="h-5 w-5 text-[#0057ff]" aria-hidden="true" />
              </div>
            </div>

            <PhasePanel
              phase="Phase 02"
              title="Monatliche Betreuung"
              subtitle="Nach dem Launch wird nicht geraten, sondern anhand echter Suchbegriffe, Leads und Daten optimiert."
              items={monthly}
              icon={ClipboardList}
              accent="yellow"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}