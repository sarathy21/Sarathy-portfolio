import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "02 Build — Projects",
  description:
    "Seven detailed case studies by Sarathy S — PortfolioForge, OpenBot, Personal AI Course, Job Portal, Thirukkural AI, Billing Software, and LinkedIn Automation.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "02 Build — Projects | Sarathy.me",
    description:
      "Seven detailed case studies and conceptual system designs by Sarathy S.",
  },
  twitter: {
    card: "summary_large_image",
    title: "02 Build — Projects | Sarathy.me",
    description:
      "Seven detailed case studies and conceptual system designs by Sarathy S.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
