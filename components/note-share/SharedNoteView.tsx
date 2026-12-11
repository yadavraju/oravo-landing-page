import type { ReactNode } from "react";
import { ArrowRight, CalendarDays, Clock, CornerDownRight, UserRound } from "lucide-react";
import { Band } from "@/components/landing/Band";
import { MarketingShell } from "@/components/landing/MarketingShell";
import { SHELL } from "@/components/landing/shell";
import { formatDuration, type SharedNote, type TranscriptLine } from "@/lib/noteShare";
import { cn } from "@/lib/utils";
import { LocalDateTime } from "./LocalDateTime";

// A shared meeting note, laid out for reading: one card divided by hairlines
// for the notes, a second for the transcript, then a quiet download prompt.
// Every string from the note is rendered as a React text node, so nothing the
// note's owner (or the model) wrote can inject markup.

const COLUMN = cn(SHELL, "max-w-3xl");

/** Transcripts up to this size show in full; longer ones fold behind "Show transcript". */
const SHORT_TRANSCRIPT = { lines: 12, chars: 1_500 };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="p-6 sm:p-8">
      <h2 className="display-3 text-ink">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4 text-[16px] leading-relaxed text-ink">
      {text.split(/\n\s*\n/).map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line break-words">
          {paragraph.trim()}
        </p>
      ))}
    </div>
  );
}

function ActionItems({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-[16px] leading-relaxed text-ink">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span aria-hidden="true" className="mt-[4px] h-[18px] w-[18px] shrink-0 rounded-[5px] border-[1.5px] border-ink-faint/70 bg-paper" />
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items, marker }: { items: string[]; marker: "dot" | "arrow" }) {
  return (
    <ul className="space-y-3 text-[16px] leading-relaxed text-ink">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          {marker === "dot" ? (
            <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
          ) : (
            <CornerDownRight aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-ink-faint" />
          )}
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Topics({ topics }: { topics: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {topics.map((topic, index) => (
        <li key={index} className="key-on rounded-lg px-3 py-1.5 font-display text-[13.5px] font-semibold">
          {topic}
        </li>
      ))}
    </ul>
  );
}

function TranscriptTurns({ lines }: { lines: TranscriptLine[] }) {
  // Plain text in document order, "Speaker: text", so find in page and copy
  // both see exactly what was said.
  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-ink">
      {lines.map((line, index) => (
        <p key={index} className="break-words">
          {line.speaker ? (
            <>
              <strong className="font-semibold">{line.speaker}</strong>
              {": "}
            </>
          ) : null}
          {line.text}
        </p>
      ))}
    </div>
  );
}

function Transcript({ lines }: { lines: TranscriptLine[] }) {
  const chars = lines.reduce((total, line) => total + line.text.length, 0);
  const short = lines.length <= SHORT_TRANSCRIPT.lines && chars <= SHORT_TRANSCRIPT.chars;
  const count = `${lines.length} ${lines.length === 1 ? "line" : "lines"}`;

  return (
    <section aria-labelledby="transcript-heading" className="surface-solid mt-6 !rounded-2xl p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="transcript-heading" className="display-3 text-ink">
          Transcript
        </h2>
        <span className="font-display text-[13px] text-ink-faint">{count}</span>
      </div>
      {short ? (
        <div className="mt-5">
          <TranscriptTurns lines={lines} />
        </div>
      ) : (
        // A native <details>: no script, and browsers that support it open it
        // by themselves when find in page matches text inside.
        <details className="group mt-5">
          <summary className="btn-soft h-10 cursor-pointer list-none px-4 text-[14px] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show transcript</span>
            <span className="hidden group-open:inline">Hide transcript</span>
          </summary>
          <div className="mt-5">
            <TranscriptTurns lines={lines} />
          </div>
        </details>
      )}
    </section>
  );
}

function DownloadPrompt() {
  return (
    <aside className="surface-solid mt-10 flex flex-col items-start gap-5 !rounded-2xl !bg-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <p className="display-3 text-ink">Take notes like this with Oravo</p>
        <p className="mt-2 font-display text-[14.5px] leading-relaxed text-ink-soft">
          Summary, action items and transcript for every meeting, with no bot joining the call.
        </p>
      </div>
      <a href="/download" className="btn-primary shrink-0">
        Download
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </a>
    </aside>
  );
}

export function SharedNoteView({ note }: { note: SharedNote }) {
  const duration = formatDuration(note.durationSeconds);
  const sections: { title: string; body: ReactNode }[] = [];
  if (note.summary) sections.push({ title: "Summary", body: <Paragraphs text={note.summary} /> });
  if (note.actionItems.length) sections.push({ title: "Action items", body: <ActionItems items={note.actionItems} /> });
  if (note.decisions.length) sections.push({ title: "Decisions", body: <Bullets items={note.decisions} marker="dot" /> });
  if (note.keyTopics.length) sections.push({ title: "Key topics", body: <Topics topics={note.keyTopics} /> });
  if (note.followUps.length) sections.push({ title: "Follow-ups", body: <Bullets items={note.followUps} marker="arrow" /> });

  return (
    <MarketingShell>
      <Band color="var(--o-band-sand)" className="pt-28 pb-12 sm:pt-36 sm:pb-16">
        <header className={COLUMN}>
          <p className="eyebrow">Meeting notes</p>
          <h1 className="display-1 mt-3 break-words text-balance text-ink">{note.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-[14px] text-ink-soft">
            {note.ownerName ? (
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <UserRound aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-faint" />
                <span className="truncate">
                  Shared by <span className="font-semibold text-ink">{note.ownerName}</span>
                </span>
              </span>
            ) : null}
            {note.createdAt ? (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-faint" />
                <LocalDateTime iso={note.createdAt} />
              </span>
            ) : null}
            {duration ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-faint" />
                {duration}
              </span>
            ) : null}
          </div>
        </header>
      </Band>

      <Band color="var(--o-paper)" from="var(--o-band-sand)" blend={120} className="pb-20 pt-4 sm:pb-24">
        <div className={COLUMN}>
          {sections.length ? (
            <article className="surface-solid divide-y divide-line !rounded-2xl">
              {sections.map((section) => (
                <Section key={section.title} title={section.title}>
                  {section.body}
                </Section>
              ))}
            </article>
          ) : (
            <p className="surface-solid !rounded-2xl p-6 font-display text-[15px] text-ink-soft sm:p-8">
              No notes were generated for this meeting.
            </p>
          )}
          {note.transcript ? <Transcript lines={note.transcript} /> : null}
          <DownloadPrompt />
        </div>
      </Band>
    </MarketingShell>
  );
}
