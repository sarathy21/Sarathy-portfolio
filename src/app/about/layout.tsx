import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "01 Curiosity — My Story",
  description:
    "The personal story of Sarathy S — curiosity, learning, building, and experimenting with technology.",
  alternates: { canonical: "/about" },
  openGraph: {
    images: "/opengraph-image",
    title: "01 Curiosity — My Story | Sarathy.me",
    description:
      "The personal story of Sarathy S — curiosity, learning, building, and experimenting with technology.",
  },
  twitter: {
    card: "summary_large_image",
    title: "01 Curiosity — My Story | Sarathy.me",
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
