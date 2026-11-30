import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-space-grotesk", display: "swap" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://teardown.com.au"),
  title: { default: "Teardown — Australian digital experiences, torn down", template: "%s · Teardown" },
  description:
    "UX teardowns of everyday Australian digital jobs. One job, three brands, every stage scored, and a fix for every problem.",
  openGraph: { siteName: "Teardown", locale: "en_AU", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ededeb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 btn-ink px-4">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
