import type { Metadata } from "next";
import { Newsreader, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sans = Public_Sans({ subsets: ["latin"], variable: "--f-sans" });
const display = Newsreader({ subsets: ["latin"], variable: "--f-display" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--f-mono" });

export const metadata: Metadata = {
  title: { default: "Firmscope: the AI engine for B2B revenue teams", template: "%s | Firmscope" },
  description: "Firmscope AI analyzes accounts, predicts priority, recommends decisions and automates research for B2B revenue teams.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
