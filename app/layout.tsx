import type { Metadata } from "next";
import { Baloo_2, Inter } from "next/font/google";
import "./globals.css";

const display = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["600", "800"] });
const body = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kottu Express: Chop chop, it's on the way.",
  description: "Late-night kottu delivered hot from nearby street-food stalls.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
