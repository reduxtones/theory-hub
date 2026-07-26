import { Note } from "tonal";
import { getMidiNumber } from "../theory/notes";
import type { FretPosition, FretboardOptions } from "./types";

export function createFretboard({
  tuning,
  fretCount,
}: FretboardOptions): FretPosition[] {
  if (fretCount < 0) {
    throw new Error("Fret count cannot be negative.");
  }

  return tuning.openStrings.flatMap((openString, stringIndex) => {
    const openMidi = getMidiNumber(openString);

    return Array.from({ length: fretCount + 1 }, (_, fret) => {
      const note = Note.fromMidiSharps(openMidi + fret);

      const pitchClass = Note.pitchClass(note);

      if (!note || !pitchClass) {
        throw new Error(
          `Could not calculate string ${stringIndex + 1}, fret ${fret}.`,
        );
      }

      return {
        stringIndex,
        stringNumber: tuning.openStrings.length - stringIndex,
        fret,
        note,
        pitchClass,
      };
    });
  });
}
