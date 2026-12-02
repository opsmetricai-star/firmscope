import type { Metadata } from "next";
import { Newsreader, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sans = Public_Sans({ subsets: ["latin"], variable: "--f-sans" });
const display = Newsreader({ subsets: ["latin"], variable: "--f-display" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--f-mono" });

export const metadata: Metadata = {
  title: { default: "Firmscope — the AI platform for go-to-market teams", template: "%s · Firmscope" },
  description: "Keep accounts, contacts and sources in one place, fill the gaps, and brief your team with AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
