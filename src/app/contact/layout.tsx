import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sarathy S — open to collaborations, conversations, and opportunities.",
  openGraph: {
    title: "Contact | Sarathy.me",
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
