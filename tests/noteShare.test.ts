import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchSharedNote, formatDuration, isValidShareToken, mapNoteResponse, parseTranscript } from "@/lib/noteShare";

// The shared meeting note page (oravo.ai/n/<token>), against a mocked
// note-share Edge Function. No network.

const SLUG = "Q2x8aB3dE5fG7hJ9kL1mN0";
const INVITE = `i_${SLUG}`;

const apiNote = (overrides: Record<string, unknown> = {}) => ({
  title: "Weekly sync",
  created_at: "2026-12-09T15:30:00.000Z",
  duration_seconds: 1920,
  owner_name: "Raju",
  summary: "We agreed on the launch plan.",
  action_items: ["Send the deck", "  ", "Book the venue"],
  decisions: ["Launch on Monday"],
  key_topics: ["Launch", "Pricing"],
  follow_ups: ["Check legal review"],
  transcript: null,
  level: "summary",
  ...overrides,
});

function fakeFetch(status: number, body: unknown) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fn = vi.fn(async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(typeof body === "string" ? body : JSON.stringify(body), { status });
  });
  vi.stubGlobal("fetch", fn);
  return { fn, calls };
}

beforeEach(() => {
  vi.stubEnv("ORAVO_SUPABASE_URL", "https://example.supabase.co/");
  vi.stubEnv("ORAVO_SUPABASE_ANON_KEY", "anon-test-key");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("isValidShareToken", () => {
  it("accepts link slugs and invite tokens", () => {
    expect(isValidShareToken(SLUG)).toBe(true);
    expect(isValidShareToken(INVITE)).toBe(true);
    expect(isValidShareToken("a-b_c".repeat(4))).toBe(true);
    expect(isValidShareToken("x".repeat(64))).toBe(true);
  });

  it("rejects short, long, non-string and non-base64url tokens", () => {
    expect(isValidShareToken("x".repeat(19))).toBe(false);
    expect(isValidShareToken("x".repeat(65))).toBe(false);
    expect(isValidShareToken("")).toBe(false);
    expect(isValidShareToken(undefined)).toBe(false);
    expect(isValidShareToken(42)).toBe(false);
    expect(isValidShareToken(`${SLUG}/..`)).toBe(false);
    expect(isValidShareToken(`${SLUG}=`)).toBe(false);
    expect(isValidShareToken(`${SLUG} x`)).toBe(false);
    expect(isValidShareToken(`<script>${SLUG}`)).toBe(false);
  });
});

describe("parseTranscript", () => {
  it("splits 'Speaker: text' lines into turns", () => {
    expect(parseTranscript("Alice: Hi there\nBob Smith: Hello: welcome\n")).toEqual([
      { speaker: "Alice", text: "Hi there" },
      { speaker: "Bob Smith", text: "Hello: welcome" },
    ]);
  });

  it("joins lines without a speaker to the previous turn and drops blank lines", () => {
    expect(parseTranscript("Alice: First part\r\n\r\nsecond part\nBob: Ok")).toEqual([
      { speaker: "Alice", text: "First part second part" },
      { speaker: "Bob", text: "Ok" },
    ]);
  });

  it("keeps a leading unlabelled line, and does not read times or URLs as speakers", () => {
    expect(parseTranscript("We met at 10:30 today\nSee https://oravo.ai later")).toEqual([
      { speaker: null, text: "We met at 10:30 today See https://oravo.ai later" },
    ]);
  });

  it("returns nothing for an empty transcript", () => {
    expect(parseTranscript(null)).toEqual([]);
    expect(parseTranscript("  \n \n")).toEqual([]);
  });

  it("copes with a 200k character transcript", () => {
    const raw = Array.from({ length: 4000 }, (_, i) => `Speaker ${i % 3}: ${"word ".repeat(9)}`).join("\n");
    expect(raw.length).toBeGreaterThan(190_000);
    const lines = parseTranscript(raw);
    expect(lines).toHaveLength(4000);
    expect(lines[1]).toEqual({ speaker: "Speaker 1", text: "word ".repeat(9).trim() });
  });
});

describe("formatDuration", () => {
  it("formats minutes and hours", () => {
    expect(formatDuration(1920)).toBe("32 min");
    expect(formatDuration(20)).toBe("Under 1 min");
    expect(formatDuration(3600)).toBe("1 h");
    expect(formatDuration(3900)).toBe("1 h 5 min");
  });
  it("returns null when unknown", () => {
    expect(formatDuration(null)).toBeNull();
    expect(formatDuration(0)).toBeNull();
    expect(formatDuration(Number.NaN)).toBeNull();
  });
});

describe("mapNoteResponse", () => {
  it("maps a summary-only note and drops any transcript", () => {
    const result = mapNoteResponse(200, { note: apiNote({ transcript: "Alice: secret" }) });
    expect(result).toEqual({
      kind: "note",
      note: {
        title: "Weekly sync",
        createdAt: "2026-12-09T15:30:00.000Z",
        durationSeconds: 1920,
        ownerName: "Raju",
        summary: "We agreed on the launch plan.",
        actionItems: ["Send the deck", "Book the venue"],
        decisions: ["Launch on Monday"],
        keyTopics: ["Launch", "Pricing"],
        followUps: ["Check legal review"],
        level: "summary",
        transcript: null,
      },
    });
  });

  it("maps a full note with its transcript", () => {
    const result = mapNoteResponse(200, { note: apiNote({ level: "full", transcript: "Alice: Hi\nBob: Hello" }) });
    expect(result.kind).toBe("note");
    if (result.kind !== "note") return;
    expect(result.note.level).toBe("full");
    expect(result.note.transcript).toEqual([
      { speaker: "Alice", text: "Hi" },
      { speaker: "Bob", text: "Hello" },
    ]);
  });

  it("fills in missing or malformed fields", () => {
    const result = mapNoteResponse(200, {
      note: { title: "  ", created_at: "not a date", duration_seconds: "60", action_items: "nope", key_topics: [1, "Ok"], level: "full", transcript: "" },
    });
    expect(result).toEqual({
      kind: "note",
      note: {
        title: "Untitled meeting",
        createdAt: null,
        durationSeconds: null,
        ownerName: null,
        summary: null,
        actionItems: [],
        decisions: [],
        keyTopics: ["Ok"],
        followUps: [],
        level: "full",
        transcript: null,
      },
    });
  });

  it("maps error statuses", () => {
    expect(mapNoteResponse(403, { error: "invite_only" })).toEqual({ kind: "invite_only" });
    expect(mapNoteResponse(404, { error: "not_found" })).toEqual({ kind: "not_found" });
    expect(mapNoteResponse(429, null)).toEqual({ kind: "rate_limited" });
    expect(mapNoteResponse(403, { error: "forbidden" })).toEqual({ kind: "error" });
    expect(mapNoteResponse(500, { error: "boom" })).toEqual({ kind: "error" });
    expect(mapNoteResponse(200, { nope: true })).toEqual({ kind: "error" });
  });
});

describe("fetchSharedNote", () => {
  it("POSTs the view action to the note-share function with the anon key, uncached", async () => {
    const { calls } = fakeFetch(200, { note: apiNote() });
    const result = await fetchSharedNote(INVITE);

    expect(result.kind).toBe("note");
    expect(calls).toHaveLength(1);
    const [{ url, init }] = calls;
    expect(url).toBe("https://example.supabase.co/functions/v1/note-share");
    expect(init.method).toBe("POST");
    expect(init.cache).toBe("no-store");
    expect(init.headers).toMatchObject({
      "Content-Type": "application/json",
      apikey: "anon-test-key",
      Authorization: "Bearer anon-test-key",
    });
    expect(JSON.parse(init.body as string)).toEqual({ action: "view", token: INVITE });
  });

  it("falls back to the Oravo project URL when ORAVO_SUPABASE_URL is unset", async () => {
    vi.stubEnv("ORAVO_SUPABASE_URL", "");
    const { calls } = fakeFetch(200, { note: apiNote() });
    await fetchSharedNote(SLUG);
    expect(calls[0].url).toBe("https://neqvtdlufrkoezsadgio.supabase.co/functions/v1/note-share");
  });

  it.each([
    [403, { error: "invite_only" }, "invite_only"],
    [404, { error: "not_found" }, "not_found"],
    [429, { error: "rate_limited" }, "rate_limited"],
    [502, "<html>Bad gateway</html>", "error"],
  ] as const)("maps HTTP %i to %s", async (status, body, kind) => {
    fakeFetch(status, body);
    expect((await fetchSharedNote(SLUG)).kind).toBe(kind);
  });

  it("does not call the function for an invalid token", async () => {
    const { fn } = fakeFetch(200, { note: apiNote() });
    expect(await fetchSharedNote("../../etc/passwd")).toEqual({ kind: "not_found" });
    expect(fn).not.toHaveBeenCalled();
  });

  it("reports an error without calling out when the anon key is missing", async () => {
    vi.stubEnv("ORAVO_SUPABASE_ANON_KEY", "");
    const { fn } = fakeFetch(200, { note: apiNote() });
    expect(await fetchSharedNote(SLUG)).toEqual({ kind: "error" });
    expect(fn).not.toHaveBeenCalled();
  });

  it("turns a network failure into an error", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new TypeError("fetch failed"))));
    expect(await fetchSharedNote(SLUG)).toEqual({ kind: "error" });
  });

  it("never logs note content or the token", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const logs = vi.spyOn(console, "log").mockImplementation(() => {});
    fakeFetch(200, { note: apiNote({ level: "full", transcript: "Alice: confidential plan" }) });
    await fetchSharedNote(SLUG);
    fakeFetch(500, { error: "confidential plan" });
    await fetchSharedNote(SLUG);

    const logged = JSON.stringify([...errors.mock.calls, ...logs.mock.calls]);
    expect(logged).not.toContain("confidential");
    expect(logged).not.toContain(SLUG);
  });
});
