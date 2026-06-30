import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { RevealStagger, StaggerItem } from "@/components/ui/Reveal";
import { reviews } from "@/lib/reviews";

export function Testimonials() {
  return (
    <Section className="bg-surface/30">
      <Container>
        <SectionHeading
          eyebrow="Loved by Portland homeowners"
          title={<>Real homes. <span className="text-cool">Real relief.</span></>}
          subtitle="A 4.9-star average across 1,800+ reviews — here's what neighbors say after we leave."
        />
        <RevealStagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <StaggerItem key={r.name}>
              <figure className="surface-card surface-card-hover flex h-full flex-col rounded-2xl p-6">
                <Quote className="h-7 w-7 text-brand-500/40" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
                  “{r.quote}”
                </blockquote>
                <div className="mt-5 flex items-center justify-between border-t border-line-soft pt-4">
                  <figcaption>
                    <p className="text-sm font-semibold text-ink">{r.name}</p>
                    <p className="text-xs text-ink-faint">{r.location} · {r.service}</p>
                  </figcaption>
                  <div className="flex" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-ember-400 text-ember-400" />
                    ))}
                  </div>
                </div>
              </figure>
            </StaggerItem>
          ))}
        </RevealStagger>
      </Container>
    </Section>
  );
}
