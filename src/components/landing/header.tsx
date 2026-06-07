import { CalendarCheck, Menu, X } from "lucide-react";
import { ButtonLink } from "./button-link";

const navigation = [
  ["Problem", "#problem"],
  ["System", "#system"],
  ["Leistungen", "#leistungen"],
  ["Ablauf", "#ablauf"],
  ["Preise", "#preise"],
  ["FAQ", "#faq"],
  ["Kontakt", "#kontakt"],
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071a33]/88 text-white shadow-2xl shadow-black/10 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-4 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3" aria-label="WebX Startseite">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0057ff] text-sm font-black shadow-lg shadow-[#0057ff]/25 ring-1 ring-white/15">
              WX
            </span>
            <span className="text-xl font-semibold tracking-tight">WebX</span>
          </a>
          <nav className="hidden flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm text-white/70 lg:flex" aria-label="Hauptnavigation">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <ButtonLink href="#kontakt" className="w-fit border-[#0057ff]/60 bg-[#0057ff] shadow-lg shadow-[#0057ff]/20 hover:bg-[#0044ca]" variant="secondary" icon={CalendarCheck}>
              Kostenlose Potenzialanalyse
            </ButtonLink>
          </div>
          <details id="mobile-menu" className="group relative lg:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white marker:hidden [&::-webkit-details-marker]:hidden">
              <Menu className="h-5 w-5 group-open:hidden" aria-hidden="true" />
              <X className="hidden h-5 w-5 group-open:block" aria-hidden="true" />
              <span className="sr-only">Navigation öffnen</span>
            </summary>
            <div id="mobile-navigation" className="absolute right-0 mt-4 w-[min(86vw,320px)] rounded-2xl border border-white/10 bg-[#071a33] p-3 shadow-2xl shadow-black/30">
              <nav className="grid gap-1 text-sm text-white/78" aria-label="Mobile Navigation">
                {navigation.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="rounded-xl px-3 py-3 transition hover:bg-white/10 hover:text-white"
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <ButtonLink href="#kontakt" className="mt-3 w-full border-[#0057ff]/60 bg-[#0057ff] shadow-lg shadow-[#0057ff]/20 hover:bg-[#0044ca]" variant="secondary" icon={CalendarCheck}>
                Kostenlose Potenzialanalyse
              </ButtonLink>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
