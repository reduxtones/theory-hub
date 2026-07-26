# Contributing to Theory Hub

Thank you for helping build Theory Hub: an educational music-theory application and a reusable, open-source theory engine.

Our goal is not merely to make features work. We want the code to express musical ideas clearly, preserve musical truth, and remain useful as the project grows.

> **Robust with Intent**

## Before You Begin

- Use Node.js 22 or newer.
- Install dependencies with `npm ci` when working from a clean checkout.
- Start every change from an up-to-date `main` branch.
- Keep each branch focused on one coherent story.

```bash
git switch main
git pull
git switch -c feat/example-feature
```

## Branch Names

Use a short prefix that describes the kind of work:

| Prefix      | Purpose                | Example                        |
| ----------- | ---------------------- | ------------------------------ |
| `feat/`     | New capability         | `feat/chord-context`           |
| `fix/`      | Bug correction         | `fix/flat-note-spelling`       |
| `refactor/` | Internal restructuring | `refactor/interval-formatting` |
| `test/`     | Test-only improvement  | `test/minor-scale-harmony`     |
| `docs/`     | Documentation          | `docs/theory-engine-api`       |
| `chore/`    | Tooling or maintenance | `chore/add-ci`                 |

## Design Major Theory Objects First

Before implementing a major engine object, answer **The Five Questions**:

1. What is it?
2. What does it know?
3. What can it do?
4. What should it never know?
5. Would a musician naturally think this way?

Record the answers before implementation. Define the smallest useful first version and explicitly note what is deferred.

## Engineering Principles

### The Engine Owns the Truth

Musical rules belong in `src/theory`, not in React components, instrument views, or audio code. Other layers consume the engine rather than reimplementing it.

### Immutable by Default

Domain objects should not change after construction. Transformations should return new values or new focused objects.

### Expressiveness Over Cleverness

Prefer an API that reads like musical thought:

```ts
const dominant = MusicContext.inKey("C", "major").degree(5);
```

Avoid abstractions that save a few lines while obscuring the musical idea.

### Small, Focused Objects

Each object should have one clear musical responsibility. A scale degree is not a chord; a chord is not a voicing; a voicing is not an instrument rendering.

### Build Features by Composition

Prefer combining focused objects over creating large objects that know everything.

### Public APIs Are Forever

Only `src/theory/index.ts` should expose the public Theory Engine API. Treat every public name, return type, and behavior as a long-term promise.

### Tests Are Documentation

Tests should demonstrate the public musical story rather than inspect private implementation details.

### Leave It Better Than You Found It

Keep changes focused, but clean up nearby confusion when doing so is safe and directly relevant.

## Architecture Boundaries

```text
src/
    theory/       musical truth and domain objects
    instrument/   instrument-specific models and mappings
    audio/        playback and sound concerns
    features/     user-facing feature composition
    components/   presentation
```

Dependencies should generally flow toward the Theory Engine, not from it into UI, audio, or instrument concerns.

Third-party theory libraries are implementation details. Do not expose their naming conventions or object shapes through Theory Hub's public API.

## Implementation Cycle

Use a small feedback loop:

1. Write or update a behavioral test.
2. Implement the smallest behavior that satisfies it.
3. Run the focused test.
4. Refactor while the tests remain green.
5. Repeat until the defined slice is complete.

Run one test file while developing:

```bash
npx vitest run src/test/theory/example.test.ts
```

Or use watch mode:

```bash
npm test
```

## Quality Gate

Before committing work intended for a pull request, run:

```bash
npm run check
```

This runs:

```text
typecheck → tests → lint → production build
```

A change is not ready merely because the editor shows no errors.

## Review Before Committing

Inspect the working tree and staged diff:

```bash
git status
git diff
git add .
git diff --staged
```

Confirm that the commit contains:

- only changes belonging to the branch's story
- no generated output such as `dist/`
- no dependencies such as `node_modules/`
- no debugging code or commented-out experiments
- no credentials, tokens, or other secrets

## Commit Messages

Use Conventional Commit-style messages:

```text
feat: add chord context
fix: preserve flat spelling in major keys
refactor: isolate interval formatting
test: cover cyclic degree navigation
docs: document theory object workflow
chore: add continuous integration
```

A commit should represent one coherent, working statement about the project.

## Pull Requests

Push the branch and open a pull request into `main`:

```bash
git push
gh pr create --fill
```

A pull request should explain:

- what changed
- the musical or architectural decisions involved
- what was intentionally deferred
- how the work was verified

Review every changed file before merging. For focused feature branches, prefer **Squash and merge**.

## Completing a Feature

After the pull request is merged:

```bash
git switch main
git pull
git fetch --prune
```

Then update `ROADMAP.md` when the work completes a meaningful object or milestone.

A major object earns its checkmark only when it has been:

- designed
- implemented
- tested
- reviewed
- merged
- documented on the roadmap

That final update is our **Roadmap Ceremony**: a deliberate record that the object has become part of Theory Hub's permanent musical language.
