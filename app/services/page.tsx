import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/sections/CtaSection";
import { services } from "@/lib/services";
import { img } from "@/lib/images";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Services — HVAC, Plumbing & Electrical",
  description:
    "Expert heating & cooling, plumbing, and electrical services across Greater Portland. Upfront flat-rate pricing and a done-right guarantee.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={<>Everything your home needs, <span className="text-cool">under one roof.</span></>}
        subtitle="Three trades, one trusted team. Background-checked technicians, flat-rate pricing, and a guarantee on every job."
      />

      <Section className="pt-4">
        <Container className="space-y-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            const accent = s.accent === "ember" ? "text-ember-400" : "text-brand-300";
            const accentBg = s.accent === "ember" ? "bg-ember-500/15" : "bg-brand-500/15";
            return (
              <Reveal key={s.slug}>
                <div
                  className={cn(
                    "grid items-center gap-8 overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-2",
                    i % 2 === 1 && "lg:[&>div:first-child]:order-2",
                  )}
                >
                  <div className="relative aspect-[16/11] overflow-hidden rounded-2xl ring-hairline">
                    <Image src={img(s.image, 900)} alt={s.name} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div>
                    <span className={cn("inline-grid h-11 w-11 place-items-center rounded-xl", accentBg, accent)}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{s.name}</h2>
                    <p className="mt-3 text-ink-muted">{s.intro}</p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {s.items.slice(0, 6).map((it) => (
                        <li key={it} className="flex items-start gap-2 text-sm text-ink-muted">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-positive" /> {it}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Button href={`/services/${s.slug}`}>
                        Explore {s.tag} <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}
