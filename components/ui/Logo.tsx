import Link from "next/link";
import { Compass } from "lucide-react";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Northwind Home Services — home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-lg shadow-brand-600/30 transition-transform duration-300 group-hover:rotate-[-8deg]">
        <Compass className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-ink">
        Northwind
      </span>
    </Link>
  );
}
