import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experiments & Exploration",
  description:
    "Explorations in multi-agent systems, AI workflows, cloud architecture, and automation experiments by Sarathy S.",
  openGraph: {
    title: "Experiments | Sarathy.me",
    description:
      "AI experiments, multi-agent systems, workflow automation, and future explorations.",
  },
};

export default function ExperimentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
