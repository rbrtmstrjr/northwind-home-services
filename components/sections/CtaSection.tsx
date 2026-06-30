import Image from "next/image";
import { Phone, ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { img, images } from "@/lib/images";
import { site } from "@/lib/site";

export function CtaSection() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line">
            <Image
              src={img(images.homeNight, 1600)}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/90 to-bg/60" />
            <div className="absolute inset-0 bg-grid opacity-30" />

            <div className="relative px-6 py-14 sm:px-12 sm:py-20">
              <h2 className="max-w-2xl text-balance text-3xl font-semibold sm:text-5xl">
                Your home deserves to{" "}
                <span className="text-gradient">just work.</span>
              </h2>
              <p className="mt-4 max-w-lg text-lg text-ink-muted">
                Book in 60 seconds or call now — same-day appointments and 24/7
                emergency crews across Greater Portland.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  Get a free quote <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href={site.phoneHref} variant="ember" size="lg">
                  <Phone className="h-4 w-4" /> {site.phone}
                </Button>
              </div>
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-ink-faint">
                <MessageCircle className="h-4 w-4 text-brand-400" />
                Have a quick question? Chat with our assistant, bottom-right — 24/7.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
