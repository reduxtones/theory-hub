export interface ScheduledNote {
  note: string;
  startTime: number;
  duration: number;
  velocity?: number;
}

export interface ChordPlaybackOptions {
  duration?: number;
  velocity?: number;
  arpeggiationDelay?: number;
}

export interface AudioEngine {
  playNote(note: string, duration?: number): Promise<void>;

  playChord(notes: string[], options?: ChordPlaybackOptions): Promise<void>;

  playSequence(events: ScheduledNote[]): Promise<void>;

  stopAll(): void;
}
