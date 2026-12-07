// Shared type definitions for recipes, extension state, and dark-pattern metadata.

export type DarkPattern =
  | "roach-motel"
  | "confirmshaming"
  | "hidden-cost"
  | "forced-continuity"
  | "misdirection"
  | "obstruction"
  | "fake-urgency"
  | "trick-question";

export interface SelectorTarget {
  /** CSS selector used to locate the element on the page. */
  selector: string;
  /** Optional human-readable text used as a fallback matcher when the selector fails. */
  textMatch?: string;
  /** Optional list of fallback selectors tried in order if the primary selector fails. */
  fallbackSelectors?: string[];
}

export interface RecipeStep {
  id: string;
  description: string;
  action: "click" | "input" | "navigate" | "wait" | "confirm" | "select";
  target?: SelectorTarget;
  value?: string;
  /** Whether this step can be safely automated without a human clicking it. */
  automatable: boolean;
  /** Dark patterns known to appear at this step, surfaced in the UI as warnings. */
  darkPatterns?: DarkPattern[];
  /** Milliseconds to wait before evaluating this step, if the site is slow to render. */
  waitBeforeMs?: number;
}

export interface AutomationMeta {
  /** Whether the recipe's automation flow is supported at all. */
  supported: boolean;
  /** Reasons automation is blocked (e.g. CAPTCHA, phone-required, legal hold). Non-empty blocks execution. */
  blocked_by: string[];
  /** Step ids that require explicit user confirmation before proceeding, even if automatable. */
  confirmation_steps: string[];
}

export interface CancellationRecipe {
  id: string;
  serviceName: string;
  domain: string;
  version: string;
  lastVerified: string;
  steps: RecipeStep[];
  automation: AutomationMeta;
  notes?: string;
}
