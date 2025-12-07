# Codewars

Typescript stack with strict linting, formatting and testing ready to go.

## Commands

- `pnpm install` - install dependencies.
- `pnpm lint` / `pnpm lint:fix` - strict ESLint (flat config).
- `pnpm format` / `pnpm format:check` - Prettier formatting.
- `pnpm typecheck` - TypeScript diagnostics only.
- `pnpm test` / `pnpm test:watch` - Vitest with coverage gates.
- `pnpm dev` - run the demo at `src/examples/demo.ts`.
- `pnpm build` - bundle to `dist` via tsup.

## Structure

- `src/` - sources, entry `src/index.ts`, implementations `src/maskify.ts`, `src/isPangram.ts`, demo `src/examples/demo.ts`.
- `tests/` - unit tests with Vitest.
- `dist/` - build artifacts (after `pnpm build`).

## Code quality

- ESLint (flat) with TypeScript-aware strict rules and import/order.
- Prettier style plus EditorConfig for IDE alignment.
- Husky + lint-staged for pre-commit checks (`pnpm prepare`).
- VS Code settings and recommended extensions for a consistent IDE.

## Hooks

Run `pnpm install` and then `pnpm prepare` to activate the pre-commit hook (lint-staged + Prettier).
