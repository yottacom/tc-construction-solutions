import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "TC Construction Solutions LLC | San Antonio's Trusted Builder",
    template: "%s | TC Construction Solutions LLC",
  },
  description: "Premium residential and commercial construction services in San Antonio, Texas. From home improvements to complete renovations, TC Construction Solutions delivers quality craftsmanship with a personal touch.",
  keywords: ["construction", "San Antonio", "Texas", "home improvement", "renovation", "remodeling", "contractor", "builder"],
  authors: [{ name: "TC Construction Solutions LLC" }],
  creator: "TC Construction Solutions LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tcconstructionsolutions.com",
    siteName: "TC Construction Solutions LLC",
    title: "TC Construction Solutions LLC | San Antonio's Trusted Builder",
    description: "Premium residential and commercial construction services in San Antonio, Texas.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Construction Solutions - Building Dreams in San Antonio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TC Construction Solutions LLC | San Antonio's Trusted Builder",
    description: "Premium residential and commercial construction services in San Antonio, Texas.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
