import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export function ServiceAreas() {
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            eyebrow="Where we work"
            title={<>Proudly serving <span className="text-cool">Greater Portland.</span></>}
            subtitle="Fast, local crews across the metro. Not sure if you're in range? Ask our assistant or give us a call — we'll confirm by ZIP."
          />
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2.5">
              {site.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink-muted transition-colors hover:border-brand-500/40 hover:text-ink"
                >
                  <MapPin className="h-3.5 w-3.5 text-brand-400" />
                  {area}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
