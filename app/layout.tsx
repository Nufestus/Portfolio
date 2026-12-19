import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JuliaBackground } from "@/components/julia-background";
import { PageMotion } from "@/components/page-motion";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000",
  ),
  title: {
    default: "Ahmed Ammisse — Full-Stack Software Engineer",
    template: "%s — Ahmed Ammisse",
  },
  description:
    "Full-stack software engineer and 1337 student in Morocco. Interfaces, APIs, databases, AI document pipelines, and the infrastructure that connects them.",
  openGraph: {
    title: "Ahmed Ammisse — Full-Stack Software Engineer",
    description:
      "AI and RAG document pipelines, full-stack applications, and systems projects. Based in Morocco.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <JuliaBackground />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <PageMotion />
      </body>
    </html>
  );
}
