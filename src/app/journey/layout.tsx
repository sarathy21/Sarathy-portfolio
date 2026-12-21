import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "05 Journey — Education & Timeline",
  description:
    "Academic timeline and journey of Sarathy S — from school through postgraduate studies in Cloud Computing and AI.",
  alternates: { canonical: "/journey" },
  openGraph: {
    images: "/opengraph-image",
    title: "05 Journey — Education & Timeline | Sarathy.me",
    description:
      "Academic foundations, milestones, and progression from school to MCA.",
  },
  twitter: {
    card: "summary_large_image",
    title: "05 Journey — Education & Timeline | Sarathy.me",
    description:
      "Academic foundations, milestones, and progression from school to MCA.",
  },
};

export default function JourneyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
