import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { type ReactNode } from "react";

import { Providers } from "./providers";
import "./globals.css";

// Self-hosted by Next at build time — replaces the Google Fonts <link> and its
// preconnects, so there is no render-blocking request and no layout shift.
// Variable font: leave `weight` unset so one file covers every weight (200–800).
// Listing weights here breaks the Turbopack production build.
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

// Monospace accent for the small uppercase section labels ("SERVICES", "THE PROBLEM").
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "Shift Core Tech · Enterprise AI Transformation",
  description:
    "We help businesses adopt artificial intelligence with measurable results, from strategy to deployment.",
  openGraph: { type: "website" },
  twitter: { card: "summary_large_image" },
  icons: { icon: [{ url: "/favicon.png", type: "image/png" }] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${ibmPlexMono.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
