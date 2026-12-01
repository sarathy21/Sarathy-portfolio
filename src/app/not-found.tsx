import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";

export default function NotFound() {
  return (
    <main className="min-h-[78vh] pt-32 pb-24 bg-[#F5F6FA] flex items-center">
      <div className="request-container">
        <div className="inline-flex items-center gap-2.5 rounded-xl bg-[#D6F25B] border border-[#0E1330] px-3.5 py-1.5 mb-6">
          <span className="font-mono text-xs font-bold text-[#0E1330]">
            404 NOT FOUND
          </span>
        </div>

        <MetadataLabel accent className="mb-6 block">
          <span>Route Error</span>
          <span className="text-[#DCDFEC]">/</span>
          <span className="text-[#55597A]">Resource Unmapped</span>
        </MetadataLabel>

        <EditorialRule className="mb-10" />

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.04] text-[#0E1330] max-w-3xl">
          This route does not exist in{" "}
          <span className="font-serif italic font-normal text-[#3B3BFF]">
            the request.
          </span>
        </h1>

        <p className="mt-6 max-w-[52ch] text-base md:text-lg text-[#3A3F60] leading-relaxed">
          The requested path could not be resolved. Return to the main journey
          or browse the seven documented project case studies.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-[#3B3BFF] text-[#FFFFFF] text-sm font-medium hover:bg-[#0E1330] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-full px-6 py-3.5 bg-[#FFFFFF] border border-[#DCDFEC] text-sm font-medium text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors"
          >
            Browse 02 Build
          </Link>
        </div>
      </div>
    </main>
  );
}
