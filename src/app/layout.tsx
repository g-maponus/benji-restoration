import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { business } from "@/lib/business";
import "./globals.css";

const description =
  "Historic restoration, additions and remodels by Ian Maclean in McKinney, Texas. See real before and after photos of completed projects.";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: "Benji Restoration | Historic Restoration, Additions & Remodels in McKinney, TX",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: business.name,
    title: "Benji Restoration | McKinney, Texas",
    description,
    images: [{ url: "/hero.jpg", width: 1600, height: 1200, alt: "A restored historic house in McKinney, Texas" }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: business.name,
  founder: business.owner,
  url: business.url,
  telephone: "+1-214-620-1927",
  email: business.email,
  image: `${business.url}/hero.jpg`,
  address: { "@type": "PostalAddress", addressLocality: business.city, addressRegion: business.region, addressCountry: "US" },
  areaServed: "McKinney, Texas and surrounding areas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
      </body>
    </html>
  );
}
