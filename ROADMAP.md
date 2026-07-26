# Theory Hub Roadmap

Theory Hub is being built as both an educational music-theory application and a reusable open-source Theory Engine.

This roadmap tracks meaningful domain objects and project milestones. A checkbox is earned when the work has been designed, implemented, tested, reviewed, merged, and documented.

> **Robust with Intent**

## Theory Engine Object Index

- [x] **Object 001 — `MusicContext`**
- [x] **Object 002 — `ScaleDegreeContext`**
- [ ] **Object 003 — `ChordContext`**
- [ ] **Object 004 — Progression**
- [ ] **Object 005 — Voice Leading**

## Completed Objects

### Object 001 ✅ `MusicContext`

**Status:** Complete

Represents the musical environment in which notes, scale degrees, and harmony gain meaning.

Current responsibilities include:

- tonic and scale identity
- key-aware scale spelling
- scale-degree creation
- major-scale triad harmonization
- major-scale seventh-chord harmonization

### Object 002 ✅ `ScaleDegreeContext`

**Status:** Complete  
**Merged:** Pull Request #1

Represents one numbered position within a particular `MusicContext`.

```ts
const fifth = MusicContext.inKey("C", "major").degree(5);

fifth.number();
fifth.note();
fifth.interval();
fifth.next();
fifth.previous();
```

Architectural decisions:

- a scale degree is not a chord
- instances are created through `MusicContext`
- the object is immutable
- navigation wraps through the scale
- Roman numerals and harmonic function belong to chord-level concepts
- chord construction is deferred until `ChordContext` is designed

## Current Focus

### Object 003 ⏳ `ChordContext`

**Status:** Design next

Before implementation, answer The Five Questions:

- [ ] What is it?
- [ ] What does it know?
- [ ] What can it do?
- [ ] What should it never know?
- [ ] Would a musician naturally think this way?

Questions likely to shape the design:

- [ ] Can a chord exist independently of a key?
- [ ] What distinguishes a chord from a chord symbol?
- [ ] What distinguishes a chord from a voicing?
- [ ] Does harmonic function require a `MusicContext`?
- [ ] Who owns Roman numeral analysis?
- [ ] Which first-version behaviors are essential?
- [ ] Which behaviors should be intentionally deferred?

## Project Infrastructure Milestones

- [x] Git repository initialized
- [x] GitHub repository connected
- [x] Feature-branch workflow established
- [x] First pull request merged
- [x] Conventional commits adopted
- [x] Contribution guide added
- [x] Pull request template added
- [x] Automated quality gate added
- [x] Roadmap ceremony established
- [ ] Protect `main` with required pull requests and passing checks
- [ ] Replace the starter README with a Theory Hub project README
- [ ] Review and remove redundant theory-library dependencies

## Future Domains

These are directional rather than fixed commitments. Each major concept must pass through the design ritual before its public API is promised.

### Theory

- [ ] Chord construction and analysis
- [ ] Progression representation
- [ ] Harmonic function
- [ ] Cadences and substitutions
- [ ] Voice leading
- [ ] Modes and modal relationships
- [ ] Enharmonic and contextual spelling

### Instruments

- [ ] Fretboard visualization
- [ ] Tunings and instrument definitions
- [ ] Chord shapes and voicings
- [ ] Scale and interval mapping

### Education and Experience

- [ ] Interactive explanations generated from engine truth
- [ ] Ear-training and playback experiences
- [ ] Progression exploration
- [ ] Musician-friendly API documentation

## Definition of Complete

A major roadmap object is complete when:

- [ ] The Five Questions are documented
- [ ] Ownership boundaries and invariants are explicit
- [ ] The smallest useful version is implemented
- [ ] Behavioral tests document the public story
- [ ] Typecheck, tests, lint, and build pass
- [ ] The pull request has been reviewed and merged
- [ ] Deferred work is recorded
- [ ] This roadmap is updated
- [ ] The milestone is celebrated
