import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";

interface ImageGalleryProps {
  index?: string;
  note: string;
}

export function ImageGallery({
  index = "08",
  note,
}: ImageGalleryProps) {
  return (
    <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#DCDFEC]">
      <div className="request-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <MetadataLabel accent>
              <span>{index}</span>
              <span className="text-[#DCDFEC]">/</span>
              <span className="text-[#55597A]">Screenshots &amp; Visuals</span>
            </MetadataLabel>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="rounded-2xl border border-dashed border-[#DCDFEC] bg-[#F5F6FA] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <MetadataLabel>Interface Captures</MetadataLabel>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] text-[#55597A]">
                  Details Being Documented
                </span>
              </div>
              <p className="font-mono text-xs text-[#55597A] max-w-[58ch] leading-relaxed">
                {note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
