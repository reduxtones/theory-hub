import { Chord, Interval, Note } from "tonal";

import type { ChordQuality, PitchClass } from "../types";
import type { MusicContext } from "./music-context";
import type { ScaleDegreeContext } from "./scale-degree-context";

/**
 * Describes one chord's structural truth and its measurable relationship to
 * exactly one MusicContext.
 *
 * It does not infer harmonic function, purpose, resolution, or progression-
 * level meaning.
 */
export class ChordContext {
  readonly #context: MusicContext;
  readonly #symbol: string;
  readonly #root: PitchClass;
  readonly #quality: ChordQuality;
  readonly #notes: readonly PitchClass[];
  readonly #intervals: readonly string[];

  private constructor(
    context: MusicContext,
    chord: {
      symbol: string;
      root: PitchClass;
      quality: ChordQuality;
      notes: readonly PitchClass[];
      intervals: readonly string[];
    },
  ) {
    this.#context = context;
    this.#symbol = chord.symbol;
    this.#root = chord.root;
    this.#quality = chord.quality;
    this.#notes = Object.freeze([...chord.notes]);
    this.#intervals = Object.freeze([...chord.intervals]);

    Object.freeze(this);
  }

  /** Creates a contextualized chord from a validated chord symbol. */
  public static fromSymbol(
    context: MusicContext,
    symbol: string,
  ): ChordContext {
    const chord = Chord.get(symbol);

    if (chord.empty || !chord.tonic || chord.notes.length === 0) {
      throw new Error(`Unknown chord: "${symbol}"`);
    }

    return new ChordContext(context, {
      symbol: chord.symbol || symbol,
      root: chord.tonic,
      quality: normalizeChordQuality(chord.quality),
      notes: chord.notes,
      intervals: chord.intervals.map(toConventionalIntervalName),
    });
  }

  /** Creates a contextualized chord from correctly spelled chord tones. */
  public static fromNotes(
    context: MusicContext,
    notes: readonly PitchClass[],
  ): ChordContext {
    if (notes.length < 2) {
      throw new Error("A chord requires at least two notes.");
    }

    const [root] = notes;
    const detectedSymbol = Chord.detect([...notes])[0];

    if (!detectedSymbol) {
      throw new Error(`Could not identify chord from notes: ${notes.join(", ")}`);
    }

    const detected = Chord.get(detectedSymbol);
    const intervals = notes.map((note) => {
      const interval = Interval.distance(root, note);

      if (!interval) {
        throw new Error(
          `Could not calculate the interval from "${root}" to "${note}".`,
        );
      }

      return toConventionalIntervalName(interval);
    });

    return new ChordContext(context, {
      symbol: detected.symbol || detectedSymbol,
      root,
      quality: normalizeChordQuality(detected.quality),
      notes,
      intervals,
    });
  }

  public symbol(): string {
    return this.#symbol;
  }

  public root(): PitchClass {
    return this.#root;
  }

  public quality(): ChordQuality {
    return this.#quality;
  }

  public notes(): readonly PitchClass[] {
    return this.#notes;
  }

  public intervals(): readonly string[] {
    return this.#intervals;
  }

  /** Returns the ascending interval from the context tonic to the chord root. */
  public rootInterval(): string {
    const interval = Interval.distance(this.#context.tonic, this.#root);

    if (!interval) {
      throw new Error(
        `Could not calculate the interval from "${this.#context.tonic}" to "${this.#root}".`,
      );
    }

    return toConventionalIntervalName(interval);
  }

  /**
   * Returns the matching diatonic scale degree when the root belongs to the
   * context's scale, otherwise null.
   */
  public rootDegree(): ScaleDegreeContext | null {
    const rootChroma = Note.chroma(this.#root);
    const degreeIndex = this.#context.notes.findIndex(
      (note) => Note.chroma(note) === rootChroma,
    );

    return degreeIndex === -1 ? null : this.#context.degree(degreeIndex + 1);
  }

  /** Returns the chord tones that do not belong to the context's scale. */
  public chromaticNotes(): readonly PitchClass[] {
    const scaleChromas = new Set(
      this.#context.notes.map((note) => Note.chroma(note)),
    );

    return Object.freeze(
      this.#notes.filter((note) => !scaleChromas.has(Note.chroma(note))),
    );
  }

  /** Returns whether every chord tone belongs to the context's scale. */
  public isDiatonic(): boolean {
    return this.chromaticNotes().length === 0;
  }
}

function toConventionalIntervalName(interval: string): string {
  const match = /^(\d+)([PMAmd]+)$/.exec(interval);

  if (!match) {
    return interval;
  }

  const [, number, quality] = match;

  return `${quality}${number}`;
}

function normalizeChordQuality(quality: string): ChordQuality {
  switch (quality.toLowerCase()) {
    case "major":
      return "major";
    case "minor":
      return "minor";
    case "diminished":
      return "diminished";
    case "augmented":
      return "augmented";
    default:
      return "unknown";
  }
}
