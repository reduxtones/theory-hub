import { describe, expect, it } from "vitest";
import { createFretboard } from "../../instrument/fretboard";
import { STANDARD_GUITAR_TUNING } from "../../instrument/tunings";

describe("createFretboard", () => {
  const fretboard = createFretboard({
    tuning: STANDARD_GUITAR_TUNING,
    fretCount: 12,
  });

  it("creates thirteen positions per string", () => {
    expect(fretboard).toHaveLength(6 * 13);
  });

  it("includes the open low E string", () => {
    const position = fretboard.find(
      ({ stringIndex, fret }) => stringIndex === 0 && fret === 0,
    );

    expect(position).toMatchObject({
      stringIndex: 0,
      stringNumber: 6,
      fret: 0,
      note: "E2",
      pitchClass: "E",
    });
  });

  it("places E3 at fret twelve of the low E string", () => {
    const position = fretboard.find(
      ({ stringIndex, fret }) => stringIndex === 0 && fret === 12,
    );

    expect(position).toMatchObject({
      note: "E3",
      pitchClass: "E",
    });
  });

  it("places C4 at fret one of the B string", () => {
    const position = fretboard.find(
      ({ stringIndex, fret }) => stringIndex === 4 && fret === 1,
    );

    expect(position).toMatchObject({
      note: "C4",
      pitchClass: "C",
    });
  });
});
