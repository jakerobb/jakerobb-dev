import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Shell from "@/components/layout/shell";
import Sidebar from "@/components/ui/server/sidebar";
import BetaVersion from "@/components/ui/client/beta-version";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jake Robb",
  description: "Jake Robb's personal website: cars, networking, software and a blog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Shell sidebar={<Sidebar/>}>{children}</Shell>
        <BetaVersion/>
      </body>
    </html>
  );
}
