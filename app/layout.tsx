import type { Metadata } from "next";
import PreviewBranding from "@/components/PreviewBranding";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haven Realty | Homes in Warri, Effurun and Asaba",
  description:
    "Buy and rent duplexes, flats, bungalows and land in Warri, Effurun and Asaba. Prices in naira, book an inspection on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-navy">
        <PreviewBranding />
        {children}
      </body>
    </html>
  );
}
