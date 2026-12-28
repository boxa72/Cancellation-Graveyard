import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import type { CancellationRecipe } from "../types";
import { executeAutoPilot } from "@premium/hook";
import { resolveTarget, highlight, clearHighlights } from "./highlight-system";

interface OverlayProps {
  recipe: CancellationRecipe;
  isPremium: boolean;
}

function isElementVisible(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0 && window.getComputedStyle(el).visibility !== "hidden";
}

function Overlay({ recipe, isPremium }: OverlayProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [targetEl, setTargetEl] = useState<Element | null>(null);
  const [targetVisible, setTargetVisible] = useState(true);

  const currentStep = recipe.steps[stepIndex];

  useEffect(() => {
    clearHighlights();
    if (!currentStep?.target) {
      setTargetEl(null);
      setTargetVisible(true);
      return;
    }

    const target = currentStep?.target;
    if (!target) {
      setTargetEl(null);
      setTargetVisible(true);
      return;
    }

    const check = () => {
      const el = resolveTarget(target);
      if (el && isElementVisible(el)) {
        highlight(el);
        setTargetEl(el);
        setTargetVisible(true);
      } else {
        setTargetEl(el ?? null);
        setTargetVisible(false);
      }
    };

    check();
    // Re-check briefly in case a tab switch or delayed modal just fired
    const timer = window.setInterval(check, 400);
    return () => window.clearInterval(timer);
  }, [stepIndex, currentStep]);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, recipe.steps.length - 1));
    setStepIndex(clamped);
  };

  const clickAndNext = () => {
    if (targetEl && targetVisible && targetEl instanceof HTMLElement) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      targetEl.click();
    }
    if (stepIndex < recipe.steps.length - 1) {
      window.setTimeout(() => goTo(stepIndex + 1), 150);
    }
  };

  const runAutoPilot = () => {
    void executeAutoPilot(recipe, null);
  };

  return (
    <div className="ccp-overlay">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>Cancelling {recipe.serviceName}</h1>
      </div>

      {!showAll ? (
        <div className="ccp-step-active">
          <div style={{ fontSize: "12px", opacity: 0.7, margin: "8px 0 4px" }}>
            Step {stepIndex + 1} of {recipe.steps.length}
          </div>
          <strong>{currentStep.description}</strong>
          <div style={{ marginTop: "6px" }}>
            {currentStep.darkPatterns?.map((p) => (
              <span key={p} className="ccp-dark-pattern-badge">
                {p}
              </span>
            ))}
          </div>
          {!targetVisible && currentStep.target && (
            <div style={{ fontSize: "12px", color: "#b45309", marginTop: "6px" }}>
              This button isn&apos;t visible on screen yet — complete the previous step on the page (or wait a moment if a modal is loading).
            </div>
          )}
          <div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
            <button onClick={() => goTo(stepIndex - 1)} disabled={stepIndex === 0}>
              Back
            </button>
            <button
              onClick={clickAndNext}
              disabled={!targetVisible && Boolean(currentStep.target)}
              title="Clicks the highlighted element on the page and moves to the next step"
            >
              {currentStep.action === "confirm" ? "Click & Confirm" : "Click & Next"}
            </button>
            <button
              onClick={() => goTo(stepIndex + 1)}
              disabled={stepIndex === recipe.steps.length - 1}
            >
              Skip
            </button>
          </div>
        </div>
      ) : (
        recipe.steps.map((step, idx) => (
          <div
            key={step.id}
            className="ccp-step"
            style={{
              fontWeight: idx === stepIndex ? 700 : 400,
              cursor: "pointer",
            }}
            onClick={() => goTo(idx)}
          >
            <strong>
              {idx + 1}. {step.description}
            </strong>
            {step.darkPatterns?.map((p) => (
              <span key={p} className="ccp-dark-pattern-badge">
                {p}
              </span>
            ))}
          </div>
        ))
      )}

      <div style={{ marginTop: "10px" }}>
        <button
          style={{
            fontSize: "12px",
            background: "none",
            border: "none",
            textDecoration: "underline",
            cursor: "pointer",
            padding: 0,
          }}
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? "Switch to step-by-step view" : "View all steps"}
        </button>
      </div>

      {!isPremium && (
        <div className="ccp-upgrade-banner">
          Upgrade to Premium for one-click AutoPilot cancellation.
          <br />
          <button onClick={runAutoPilot}>Try AutoPilot</button>
        </div>
      )}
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