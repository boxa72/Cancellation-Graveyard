import type { SelectorTarget } from "../types";

const HIGHLIGHT_CLASS = "ccp-highlight";
const HIGHLIGHT_ATTR = "data-ccp-highlighted";

export function resolveTarget(target: SelectorTarget): HTMLElement | null {
  const candidates = [target.selector, ...(target.fallbackSelectors ?? [])];

  for (const selector of candidates) {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) return el;
  }

  if (target.textMatch) {
    return findByText(target.textMatch);
  }

  return null;
}

function findByText(text: string): HTMLElement | null {
  const needle = text.trim().toLowerCase();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  let node = walker.nextNode() as HTMLElement | null;

  while (node) {
    const ownText = Array.from(node.childNodes)
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent ?? "")
      .join(" ")
      .trim()
      .toLowerCase();

    if (ownText.includes(needle)) return node;
    node = walker.nextNode() as HTMLElement | null;
  }

  return null;
}

export function highlight(el: HTMLElement): void {
  el.classList.add(HIGHLIGHT_CLASS);
  el.setAttribute(HIGHLIGHT_ATTR, "true");
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function clearHighlights(): void {
  document.querySelectorAll(`[${HIGHLIGHT_ATTR}]`).forEach((el) => {
    el.classList.remove(HIGHLIGHT_CLASS);
    el.removeAttribute(HIGHLIGHT_ATTR);
  });
}
