import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Tahir Brothers Estate & Builders | Lahore Union Green Specialist - Hafiz Ahmad Raza",
  description:
    "Official website of Tahir Brothers Estate & Builders. Lead consultant Hafiz Ahmad Raza specializing in Lahore Union Green residential & commercial plots, cash deals, flexible installment plans, and turnkey construction on Main College Road near NFC Society, Lahore.",
  keywords: [
    "Tahir Brothers Estate",
    "Tahir Brothers Builders",
    "Hafiz Ahmad Raza",
    "Lahore Union Green",
    "Lahore Union Green Plots",
    "Lahore Real Estate",
    "College Road Lahore Real Estate",
    "NFC Society Lahore",
    "Plot Installments Lahore",
  ],
  authors: [{ name: "Tahir Brothers Estate & Builders" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-emerald-600 selection:text-white">
        <Header />
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}
