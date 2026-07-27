<p align="center">
  <img src="assets/theory-hub-mark.svg" width="260" alt="Theory Hub Logo">
</p>

<h1 align="center">Theory Hub</h1>

<h2 align="center">
  Robust with Intent.
</h2>

<p align="center">
  <strong>Helping people transform isolated musical ideas into connected understanding.</strong></br>
  Building a trustworthy foundation for music theory software through thoughtful domain modeling.
</p>

---

Theory Hub is an educational music theory application and reusable TypeScript music theory engine.

Rather than treating music theory as a collection of calculations, Theory Hub models musical knowledge through small, explicit domain objects. Each object represents one well-defined concept with carefully considered responsibilities, dependencies, and boundaries.

The goal is to build a trustworthy foundation for music theory software that is readable, testable, and extensible.

---

## Why Theory Hub?

Most music theory software focuses on displaying results.

Theory Hub focuses on **modeling musical truth**.

Every major object exists to answer a single question about music, and nothing more.

Instead of building one large theory engine, Theory Hub is developed as a collection of focused domain objects that compose together into richer musical understanding.

---

<p align="center">

![Build](https://img.shields.io/github/actions/workflow/status/reduxtones/theory-hub/ci.yml?label=build)

![License](https://img.shields.io/github/license/reduxtones/theory-hub)

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)

</p>

---

# Example

```ts
import { MusicContext } from "./src/theory";

const key = MusicContext.inKey("C", "major");

const dominant = key.degree(5).triad();

console.log(dominant.notes());
// ["G", "B", "D"]

console.log(dominant.isDiatonic());
// true

const borrowed = key.chord("Fm");

console.log(borrowed.notes());
// ["F", "Ab", "C"]

console.log(borrowed.chromaticNotes());
// ["Ab"]
```

The objects describe musical facts without prematurely inferring interpretation.

---

# Architecture

Theory Hub is intentionally built from small domain objects.

```text
MusicContext
        │
        ├──────────────┐
        ▼              ▼
ScaleDegreeContext   ChordContext
        │              │
        └──────►───────┘
                      │
                      ▼
              ProgressionContext
                      │
                      ▼
              HarmonyAnalyzer
```

Each layer builds upon trustworthy information from the layers beneath it.

Foundational objects describe musical truth.

Higher-level objects interpret that truth.

---

# Design Philosophy

Theory Hub is developed **one domain object at a time.**

Before implementation, every major object answers five architectural questions.

1. What is it?
2. What does it know?
3. What can it do?
4. What does it depend on?
5. What depends on it?

These questions establish clear responsibilities before any code is written.

The result is an architecture where:

- every object has a single responsibility
- impossible states are difficult to construct
- interpretation is separated from description
- dependencies flow in one direction
- musical concepts remain understandable in isolation

---

# Current Progress

| Status | Object             |
| ------ | ------------------ |
| ✅     | MusicContext       |
| ✅     | ScaleDegreeContext |
| ✅     | ChordContext       |
| 🚧     | ProgressionContext |
| ⬜     | HarmonyAnalyzer    |

See the project roadmap for the complete development plan.

---

# Quality

Every change to Theory Hub passes a complete quality gate before merging.

```bash
npm run check
```

This verifies:

- TypeScript type checking
- Unit tests
- ESLint
- Production build

Behavioral tests are preferred over implementation tests to ensure the public API remains stable while allowing internal implementation to evolve.

---

# Development

Clone the repository and install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Run the complete quality gate.

```bash
npm run check
```

---

# Contributing

Theory Hub follows a feature-branch workflow.

Each completed object follows the same lifecycle:

1. Design
2. Implementation
3. Behavioral tests
4. Quality gate
5. Pull Request
6. Review
7. Merge
8. Roadmap update

The roadmap documents the current architectural direction, while the contributing guide describes the development workflow in more detail.

---

# Project Principles

Theory Hub values:

- Musical correctness
- Explicit architecture
- Small, composable domain objects
- Immutable models where practical
- Comprehensive automated testing
- Readable code over clever code
- Deliberate evolution over premature abstraction

Every object should make the overall theory model easier to understand.

---

# Roadmap

Theory Hub is being developed incrementally.

Each completed object becomes a permanent part of the project's architectural foundation before the next object begins.

Current focus:

> **Object 004 — ProgressionContext**

---

## License

This project is licensed under the MIT License.

---

> **Robust with Intent.**
>
> Building a trustworthy foundation for music theory software through careful domain modeling, comprehensive testing, and deliberate architectural design.
