import type { PitchClass, ScientificPitch } from "../theory/types";

export interface InstrumentTuning {
  id: string;
  name: string;
  openStrings: ScientificPitch[];
}

export interface FretPosition {
  stringIndex: number;
  stringNumber: number;
  fret: number;
  note: ScientificPitch;
  pitchClass: PitchClass;
}

export interface FretboardOptions {
  tuning: InstrumentTuning;
  fretCount: number;
}
