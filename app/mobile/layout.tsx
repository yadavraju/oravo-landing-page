import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Oravo Mobile — Voice to Text App for Android" },
  description:
    "Voice to text for your phone: speak naturally and Oravo types ready-to-send text in any Android app, with auto punctuation and translation to English. iPhone coming soon.",
  keywords: [
    "oravo mobile app",
    "voice to text android",
    "dictation app android",
    "speech to text mobile",
    "android voice typing",
    "voice dictation app",
    "talk to text android",
    "mobile dictation",
    "voice typing app",
    "speech recognition android",
  ],
  openGraph: {
    title: "Oravo Mobile — Voice to Text App for Android",
    description:
      "Voice to text for your phone: speak naturally and Oravo types ready-to-send text in any Android app, with auto punctuation and translation to English. iPhone coming soon.",
    url: "https://oravo.ai/mobile",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oravo Mobile — Voice to Text App for Android",
    description:
      "Voice to text for your phone: speak naturally and Oravo types ready-to-send text in any Android app, with auto punctuation and translation to English. iPhone coming soon.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://oravo.ai/android",
  },
};

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
