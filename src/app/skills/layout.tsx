import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills & Capabilities",
  description:
    "Technical skills and capabilities of Sarathy S — frontend, backend, cloud, AI, and development tools.",
  openGraph: {
    title: "Skills & Capabilities | Sarathy.me",
    description:
      "Frontend, backend, cloud, AI, and development tools — organized by experience level.",
  },
};

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
