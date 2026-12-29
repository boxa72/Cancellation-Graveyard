import { loadRecipeForDomain } from "./recipe-loader";
import { getPremiumStatus } from "@premium/hook";
import { mountOverlay } from "../ui/overlay";

async function init(): Promise<void> {
  const domain = window.location.hostname;
  const recipe = await loadRecipeForDomain(domain);
  if (!recipe) return;

  const isPremium = await getPremiumStatus();
  mountOverlay(recipe, isPremium);
}

init().catch((err: unknown) => {
  console.error("[Cancellation-Graveyard] failed to initialize", err);
});
