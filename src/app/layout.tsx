import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { SiteFooter } from "@/components/ui/SiteFooter";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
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
    default: "Sarathy.me — Sarathy S",
    template: "%s | Sarathy.me",
  },
  description:
    "Personal digital identity of Sarathy S — exploring technology, building digital experiences, and experimenting with AI and automation.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sarathy.me",
    siteName: "Sarathy.me",
    title: "Sarathy.me — Sarathy S",
    description:
      "Curiosity started it. Technology became the journey. Exploring web development, cloud architecture, AI, and automation.",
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
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="bg-[#F7F4EF] text-[#141413] font-sans min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        <Navbar />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
