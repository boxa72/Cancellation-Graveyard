import type { CancellationRecipe } from "../types";

/**
 * STUB — the open-core build ships no automation engine.
 *
 * The private premium build replaces this module wholesale via a build-time
 * alias (`@premium/hook`) pointed at the real macro engine. The signatures
 * below are the contract the premium engine must implement; do not change
 * them without updating the premium repo in lockstep.
 */

const UPGRADE_URL = "https://cancellation-graveyard.app/upgrade";

export async function executeAutoPilot(
  recipe: CancellationRecipe,
  userToken: string | null,
): Promise<boolean> {
  void recipe;
  void userToken;
  window.open(UPGRADE_URL, "_blank", "noopener,noreferrer");
  return false;
}

export async function getPremiumStatus(): Promise<boolean> {
  return false;
}
