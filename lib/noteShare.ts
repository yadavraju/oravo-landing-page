// Shared meeting notes (oravo.ai/n/<token>).
//
// The Oravo app shares a meeting note as a link whose token is either a link
// slug (22 base64url characters) or a personal invite token ("i_" + 22). The
// page asks the note-share Supabase Edge Function for the note on the server,
// so the anon key never reaches the browser and nothing is cached.
//
// Privacy: never log note content or the token. Errors are logged by status
// only.

const DEFAULT_SUPABASE_URL = "https://neqvtdlufrkoezsadgio.supabase.co";
const REQUEST_TIMEOUT_MS = 10_000;

const TOKEN_PATTERN = /^[A-Za-z0-9_-]{20,64}$/;

export function isValidShareToken(token: unknown): token is string {
  return typeof token === "string" && TOKEN_PATTERN.test(token);
}

export type NoteLevel = "summary" | "full";

export interface TranscriptLine {
  /** Null when the line had no "Speaker:" prefix. */
  speaker: string | null;
  text: string;
}

export interface SharedNote {
  title: string;
  createdAt: string | null;
  durationSeconds: number | null;
  ownerName: string | null;
  summary: string | null;
  actionItems: string[];
  decisions: string[];
  keyTopics: string[];
  followUps: string[];
  level: NoteLevel;
  /** Only present when the owner shared the full note. */
  transcript: TranscriptLine[] | null;
}

export type NoteViewResult =
  | { kind: "note"; note: SharedNote }
  | { kind: "invite_only" }
  | { kind: "not_found" }
  | { kind: "rate_limited" }
  | { kind: "error" };

const text = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
};

const list = (value: unknown): string[] =>
  Array.isArray(value) ? value.map(text).filter((item): item is string => item !== null) : [];

const duration = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;

const isoDate = (value: unknown): string | null => {
  const raw = text(value);
  return raw && !Number.isNaN(Date.parse(raw)) ? raw : null;
};

// A speaker label: a short run before the first ": " that is not a URL scheme
// or a sentence. Long prefixes are treated as text that happens to hold a colon.
const SPEAKER_LINE = /^([^:\n]{1,60}):\s+(.*)$/;

/**
 * Splits a transcript of "Speaker: text" lines into turns. A line without a
 * speaker continues the previous turn (or starts an unlabelled one), and blank
 * lines are dropped.
 */
export function parseTranscript(raw: string | null | undefined): TranscriptLine[] {
  if (!raw) return [];
  const lines: TranscriptLine[] = [];
  for (const rawLine of raw.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const match = SPEAKER_LINE.exec(line);
    const speaker = match?.[1].trim();
    if (match && speaker && !/^https?$/i.test(speaker)) {
      lines.push({ speaker, text: match[2].trim() });
      continue;
    }
    const previous = lines[lines.length - 1];
    if (previous) previous.text = previous.text ? `${previous.text} ${line}` : line;
    else lines.push({ speaker: null, text: line });
  }
  return lines;
}

/** "32 min", "1 h 5 min", "Under 1 min", or null when unknown. */
export function formatDuration(seconds: number | null | undefined): string | null {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) return null;
  const minutes = Math.round(seconds / 60);
  if (minutes < 1) return "Under 1 min";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}

/** Turns the Edge Function's status and JSON body into what the page shows. */
export function mapNoteResponse(status: number, body: unknown): NoteViewResult {
  const error = body && typeof body === "object" ? (body as { error?: unknown }).error : undefined;
  if (status === 403 && error === "invite_only") return { kind: "invite_only" };
  if (status === 404) return { kind: "not_found" };
  if (status === 429) return { kind: "rate_limited" };
  if (status !== 200) return { kind: "error" };

  const raw = body && typeof body === "object" ? (body as { note?: unknown }).note : undefined;
  if (!raw || typeof raw !== "object") return { kind: "error" };
  const note = raw as Record<string, unknown>;

  const level: NoteLevel = note.level === "full" ? "full" : "summary";
  const transcript = level === "full" ? parseTranscript(text(note.transcript)) : [];

  return {
    kind: "note",
    note: {
      title: text(note.title) ?? "Untitled meeting",
      createdAt: isoDate(note.created_at),
      durationSeconds: duration(note.duration_seconds),
      ownerName: text(note.owner_name),
      summary: text(note.summary),
      actionItems: list(note.action_items),
      decisions: list(note.decisions),
      keyTopics: list(note.key_topics),
      followUps: list(note.follow_ups),
      level,
      transcript: transcript.length ? transcript : null,
    },
  };
}

/**
 * Fetches a shared note from the note-share Edge Function. Server only: it
 * reads ORAVO_SUPABASE_ANON_KEY (and optionally ORAVO_SUPABASE_URL).
 */
export async function fetchSharedNote(token: string): Promise<NoteViewResult> {
  if (!isValidShareToken(token)) return { kind: "not_found" };

  const anonKey = process.env.ORAVO_SUPABASE_ANON_KEY?.trim();
  if (!anonKey) {
    console.error("note-share: ORAVO_SUPABASE_ANON_KEY is not set");
    return { kind: "error" };
  }
  const baseUrl = (process.env.ORAVO_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL).replace(/\/+$/, "");

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/functions/v1/note-share`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      body: JSON.stringify({ action: "view", token }),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    console.error("note-share: request failed", error instanceof Error ? error.name : "unknown");
    return { kind: "error" };
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // A non-JSON body (gateway error page): fall through with the status alone.
  }

  const result = mapNoteResponse(response.status, body);
  if (result.kind === "error") console.error(`note-share: unexpected response (status ${response.status})`);
  return result;
}
