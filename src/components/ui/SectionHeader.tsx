import { MetadataLabel } from "./MetadataLabel";
import { EditorialRule } from "./EditorialRule";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/** Asymmetric editorial section header with chapter index and serif title. */
export function SectionHeader({
  index,
  label,
  title,
  subtitle,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <EditorialRule className="mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-baseline">
        <Reveal className="lg:col-span-4">
          <MetadataLabel accent>
            <span>{index}</span>
            <span className="text-[#DEDAD0]">/</span>
            <span className="text-[#57554E]">{label}</span>
          </MetadataLabel>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-8">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 max-w-[60ch] text-base md:text-lg text-[#57554E] leading-relaxed">
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
    </div>
  );
}
