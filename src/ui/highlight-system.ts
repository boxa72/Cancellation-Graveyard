import type { SelectorTarget } from "../types";

const HIGHLIGHT_CLASS = "ccp-highlight";
const HIGHLIGHT_ATTR = "data-ccp-highlighted";

function querySelectorDeep(root: Document | ShadowRoot, selector: string): HTMLElement | null {
  const direct = root.querySelector<HTMLElement>(selector);
  if (direct) return direct;

  for (const el of root.querySelectorAll<HTMLElement>("*")) {
    if (el.shadowRoot) {
      const found = querySelectorDeep(el.shadowRoot, selector);
      if (found) return found;
    }
  }

  return null;
}

function findByTextDeep(root: Document | ShadowRoot | HTMLElement, needle: string): HTMLElement | null {
  const startNode = root instanceof Document ? root.body : root;
  //if (!startNode) return null;

  const walker = document.createTreeWalker(startNode, NodeFilter.SHOW_ELEMENT);
  let node = walker.nextNode() as HTMLElement | null;

  while (node) {
    const ownText = Array.from(node.childNodes)
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent ?? "")
      .join(" ")
      .trim()
      .toLowerCase();

    if (ownText.includes(needle)) return node;

    if (node.shadowRoot) {
      const inShadow = findByTextDeep(node.shadowRoot, needle);
      if (inShadow) return inShadow;
    }

    node = walker.nextNode() as HTMLElement | null;
  }

  return null;
}

export function resolveTarget(target: SelectorTarget): HTMLElement | null {
  const candidates = [target.selector, ...(target.fallbackSelectors ?? [])];

  for (const selector of candidates) {
    const el = querySelectorDeep(document, selector);
    if (el) return el;
  }

  const textMatch = target.textMatch?.trim();

  if (textMatch !== undefined && textMatch.length > 0) {
    return findByTextDeep(document, textMatch.toLowerCase());
  }

  return null;
}

export function highlight(el: HTMLElement): void {
  el.classList.add(HIGHLIGHT_CLASS);
  el.setAttribute(HIGHLIGHT_ATTR, "true");
  // Inline outline so highlights remain visible inside encapsulated Shadow DOM roots
  el.style.outline = "3px solid #ef4444";
  el.style.outlineOffset = "2px";
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function clearHighlightsDeep(root: Document | ShadowRoot): void {
  root.querySelectorAll<HTMLElement>(`[${HIGHLIGHT_ATTR}]`).forEach((el) => {
    el.classList.remove(HIGHLIGHT_CLASS);
    el.removeAttribute(HIGHLIGHT_ATTR);
    el.style.outline = "";
    el.style.outlineOffset = "";
  });

  for (const el of root.querySelectorAll<HTMLElement>("*")) {
    if (el.shadowRoot) clearHighlightsDeep(el.shadowRoot);
  }
}

export function clearHighlights(): void {
  clearHighlightsDeep(document);
}