import { cn } from "@/lib/cn";

/**
 * CSS load-in reveal. Content is visible by default and animates in via a
 * fill-both keyframe, so it can NEVER get stuck hidden (no JS / IntersectionObserver
 * dependency). Reduced-motion is handled globally (animation shortcut to final state).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: As = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section";
}) {
  return (
    <As
      className={cn("reveal", className)}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </As>
  );
}

export function RevealStagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("reveal-stagger", className)}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return <div className={className}>{children}</div>;
}
