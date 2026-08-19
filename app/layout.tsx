import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans, Inter } from "next/font/google";
import "./globals.css";

/**
 * Three faces, each with one job: Instrument Sans for headings, Inter for
 * sentences and controls, Geist Mono for every numeral, metric and label.
 * All three are variable fonts, so the full weight range costs one file each.
 */
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Perch — privacy-first web analytics",
  description:
    "Every number that matters, on one screen. No cookies, so no banner. No 400 menus, so no learning curve. Add one line of script and start reading.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
