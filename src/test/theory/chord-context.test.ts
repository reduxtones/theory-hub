import { describe, expect, it } from "vitest";

import { ChordContext, MusicContext } from "@/theory";

describe("ChordContext", () => {
  it("describes a diatonic major triad created from a scale degree", () => {
    const dominant = MusicContext.inKey("C", "major").degree(5).triad();

    expect(dominant).toBeInstanceOf(ChordContext);
    expect(dominant.root()).toBe("G");
    expect(dominant.notes()).toEqual(["G", "B", "D"]);
    expect(dominant.intervals()).toEqual(["P1", "M3", "P5"]);
    expect(dominant.quality()).toBe("major");
    expect(dominant.rootInterval()).toBe("P5");
    expect(dominant.rootDegree()?.number()).toBe(5);
    expect(dominant.isDiatonic()).toBe(true);
    expect(dominant.chromaticNotes()).toEqual([]);
  });

  it("describes a borrowed chord without inferring why it exists", () => {
    const borrowed = MusicContext.inKey("C", "major").chord("Fm");

    expect(borrowed.root()).toBe("F");
    expect(borrowed.notes()).toEqual(["F", "Ab", "C"]);
    expect(borrowed.intervals()).toEqual(["P1", "m3", "P5"]);
    expect(borrowed.quality()).toBe("minor");
    expect(borrowed.rootInterval()).toBe("P4");
    expect(borrowed.rootDegree()?.number()).toBe(4);
    expect(borrowed.isDiatonic()).toBe(false);
    expect(borrowed.chromaticNotes()).toEqual(["Ab"]);
  });

  it("returns no scale degree for a chromatic root", () => {
    const chord = MusicContext.inKey("C", "major").chord("Db");

    expect(chord.root()).toBe("Db");
    expect(chord.rootDegree()).toBeNull();
    expect(chord.rootInterval()).toBe("m2");
    expect(chord.isDiatonic()).toBe(false);
  });

  it("recognizes a nondiatonic chord built on the tonic", () => {
    const chord = MusicContext.inKey("C", "major").chord("C7");

    expect(chord.rootDegree()?.number()).toBe(1);
    expect(chord.isDiatonic()).toBe(false);
    expect(chord.chromaticNotes()).toEqual(["Bb"]);
  });

  it("preserves flat spelling", () => {
    const chord = MusicContext.inKey("Eb", "major").chord("Bb");

    expect(chord.root()).toBe("Bb");
    expect(chord.notes()).toEqual(["Bb", "D", "F"]);
  });

  it("exposes immutable chord facts", () => {
    const chord = MusicContext.inKey("C", "major").chord("G");

    expect(Object.isFrozen(chord)).toBe(true);
    expect(Object.isFrozen(chord.notes())).toBe(true);
    expect(Object.isFrozen(chord.intervals())).toBe(true);
    expect(Object.isFrozen(chord.chromaticNotes())).toBe(true);
  });

  it("rejects an unknown chord symbol", () => {
    const context = MusicContext.inKey("C", "major");

    expect(() => context.chord("not-a-chord")).toThrow(
      'Unknown chord: "not-a-chord"',
    );
  });
});
