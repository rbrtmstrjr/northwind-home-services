import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { img } from "@/lib/images";
import { cn } from "@/lib/cn";

export function ServiceCard({ service, className }: { service: Service; className?: string }) {
  const Icon = service.icon;
  const accent = service.accent === "ember" ? "text-ember-400" : "text-brand-300";
  const accentBg = service.accent === "ember" ? "bg-ember-500/15" : "bg-brand-500/15";
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-2xl ring-hairline transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_30px_70px_-30px_rgba(76,131,255,0.5)]",
        className,
      )}
    >
      <Image
        src={img(service.image, 1000)}
        alt={service.name}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/10" />

      <div className="relative p-6">
        <span className={cn("inline-grid h-11 w-11 place-items-center rounded-xl", accentBg, accent)}>
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">{service.name}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">{service.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
          Explore {service.tag}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
