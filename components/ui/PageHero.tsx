import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./Section";

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 sm:pt-36 sm:pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[120px]" />
      </div>
      <Container>
        <Reveal>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-bold sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
              {subtitle}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
