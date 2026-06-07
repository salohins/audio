import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  MousePointerClick,
  Phone,
  Search,
} from "lucide-react";

const funnel = ["Google Suche", "Anzeige", "Landingpage", "Offertanfrage"] as const;

export function MiniFunnel({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] ${
        dark
          ? "border-white/15 bg-white/[0.06] text-white"
          : "border-slate-200 bg-white text-[#071a33] shadow-xl shadow-slate-200/60"
      }`}
      aria-label="Beispiel-Funnel: Google Suche zu Offertanfrage"
    >
      {funnel.map((item, index) => (
        <div key={item} className="contents">
          <div
            className={`grid min-h-14 place-items-center rounded-md border px-3 text-center text-xs font-semibold ${
              dark ? "border-white/15 bg-[#071a33]/70" : "border-slate-200 bg-slate-50"
            }`}
          >
            {item}
          </div>
          {index < funnel.length - 1 ? (
            <ArrowRight
              className={`mx-auto hidden h-4 w-4 self-center sm:block ${
                dark ? "text-[#ffd23f]" : "text-[#0057ff]"
              }`}
              aria-hidden="true"
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function SearchResultMockup() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/80">
      <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
        <Search className="h-4 w-4 text-[#0057ff]" />
        Solaranlage installieren Zug
      </div>
      <div className="mt-5 grid gap-3">
        {[
          ["Anzeige", "PV-Anlage in Zug planen lassen", "Spezialisierte Offertanfrage für Photovoltaik, Speicher und Wallbox."],
          ["Anzeige", "Elektro- & PV-Fachbetrieb Region Zug", "Beratung, Planung und Installation aus einer Hand."],
        ].map(([label, title, text]) => (
          <div key={title} className="rounded-md border border-slate-200 p-4">
            <p className="text-xs font-semibold text-emerald-700">{label}</p>
            <p className="mt-1 font-semibold text-[#0057ff]">{title}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardMockup() {
  const rows = [
    ["Offertanfragen", "gemessen"],
    ["Telefonklicks", "erfasst"],
    ["Suchbegriffe", "geprüft"],
  ] as const;

  return (
    <div className="rounded-lg border border-white/15 bg-white/[0.07] p-5 text-white shadow-2xl shadow-black/25">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Beispiel-Dashboard</p>
          <p className="text-xs text-white/55">Lead-System Reporting</p>
        </div>
        <BarChart3 className="h-5 w-5 text-[#ffd23f]" aria-hidden="true" />
      </div>
      <div className="grid gap-3">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between rounded-md border border-white/10 bg-[#071a33]/80 px-4 py-3">
            <span className="text-sm text-white/75">{label}</span>
            <span className="text-sm font-semibold text-white">{value}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 h-2 rounded-full bg-white/10">
        <div className="h-2 w-2/3 rounded-full bg-[#0057ff]" />
      </div>
    </div>
  );
}

export function DemoLandingPageMockup() {
  const blocks = ["Leistungen", "Referenzen", "Ablauf", "Bewertungen", "FAQ", "Offertanfrage-Formular"];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/80">
      <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffd23f]" />
        </div>
        <p className="text-xs font-semibold text-slate-500">Demo-Landingpage</p>
      </div>
      <div className="grid min-h-44 content-between rounded-lg bg-[#071a33] p-5 text-white">
        <p className="max-w-sm text-2xl font-semibold leading-tight">Photovoltaik Offerte für Ihre Region</p>
        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded bg-white px-3 py-2 text-xs font-semibold text-[#0057ff]">Offerte anfragen</span>
          <span className="rounded border border-white/20 px-3 py-2 text-xs font-semibold text-white">Ablauf ansehen</span>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {blocks.map((block, index) => (
          <div key={block} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-md bg-white text-[#0057ff] shadow-sm">
              {index === 5 ? <FileText className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
            </div>
            <p className="text-sm font-semibold text-[#071a33]">{block}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactPathCard() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <p className="text-sm font-semibold text-[#071a33]">Nach dem Absenden</p>
      <div className="mt-4 grid gap-3">
        {[
          ["Website & Region prüfen", "Wir prüfen Ihre aktuelle Ausgangslage."],
          ["Suchpotenzial einschätzen", "Wir schauen auf Nachfrage und Wettbewerb."],
          ["Passenden nächsten Schritt empfehlen", "Sie erhalten eine ehrliche Empfehlung."],
        ].map(([title, text]) => (
          <div key={title} className="flex gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#0057ff] text-white">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#071a33]">{title}</p>
              <p className="text-sm leading-6 text-slate-600">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LeadChannelStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {[
        [MousePointerClick, "Formular"],
        [Phone, "Telefon"],
        [FileText, "Offertanfrage"],
      ].map(([Icon, label]) => (
        <div key={label as string} className="flex items-center gap-3 rounded-lg border border-white/12 bg-white/[0.06] p-3 text-sm font-semibold text-white">
          <Icon className="h-4 w-4 text-[#ffd23f]" aria-hidden="true" />
          {label as string}
        </div>
      ))}
    </div>
  );
}
