import type { Metadata } from "next";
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
  title: "My Dentist | The Best Dental Clinic in Kochi for Advanced Oral Care",
  description: "Experience 5-star dental excellence in the heart of Ernakulam. Trusted by Oscar winners and global patients for painless, high-precision treatments. Dr. Anju Mohan - 10+ years experience. Best Dentist in Kochi near LFC Road.",
  keywords: ["best dentist kochi", "dental clinic ernakulam", "root canal treatment kochi", "dental implants kerala", "painless root canal kochi", "dental clinic near LFC Road", "my dentist kochi", "dr anju mohan dentist", "cosmetic dentist kerala", "smile makeover kochi"],
  openGraph: {
    title: "My Dentist | Expert Dental Care in Kochi",
    description: "Professional dental care with modern technology and personalized attention. Trusted by Oscar winners and global patients.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Dentist | Expert Dental Care in Kochi",
    description: "Professional dental care by the expert team at My Dentist, Kochi.",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "My Dentist",
  "description": "Professional dental clinic in Kochi providing expert care with modern technology. Located at LFC Road, Ernakulam.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Pottakuzhy Lane, LFC Rd",
    "addressLocality": "Kochi",
    "addressRegion": "Kerala",
    "postalCode": "682017",
    "addressCountry": "IN"
  },
  "priceRange": "$$",
  "telephone": "+91-90376-28770",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "34"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Resul Pookutty"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "reviewBody": "Both Dental and Facial cleaning made me feel refreshed and glowing. Excellent attention to detail."
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
