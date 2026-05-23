import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import PreloaderAndCursor from "@/components/PreloaderAndCursor";
import BrandHeader from "@/components/BrandHeader";

export const metadata: Metadata = {
  title: "Reiz Media | Elite Done-For-You Personal Branding Agency",
  description: "A premium, done-for-you Personal Branding Agency based in Salem. We make your business impossible to ignore. We transform professionals, founders, and industry leaders into absolute authorities.",
  keywords: ["personal branding", "virality engineering", "content strategy", "Reiz Media", "Salem branding agency"],
  authors: [{ name: "Riya Upreti" }, { name: "Vibhav Raj" }],
  openGraph: {
    title: "Reiz Media | Elite Done-For-You Personal Branding Agency",
    description: "We make your business impossible to ignore. Salem's premium personal branding experts.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Basic&family=TASA+Explorer:wght@400..800&family=Instrument+Serif:ital,wght@0,400;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full bg-primary-bg text-dark-charcoal font-basic selection:bg-accent-clay selection:text-dark-charcoal overflow-x-hidden">
        <SmoothScroll>
          <PreloaderAndCursor />
          <BrandHeader />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

