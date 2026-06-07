import { ArrowRight, BadgeCheck, CalendarCheck, MapPin, Play, Zap } from "lucide-react";
import { ButtonLink } from "./button-link";
import { LeadChannelStrip, MiniFunnel } from "./mockups";
import { Reveal } from "./motion";

export function HeroSection() {
  return (
    <section className="technical-grid relative overflow-hidden bg-[#071a33] text-white">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,87,255,0.35),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(255,210,63,0.16),transparent_24%),linear-gradient(180deg,rgba(7,26,51,0),#071a33_84%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1600px] items-start gap-14 px-5 py-14 md:py-20 lg:min-h-[calc(100vh-73px)] lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8 lg:py-24">
        <Reveal>
          <div className="mb-7 flex flex-wrap gap-2">
            {[
              ["Für Elektro & PV", BadgeCheck],
              ["Google Ads + Landingpage", Zap],
              ["Deutschschweiz", MapPin],
            ].map(([label, Icon]) => (
              <span
                key={label as string}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-2 text-xs font-semibold text-white/85 shadow-sm backdrop-blur"
              >
                <Icon className="h-3.5 w-3.5 text-[#ffd23f]" aria-hidden="true" />
                {label as string}
              </span>
            ))}
          </div>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl xl:text-8xl">
            Mehr qualifizierte{" "}
            <span className="text-[#ffd23f]">Offertanfragen</span> für Elektro- &
            Photovoltaik-Betriebe
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/75 md:text-xl">
            WebX baut ein messbares Kundengewinnungssystem aus Google Ads, Landingpage und Tracking
            — damit Ihr Betrieb bei relevanten Google-Suchen sichtbar wird und mehr seriöse Anfragen
            erhält.
          </p>

          <div className="mt-10 rounded-2xl border border-white/15 bg-white/[0.06] p-3 shadow-2xl shadow-black/20 backdrop-blur sm:inline-flex">
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#kontakt" className="w-full sm:w-auto">
                Kostenlose Potenzialanalyse anfragen
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink href="#preise" variant="secondary" className="w-full sm:w-auto">
                Angebot ansehen
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#ffd23f]">
            <span className="h-2 w-2 rounded-full bg-[#ffd23f]" aria-hidden="true" />
            Pilotplätze für die ersten Betriebe verfügbar
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative">
            <div
              className="absolute -left-10 top-16 h-72 w-72 rounded-full bg-[#0057ff]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute -right-8 bottom-16 h-64 w-64 rounded-full bg-[#ffd23f]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative space-y-4">
              <div className="rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/35 backdrop-blur">
                <div className="aspect-video overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(0,87,255,0.42),rgba(255,210,63,0.10)),linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02))] p-8 xl:p-10">
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#071a33]/60 px-4 py-2 text-xs font-semibold text-white/75">
                        Premium Explainer
                      </span>
                      <span className="rounded-full bg-[#ffd23f] px-4 py-2 text-xs font-bold text-[#071a33]">
                        90 Sek.
                      </span>
                    </div>

                    <div>
                      <div
                        className="mb-8 grid h-24 w-24 place-items-center rounded-full border border-white/35 bg-white/15 shadow-2xl shadow-black/25 transition hover:scale-105"
                        aria-hidden="true"
                      >
                        <Play className="ml-1 h-10 w-10 fill-white text-white" />
                      </div>

                      <p className="max-w-xl text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                        In 90 Sekunden erklärt
                      </p>

                      <p className="mt-4 max-w-xl text-xl leading-8 text-white/72">
                        Wie Elektro- & PV-Betriebe über Google mehr Anfragen gewinnen
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <MiniFunnel dark />

              <LeadChannelStrip />

              <p className="text-sm text-white/65">
                Google Ads + Landingpage + Tracking — als komplettes System.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}