import { Container } from "@/components/ui/Container";
import { RevealStagger, StaggerItem } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export function Stats() {
  return (
    <Container>
      <RevealStagger className="border-gradient grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line-soft lg:grid-cols-4">
        {site.stats.map((s) => (
          <StaggerItem key={s.label}>
            <div className="group h-full bg-surface px-6 py-9 text-center transition-colors hover:bg-surface-2">
              <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                <span className="text-gradient">{s.value}{s.suffix}</span>
              </p>
              <p className="mt-2.5 text-sm text-ink-muted">{s.label}</p>
            </div>
          </StaggerItem>
        ))}
      </RevealStagger>
    </Container>
  );
}
