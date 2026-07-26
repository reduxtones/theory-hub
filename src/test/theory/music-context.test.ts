import { describe, expect, it } from "vitest";

import { MusicContext } from "@/theory";

describe("MusicContext", () => {
  it("creates a C major context", () => {
    const context = MusicContext.inKey("C", "major");

    expect(context.tonic).toBe("C");
    expect(context.scaleType).toBe("major");

    expect(context.notes).toEqual(["C", "D", "E", "F", "G", "A", "B"]);
  });

  it("preserves key-aware spelling", () => {
    const context = MusicContext.inKey("F", "major");

    expect(context.notes).toContain("Bb");
    expect(context.notes).not.toContain("A#");
  });

  it("returns a scale degree", () => {
    const context = MusicContext.inKey("C", "major");
    const fifth = context.degree(5);

    expect(fifth.number()).toBe(5);
    expect(fifth.note()).toBe("G");
    expect(fifth.interval()).toBe("P5");
  });

  it("rejects an invalid scale degree", () => {
    const context = MusicContext.inKey("C", "major");

    expect(() => context.degree(0)).toThrow();
    expect(() => context.degree(8)).toThrow();
    expect(() => context.degree(2.5)).toThrow();
  });

  it("returns diatonic seventh chords", () => {
    const context = MusicContext.inKey("C", "major");

    const chords = context.seventhChords();

    expect(chords).toHaveLength(7);

    expect(chords[4]).toMatchObject({
      degree: 5,
      romanNumeral: "V7",
      function: "dominant",
      chord: {
        root: "G",
        notes: ["G", "B", "D", "F"],
      },
    });
  });
});
