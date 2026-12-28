import { createRoot } from "react-dom/client";
import { useState } from "react";
import type { CancellationRecipe } from "../types";
import { executeAutoPilot } from "@premium/hook";
import { resolveTarget, highlight, clearHighlights } from "./highlight-system";

interface OverlayProps {
  recipe: CancellationRecipe;
  isPremium: boolean;
}

function Overlay({ recipe, isPremium }: OverlayProps) {
  const [activeStepId, setActiveStepId] = useState<string | null>(null);

  const showStep = (stepId: string) => {
    clearHighlights();
    const step = recipe.steps.find((s) => s.id === stepId);
    if (step?.target) {
      const el = resolveTarget(step.target);
      if (el) highlight(el);
    }
    setActiveStepId(stepId);
  };

  const runAutoPilot = () => {
    void executeAutoPilot(recipe, null);
  };

  return (
    <div className="ccp-overlay">
      <h1>Cancelling {recipe.serviceName}</h1>
      {recipe.steps.map((step) => (
        <div key={step.id} className="ccp-step" onClick={() => showStep(step.id)}>
          <strong>{step.description}</strong>
          {step.darkPatterns?.map((p) => (
            <span key={p} className="ccp-dark-pattern-badge">
              {p}
            </span>
          ))}
        </div>
      ))}
      {!isPremium && (
        <div className="ccp-upgrade-banner">
          Upgrade to Premium for one-click AutoPilot cancellation.
          <br />
          <button onClick={runAutoPilot}>Try AutoPilot</button>
        </div>
      )}
      {activeStepId && <input type="hidden" value={activeStepId} readOnly />}
    </div>
  );
}

export function mountOverlay(recipe: CancellationRecipe, isPremium: boolean): void {
  const host = document.createElement("div");
  host.id = "cancellation-graveyard-root";
  document.body.appendChild(host);

  const root = createRoot(host);
  root.render(<Overlay recipe={recipe} isPremium={isPremium} />);
}
