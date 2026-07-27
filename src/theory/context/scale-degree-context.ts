import { Interval } from "tonal";

import type { PitchClass } from "../types";
import { ChordContext } from "./chord-context";
import type { MusicContext } from "./music-context";

/**
 * Represents one numbered position within a specific musical context.
 *
 * A scale degree is meaningful because of its relationship to a tonic and
 * scale. Instances are created by MusicContext rather than constructed by
 * consumers directly.
 */
export class ScaleDegreeContext {
  readonly #context: MusicContext;
  readonly #number: number;

  public constructor(context: MusicContext, number: number) {
    this.#context = context;
    this.#number = number;

    Object.freeze(this);
  }

  /** Returns the one-based position of this degree within its scale. */
  public number(): number {
    return this.#number;
  }

  /** Returns the key-aware pitch-class spelling of this degree. */
  public note(): PitchClass {
    return this.#context.notes[this.#number - 1];
  }

  /** Returns the ascending interval from the tonic to this degree. */
  public interval(): string {
    const interval = Interval.distance(this.#context.tonic, this.note());

    if (!interval) {
      throw new Error(
        `Could not calculate the interval from "${this.#context.tonic}" to "${this.note()}".`,
      );
    }

    return toConventionalIntervalName(interval);
  }

  /** Constructs the diatonic triad rooted on this scale degree. */
  public triad(): ChordContext {
    const notes = Array.from({ length: 3 }, (_, index) => {
      const noteIndex =
        (this.#number - 1 + index * 2) % this.#context.notes.length;

      return this.#context.notes[noteIndex];
    });

    return ChordContext.fromNotes(this.#context, notes);
  }

  /** Returns the following scale degree, wrapping from the last degree to one. */
  public next(): ScaleDegreeContext {
    const nextNumber = (this.#number % this.#context.notes.length) + 1;

    return this.#context.degree(nextNumber);
  }

  /** Returns the preceding scale degree, wrapping from one to the last degree. */
  public previous(): ScaleDegreeContext {
    const previousNumber =
      ((this.#number - 2 + this.#context.notes.length) %
        this.#context.notes.length) +
      1;

    return this.#context.degree(previousNumber);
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
