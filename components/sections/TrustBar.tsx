import { Container } from "@/components/ui/Container";

const brands = ["Carrier", "Trane", "Lennox", "Rheem", "Goodman", "Bosch"];

export function TrustBar() {
  return (
    <div className="border-y border-line-soft bg-surface/40">
      <Container className="flex flex-col items-center gap-6 py-7 sm:flex-row sm:justify-between">
        <p className="text-xs font-medium uppercase tracking-widest text-ink-faint">
          Factory-trained on every major brand
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {brands.map((b) => (
            <span
              key={b}
              className="font-display text-lg font-semibold text-ink-muted/70 transition-colors hover:text-ink"
            >
              {b}
            </span>
          ))}
        </div>
      </Container>
    </div>
  );
}
