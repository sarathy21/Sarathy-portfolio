import { cn } from "@/lib/utils";

interface MetadataLabelProps {
  children: React.ReactNode;
  accent?: boolean;
  className?: string;
}

/** Monospace editorial metadata label for section indices, dates, and tags. */
export function MetadataLabel({
  children,
  accent = false,
  className,
}: MetadataLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] leading-none",
        accent ? "text-[#D9533F]" : "text-[#8C8980]",
        className
      )}
    >
      {children}
    </span>
  );
}
