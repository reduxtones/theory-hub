import { describe, expect, it } from "vitest";
import { createScaleContext } from "@/theory";

describe("createScaleContext", () => {
  it("creates C major", () => {
    const scale = createScaleContext("C", "major");

    expect(scale.notes).toEqual(["C", "D", "E", "F", "G", "A", "B"]);
  });

  it("uses flats when appropriate", () => {
    const scale = createScaleContext("F", "major");

    expect(scale.notes).toEqual(["F", "G", "A", "Bb", "C", "D", "E"]);
  });

  it("rejects an invalid scale", () => {
    expect(() => {
      createScaleContext("C", "banana");
    }).toThrow();
  });
});
