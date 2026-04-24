import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarathy S | Cloud & Fullstack Developer",
  description:
    "Portfolio of Sarathy S — Aspiring Cloud & Fullstack Developer specializing in AWS, React, Next.js, and AI Integration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="bg-white text-slate-900" suppressHydrationWarning>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
