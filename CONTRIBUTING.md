# Contributing

Thanks for helping improve Cancellation-Graveyard! This repo is the **open-core** part of the project — recipes, the overlay UI, and the DOM highlighting engine. One-click AutoPilot automation and backend services live in a separate, closed-source repository, and `src/content/premium-hook.ts` must remain a pure stub.

## TL;DR — Before You Open a PR

1. **Recipe PRs** (`src/recipes/**`) are always welcome and do not require a prior issue.
2. **Code PRs** (`src/content/**`, `src/ui/**`, `scripts/**`, etc.) require an **approved, linked issue** before you open a PR. Unsolicited feature or refactor PRs will be closed without review.
3. **Human accountability applies to everything.** You may use AI tools to assist you, but you must disclose it and personally verify every line, selector, and flow before submitting.

---

## Adding or Updating a Recipe

1. Add or edit the JSON file in `src/recipes/` following the shape documented in [`src/recipes/SCHEMA.md`](src/recipes/SCHEMA.md) and validated by [`src/recipes/schema.json`](src/recipes/schema.json).
2. Add any new filename to `src/recipes/index.json`.
3. Run `npm run lint:recipes` locally — this also runs in CI on every PR that touches `src/recipes/**`.
4. **Manually verify on the live site** and set `lastVerified` to the date you walked through the flow yourself. Do **not** submit AI-guessed URLs, selectors, or cancellation steps.
5. Be conservative with `automation.supported` / `automatable` — when in doubt, mark a step as requiring manual confirmation.

> **Why manual verification matters:** A broken or hallucinated selector fails users mid-cancellation. If you haven't personally loaded the page and clicked through the flow in a real browser, please open an issue instead of a PR.

## Reporting a Broken Recipe

Open an issue with:
- The service name
- The step that failed
- A screenshot or the current DOM selector that should replace the broken one

---

## Code Contributions

### Issue-First Policy
Do not open unsolicited PRs for new features, architectural changes, or refactors. Open an issue first describing the problem and wait for a maintainer to approve the scope before writing code. Tiny, obvious bug fixes (typos, broken links, single-line fixes) are the only exception.

### Guardrails & Boundaries
- Keep the content script and UI decoupled from premium/backend concerns — `src/content/premium-hook.ts` must remain a pure stub matching its exported signatures.
- Keep PRs small and single-purpose. Large multi-file diffs or bundled unrelated changes will be closed.
- Run `npm run typecheck` and `npm run build` before opening a PR.

---

## AI-Assisted Contributions

We don't ban AI coding tools, **we ban unread, unverified output.**

- **Mandatory disclosure:** Every PR must accurately state whether AI tools were used to generate, edit, or suggest code or recipe data.
- **No drive-by AI diffs:** If you cannot explain every line of your PR during review, or if you haven't run the code/flow yourself, do not submit it.
- **No speculative recipes:** LLM-generated cancellation flows based on training data or web summaries are frequently outdated or wrong. Every recipe submission requires live-browser verification.

Maintainers reserve the right to close PRs that appear auto-generated, unreviewed by the author, or out of scope without extended back-and-forth.

---

## Licensing & DCO

By submitting a pull request, you certify the **Developer Certificate of Origin (DCO)**: you have the legal right to submit the contribution under this repository's license (and that it does not contain copy-pasted proprietary code or tainted material).

## Code of Conduct

Be respectful and constructive. This project cancels subscriptions, not patience.