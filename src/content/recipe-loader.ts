import type { CancellationRecipe } from "../types";

/**
 * Fetches all bundled recipes and returns the one matching the current page's domain, if any.
 */
export async function loadRecipeForDomain(domain: string): Promise<CancellationRecipe | null> {
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  const indexUrl = chrome.runtime.getURL("recipes/index.json");

  let manifest: string[];
  try {
    const res = await fetch(indexUrl);
    manifest = (await res.json()) as string[];
  } catch {
    return null;
  }

  for (const file of manifest) {
    const recipe = await fetchRecipe(file);
    if (recipe && domainMatches(recipe.domain, domain)) {
      return recipe;
    }
  }

  return null;
}

async function fetchRecipe(file: string): Promise<CancellationRecipe | null> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    const url = chrome.runtime.getURL(`recipes/${file}`);
    const res = await fetch(url);
    return (await res.json()) as CancellationRecipe;
  } catch {
    return null;
  }
}

function domainMatches(recipeDomain: string, pageDomain: string): boolean {
  return pageDomain === recipeDomain || pageDomain.endsWith(`.${recipeDomain}`);
}
