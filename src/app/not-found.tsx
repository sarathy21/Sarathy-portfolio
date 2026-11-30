import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";

export default function NotFound() {
  return (
    <main className="min-h-[78vh] pt-32 pb-24 bg-[#F7F4EF] flex items-center">
      <div className="editorial-container">
        <MetadataLabel accent className="mb-6">
          <span>404</span>
          <span className="text-[#DEDAD0]">/</span>
          <span className="text-[#57554E]">Page Not Found</span>
        </MetadataLabel>

        <EditorialRule className="mb-10" />

        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.025em] leading-[1.02] text-[#141413] max-w-3xl">
          This chapter hasn&apos;t been written yet.
        </h1>

        <p className="mt-6 max-w-[52ch] text-base md:text-lg text-[#57554E] leading-relaxed">
          The page you requested could not be found. Return to the main index or
          explore the documented projects.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141413] text-[#F7F4EF] text-sm font-medium hover:bg-[#D9533F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
