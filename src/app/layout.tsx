import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WebX Lead-System für Elektro- & Photovoltaik-Betriebe",
  description:
    "Mehr qualifizierte Offertanfragen für Elektro- und Photovoltaik-Betriebe in der Deutschschweiz mit Google Ads, Landingpage, Tracking und Optimierung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="de-CH"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* TODO: Add GTM, GA4, Google Ads conversion tracking, and Meta Pixel after consent setup and final tracking IDs are available. */}
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
