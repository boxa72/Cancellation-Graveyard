# Contributing

Thanks for helping improve Cancellation Co-Pilot! This repo is the open-core
part of the project — recipes, UI, and the highlighting engine. There is no
premium/automation code here, and contributions to this repo should stay that
way.

## Adding or updating a recipe

1. Add a JSON file to `src/recipes/` following the shape documented in
   [`src/recipes/SCHEMA.md`](src/recipes/SCHEMA.md) and validated by
   [`src/recipes/schema.json`](src/recipes/schema.json).
2. Add the filename to `src/recipes/index.json`.
3. Run `npm run lint:recipes` locally — this also runs in CI on every PR that
   touches `src/recipes/**`.
4. Set `lastVerified` to the date you manually walked through the flow on the
   live site.
5. Be conservative with `automation.supported` / `automatable` — when in
   doubt, mark a step as requiring manual confirmation.

## Reporting a broken recipe

Open an issue with the service name, the step that failed, and (if possible)
a screenshot or the current selector that should replace the broken one.

## Code contributions

- Keep the content script and UI framework-agnostic of any premium concerns —
  `src/content/premium-hook.ts` must remain a pure stub matching its exported
  signatures.
- Run `npm run typecheck` before opening a PR.
- Small, focused PRs are easier to review than large ones.

## Code of conduct

Be respectful and constructive. This project cancels subscriptions, not
patience.
