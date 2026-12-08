import { useLayoutEffect, type RefObject } from "react";

/** Move just enough to fit the current explanation above the fixed navigation. */
export function useStepAlignment(
  panel: RefObject<HTMLElement | null>,
  step: number | string,
  enabled: boolean,
  keepHeading = false,
) {
  useLayoutEffect(() => {
    const root = panel.current;
    if (!enabled || !root) return;
    const content = root.querySelector("[data-step-content],.basic-passage,.formula-correspondence-readout,.walkthrough-current");
    const figure = root.querySelector(".walkthrough-visuals");
    const controls = root.querySelector(".learning-step-controls");
    if (!content || !controls) return;

    const align = (stepChanged = false) => {
      if (!root.getClientRects().length) return;
      const top = (document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0) + 8;
      const bottom = controls.getBoundingClientRect().top - 8;
      const box = content.getBoundingClientRect();
      // Read the whole check when it fits. On a short screen the new feedback
      // and its repair link take priority over the choices already answered.
      const feedback = content.hasAttribute("data-answer-feedback") && box.height > bottom - top
        ? content.querySelector(".note[role=status]")
        : null;
      const anchor = feedback ?? (keepHeading ? root : content);
      const spaceAbove = anchor.getBoundingClientRect().top - top;
      const overlap = Math.max(box.bottom, figure?.getBoundingClientRect().bottom ?? 0) - bottom;
      const restoreStart = content.hasAttribute("data-step-content") || content.classList.contains("walkthrough-current");
      if (stepChanged && restoreStart && spaceAbove < 0) {
        window.scrollBy({ top: spaceAbove, behavior: "instant" });
      } else if (overlap > 0 && spaceAbove > 0) {
        window.scrollBy({ top: Math.min(overlap, spaceAbove), behavior: "instant" });
      }
    };
    const frame = requestAnimationFrame(() => align(true));
    const observer = new ResizeObserver(() => align());
    observer.observe(content);
    if (figure) observer.observe(figure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [panel, step, enabled, keepHeading]);
}
