import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "03 Lab — The Lab",
  description:
    "Ideas explored, systems tested, and technologies in motion — multi-agent systems, RAG research, workflow automation, local LLM exploration, and infrastructure.",
  alternates: { canonical: "/lab" },
  openGraph: {
    images: "/opengraph-image",
    title: "03 Lab — The Lab | Sarathy.me",
    description:
      "Ideas explored. Systems tested. Technologies in motion.",
  },
  twitter: {
    card: "summary_large_image",
    title: "03 Lab — The Lab | Sarathy.me",
    description:
      "Ideas explored. Systems tested. Technologies in motion.",
  },
};

export default function LabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
