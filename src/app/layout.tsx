import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Osteria Milano — Authentic Italian Fine Dining in DIFC Dubai",
  description:
    "Experience authentic Italian fine dining in the heart of DIFC Dubai. Handcrafted pasta, curated wines, and the warmth of Milan — brought to you by Osteria Milano.",
  keywords: [
    "Italian restaurant Dubai",
    "fine dining DIFC",
    "Osteria Milano",
    "Italian food Dubai",
    "pasta Dubai",
    "DIFC restaurant",
  ],
  openGraph: {
    title: "Osteria Milano — Authentic Italian Fine Dining in DIFC Dubai",
    description:
      "Experience authentic Italian fine dining in the heart of DIFC Dubai.",
    type: "website",
    locale: "en_AE",
    images: [
      {
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Osteria Milano — Italian Fine Dining DIFC Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Osteria Milano — Authentic Italian Fine Dining in DIFC Dubai",
    description:
      "Experience authentic Italian fine dining in the heart of DIFC Dubai.",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Osteria Milano",
              description:
                "Authentic Italian fine dining restaurant in DIFC Dubai",
              url: "https://osteria-milano.vercel.app",
              telephone: "+971585324519",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Gate Avenue, DIFC",
                addressLocality: "Dubai",
                addressCountry: "AE",
              },
              servesCuisine: "Italian",
              priceRange: "AED 200-500",
              image:
                "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
              openingHours: ["Mo-Su 12:00-23:30"],
            }),
          }}
        />
        {/* GA4 */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-PLACEHOLDER');`,
          }}
        />
      </head>
      <body className="bg-charcoal text-cream font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
