import "./globals.css";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/data/site";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: `${site.name} | ${site.roleLong}`,
  description: `Portfolio of ${site.name} — ${site.roleLong.toLowerCase()} focused on clean data, clear dashboards, and reports people actually trust.`,
};

import ScrollProgress from "@/components/ScrollProgress";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-ink text-fg font-body antialiased selection:bg-accent selection:text-ink">
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
