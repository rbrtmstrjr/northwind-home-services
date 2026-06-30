import { CalendarCheck, Truck, ReceiptText, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { RevealStagger, StaggerItem } from "@/components/ui/Reveal";

const steps = [
  { icon: CalendarCheck, title: "Tell us what's wrong", body: "Book online, call, or chat. Describe the issue and pick a time that works." },
  { icon: Truck, title: "We arrive on time", body: "A 2-hour window and a text when your background-checked tech is on the way." },
  { icon: ReceiptText, title: "Approve flat-rate pricing", body: "You see the price before any work begins. No hourly surprises, ever." },
  { icon: BadgeCheck, title: "Done right, guaranteed", body: "Clean, code-compliant work backed by our Done-Right Promise." },
];

export function Process() {
  return (
    <Section className="bg-surface/30">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title={<>Simple, transparent, <span className="text-cool">no surprises.</span></>}
          subtitle="From first call to final handshake, you always know what's happening and what it costs."
        />
        <RevealStagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <StaggerItem key={s.title}>
              <div className="group relative h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand-500/40">
                <span className="font-display text-sm font-semibold text-brand-400">
                  0{i + 1}
                </span>
                <span className="mt-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-500/10 text-brand-300 transition-colors group-hover:bg-brand-500/20">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
              </div>
            </StaggerItem>
          ))}
        </RevealStagger>
      </Container>
    </Section>
  );
}
