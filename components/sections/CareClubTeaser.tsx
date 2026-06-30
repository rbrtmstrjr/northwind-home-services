import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const perks = [
  "2 seasonal HVAC tune-ups a year",
  "Annual plumbing & electrical safety check",
  "Waived $89 diagnostic fees",
  "15% off all repairs",
  "Priority, front-of-line scheduling",
  "2-year guarantee on repairs",
];

export function CareClubTeaser() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-12">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-600/20 blur-[100px]" />
              <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-ember-500/10 blur-[100px]" />
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full ring-hairline bg-bg/50 px-3 py-1 text-xs font-medium text-ember-300">
                  <Sparkles className="h-3.5 w-3.5" /> Northwind Care Club
                </span>
                <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">
                  Maintenance that <span className="text-gradient">pays for itself.</span>
                </h2>
                <p className="mt-4 max-w-md text-ink-muted">
                  For <span className="font-semibold text-ink">$19/month</span>, members
                  skip diagnostic fees, save 15% on every repair, and never wait in line.
                  One avoided breakdown covers the whole year.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button href="/care-club" size="lg">
                    See membership perks <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href="/contact" variant="outline" size="lg">Join today</Button>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-1">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-xl border border-line-soft bg-bg/40 px-4 py-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-positive/15 text-positive">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-ink">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
