import { Note } from "tonal";
import type { PitchClass, ScientificPitch } from "../types";

export function getPitchClass(note: string): PitchClass {
  const pitchClass = Note.pitchClass(note);

  if (!pitchClass) {
    throw new Error(`Invalid note: "${note}"`);
  }

  return pitchClass;
}

export function getMidiNumber(note: ScientificPitch): number {
  const midi = Note.midi(note);

  if (midi === null) {
    throw new Error(`A scientific pitch is required: "${note}"`);
  }

  return midi;
}

export function transposeNote(
  note: ScientificPitch,
  semitones: number,
): ScientificPitch {
  const midi = getMidiNumber(note);
  const transposed = Note.fromMidi(midi + semitones);

  if (!transposed) {
    throw new Error(`Could not transpose "${note}" by ${semitones} semitones.`);
  }

  return transposed;
}

export function areEnharmonic(first: string, second: string): boolean {
  const firstChroma = Note.chroma(first);
  const secondChroma = Note.chroma(second);

  return (
    firstChroma !== undefined &&
    secondChroma !== undefined &&
    firstChroma === secondChroma
  );
}
