import Image from "next/image";
import { Phone, Star, ShieldCheck, Clock, ArrowRight, Snowflake, Flame } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { img, images } from "@/lib/images";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      {/* Backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-40 mask-fade-b" />
        <div className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute -top-20 right-0 h-[26rem] w-[26rem] rounded-full bg-ember-500/10 blur-[120px]" />
      </div>

      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full ring-hairline bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-ink-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-positive" />
              Licensed & insured · {site.license} · Serving Greater Portland
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-balance text-[3.25rem] font-bold leading-[0.92] sm:text-7xl md:text-[5.25rem]">
              Comfort,
              <br />
              <span className="text-gradient">done right.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              Expert <span className="text-ink">HVAC, plumbing & electrical</span> for
              Portland homes — upfront flat-rate pricing, 24/7 emergency response, and a
              done-right guarantee on every job.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                Get a free quote <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={site.phoneHref} variant="outline" size="lg">
                <Phone className="h-4 w-4 text-brand-400" /> {site.phone}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-ember-400 text-ember-400" />
                  ))}
                </span>
                4.9 · 1,800+ reviews
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-brand-400" /> Same-day & 24/7 emergency
              </span>
            </div>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={0.15} className="relative">
          <div className="border-gradient relative aspect-[4/5] overflow-hidden rounded-[1.75rem] glow-brand sm:aspect-[5/5]">
            <Image
              src={img(images.heroHome, 1100)}
              alt="A warm, comfortable modern living room"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
          </div>

          {/* Floating stat card */}
          <div className="ring-hairline absolute -bottom-5 -left-4 animate-float rounded-2xl glass p-4 shadow-2xl sm:-left-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-2xl font-bold leading-none text-cool">{"< 60 min"}</p>
                <p className="mt-1 text-xs text-ink-muted">avg. emergency response</p>
              </div>
            </div>
          </div>

          {/* Hot/cold chip */}
          <div className="ring-hairline absolute -top-3 right-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium sm:right-8">
            <span className="inline-flex items-center gap-1 text-brand-300"><Snowflake className="h-3.5 w-3.5" /> Cooling</span>
            <span className="text-ink-faint">+</span>
            <span className="inline-flex items-center gap-1 text-ember-400"><Flame className="h-3.5 w-3.5" /> Heating</span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
