import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Siren, MessageCircle, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description:
    "Request a free quote or book a service with Northwind Home Services. Same-day appointments and 24/7 emergency response across Greater Portland.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get a free quote"
        title={<>Let's get your home <span className="text-cool">running right.</span></>}
        subtitle="Tell us what's going on and a Northwind specialist will follow up fast — usually within the hour during business hours. Urgent? Call us 24/7."
      />

      <Section className="pt-4">
        <Container className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <QuoteForm />
          </Reveal>

          <Reveal delay={0.08} className="space-y-4">
            {/* Emergency */}
            <a
              href={site.phoneHref}
              className="flex items-center gap-4 rounded-2xl border border-ember-500/30 bg-gradient-to-br from-ember-600/15 to-surface p-5 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember-500/20 text-ember-400">
                <Siren className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display font-semibold text-ink">Emergency? Call now — 24/7</p>
                <p className="text-lg font-semibold text-ember-300">{site.phone}</p>
              </div>
            </a>

            {/* Contact details */}
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="font-display text-lg font-semibold">Reach us directly</h2>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-brand-400" />
                  <a href={site.phoneHref} className="text-ink-muted hover:text-ink">{site.phone}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-brand-400" />
                  <span className="text-ink-muted">{site.email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                  <span className="text-ink-muted">{site.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-brand-400" />
                  <span className="text-ink-muted">{site.hours}</span>
                </li>
              </ul>
            </div>

            {/* Service areas */}
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="font-display text-lg font-semibold">Service area</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {site.serviceAreas.map((a) => (
                  <span key={a} className="rounded-full border border-line-soft bg-bg/40 px-3 py-1 text-xs text-ink-muted">{a}</span>
                ))}
              </div>
            </div>

            {/* Trust + chat */}
            <div className="rounded-2xl border border-line-soft bg-surface/50 p-5 text-sm text-ink-muted">
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-positive" /> Licensed · Bonded · Insured · {site.license}
              </p>
              <p className="mt-3 flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-brand-400" /> Prefer to chat? Use the assistant, bottom-right.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
