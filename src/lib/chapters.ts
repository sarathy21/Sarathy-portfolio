export interface RequestChapter {
  number: string;
  id: string;
  label: string;
  href: string;
  description: string;
}

export const REQUEST_CHAPTERS: RequestChapter[] = [
  {
    number: "01",
    id: "curiosity",
    label: "Curiosity",
    href: "/about",
    description: "Personal story & origin",
  },
  {
    number: "02",
    id: "build",
    label: "Build",
    href: "/projects",
    description: "Six case studies",
  },
  {
    number: "03",
    id: "lab",
    label: "Lab",
    href: "/lab",
    description: "Experiments & direction",
  },
  {
    number: "04",
    id: "stack",
    label: "Stack",
    href: "/stack",
    description: "Tools & capabilities",
  },
  {
    number: "05",
    id: "journey",
    label: "Journey",
    href: "/journey",
    description: "Education & timeline",
  },
  {
    number: "06",
    id: "response",
    label: "Response",
    href: "/contact",
    description: "Contact & links",
  },
];

/** Return 0-based active chapter index for a route, or -1 if unmapped. */
export function getChapterIndexForPath(pathname: string): number {
  const normalized =
    pathname === "/experiments" || pathname.startsWith("/experiments/")
      ? "/lab"
      : pathname === "/skills" || pathname.startsWith("/skills/")
      ? "/stack"
      : pathname;

  return REQUEST_CHAPTERS.findIndex(
    (chapter) =>
      normalized === chapter.href || normalized.startsWith(`${chapter.href}/`)
  );
}
