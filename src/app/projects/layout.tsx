import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "02 Build — Projects",
  description:
    "Six detailed case studies by Sarathy S — PortfolioForge, OpenBot, Job Portal System, Thirukkural AI Chatbot, Billing Software, and LinkedIn Automation.",
  alternates: { canonical: "/projects" },
  openGraph: {
    images: "/opengraph-image",
    title: "02 Build — Projects | Sarathy.me",
    description:
      "Six detailed engineering case studies and system architectures by Sarathy S.",
  },
  twitter: {
    card: "summary_large_image",
    title: "02 Build — Projects | Sarathy.me",
    description:
      "Six detailed engineering case studies and system architectures by Sarathy S.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
