import Script from "next/script";
import { PageTransition } from "@/components/ui/PageTransition";
import { HeroScene } from "@/components/home/HeroScene";
import { WhatIDoSection } from "@/components/home/WhatIDoSection";
import { CuriosityChapter } from "@/components/home/CuriosityChapter";
import { BuildChapter } from "@/components/home/BuildChapter";
import { LabChapter } from "@/components/home/LabChapter";
import { StackChapter } from "@/components/home/StackChapter";
import { JourneyChapter } from "@/components/home/JourneyChapter";
import { ResponseChapter } from "@/components/home/ResponseChapter";

export default function HomePage() {
  return (
    <PageTransition>
      <main>
        <HeroScene />
        <WhatIDoSection />
        <CuriosityChapter />
        <BuildChapter />
        <LabChapter />
        <StackChapter />
        <JourneyChapter />
        <ResponseChapter />
      </main>
      <Script src="/sarathy-journey.js" data-mode="full" strategy="afterInteractive" />
    </PageTransition>
  );
}
