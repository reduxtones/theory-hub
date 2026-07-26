import { Scale } from "tonal";
import type { ScaleContext } from "../types";

export function createScaleContext(
  tonic: string,
  scaleType: string,
): ScaleContext {
  const scale = Scale.get(`${tonic} ${scaleType}`);

  if (scale.empty || scale.notes.length === 0) {
    throw new Error(`Unknown scale: "${tonic} ${scaleType}"`);
  }

  return {
    tonic,
    scaleType,
    notes: scale.notes,
  };
}
