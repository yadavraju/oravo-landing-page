import { fetchDownloadUrls, groupDownloadsByVersion } from '@/lib/downloadApi';
import { DownloadPageView } from '@/components/download/DownloadPageView';
import type { Metadata } from 'next';

// Force dynamic rendering for API calls
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: "Download Oravo — Free for Mac, Windows & Android" },
  description: "Download Oravo free for macOS, Windows and Android. AI voice typing in any app plus AI meeting notes, in multiple languages. Start with the free plan, no credit card.",
  keywords: [
    'download voice dictation software',
    'Oravo download',
    'AI dictation Mac',
    'AI dictation Windows',
    'AI dictation Android',
    'voice typing download',
    'speech to text app download',
    'AI meeting notes download',
    'meeting recorder download',
    'download Oravo',
  ],
  openGraph: {
    title: "Download Oravo — Free for Mac, Windows & Android",
    description: "Download Oravo free for macOS, Windows and Android. AI voice typing in any app plus AI meeting notes, in multiple languages. Start with the free plan, no credit card.",
    url: 'https://oravo.ai/download',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Download Oravo — Free for Mac, Windows & Android",
    description: "Download Oravo free for macOS, Windows and Android. AI voice typing in any app plus AI meeting notes, in multiple languages. Start with the free plan, no credit card.",
  },
  alternates: {
    canonical: 'https://oravo.ai/download',
  },
};

export default async function DownloadPage() {
  let versionGroups: { version: string; downloads: any[]; isLatest: boolean }[] = [];

  try {
    const response = await fetchDownloadUrls();
    versionGroups = groupDownloadsByVersion(response.data);
  } catch (error) {
    console.error('Failed to load download data:', error);
  }

  return <DownloadPageView versionGroups={versionGroups} />;
}
