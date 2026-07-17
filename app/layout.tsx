import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://nexaai.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NexaAI — Build Faster With AI-Powered Automation",
    template: "%s | NexaAI",
  },
  description:
    "NexaAI helps modern teams automate workflows, surface real-time insights, and ship faster with production-grade AI infrastructure.",
  keywords: [
    "AI automation",
    "workflow automation software",
    "AI SaaS platform",
    "business process automation",
    "NexaAI",
  ],
  authors: [{ name: "NexaAI" }],
  openGraph: {
    title: "NexaAI — Build Faster With AI-Powered Automation",
    description:
      "Automate workflows, unlock real-time analytics, and scale operations with NexaAI's AI-powered platform.",
    url: siteUrl,
    siteName: "NexaAI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexaAI — Build Faster With AI-Powered Automation",
    description:
      "Automate workflows, unlock real-time analytics, and scale operations with NexaAI's AI-powered platform.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-base-900 text-ink-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand-violet focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
