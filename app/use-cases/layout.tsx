import type { Metadata } from "next";
import { buildBreadcrumbJsonLd } from "@/lib/breadcrumbs";

export const metadata: Metadata = {
  title: "Voice Typing in Every App — Slack, Gmail, Docs & More",
  description:
    "See how people use Oravo voice typing in Slack, Gmail, Outlook, Teams, Notion, Google Docs, ChatGPT, Cursor and 40+ more apps, with guides for each one.",
  keywords: [
    "voice to text apps",
    "voice keyboard use cases",
    "voice dictation software",
    "speech to text applications",
    "voice typing integrations",
    "dictation for slack",
    "dictation for gmail",
    "voice to text notion",
    "voice typing google docs",
    "hands-free typing apps",
    "Whisper Flow alternative",
    "Willow Voice alternative",
    "Wispr Flow alternative",
    "Dragon alternative",
    "Otter.ai alternative",
    "Notta alternative",
    "best dictation for non-native English speakers",
    "write English like a native speaker",
  ],
  openGraph: {
    title: "Voice Typing in Every App — Slack, Gmail, Docs & More",
    description:
      "See how people use Oravo voice typing in Slack, Gmail, Outlook, Teams, Notion, Google Docs, ChatGPT, Cursor and 40+ more apps, with guides for each one.",
    url: "https://oravo.ai/use-cases",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voice Typing in Every App — Slack, Gmail, Docs & More",
    description:
      "See how people use Oravo voice typing in Slack, Gmail, Outlook, Teams, Notion, Google Docs, ChatGPT, Cursor and 40+ more apps, with guides for each one.",
  },
  alternates: {
    canonical: "https://oravo.ai/use-cases",
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "https://oravo.ai" },
  { name: "Use Cases", url: "https://oravo.ai/use-cases" },
]);

export default function UseCasesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
