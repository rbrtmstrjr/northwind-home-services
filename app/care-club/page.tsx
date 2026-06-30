import type { Metadata } from "next";
import { Check, X, Sparkles, ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealStagger, StaggerItem } from "@/components/ui/Reveal";
import { Faqs } from "@/components/sections/Faqs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Care Club Membership",
  description:
    "The Northwind Care Club: $19/month for seasonal tune-ups, waived diagnostic fees, 15% off repairs, priority scheduling, and a 2-year guarantee.",
};

const perks = [
  "2 seasonal HVAC tune-ups every year",
  "Annual plumbing & electrical safety inspection",
  "Waived $89 diagnostic fee on every service call",
  "15% off all repairs",
  "Priority, front-of-the-line scheduling",
  "No after-hours emergency dispatch fee",
  "2-year guarantee on repairs (vs. 1 year)",
  "Transferable if you sell your home",
];

const compare: { label: string; member: boolean; nonmember: boolean }[] = [
  { label: "Seasonal tune-ups included", member: true, nonmember: false },
  { label: "Diagnostic fee waived", member: true, nonmember: false },
  { label: "Repair discount", member: true, nonmember: false },
  { label: "Priority scheduling", member: true, nonmember: false },
  { label: "After-hours fee waived", member: true, nonmember: false },
  { label: "2-year repair guarantee", member: true, nonmember: false },
];

export default function CareClubPage() {
  return (
    <>
      <PageHero
        eyebrow="Northwind Care Club"
        title={<>Membership that <span className="text-gradient">pays for itself.</span></>}
        subtitle="One small monthly plan that keeps your home's systems healthy, skips the fees, and bumps you to the front of the line — all year long."
      />

      <Section className="pt-4">
        <Container className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Pricing card */}
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-surface p-8 glow-brand">
              <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-600/20 blur-3xl" />
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/15 px-3 py-1 text-xs font-medium text-brand-300">
                <Sparkles className="h-3.5 w-3.5" /> Most popular
              </span>
              <div className="mt-5 flex items-end gap-2">
                <span className="font-display text-5xl font-bold">$19</span>
                <span className="mb-1.5 text-ink-muted">/ month</span>
              </div>
              <p className="mt-1 text-sm text-ink-faint">or $199/year — cancel anytime</p>
              <div className="mt-6 flex flex-col gap-3">
                <Button href="/contact" size="lg">Join the Care Club <ArrowRight className="h-4 w-4" /></Button>
                <Button href={site.phoneHref} variant="outline" size="lg"><Phone className="h-4 w-4 text-brand-400" /> Ask a question</Button>
              </div>
              <p className="mt-5 text-center text-xs text-ink-faint">Members save an average of $300+ a year.</p>
            </div>
          </Reveal>

          {/* Perks */}
          <Reveal delay={0.08}>
            <h2 className="font-display text-2xl font-semibold">Everything included</h2>
            <RevealStagger className="mt-5 grid gap-3 sm:grid-cols-2">
              {perks.map((p) => (
                <StaggerItem key={p}>
                  <div className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-positive/15 text-positive">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-ink">{p}</span>
                  </div>
                </StaggerItem>
              ))}
            </RevealStagger>
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-3xl">
          <SectionHeading align="center" eyebrow="Member vs. non-member" title="The difference is obvious." className="mx-auto" />
          <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-line bg-surface-2 px-6 py-4 text-sm font-medium">
              <span className="text-ink-muted">Benefit</span>
              <span className="w-20 text-center text-brand-300">Member</span>
              <span className="w-20 text-center text-ink-faint">Standard</span>
            </div>
            {compare.map((row) => (
              <div key={row.label} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-line-soft px-6 py-4 text-sm last:border-0">
                <span className="text-ink">{row.label}</span>
                <span className="grid w-20 place-items-center">
                  <Check className="h-5 w-5 text-positive" />
                </span>
                <span className="grid w-20 place-items-center">
                  <X className="h-5 w-5 text-ink-faint" />
                </span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Faqs />
    </>
  );
}
