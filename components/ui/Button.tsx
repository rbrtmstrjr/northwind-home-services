import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ember" | "ghost" | "outline";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-brand-400 to-brand-600 text-white hover:from-brand-300 hover:to-brand-500 hover:-translate-y-0.5 glow-brand",
  ember:
    "bg-gradient-to-b from-ember-400 to-ember-600 text-[#1a1206] hover:-translate-y-0.5 glow-ember",
  outline:
    "ring-hairline text-ink hover:bg-surface-2 hover:-translate-y-0.5",
  ghost: "text-ink-muted hover:text-ink hover:bg-surface-2",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

type Props = {
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:");
    return (
      <Link href={href} className={classes} {...(external ? { target: href.startsWith("http") ? "_blank" : undefined } : {})}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
