import type { Metadata } from "next";
import { MarketingShell } from "@/components/landing/MarketingShell";
import NotetakerLanding from "@/components/notetaker-landing";
import { buildBreadcrumbJsonLd } from "@/lib/breadcrumbs";

export const metadata: Metadata = {
  title: "AI Notetaker — Meeting Transcripts, Summaries & Actions",
  description:
    "Oravo Notetaker turns your meetings into a transcript, summary, decisions and action items about 30 seconds after the transcript is ready. Search your notes and ask them questions.",
  alternates: { canonical: "https://oravo.ai/notetaker" },
  openGraph: {
    title: "AI Notetaker — Meeting Transcripts, Summaries & Actions",
    description:
      "Oravo Notetaker turns your meetings into a transcript, summary, decisions and action items about 30 seconds after the transcript is ready. Search your notes and ask them questions.",
    url: "https://oravo.ai/notetaker",
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "https://oravo.ai" },
  { name: "Notetaker", url: "https://oravo.ai/notetaker" },
]);

export default function NotetakerPage() {
  return (
    <MarketingShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <NotetakerLanding />
    </MarketingShell>
  );
}
