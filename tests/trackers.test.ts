import { describe, expect, it } from "vitest";
import { isPrivatePath } from "@/components/Trackers";

describe("isPrivatePath", () => {
  it("keeps analytics off shared-note pages, whose URL holds the access token", () => {
    expect(isPrivatePath("/n/Q2x8abcdefghijklmnopqrstu")).toBe(true);
    expect(isPrivatePath("/n/i_Q2x8abcdefghijklmnopqrst")).toBe(true);
    expect(isPrivatePath("/n")).toBe(true);
  });

  it("loads analytics everywhere else", () => {
    expect(isPrivatePath("/")).toBe(false);
    expect(isPrivatePath("/notetaker")).toBe(false);
    expect(isPrivatePath("/news")).toBe(false);
    expect(isPrivatePath(null)).toBe(false);
  });
});
