# Recipe Schema

Each recipe describes how to cancel a single service's subscription. Recipes are
plain JSON files validated against `schema.json` in CI (`scripts/lint-recipes.ts`).

## Top-level fields

| Field          | Type   | Description                                                        |
| -------------- | ------ | -------------------------------------------------------------------|
| `id`           | string | Kebab-case unique identifier, e.g. `acme-plus`.                    |
| `serviceName`  | string | Human-readable service name shown in the UI.                       |
| `domain`       | string | Domain the recipe activates on (matches subdomains too).           |
| `version`      | string | Semver of the recipe itself, bump on any step change.               |
| `lastVerified` | string | ISO date the recipe was last manually confirmed against the live site. |
| `steps`        | array  | Ordered list of `RecipeStep` (see below).                          |
| `automation`   | object | Automation eligibility metadata (see below).                       |
| `notes`        | string | Optional free-text context, e.g. known quirks.                     |

## `RecipeStep`

| Field          | Type    | Description                                                        |
| -------------- | ------- | ------------------------------------------------------------------|
| `id`           | string  | Unique within the recipe.                                          |
| `description`  | string  | Shown to the user in the overlay.                                  |
| `action`       | enum    | `click` \| `input` \| `navigate` \| `wait` \| `confirm` \| `select` |
| `target`       | object  | Optional `SelectorTarget` (selector + fallbacks + text match).      |
| `value`        | string  | Optional value for `input`/`select` actions.                        |
| `automatable`  | boolean | Whether the premium engine may perform this step without a click.  |
| `darkPatterns` | array   | Known dark patterns present at this step, surfaced as UI warnings. |
| `waitBeforeMs` | number  | Optional delay before evaluating the step.                         |

## `automation`

| Field                 | Type     | Description                                                              |
| --------------------- | -------- | ------------------------------------------------------------------------|
| `supported`           | boolean  | If `false`, the premium engine must refuse to run AutoPilot entirely.   |
| `blocked_by`          | string[] | Non-empty list (e.g. `["captcha"]`) also blocks AutoPilot entirely.     |
| `confirmation_steps`  | string[] | Step ids that require explicit user confirmation even when automatable.|

Any step with `automatable: false` always halts for manual user action,
regardless of `confirmation_steps`.
