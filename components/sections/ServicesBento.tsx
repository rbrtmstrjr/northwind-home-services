import { Phone, Siren } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "./ServiceCard";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function ServicesBento() {
  const [hvac, plumbing, electrical] = services;
  return (
    <Section id="services">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title={<>Three trades. <span className="text-cool">One team you trust.</span></>}
          subtitle="Whatever's going on in your home, a background-checked Northwind pro can handle it — with upfront pricing and a guarantee."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2"><ServiceCard service={hvac} className="h-full" /></Reveal>
          <Reveal delay={0.06}><ServiceCard service={plumbing} className="h-full" /></Reveal>
          <Reveal delay={0.06}><ServiceCard service={electrical} className="h-full" /></Reveal>

          {/* Emergency card */}
          <Reveal delay={0.12} className="lg:col-span-2">
            <div className="relative flex h-full min-h-[200px] flex-col justify-between overflow-hidden rounded-2xl border border-ember-500/30 bg-gradient-to-br from-ember-600/15 to-surface p-6">
              <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ember-500/20 blur-3xl" />
              <div className="relative flex items-start gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ember-500/20 text-ember-400">
                  <Siren className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">Emergency? We're up.</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-muted">
                    No heat, no cooling, a burst pipe, or sparking outlets — our crews
                    answer 24/7, every day of the year. Don't wait it out.
                  </p>
                </div>
              </div>
              <a
                href={site.phoneHref}
                className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-ember-500 px-5 py-2.5 text-sm font-medium text-[#1a1206] transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" /> Call {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
