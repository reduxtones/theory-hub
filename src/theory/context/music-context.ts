import type {
  AccidentalPreference,
  DiatonicChord,
  MusicContextOptions,
  PitchClass,
  ScaleContext,
} from "../types";

import { createScaleContext, harmonizeMajorScale } from "../scales";
import { ChordContext } from "./chord-context";
import { ScaleDegreeContext } from "./scale-degree-context";

export class MusicContext {
  public readonly tonic: PitchClass;
  public readonly scaleType: string;
  public readonly notes: readonly PitchClass[];
  public readonly accidentalPreference: AccidentalPreference;

  private constructor({
    tonic,
    scaleType,
    accidentalPreference = "key-aware",
  }: MusicContextOptions) {
    const scale = createScaleContext(tonic, scaleType);

    this.tonic = scale.tonic;
    this.scaleType = scale.scaleType;
    this.notes = Object.freeze([...scale.notes]);
    this.accidentalPreference = accidentalPreference;
  }

  public static create(options: MusicContextOptions): MusicContext {
    return new MusicContext(options);
  }

  public static inKey(tonic: PitchClass, scaleType: string): MusicContext {
    return MusicContext.create({
      tonic,
      scaleType,
    });
  }

  public toScaleContext(): ScaleContext {
    return {
      tonic: this.tonic,
      scaleType: this.scaleType,
      notes: [...this.notes],
    };
  }

  public chord(symbol: string): ChordContext {
    return ChordContext.fromSymbol(this, symbol);
  }

  public degree(number: number): ScaleDegreeContext {
    if (!Number.isInteger(number)) {
      throw new Error(`Scale degree must be an integer. Received: ${number}`);
    }

    if (number < 1 || number > this.notes.length) {
      throw new Error(
        `Scale degree must be between 1 and ${this.notes.length}. Received: ${number}`,
      );
    }

    return new ScaleDegreeContext(this, number);
  }

  public triads(): DiatonicChord[] {
    this.assertMajorScaleSupport();

    return harmonizeMajorScale(this.toScaleContext(), 3);
  }

  public seventhChords(): DiatonicChord[] {
    this.assertMajorScaleSupport();

    return harmonizeMajorScale(this.toScaleContext(), 4);
  }

  private assertMajorScaleSupport(): void {
    if (this.scaleType !== "major") {
      throw new Error(
        `Chord harmonization currently supports major scales only. Received: "${this.scaleType}".`,
      );
    }
  }
}
