import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { TalkModal } from "@/components/ui/TalkModal";
import { RequestProgress } from "@/components/ui/RequestProgress";
import { SiteFooter } from "@/components/ui/SiteFooter";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sarathy.me"),
  title: {
    default: "Sarathy.me — The Request",
    template: "%s | Sarathy.me",
  },
  description:
    "Curiosity started it. Technology became the journey. Personal digital experience of Sarathy S — Curiosity, My Works, Lab, Stack, Journey, Response.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sarathy.me",
    siteName: "Sarathy.me",
    title: "Sarathy.me — Sarathy S",
    description:
      "Curiosity started it. Technology became the journey. Exploring web development, cloud technologies, AI-powered systems, and intelligent automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarathy.me — Sarathy S",
    description:
      "Curiosity started it. Technology became the journey. Exploring web development, cloud technologies, AI-powered systems, and intelligent automation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="bg-[#F5F6FA] text-[#0E1330] font-sans min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        <Navbar />
        <TalkModal />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <RequestProgress />
      </body>
    </html>
  );
}
