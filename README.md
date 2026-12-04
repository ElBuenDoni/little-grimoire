# Little Grimoire

A small web app to browse **Dungeons & Dragons 5th Edition** spells, built with Next.js and TypeScript on top of the public [D&D 5e API](https://www.dnd5eapi.co/).

> Learning project. The goal is to practice TypeScript, React and Next.js (App Router) with a typed and validated data layer.

## Features

- Spell list with level, in a dark fantasy theme (black, blood red and gold).
- Spell detail page: description, range, duration, casting time, school, ritual and concentration flags.
- Proper handling of failures:
  - Unknown spell → custom `not-found` page.
  - Network, HTTP or invalid-data errors on the list → error page with a retry button.

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack, Cache Components enabled)
- React and TypeScript
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Zod](https://zod.dev/) for runtime validation of API responses
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) and [Oxfmt](https://oxc.rs/) for linting and formatting
- pnpm, Node 24

Created from my own Next.js starter template.

## Getting started

Requirements: Node 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script              | Description                        |
| ------------------- | ---------------------------------- |
| `pnpm dev`          | Start the development server       |
| `pnpm build`        | Create a production build          |
| `pnpm start`        | Run the production build           |
| `pnpm lint`         | Lint with Oxlint                   |
| `pnpm lint:types`   | Type-aware lint rules              |
| `pnpm type:check`   | Type-check with TypeScript         |
| `pnpm format`       | Format with Oxfmt                  |
| `pnpm format:check` | Check formatting                   |
| `pnpm check`        | Run all the checks above in one go |

## How data fetching works

All API calls go through a single typed helper, `fetchData`, which never throws:

- It returns a `FetchResult<T>`: either `{ success: true, data }` or `{ success: false, error }`.
- `error` is a discriminated union by `kind`: `network`, `http` (with the status code) or `validation` (Zod error).
- Responses are validated with Zod schemas, and the TypeScript types are inferred from them (`z.infer`), so the schema is the single source of truth.

Components decide what to do with each failure: the detail page calls `notFound()` on a 404, and the list throws so that `error.tsx` takes over.

## Project status

Work in progress.

- [x] Spell list and detail pages
- [x] Typed, validated fetch layer
- [x] 404 and error pages
- [ ] Style the detail page and add a link back to the list
- [ ] Unit tests for `fetchData` (Vitest)
- [ ] Deployment

## Credits

Spell data provided by the [D&D 5e API](https://www.dnd5eapi.co/).

## License

[MIT](./LICENSE)
