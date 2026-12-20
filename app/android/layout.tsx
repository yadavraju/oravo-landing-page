import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice Typing App for Android — AI Dictation Keyboard",
  description:
    "A dictation app for Android that turns messy speech into ready-to-send text in any app. Auto punctuation, filler-word removal and translation to English. A Wispr Flow alternative for Android.",
  keywords: [
    "oravo android",
    "voice to text android",
    "dictation app android",
    "speech to text android",
    "android voice typing",
    "voice dictation android",
    "talk to text android",
    "android dictation",
    "voice typing app",
    "speech recognition android",
  ],
  openGraph: {
    title: "Voice Typing App for Android — AI Dictation Keyboard",
    description:
      "A dictation app for Android that turns messy speech into ready-to-send text in any app. Auto punctuation, filler-word removal and translation to English. A Wispr Flow alternative for Android.",
    url: "https://oravo.ai/android",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Voice Typing App for Android — AI Dictation Keyboard",
    description:
      "A dictation app for Android that turns messy speech into ready-to-send text in any app. Auto punctuation, filler-word removal and translation to English. A Wispr Flow alternative for Android.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://oravo.ai/android",
  },
};

export default function AndroidLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
