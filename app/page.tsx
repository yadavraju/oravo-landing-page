import type { Metadata } from "next";
import HomeLanding from "@/components/home-landing";
import { LatestArticles } from "@/components/blog/LatestArticles";
import { HOME_FAQ_ITEMS, faqJsonLd } from "@/lib/faq";

// Title leads with the two head terms the homepage should rank for ("AI
// dictation", "voice typing app") plus the differentiator ("any accent"); it
// stays under ~60 characters so Google shows it whole. Search Console showed
// the homepage ranking only for the brand name before this.
const TITLE = "Oravo: AI Dictation & Voice Typing for Any App";
const DESCRIPTION =
  "Speak naturally, Oravo types it. AI voice dictation that actually works: speak into Gmail, Slack, Docs or any app and get perfect text, no editing required. Mac, Windows, Android.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://oravo.ai" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://oravo.ai",
    siteName: "Oravo",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

// Facts here match the pricing page and the visible homepage copy. No rating:
// Google only allows review markup backed by real, visible reviews.
const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://oravo.ai/#app",
  name: "Oravo",
  url: "https://oravo.ai",
  description:
    "AI dictation and voice typing app for non-native English speakers. Speak in your accent or native language and Oravo types polished, professional English into any app.",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Dictation software",
  operatingSystem: "macOS, Windows, Android",
  downloadUrl: "https://oravo.ai/download",
  image: "https://oravo.ai/og-image.png",
  publisher: { "@id": "https://oravo.ai/#organization" },
  inLanguage: "en",
  featureList: [
    "AI dictation in any app with a hotkey",
    "Accent-friendly speech recognition for non-native English speakers",
    "Speak 60+ languages, get polished English",
    "Handles Hinglish, Spanglish and other code-switched speech",
    "Removes filler words and fixes grammar automatically",
    "Context-aware tone for email, chat and docs",
    "Custom vocabulary, including on the free plan",
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Starter",
      price: "0",
      priceCurrency: "USD",
      description: "5,000 words of dictation free, no credit card.",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "9.99",
      priceCurrency: "USD",
      description: "Unlimited voice typing and translation.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "9.99",
        priceCurrency: "USD",
        billingDuration: "P1M",
        unitText: "MONTH",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(HOME_FAQ_ITEMS)) }}
      />
      <HomeLanding blogSection={<LatestArticles />} />
    </>
  );
}
