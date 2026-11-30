import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Seven detailed case studies by Sarathy S — PortfolioForge, OpenBot, Thirukkural AI, Job Portal, and more.",
  openGraph: {
    title: "Projects | Sarathy.me",
    description:
      "A curated index of systems, applications, and prototypes by Sarathy S.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
