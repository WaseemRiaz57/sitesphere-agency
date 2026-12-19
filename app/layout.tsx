import type { Metadata } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["italic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sitesphere.me"),
  title: "SiteSphere | Web design, SEO & UGC ads for local businesses in Pakistan",
  description:
    "SiteSphere is a web design and digital marketing agency for local businesses in Pakistan: custom websites, local SEO, Google Business Profile, UGC video ads and paid social campaigns.",
  keywords: [
    "web design for local businesses in Pakistan",
    "local SEO Pakistan",
    "Google Business Profile management Pakistan",
    "UGC video ads Pakistan",
    "paid social campaigns Pakistan",
    "website design and development Pakistan",
  ],
  alternates: { canonical: "/" },
  verification: { google: "EjveOj_uLWt5xcFbITc8QpjSJmjTNrLrwcSF1mZeoJw" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "SiteSphere | Web design, SEO & UGC ads for local businesses in Pakistan",
    description:
      "Custom websites, local SEO, UGC video ads and paid marketing for businesses in Pakistan that serve their neighbourhood.",
    url: "https://www.sitesphere.me",
    type: "website",
    siteName: "SiteSphere",
    images: [
      {
        url: "https://www.sitesphere.me/logo-mark.png",
        width: 1040,
        height: 225,
        alt: "SiteSphere",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SiteSphere | Web design, SEO & UGC ads for local businesses in Pakistan",
    description:
      "Custom websites, local SEO, UGC video ads and paid marketing for businesses in Pakistan that serve their neighbourhood.",
    images: ["https://www.sitesphere.me/logo-mark.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK" className={`${archivo.variable} ${newsreader.variable} scroll-smooth`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
