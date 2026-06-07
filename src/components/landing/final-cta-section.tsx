import { ButtonLink } from "./button-link";

export function FinalCTASection() {
  return (
    <section className="bg-[#0057ff] py-24 text-center text-white md:py-28">
      <div className="mx-auto max-w-4xl px-5">
        <h2 className="text-4xl font-semibold leading-none tracking-tight md:text-6xl">
          Möchten Sie prüfen, ob Google Ads für Ihren Betrieb sinnvoll ist?
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/80">
          Wir prüfen kostenlos, ob Ihr Betrieb, Ihre Region und Ihre Leistungen für ein
          Google-Ads-Lead-System geeignet sind.
        </p>
        <div className="mt-9">
          <ButtonLink href="#kontakt" variant="light">
            Kostenlose Potenzialanalyse anfragen
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
