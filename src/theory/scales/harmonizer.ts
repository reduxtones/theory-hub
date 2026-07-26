import { Chord, Interval, Note } from "tonal";

import type { ChordDefinition, DiatonicChord, ScaleContext } from "../types";

const MAJOR_TRIAD_NUMERALS = [
  "I",
  "ii",
  "iii",
  "IV",
  "V",
  "vi",
  "vii°",
] as const;

const MAJOR_SEVENTH_NUMERALS = [
  "Imaj7",
  "ii7",
  "iii7",
  "IVmaj7",
  "V7",
  "vi7",
  "viiø7",
] as const;

function stackScaleThirds(
  notes: string[],
  degreeIndex: number,
  noteCount: number,
): string[] {
  return Array.from({ length: noteCount }, (_, index) => {
    const scaleIndex = (degreeIndex + index * 2) % notes.length;

    return notes[scaleIndex];
  });
}

function findChordSymbol(notes: string[]): string {
  const detectedSymbols = Chord.detect(notes);

  if (detectedSymbols.length === 0) {
    return notes.join("-");
  }

  return detectedSymbols[0];
}

function getIntervalsFromRoot(notes: string[]): string[] {
  const root = notes[0];

  return notes.map((note) => {
    const interval = Interval.distance(root, note);

    if (!interval) {
      throw new Error(
        `Could not calculate the interval from "${root}" to "${note}".`,
      );
    }

    return interval;
  });
}

function getScaleDegreeLabels(
  chordNotes: string[],
  scaleNotes: string[],
): string[] {
  return chordNotes.map((chordNote) => {
    const chordChroma = Note.chroma(chordNote);

    const degreeIndex = scaleNotes.findIndex(
      (scaleNote) => Note.chroma(scaleNote) === chordChroma,
    );

    return degreeIndex === -1 ? "outside" : String(degreeIndex + 1);
  });
}

function classifyMajorFunction(degree: number): DiatonicChord["function"] {
  if ([1, 3, 6].includes(degree)) {
    return "tonic";
  }

  if ([2, 4].includes(degree)) {
    return "predominant";
  }

  if ([5, 7].includes(degree)) {
    return "dominant";
  }

  return "context-dependent";
}

export function harmonizeMajorScale(
  scale: ScaleContext,
  chordSize: 3 | 4 = 3,
): DiatonicChord[] {
  if (scale.scaleType !== "major" || scale.notes.length !== 7) {
    throw new Error(
      "harmonizeMajorScale currently supports seven-note major scales only.",
    );
  }

  const numerals =
    chordSize === 3 ? MAJOR_TRIAD_NUMERALS : MAJOR_SEVENTH_NUMERALS;

  return scale.notes.map((root, degreeIndex) => {
    const notes = stackScaleThirds(scale.notes, degreeIndex, chordSize);

    const symbol = findChordSymbol(notes);
    const detectedChord = Chord.get(symbol);

    const chord: ChordDefinition = {
      symbol,
      root,
      quality: detectedChord.quality || "unknown",
      notes,
      intervalsFromRoot: getIntervalsFromRoot(notes),
      scaleDegrees: getScaleDegreeLabels(notes, scale.notes),
    };

    return {
      degree: degreeIndex + 1,
      romanNumeral: numerals[degreeIndex],
      chord,
      function: classifyMajorFunction(degreeIndex + 1),
    };
  });
}
