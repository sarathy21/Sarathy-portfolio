import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "04 Stack — Skills & Capabilities",
  description:
    "Technical skills and capabilities of Sarathy S — frontend, backend, cloud, AI, and development tools.",
  alternates: { canonical: "/skills" },
  openGraph: {
    images: "/opengraph-image",
    title: "04 Stack — Skills & Capabilities | Sarathy.me",
    description:
      "Frontend, backend, cloud, AI, and development tools — organized by practical experience and exploration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "04 Stack — Skills & Capabilities | Sarathy.me",
    description:
      "Frontend, backend, cloud, AI, and development tools — organized by practical experience and exploration.",
  },
};

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
