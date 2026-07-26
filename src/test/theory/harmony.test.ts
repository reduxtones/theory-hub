import { describe, expect, it } from "vitest";
import { createScaleContext, harmonizeMajorScale } from "@/theory";

describe("harmonizeMajorScale", () => {
  const cMajor = createScaleContext("C", "major");

  it("creates the seven diatonic triads", () => {
    const chords = harmonizeMajorScale(cMajor, 3);

    expect(chords).toHaveLength(7);

    expect(chords.map(({ chord }) => chord.notes)).toEqual([
      ["C", "E", "G"],
      ["D", "F", "A"],
      ["E", "G", "B"],
      ["F", "A", "C"],
      ["G", "B", "D"],
      ["A", "C", "E"],
      ["B", "D", "F"],
    ]);
  });

  it("assigns the expected triad Roman numerals", () => {
    const chords = harmonizeMajorScale(cMajor, 3);

    expect(chords.map((chord) => chord.romanNumeral)).toEqual([
      "I",
      "ii",
      "iii",
      "IV",
      "V",
      "vi",
      "vii°",
    ]);
  });

  it("creates the seven diatonic seventh chords", () => {
    const chords = harmonizeMajorScale(cMajor, 4);

    expect(chords.map(({ chord }) => chord.notes)).toEqual([
      ["C", "E", "G", "B"],
      ["D", "F", "A", "C"],
      ["E", "G", "B", "D"],
      ["F", "A", "C", "E"],
      ["G", "B", "D", "F"],
      ["A", "C", "E", "G"],
      ["B", "D", "F", "A"],
    ]);
  });

  it("assigns the expected seventh-chord Roman numerals", () => {
    const chords = harmonizeMajorScale(cMajor, 4);

    expect(chords.map((chord) => chord.romanNumeral)).toEqual([
      "Imaj7",
      "ii7",
      "iii7",
      "IVmaj7",
      "V7",
      "vi7",
      "viiø7",
    ]);
  });

  it("identifies the dominant chord function", () => {
    const chords = harmonizeMajorScale(cMajor, 4);
    const fifthDegree = chords[4];

    expect(fifthDegree.function).toBe("dominant");
    expect(fifthDegree.chord.notes).toEqual(["G", "B", "D", "F"]);
  });
});
