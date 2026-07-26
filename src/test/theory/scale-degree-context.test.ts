import { describe, expect, it } from "vitest";

import { MusicContext, ScaleDegreeContext } from "@/theory";

describe("ScaleDegreeContext", () => {
  it("describes the fifth degree of C major", () => {
    const fifth = MusicContext.inKey("C", "major").degree(5);

    expect(fifth).toBeInstanceOf(ScaleDegreeContext);
    expect(fifth.number()).toBe(5);
    expect(fifth.note()).toBe("G");
    expect(fifth.interval()).toBe("P5");
  });

  it("preserves the spelling supplied by the parent scale", () => {
    const fifth = MusicContext.inKey("Eb", "major").degree(5);

    expect(fifth.note()).toBe("Bb");
    expect(fifth.interval()).toBe("P5");
  });

  it("navigates without mutating the original degree", () => {
    const fifth = MusicContext.inKey("C", "major").degree(5);
    const sixth = fifth.next();
    const fourth = fifth.previous();

    expect(fifth.number()).toBe(5);
    expect(sixth.number()).toBe(6);
    expect(sixth.note()).toBe("A");
    expect(fourth.number()).toBe(4);
    expect(fourth.note()).toBe("F");
  });

  it("wraps navigation around the scale", () => {
    const key = MusicContext.inKey("C", "major");

    expect(key.degree(7).next().number()).toBe(1);
    expect(key.degree(1).previous().number()).toBe(7);
  });

  it("creates immutable degree contexts", () => {
    const fifth = MusicContext.inKey("C", "major").degree(5);

    expect(Object.isFrozen(fifth)).toBe(true);
  });
});
