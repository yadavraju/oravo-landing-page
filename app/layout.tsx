import type React from "react";
import type { Metadata } from "next";
import { Hedvig_Letters_Serif, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ConsentBanner from "@/components/ConsentBanner";
import Trackers from "@/components/Trackers";
import DirectDownloadLinks from "@/components/DirectDownloadLinks";

/*
 * Type system, shared with the video-shala marketing site:
 * - Inter carries running text and UI.
 * - Plus Jakarta Sans carries subtitles, eyebrows and buttons (`font-display`).
 * - Hedvig Letters Serif carries headlines (`font-serif`).
 * All three are self-hosted through next/font, so there is no layout shift and
 * no request to Google Fonts at runtime.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  preload: true,
});

// Next has no metrics for this face, so name a close fallback ourselves:
// Georgia has a comparable x-height, which keeps the pre-swap reflow small.
const hedvigSerif = Hedvig_Letters_Serif({
  subsets: ["latin"],
  variable: "--font-hedvig-serif",
  weight: "400",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Oravo: AI Dictation & Voice Typing for Any App",
    template: "%s | Oravo",
  },
  description:
    "Speak naturally, Oravo types it. AI voice dictation that actually works: speak into Gmail, Slack, Docs or any app and get perfect text, no editing required. Mac, Windows, Android.",
  applicationName: "Oravo",
  authors: [{ name: "Oravo.ai Team", url: "https://oravo.ai" }],
  creator: "Oravo.ai",
  publisher: "Oravo.ai",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://oravo.ai"),
  // No sitewide canonical: Next copies layout metadata into every page that does
  // not set its own, so a canonical here pointed blog posts and other pages at
  // "/". Each page declares its own canonical. The old hreflang entries pointed
  // at /es, /fr and /de, which do not exist.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://oravo.ai",
    title: "Oravo: AI Dictation & Voice Typing for Any App",
    description:
      "Speak naturally, Oravo types it. AI voice dictation that actually works: speak into Gmail, Slack, Docs or any app and get perfect text, no editing required. Mac, Windows, Android.",
    siteName: "Oravo",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Oravo: AI Dictation & Voice Typing for Any App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oravo: AI Dictation & Voice Typing for Any App",
    description:
      "Speak naturally, Oravo types it. AI voice dictation that actually works: speak into Gmail, Slack, Docs or any app and get perfect text, no editing required. Mac, Windows, Android.",
    images: ["/og-image.png"],
    creator: "@oravoai",
    site: "@oravoai",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "icon",
        url: "/favicon.ico",
        sizes: "16x16 32x32",
      },
    ],
  },
  manifest: "/site.webmanifest",
  category: "technology",
  classification: "Productivity Software",
  referrer: "origin-when-cross-origin",
  verification: {
    other: {
      "msvalidate.01": "8513B5A094C6278F9C85CBB11656F3B9",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Sitewide structured data: only the entities that are true on every page.
  // The SoftwareApplication and FAQPage live on the homepage (app/page.tsx),
  // next to the visible FAQ they describe, so pages with their own FAQPage no
  // longer carry a second, conflicting one from here.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://oravo.ai/#organization",
        name: "Oravo",
        alternateName: ["Oravo.ai", "Oravo AI"],
        url: "https://oravo.ai",
        logo: {
          "@type": "ImageObject",
          url: "https://oravo.ai/icon-512.png",
          width: 512,
          height: 512,
        },
        description:
          "AI dictation and voice typing for non-native English speakers. Speak in your accent or native language and get polished English in any app.",
        foundingDate: "2024",
        slogan: "Speak naturally. Send polished English.",
        sameAs: [
          "https://twitter.com/oravoai",
          "https://linkedin.com/company/oravo-ai",
          "https://facebook.com/oravoai",
          "https://github.com/oravoai",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Support",
          email: "hi@oravo.ai",
          availableLanguage: ["English", "Spanish", "French", "German"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://oravo.ai/#website",
        url: "https://oravo.ai",
        name: "Oravo",
        alternateName: "Oravo.ai",
        description:
          "AI dictation and voice typing for non-native English speakers on Mac, Windows and Android.",
        publisher: {
          "@id": "https://oravo.ai/#organization",
        },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${hedvigSerif.variable} antialiased`}
    >
      <head>
        {/* Favicon - Explicit Links for Better Browser Support */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="icon" href="/icon-512.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />

        {/* Theme Color for Mobile Browser */}
        <meta name="theme-color" content="#F7F5F2" />
        <meta name="msapplication-TileColor" content="#3B4A5C" />

        {/* Apple Mobile Web App */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Oravo.ai" />

        {/* Machine-readable site summary for AI assistants */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM summary" />

        {/* Microsoft Application */}
        <meta name="application-name" content="Oravo.ai" />
        <meta name="msapplication-tooltip" content="AI Voice Dictation" />

        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Preload Critical Assets */}
        <link
          rel="preload"
          href="/mask-group-pattern.svg"
          as="image"
          type="image/svg+xml"
        />

        {/* Security Headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="SAMEORIGIN" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      </head>
      <body className="font-sans antialiased">
        <Trackers />
        <ConsentBanner />
        <DirectDownloadLinks />

        {children}
      </body>
    </html>
  );
}
