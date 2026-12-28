# Cancellation Graveyard

A browser extension (Manifest V3) that walks you through cancelling
subscriptions step by step, and flags dark patterns — confirmshaming, hidden
costs, forced continuity, and more — along the way.

This is the **open-core** extension: recipes, the overlay UI, and the
highlighting engine are all here and AGPL-licensed. One-click AutoPilot
automation is a premium feature powered by a separate, closed-source engine;
this repo only ships a stub (`src/content/premium-hook.ts`) that redirects to
the upgrade page.

## Development

```bash
npm install
npm run dev       # Vite dev build
npm run build     # production build → dist/
npm run typecheck
npm run lint:recipes
```

Load the extension unpacked from `dist/` via `chrome://extensions` with
Developer Mode enabled.

## Project layout

- `src/content/` — content script: recipe loading, injection, premium stub
- `src/ui/` — overlay UI (React) and DOM highlighting
- `src/recipes/` — JSON cancellation recipes + schema (`schema.json`, `SCHEMA.md`)
- `scripts/lint-recipes.ts` — validates every recipe against the schema, run in CI

## Contributing recipes

See [`src/recipes/SCHEMA.md`](src/recipes/SCHEMA.md) for the recipe format and
[`CONTRIBUTING.md`](CONTRIBUTING.md) for the process.

## License

- **Extension code** (`src/content/`, `src/ui/`, `scripts/`): [GNU AGPL-3.0](LICENSE)
- **Cancellation recipes** (`src/recipes/`): [CC BY-SA 4.0](src/recipes/LICENSE)
- **Premium / AutoPilot backend:** Proprietary, closed-source (not included in this repo)
