import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";

interface ImageGalleryProps {
  index?: string;
  note: string;
  needed: string[];
}

export function ImageGallery({
  index = "11",
  note,
  needed,
}: ImageGalleryProps) {
  return (
    <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#DCDFEC]">
      <div className="request-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <MetadataLabel accent>
              <span>{index}</span>
              <span className="text-[#DCDFEC]">/</span>
              <span className="text-[#55597A]">Screenshots &amp; Evidence</span>
            </MetadataLabel>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="rounded-2xl border border-dashed border-[#DCDFEC] bg-[#F5F6FA] p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <MetadataLabel>Visual Evidence Slot</MetadataLabel>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#DCDFEC] text-[#55597A]">
                  Screenshots Needed
                </span>
              </div>
              <p className="text-sm text-[#3A3F60] max-w-[60ch] leading-relaxed">
                {note}
              </p>
              <div className="pt-2 border-t border-[#DCDFEC]">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-2">
                  Required Captures
                </div>
                <ul className="space-y-1.5">
                  {needed.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-xs text-[#0E1330] flex items-center gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#3B3BFF]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
