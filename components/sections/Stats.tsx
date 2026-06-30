import { Container } from "@/components/ui/Container";
import { RevealStagger, StaggerItem } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export function Stats() {
  return (
    <Container>
      <RevealStagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl ring-hairline bg-line lg:grid-cols-4">
        {site.stats.map((s) => (
          <StaggerItem key={s.label}>
            <div className="h-full bg-surface px-6 py-8 text-center">
              <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                <span className="text-ink">{s.value}</span>
                <span className="text-brand-400">{s.suffix}</span>
              </p>
              <p className="mt-2 text-sm text-ink-muted">{s.label}</p>
            </div>
          </StaggerItem>
        ))}
      </RevealStagger>
    </Container>
  );
}
