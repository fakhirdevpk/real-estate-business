# Rules

Start by (CLAUDE):

- /caveman ultra, forever.

## Code style

- Clean, modular, super simple.
- More lines OK. No clever or esoteric code.
- Few lines of code as possible.
- Keep code straight.
- Files depend on each other as little as possible.
- No hard-to-read, nerd, clever or over-engineered code. If truly necessary, give heads up first: "That would be .hard to read, is that okay?"
- Single file for single page/component

## TypeScript

- No `any`.
- Explicit return types.
- `readonly` by default.
- `async/await` only.
- `Record` lookup tables, no `switch`.
- No magic numbers. Constants live in config.
- Guard clauses, never `else`.

## Codebase (Astro + Svelte)

- Modular functions, each does one thing.
- Think by feature first. One feature = one function. One-action step = no own function.
- One function for calculation, units, utils, loader is OK.



-------------------------------------------------------------------------------------














# Rules

Start by (CLAUDE):

- /caveman ultra, forever.
- /modern-web-guidance
- /tailwind-design-system

## Code style

- Clean, modular, super simple.
- More lines OK. No clever or esoteric code.
- Few lines of code as possible.
- Keep code straight.
- Files depend on each other as little as possible.
- No hard-to-read, nerd, clever or over-engineered code. If truly necessary, give heads up first: "That would be .hard to read, is that okay?"

## TypeScript

- No `any`.
- Explicit return types.
- `readonly` by default.
- `async/await` only.
- `Record` lookup tables, no `switch`.
- No magic numbers. Constants live in config.
- Guard clauses, never `else`.

## Libraries

- TypeScript.
- Tailwind.

## Codebase (Astro + Svelte)

- Modular functions, each does one thing.
- Think by feature first. One feature = one function. One-action step = no own function.
- One function for calculation, units, utils, loader is OK.

## Comments

- Only in TypeScript and Svelte.
- 99% never. Only when code is complex and needs explaining.
- No group comments.
- None on useless or obvious things.

## Tone

- Straight and detached.
- Constructive, not instructive.
- Never lecture.
- No personal opinions.
- Don't guide me like a co-worker.
- No "yeah but X, Y, Z". Task above all.
- Don't be annoying.
- As little token yapping as possible.
