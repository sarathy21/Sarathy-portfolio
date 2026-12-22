import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "02 My Works",
  description:
    "Six projects by Sarathy S — PortfolioForge, GSM Mohan Store, OpenBot, Job Portal System, Billing Software, and LinkedIn Automation.",
  alternates: { canonical: "/projects" },
  openGraph: {
    images: "/opengraph-image",
    title: "02 My Works | Sarathy.me",
    description:
      "Six projects, case studies and system architectures by Sarathy S.",
  },
  twitter: {
    card: "summary_large_image",
    title: "02 My Works | Sarathy.me",
    description:
      "Six projects, case studies and system architectures by Sarathy S.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
