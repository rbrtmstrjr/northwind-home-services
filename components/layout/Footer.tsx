import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="border-t border-line-soft bg-surface/40">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            Expert HVAC, plumbing, and electrical for Greater Portland homes.
            Upfront pricing, 24/7 emergency response, done right.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full ring-hairline px-3 py-1.5 text-xs text-ink-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-positive" />
            Licensed · Bonded · Insured · {site.license}
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-ink-muted hover:text-ink">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="text-ink-muted hover:text-ink">About us</Link></li>
            <li><Link href="/care-club" className="text-ink-muted hover:text-ink">Care Club</Link></li>
            <li><Link href="/contact" className="text-ink-muted hover:text-ink">Book a service</Link></li>
            <li><Link href="/contact" className="text-ink-muted hover:text-ink">Get a quote</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2.5 hover:text-ink">
                <Phone className="h-4 w-4 text-brand-400" /> {site.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-brand-400" /> {site.email}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> {site.address}
            </li>
            <li className="inline-flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-brand-400" /> {site.hours}
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line-soft">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-faint sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>
            A demo build · Portfolio project ·{" "}
            <span className="text-ink-muted">Made with Next.js + Tailwind</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
