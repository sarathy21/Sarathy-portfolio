import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "06 Response — Contact",
  description:
    "Get in touch with Sarathy S — open to collaborations, conversations, and opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    images: "/opengraph-image",
    title: "06 Response — Contact | Sarathy.me",
    description:
      "Reach out for collaborations, engineering conversations, and new opportunities.",
  },
  twitter: {
    card: "summary_large_image",
    title: "06 Response — Contact | Sarathy.me",
    description:
      "Reach out for collaborations, engineering conversations, and new opportunities.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
