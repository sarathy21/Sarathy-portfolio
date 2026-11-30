import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education & Journey",
  description:
    "Academic timeline and journey of Sarathy S — from school through postgraduate studies in Cloud Computing and AI.",
  openGraph: {
    title: "Education & Journey | Sarathy.me",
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
