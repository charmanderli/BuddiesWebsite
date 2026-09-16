import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import "./globals.css";

const nunito = Nunito({ variable: "--font-body", subsets: ["latin"] });
const quicksand = Quicksand({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pill Buddies — A kinder way to remember your medication",
  description: "Warm, encouraging medication reminders that celebrate you when you remember.",
  other: { "codex-preview": "development" },
  icons: { icon: "/pill-buddies-icon.svg", shortcut: "/pill-buddies-icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${nunito.variable} ${quicksand.variable}`}>{children}</body></html>;
}
