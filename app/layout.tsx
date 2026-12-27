import type { Metadata, Viewport } from "next";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "@fontsource/geist-mono/600.css";
import "@fontsource/geist-mono/700.css";
import { PortfolioProvider } from "@/components/providers/PortfolioProvider";
import { AuroraBubbles } from "@/components/ui/AuroraBubbles";
import { SoniBot } from "@/components/ui/SoniBot";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soniya J — AI, WebXR & Signal Processing Engineer",
  description:
    "Portfolio of Soniya J (ECE '27). Designing and engineering intelligent systems across Carnatic audio DSP, WebXR, computer vision, and edge hardware.",
  keywords: [
    "Soniya J",
    "soniya-a",
    "AI Engineer",
    "WebXR",
    "Audio DSP",
    "RaghaBodha",
    "YATRA AI",
    "AI Coder Analyzer",
    "Smart Rider",
  ],
  authors: [{ name: "Soniya J", url: "https://github.com/soniya-a" }],
  creator: "Soniya J",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Soniya J — AI, WebXR & Signal Processing Engineer",
    description:
      "Designing intelligent systems across Carnatic audio DSP, WebXR, computer vision, and edge hardware.",
    siteName: "Soniya J",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soniya J — AI, WebXR & Signal Processing Engineer",
    description:
      "Designing intelligent systems across Carnatic audio DSP, WebXR, computer vision, and edge hardware.",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="midnight-gallery" suppressHydrationWarning>
      <body className="relative min-h-screen bg-paper text-ink font-sans text-base antialiased">
        <PortfolioProvider>
          <AuroraBubbles />
          <div className="relative z-10">{children}</div>
          <SoniBot />
        </PortfolioProvider>
      </body>
    </html>
  );
}
