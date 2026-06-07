"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { ContactPathCard } from "./mockups";
import { Reveal } from "./motion";

const fields = [
  ["name", "Name", "text"],
  ["firma", "Firma", "text"],
  ["website", "Website", "url"],
  ["email", "E-Mail", "email"],
  ["telefon", "Telefon", "tel"],
  ["hauptleistung", "Hauptleistung", "text"],
  ["region", "Region", "text"],
] as const;

export function ContactSection() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "Danke. Ihre Angaben wurden erfasst. Wir melden uns mit einer ehrlichen Einschätzung zum Potenzial.",
    );
    // TODO: Connect this form to the selected email, CRM, or backend endpoint.
    // TODO: Trigger consent-aware GTM/GA4/Google Ads/Meta Pixel lead events after real tracking IDs are configured.
  }

  return (
    <section id="kontakt" className="light-grid border-t border-slate-200 bg-slate-50 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <Reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#071a33] shadow-sm">
            <Send className="h-4 w-4 text-[#0057ff]" aria-hidden="true" />
            Potenzialanalyse
          </p>
          <h2 className="text-4xl font-semibold leading-none tracking-tight text-[#071a33] md:text-6xl">
            Kostenlose Potenzialanalyse anfragen
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Senden Sie uns die wichtigsten Eckdaten. Wir prüfen, ob ein Google-Ads-Lead-System
            für Ihren Betrieb und Ihre Region sinnvoll ist.
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Nach dem Absenden prüfen wir Ihre Website, Region und Leistungen und melden uns mit
            einer ehrlichen Einschätzung.
          </p>
          <div className="mt-8">
            <ContactPathCard />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
        <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/80 md:grid-cols-2 md:p-8">
          <div className="md:col-span-2">
            <p className="text-xl font-semibold text-[#071a33]">Eckdaten zum Betrieb</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Je konkreter Leistung und Region sind, desto besser können wir das Suchpotenzial einschätzen.
            </p>
          </div>
          {fields.map(([id, label, type]) => (
            <div key={id} className="grid gap-2">
              <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-[#071a33]">
                {id === "email" ? <Mail className="h-4 w-4 text-[#0057ff]" /> : null}
                {id === "telefon" ? <Phone className="h-4 w-4 text-[#0057ff]" /> : null}
                {id === "region" ? <MapPin className="h-4 w-4 text-[#0057ff]" /> : null}
                {label}
              </label>
              <input
                id={id}
                name={id}
                type={type}
                required={id !== "website"}
                placeholder={id === "website" ? "https://..." : undefined}
                className="min-h-12 rounded-lg border border-slate-200 px-3 text-[#071a33] outline-none transition focus:border-[#0057ff] focus:ring-4 focus:ring-[#0057ff]/15"
              />
            </div>
          ))}
          <div className="grid gap-2">
            <label htmlFor="budget" className="text-sm font-semibold text-[#071a33]">
              Monatliches Ads-Budget
            </label>
            <select
              id="budget"
              name="budget"
              required
              className="min-h-12 rounded-lg border border-slate-200 px-3 text-[#071a33] outline-none transition focus:border-[#0057ff] focus:ring-4 focus:ring-[#0057ff]/15"
            >
              <option value="">Bitte wählen</option>
              <option>CHF 1&apos;000-2&apos;000</option>
              <option>CHF 2&apos;000-5&apos;000</option>
              <option>Mehr als CHF 5&apos;000</option>
              <option>Noch offen</option>
            </select>
          </div>
          <div className="grid gap-2 md:col-span-2">
            <label htmlFor="nachricht" className="text-sm font-semibold text-[#071a33]">
              Nachricht
            </label>
            <textarea
              id="nachricht"
              name="nachricht"
              rows={5}
              className="rounded-lg border border-slate-200 px-3 py-3 text-[#071a33] outline-none transition focus:border-[#0057ff] focus:ring-4 focus:ring-[#0057ff]/15"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0057ff] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0057ff]/25 transition hover:-translate-y-0.5 hover:bg-[#0044ca] hover:shadow-xl hover:shadow-[#0057ff]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd23f] md:col-span-2"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Kostenlose Potenzialanalyse anfragen
          </button>
          {status ? (
            <p className="text-sm font-semibold text-emerald-700 md:col-span-2" role="status" aria-live="polite">
              {status}
            </p>
          ) : null}
        </form>
        </Reveal>
      </div>
    </section>
  );
}
