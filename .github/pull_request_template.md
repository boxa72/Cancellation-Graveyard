## Summary
<!-- Briefly describe what this PR changes and why. -->

## Type of Change
- [ ] Recipe addition / update (`src/recipes/**` only)
- [ ] Bug fix (small, scoped)
- [ ] Code change / feature (requires approved linked issue)
- [ ] Docs / chores

**Linked issue:** <!-- Required for code PRs (e.g., Fixes #123). Put "N/A — recipe only" if touching only src/recipes/. -->

---

## Verification Checklist

### If touching `src/recipes/**`
- [ ] I manually walked through this cancellation flow on the **live site** in a real browser.
- [ ] `lastVerified` is updated to the date of my manual check.
- [ ] Added any new filename to `src/recipes/index.json`.
- [ ] Kept `automation.supported` / `automatable` conservative (manual confirmation when in doubt).
- [ ] `npm run lint:recipes` passes locally.

### If touching code (`src/content/**`, `src/ui/**`, `scripts/**`, etc.)
- [ ] `src/content/premium-hook.ts` remains a pure stub matching its exported signatures.
- [ ] `npm run typecheck` passes locally.
- [ ] `npm run build` passes locally and the unpacked `dist/` extension was tested in a browser.

---

## AI Disclosure & Accountability (Required)
- [ ] **No** AI tools were used for this PR.
- [ ] **Yes**, AI tools were used (briefly note which parts and how you verified them): <!-- e.g., "Used Claude to draft the selector regex; tested live on X" -->

**By opening this PR, I confirm that:**
- [ ] I have read, tested, and take full personal responsibility for every line in this diff.
- [ ] I have the legal right to submit this contribution under the repository's license (DCO).