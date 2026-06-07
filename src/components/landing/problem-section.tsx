import { AlertTriangle, BarChart3, Search, TriangleAlert, Users } from "lucide-react";
import { ButtonLink } from "./button-link";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { SectionHeading } from "./section-heading";

const problems = [
  [Users, "Zu abhängig von Empfehlungen", "Neue Projekte kommen nicht gleichmässig, obwohl im Markt Nachfrage vorhanden ist."],
  [Search, "Konkurrenz erscheint bei Google zuerst", "Andere Betriebe sind sichtbar, wenn Interessenten gerade aktiv nach Lösungen suchen."],
  [AlertTriangle, "Website bringt keine messbaren Anfragen", "Eine normale Website informiert, führt Besucher aber oft nicht klar zur Offertanfrage."],
  [BarChart3, "Keine klare Auswertung der Lead-Qualität", "Ohne Tracking bleibt unklar, welche Suchbegriffe und Kampagnen wirklich Anfragen bringen."],
] as const;

export function ProblemSection() {
  return (
    <section id="problem" className="light-grid border-y border-slate-200 bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Problem erkannt"
            title={
              <>
                Empfehlungen sind gut - aber nicht{" "}
                <span className="text-[#0057ff]">planbar</span>.
              </>
            }
            icon={TriangleAlert}
          >
            <p>
              Viele Elektro- und PV-Betriebe wachsen über Empfehlungen. Das ist wertvoll, aber
              unregelmässig. Gleichzeitig vergleichen potenzielle Kunden Anbieter online. Wer bei
              Google zuerst erscheint und die Nachfrage sauber in Offertanfragen führt, hat einen
              messbaren Vorteil.
            </p>
          </SectionHeading>
        </Reveal>
        <Stagger className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-4">
          {problems.map(([Icon, title, text]) => (
            <StaggerItem key={title} className="h-full">
              <article className="group flex h-full min-h-64 flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#0057ff]/40 hover:shadow-2xl hover:shadow-slate-200/80">
                <div className="mb-8 grid h-11 w-11 place-items-center rounded-lg bg-slate-50 text-[#0057ff] ring-1 ring-slate-200 transition group-hover:bg-[#0057ff] group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#071a33]">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10">
          <ButtonLink href="#kontakt">Potenzial prüfen lassen</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
