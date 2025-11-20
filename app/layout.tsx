import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: "Axiom Pro - Real-time Token Dashboard",
  description:
    "Monitor new pairs, final stretch, and migrated tokens on the BNB chain with Axiom Pro's high-fidelity real-time interface.",
  keywords: ["crypto", "dashboard", "BNB", "tokens", "real-time", "trading"],
  robots: "index, follow",
  viewport: {
    width: "device-width",
    initialScale: 1,
    themeColor: "#050505",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} dark`}>{children}</body>
    </html>
  );
}
