import { PageTransition } from "@/components/ui/PageTransition";
import { HeroScene } from "@/components/home/HeroScene";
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
        <CuriosityChapter />
        <BuildChapter />
        <LabChapter />
        <StackChapter />
        <JourneyChapter />
        <ResponseChapter />
      </main>
    </PageTransition>
  );
}
