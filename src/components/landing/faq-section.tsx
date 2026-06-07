"use client";

import { motion } from "framer-motion";
import { ChevronDown, CircleHelp } from "lucide-react";
import { useState } from "react";
import { Reveal } from "./motion";
import { SectionHeading } from "./section-heading";

const faqs = [
  [
    "Garantiert ihr neue Kunden?",
    "Nein. Wir garantieren keinen festen Umsatz oder eine bestimmte Kundenzahl. Wir bauen und optimieren ein messbares System, um qualifizierte Anfragen zu generieren.",
  ],
  [
    "Warum braucht es eine Landingpage?",
    "Weil Google Ads ohne passende Seite oft Budget verschwendet. Die Landingpage muss zur Suchanfrage passen und Vertrauen schaffen.",
  ],
  [
    "Warum mindestens CHF 1'000 Ads-Budget?",
    "Weil darunter zu wenig Daten entstehen, um seriös zu testen und zu optimieren.",
  ],
  [
    "Bezahle ich das Ads-Budget an WebX?",
    "Nein. Das Budget wird direkt über Ihr Google Ads Konto an Google bezahlt.",
  ],
  [
    "Was passiert nach 3 Monaten?",
    "Wir analysieren Ergebnisse, Lead-Qualität und Optimierungspotenzial. Danach kann die Betreuung weitergeführt werden.",
  ],
] as const;

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="Häufige Fragen" title="FAQ" icon={CircleHelp} />
        </Reveal>
        <Reveal className="grid gap-3">
          {faqs.map(([question, answer], index) => (
            <article
              key={question}
              className={`overflow-hidden rounded-xl border bg-white shadow-sm transition duration-200 ${
                openIndex === index
                  ? "border-[#0057ff]/30 shadow-xl shadow-slate-200/70"
                  : "border-slate-200"
              }`}
            >
              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-between gap-6 p-6 text-left"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="text-lg font-semibold text-[#071a33]">{question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#0057ff] transition duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              <motion.div
                id={`faq-answer-${index}`}
                aria-hidden={openIndex !== index}
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="border-t border-slate-200 px-6 py-5 leading-7 text-slate-600">
                  {answer}
                </p>
              </motion.div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
