import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Story",
  description:
    "The personal story of Sarathy S — curiosity, learning, building, and experimenting with technology.",
  openGraph: {
    title: "My Story | Sarathy.me",
    description:
      "The personal story of Sarathy S — curiosity, learning, building, and experimenting with technology.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
