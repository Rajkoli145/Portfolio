import { allChapters } from "content-collections";

export type HandbookId = "startup-research" | "software-engineering" | "terminal-bench";
export type Chapter = (typeof allChapters)[number];

export const handbooks = [
  {
    id: "terminal-bench",
    title: "Learning Terminal-Bench",
    description: "My learning journal on task authoring, agent evaluation, trials, verification, and real benchmark case studies.",
  },
  {
    id: "software-engineering",
    title: "Software Engineering & Product Development",
    description: "A practical guide to turning software ideas into real products, covering problem discovery, requirements, architecture, implementation, testing, and deployment.",
  },
  {
    id: "startup-research",
    title: "Startup Research",
    description: "A comprehensive system for finding, evaluating, and validating startup opportunities before spending months building.",
  },
] as const satisfies ReadonlyArray<{
  id: HandbookId;
  title: string;
  description: string;
}>;

export function chapterSlug(chapter: Chapter): string {
  return chapter._meta.path.replace(/\.(md|mdx)$/, "");
}

export function chapterHref(chapter: Chapter): string {
  return `/book/${chapterSlug(chapter)}`;
}

export function getChapters(handbook: HandbookId): Chapter[] {
  return allChapters
    .filter((chapter) => handbook === "startup-research"
      ? !chapter._meta.path.includes("/")
      : chapter._meta.path.startsWith(`${handbook}/`))
    .sort((a, b) => {
      const number = (chapter: Chapter) =>
        Number.parseInt(chapterSlug(chapter).split("/").pop() ?? "", 10);
      return number(a) - number(b);
    });
}
