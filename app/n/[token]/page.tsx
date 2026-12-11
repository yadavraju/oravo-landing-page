import type { Metadata } from "next";
import { NoteUnavailable } from "@/components/note-share/NoteUnavailable";
import { SharedNoteView } from "@/components/note-share/SharedNoteView";
import { fetchSharedNote, isValidShareToken } from "@/lib/noteShare";

// A meeting note shared from the Oravo app: oravo.ai/n/<token>.
// Rendered per request and never cached: the owner can turn a link off or
// change what it shows at any time.
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

const TITLE = "Meeting notes shared with Oravo";
const DESCRIPTION = "Meeting notes shared with Oravo.";

// Deliberately generic: link previews and search engines never see the
// note's title or content. middleware.ts adds X-Robots-Tag as well.
export const metadata: Metadata = {
  // The token is the key to the note: never send this URL to the next page as a referrer.
  referrer: "no-referrer",
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  alternates: { canonical: null, languages: {} },
  openGraph: { type: "website", siteName: "Oravo", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default async function SharedNotePage({ params }: { params: { token: string } }) {
  const { token } = params;
  // Rendered in place rather than through notFound(): Next 14 sends an empty
  // server-rendered body for notFound() in a dynamic page and fills it in on
  // the client, and these pages should read fine without JavaScript.
  if (!isValidShareToken(token)) return <NoteUnavailable reason="not_found" />;

  const result = await fetchSharedNote(token);
  if (result.kind !== "note") return <NoteUnavailable reason={result.kind} retryHref={`/n/${token}`} />;
  return <SharedNoteView note={result.note} />;
}
