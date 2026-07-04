# Contributing to LeetFut

Thanks for wanting to help scout LeetCode's finest ⚽ — bug fixes, new playstyles, sharper scoring, and docs are all welcome.

## Getting started

LeetFut is a [Next.js](https://nextjs.org) (App Router) app in TypeScript, styled with Tailwind. You'll need **Node 20+** and **npm**.

```bash
git clone https://github.com/airajena/leetfut.git
cd leetfut
npm install
npm run dev          # http://localhost:3000
```

Out of the box it runs on a handful of baked sample profiles (awice, votrubac, Errichto, lee215, …), so you can build and click around **without any secrets**.

### Environment (optional)

Create a `.env.local` only if you want the scout counter:

```bash
# Optional: scout counter + card cache. The app is fully functional without it,
# and won't touch a remote Redis you can't reach — just leave it unset.
REDIS_URL=redis://localhost:6379
```

Live scouting itself needs no token or key — LeetCode's public GraphQL endpoint is unauthenticated, so any real username resolves without setup.

## Before you open a PR

Run what CI runs, plus the tests:

```bash
npm run lint      # eslint            (CI runs this)
npm run build     # types + prod build (CI runs this)
npm test          # vitest unit tests (in tests/)
```

- **Tests** live in `tests/` (vitest). Please add or adjust tests for scoring, parsing, or any pure logic you touch.
- **Types** are strict — the build fails on type errors.

## Conventions

- **Commits**: [Conventional Commits](https://www.conventionalcommits.org) — e.g. `feat(scoring): …`, `fix(og): …`, `docs: …`.
- **Branches**: branch off `master`, open your PR against `master`.
- **Style**: match the surrounding code; comments explain the *why*, not the *what*. eslint settles formatting.
- Keep PRs focused. For anything visual (cards, OG images), a before/after screenshot is gold.

## Ideas & bugs

Open an [issue](https://github.com/airajena/leetfut/issues) (there are templates). Good places to start: new playstyles/archetypes, scoring tweaks, language-logo coverage, accessibility, and card/OG rendering.

Found a security issue? Please **don't** open a public issue — see [SECURITY.md](./SECURITY.md).

## Licensing

By contributing, you agree that your contributions are licensed under the project's [LICENSE](./LICENSE).
