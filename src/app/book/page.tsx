import type { Metadata } from "next";
import BlurFade from "@/components/magicui/blur-fade";
import { HandbookCard } from "@/components/handbook/handbook-card";
import { handbooks } from "@/lib/handbooks";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Learning Library",
  description: "Guides and learning notes on startup research, software engineering, product development, and Terminal-Bench evaluation.",
};

export default function BookPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 pb-24 sm:py-24 px-6">
      <section id="books">
        <BlurFade delay={0.04}>
          <div className="flex flex-col gap-3 mb-12 items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-muted text-muted-foreground text-xs font-medium">
              <BookOpen className="size-3.5" aria-hidden="true" />
              <span>Research & Engineering</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Learning Library</h1>
            <p className="text-lg text-muted-foreground max-w-[620px]">Guides, project notes, and lessons from learning software engineering, startup research, and AI agent evaluation.</p>
          </div>
        </BlurFade>
        <div className="flex flex-col gap-12">
          {handbooks.map((handbook) => <HandbookCard key={handbook.id} handbook={handbook} />)}
        </div>
      </section>
    </div>
  );
}
