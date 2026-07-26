export type PitchClass = string;
export type ScientificPitch = string;

export type AccidentalPreference = "sharp" | "flat" | "key-aware";

export interface ScaleContext {
  tonic: PitchClass;
  scaleType: string;
  notes: PitchClass[];
}

export interface MusicContextOptions {
  tonic: PitchClass;
  scaleType: string;
  accidentalPreference?: AccidentalPreference;
}

export interface ScaleDegree {
  number: number;
  romanNumeral: string;
  note: PitchClass;
}

export interface ChordDefinition {
  symbol: string;
  root: PitchClass;
  quality: string;
  notes: PitchClass[];
  intervalsFromRoot: string[];
  scaleDegrees: string[];
}

export interface DiatonicChord {
  degree: number;
  romanNumeral: string;
  chord: ChordDefinition;
  function: "tonic" | "predominant" | "dominant" | "context-dependent";
}
