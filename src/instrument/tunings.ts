import type { InstrumentTuning } from "./types";

export const STANDARD_GUITAR_TUNING: InstrumentTuning = {
  id: "guitar-standard",
  name: "Standard Guitar",
  openStrings: ["E2", "A2", "D3", "G3", "B3", "E4"],
};

export const DROP_D_TUNING: InstrumentTuning = {
  id: "guitar-drop-d",
  name: "Drop D",
  openStrings: ["D2", "A2", "D3", "G3", "B3", "E4"],
};
