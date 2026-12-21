import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "04 Stack — Technologies I've Worked With",
  description:
    "A collection of technologies, platforms, and tools Sarathy S has explored and worked with across projects, experiments, and development workflows.",
  alternates: { canonical: "/stack" },
  openGraph: {
    images: "/opengraph-image",
    title: "04 Stack — Technologies I've Worked With | Sarathy.me",
    description:
      "A collection of technologies, platforms, and tools explored across projects, experiments, and workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "04 Stack — Technologies I've Worked With | Sarathy.me",
    description:
      "A collection of technologies, platforms, and tools explored across projects, experiments, and workflows.",
  },
};

export default function StackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
