import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight, Phone, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Faqs } from "@/components/sections/Faqs";
import { services, getService } from "@/lib/services";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return { title: "Service not found" };
  return { title: `${s.name} in Portland`, description: s.summary };
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const accent = service.accent === "ember" ? "text-ember-400" : "text-brand-300";
  const accentBg = service.accent === "ember" ? "bg-ember-500/15" : "bg-brand-500/15";
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-12 sm:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid opacity-25 mask-fade-b" />
          <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-brand-600/15 blur-[120px]" />
        </div>
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Link href="/services" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink">
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
            <span className={cn("mt-6 inline-grid h-12 w-12 place-items-center rounded-xl", accentBg, accent)}>
              <Icon className="h-6 w-6" />
            </span>
            <h1 className="mt-5 text-balance text-4xl font-bold sm:text-5xl">{service.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">Get a free quote <ArrowRight className="h-4 w-4" /></Button>
              <Button href={site.phoneHref} variant="outline" size="lg"><Phone className="h-4 w-4 text-brand-400" /> {site.phone}</Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl ring-hairline glow-brand">
              <Image src={img(service.image, 1100)} alt={service.name} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 to-transparent" />
            </div>
          </Reveal>
        </Container>
      </section>

      <Section className="pt-6">
        <Container>
          <div className="rounded-3xl border border-line bg-surface p-8 sm:p-10">
            <h2 className="font-display text-2xl font-semibold">What we handle</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {service.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5 rounded-xl border border-line-soft bg-bg/40 px-4 py-3 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-positive" /> {it}
                </li>
              ))}
            </ul>
            {service.note && <p className="mt-6 text-sm text-ink-faint">{service.note}</p>}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["Upfront flat-rate", "You approve the price before any work begins."],
              ["Licensed & insured", `${site.license} · background-checked techs.`],
              ["Done-Right Promise", "Backed by our workmanship guarantee."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-display text-base font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-ink-muted">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Faqs />

      <Section className="pt-0">
        <Container>
          <h2 className="font-display text-2xl font-semibold">Other services</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((o) => {
              const OIcon = o.icon;
              return (
                <Link key={o.slug} href={`/services/${o.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand-500/40">
                  <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", o.accent === "ember" ? "bg-ember-500/15 text-ember-400" : "bg-brand-500/15 text-brand-300")}>
                    <OIcon className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold">{o.name}</h3>
                    <p className="text-sm text-ink-muted">{o.summary}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-ink-faint transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
