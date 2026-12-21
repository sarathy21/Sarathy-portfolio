import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "03 Lab — Experiments",
  description:
    "Explorations in multi-agent systems, AI workflows, cloud architecture, and automation experiments by Sarathy S.",
  alternates: { canonical: "/experiments" },
  openGraph: {
    images: "/opengraph-image",
    title: "03 Lab — Experiments | Sarathy.me",
    description:
      "AI experiments, multi-agent systems, workflow automation, and future explorations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "03 Lab — Experiments | Sarathy.me",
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
