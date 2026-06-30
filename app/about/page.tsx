import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Heart, Gauge, Award, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealStagger, StaggerItem } from "@/components/ui/Reveal";
import { Stats } from "@/components/sections/Stats";
import { CtaSection } from "@/components/sections/CtaSection";
import { img, images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Northwind Home Services has kept Greater Portland comfortable since 2009 — licensed, insured, and obsessed with doing right by homeowners.",
};

const values = [
  { icon: ShieldCheck, title: "Trust first", body: "Background-checked, drug-tested, continuously trained technicians. Licensed, bonded, and insured." },
  { icon: Gauge, title: "Upfront pricing", body: "Flat-rate quotes you approve before we start. No hourly surprises, no pressure." },
  { icon: Heart, title: "Treat your home like ours", body: "Shoe covers, clean drop cloths, and a tidy job site — every single visit." },
  { icon: Award, title: "Done-right guarantee", body: "If you're not satisfied, we come back and make it right. That's the promise." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={<>Keeping Portland homes comfortable since <span className="text-cool">2009.</span></>}
        subtitle="We started Northwind with one belief: home services should be honest, on time, and done right the first time. Fifteen years later, that hasn't changed."
      />

      <Section className="pt-4">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl ring-hairline glow-brand">
              <Image src={img(images.hvacTech, 1100)} alt="A Northwind technician at work" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">A neighbor you can actually count on.</h2>
            <div className="mt-5 space-y-4 text-ink-muted">
              <p>
                Too many homeowners have a story about a contractor who showed up late,
                quoted one price and charged another, or left a mess behind. We built
                Northwind to be the opposite of that.
              </p>
              <p>
                Every Northwind technician is background-checked, drug-tested, and trained
                on the brands in your home. We quote flat-rate before we start, protect
                your floors, and clean up like we were never there.
              </p>
              <p>
                From a furnace down on the coldest night to a panel upgrade for your new
                EV, we treat every job — big or small — like it's our own home.
              </p>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full ring-hairline px-4 py-2 text-sm text-ink-muted">
              <Users className="h-4 w-4 text-brand-400" /> {site.license} · Founded {site.founded} · Greater Portland
            </p>
          </Reveal>
        </Container>
      </Section>

      <div className="py-2"><Stats /></div>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title={<>The standards behind <span className="text-cool">every visit.</span></>}
          />
          <RevealStagger className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{v.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </RevealStagger>
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}
