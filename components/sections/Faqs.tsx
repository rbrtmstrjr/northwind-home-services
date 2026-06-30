"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { faqs as defaultFaqs, type Faq } from "@/lib/faqs";
import { cn } from "@/lib/cn";

export function Faqs({ items = defaultFaqs }: { items?: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq">
      <Container className="max-w-3xl">
        <SectionHeading
          align="center"
          eyebrow="Good questions"
          title="Answers, upfront."
          className="mx-auto"
        />
        <div className="mt-10 divide-y divide-line-soft overflow-hidden rounded-2xl border border-line bg-surface">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-medium text-ink">{f.q}</span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-brand-400 transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-ink-muted">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
