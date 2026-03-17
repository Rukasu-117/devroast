import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Link from "next/link";

import { Badge, BadgeLabel, Button } from "@/components/ui";

import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "devroast",
  description: "Paste your code. Get roasted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.variable} font-sans`}>
        <header className="w-full border-b border-border-subtle bg-canvas">
          <div className="flex h-14 w-full items-center justify-between px-6 md:px-10">
            <Link
              className="flex items-center gap-2 font-mono text-lg text-text-primary"
              href="/"
            >
              <span className="text-accent-green">&gt;</span>
              <span>devroast</span>
            </Link>

            <div className="flex items-center gap-3">
              <Badge className="hidden md:inline-flex" variant="muted">
                <BadgeLabel>static preview</BadgeLabel>
              </Badge>
              <Button rounded="none" size="sm" variant="ghost">
                leaderboard
              </Button>
            </div>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}
