import { useLayoutEffect, type RefObject } from "react";

// A 44px hit area can extend past the bottom of the viewport even when
// its label is fully readable. Measure the ink before changing the spacing.
function clippedLabel(action: Element, edge: number) {
  const box = action.getBoundingClientRect();
  if (!box.height || box.top >= edge + 2 || box.bottom <= edge - 2) return null;
  const range = document.createRange();
  range.selectNodeContents(action);
  const label = range.getBoundingClientRect();
  return label.height > 0 && label.top < edge + 2 && label.bottom > edge - 2 ? label : null;
}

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
    const example = root.closest("article.example");
    const answer = root.closest(".feedback");
    const workedAnswer = root.parentElement === answer ? answer : null;
    const question = answer?.closest(".question");
    const prompt = example?.querySelector(":scope > p") ?? question?.querySelector(":scope > div > h3");
    const givens = question?.querySelector(":scope > .question-body > [data-junior-diagram]");
    const returning = root.classList.contains("question") && !!root.closest("#return-question");
    const heading = example?.querySelector(":scope > h2") ?? answer?.querySelector(":scope > h4")
      ?? root.querySelector(":scope > h3") ?? root.closest("section.block")?.querySelector(":scope > h2");
    const secondary = root.querySelectorAll(
      ":scope > :is(.supplement,.mathi-visual-options):not([open]) > summary, :scope > .formula-reduced, :scope > .unit-reduced, :scope.repair-reading > .text-link, :scope > .question-help > .text-link",
    );
    // A visual lesson keeps its reference outside the panel so opening it
    // never changes the space for the drawing. Include its closed label
    // only when doing so keeps the entire current step in view.
    const reference = () => root.nextElementSibling?.matches("details.original-explanation:not([open])")
      ? root.nextElementSibling.querySelector(":scope > summary") : null;
    const controls = root.querySelector(".learning-step-controls");
    if (!content || !controls || getComputedStyle(controls).position !== "fixed") return;

    const align = (stepChanged = false) => {
      if (!root.getClientRects().length) return;
      const top = (document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0) + 8;
      // The 44px motion switch already includes space below its text.
      // On short screens keep that padding available for the prompt.
      const switchAtEnd = example && figure?.querySelector(":scope > .moving-figure:only-child > .formula-reduced:last-child");
      const clearance = switchAtEnd && window.innerHeight <= 650 ? 4 : 8;
      const bottom = controls.getBoundingClientRect().top - clearance;
      const box = content.getBoundingClientRect();
      // Read the whole check when it fits. On a short screen the new feedback
      // and its repair link take priority over the choices already answered.
      const feedback = content.hasAttribute("data-answer-feedback") && box.height > bottom - top
        ? content.querySelector(".note[role=status]")
        : null;
      // The desktop graph sits in a grid with display:contents. Measure
      // its real children too, as its own box is then empty.
      const measureEnd = (stepBox: DOMRect) => Math.max(stepBox.bottom, figure?.getBoundingClientRect().bottom ?? 0,
        ...Array.from(figure?.querySelectorAll(".focused-coordinate > *") ?? [],
          item => item.getBoundingClientRect().bottom));
      const end = measureEnd(box);
      // After a tall step, bring the title back as soon as the next one
      // fits. The panel's padding is optional, the last line is not.
      const titleStart = heading?.parentElement === root && heading.getClientRects().length
        ? heading : root;
      const start = end - root.getBoundingClientRect().top <= bottom - top ? root : titleStart;
      const anchor = feedback ?? (keepHeading && end - start.getBoundingClientRect().top <= bottom - top ? start : content);
      let spaceAbove = anchor.getBoundingClientRect().top - top;
      const restoreStart = content.hasAttribute("data-step-content") || content.classList.contains("walkthrough-current");
      let shift = Math.max(0, Math.min(end - bottom, spaceAbove));
      if (stepChanged && restoreStart && spaceAbove < 0) shift = spaceAbove;

      // If the full prompt fits, retain it when the next step is shorter.
      // Otherwise start with the current reasoning, never a stray half line.
      // A proof can refer back to a figure even when the long question above
      // it will not fit. Keep the entire figure and explanation in that case.
      const statementTop = prompt?.getBoundingClientRect().top;
      const drawing = givens?.getBoundingClientRect();
      const promptTop = statementTop !== undefined && end - statementTop > bottom - top
        && drawing?.height && end - drawing.top <= bottom - top ? drawing.top : statementTop;
      const fitsPrompt = promptTop !== undefined && end - promptTop <= bottom - top;
      if (promptTop !== undefined && (stepChanged || shift > 0)) {
        const room = promptTop - top;
        if (fitsPrompt) {
          // When only the figure fits, start there instead of revealing
          // the last line of the question under the fixed header.
          if (room < shift || promptTop !== statementTop) shift = room;
        } else if (room < shift && spaceAbove > 0) {
          shift = spaceAbove;
        }
      }
      // When only the diagram fits, try to keep the question too. Use
      // tighter spacing only if the drawing and the actions still fit.
      // After grading, reserve room for the result at every screen size.
      const status = heading?.parentElement === workedAnswer ? heading : null;
      if (prompt && workedAnswer && (stepChanged || shift > 0)
        && (status ? !fitsPrompt : (figure || givens)
          && (!fitsPrompt || promptTop !== statementTop)
          && window.matchMedia("(max-width:759px) and (max-height:740px)").matches)) {
        const statusTop = status?.getBoundingClientRect().top;
        if (!workedAnswer.hasAttribute("data-compact-review")) {
          const room = bottom - top;
          const actionsEnd = () => Math.max(0, ...Array.from(secondary,
            item => item.getBoundingClientRect().bottom - clearance));
          const needsSpace = statusTop !== undefined && Math.max(end, actionsEnd()) - statusTop > room;
          workedAnswer.setAttribute("data-compact-review", "prompt");
          const start = prompt.getBoundingClientRect().top;
          const last = measureEnd(content.getBoundingClientRect());
          const includePrompt = Math.max(last, actionsEnd()) - start <= room;
          if (includePrompt || (needsSpace && last - start > room)) {
            align(true);
            return;
          }
          workedAnswer.removeAttribute("data-compact-review");
        }
        // With a tall diagram, start at the result instead of hiding
        // the confirmation or letting the top bar cut through it.
        if (statusTop !== undefined && end - statusTop <= bottom - top) {
          spaceAbove = statusTop - top;
          shift = spaceAbove;
        }
      }
      // Use spare space for the optional action below a short passage.
      // Never sacrifice the prompt or move a page the learner is reading.
      if (stepChanged || shift > 0) {
        const limit = fitsPrompt ? Math.min(spaceAbove, promptTop - top) : spaceAbove;
        const notes = reference();
        for (const action of notes ? [...secondary, notes] : secondary) {
          const rect = action.getBoundingClientRect();
          if (rect.height && rect.top < bottom + clearance + shift && rect.bottom - bottom <= limit) {
            shift = Math.max(shift, rect.bottom - bottom);
          } else if (keepHeading && root.classList.contains("mathi-paced-visual")) {
            const edge = bottom + clearance;
            const label = clippedLabel(action, edge + shift);
            if (!label) continue;
            // The panel padding can pass behind the header, the title cannot.
            // If the label cannot fit, leave that optional row below the fold.
            const titleRoom = titleStart.getBoundingClientRect().top - top;
            if (label.bottom + 2 - edge <= titleRoom) {
              shift = Math.max(shift, Math.min(rect.bottom - bottom, titleRoom));
            } else if (label.top - edge - 4 >= end - bottom) {
              shift = label.top - edge - 4;
            }
          } else if (workedAnswer?.hasAttribute("data-compact-review")
            && clippedLabel(action, bottom + clearance + shift)) {
            // The remaining space above the prompt can still fit the label
            // even if the full control plus its bottom margin would not fit.
            shift = Math.max(shift, limit);
          }
        }
      }
      if (heading && (stepChanged || shift > 0) && heading.getClientRects().length) {
        const title = heading.getBoundingClientRect();
        if (title.top < top + shift && title.bottom > top + shift - 8) {
          // A clipped section title precedes the question on a return
          // page. Scrolling to the answer in this case loses the whole
          // prompt even when there is room for both prompt and diagram.
          const nextTop = fitsPrompt && title.bottom <= promptTop ? promptTop : box.top;
          shift = Math.max(shift, nextTop - top);
        }
      }
      // A short adjustment or a fragment jump may expose only the last
      // line of the lesson introduction. Keep the whole title or start
      // at the task, without scrolling a student's manual reading.
      if (stepChanged || shift > 0) {
        const intro = (root.closest("#return-question")?.querySelector(":scope > h2")
          ?? document.querySelector(".focused-hero,.review-session .review-leave"))?.getBoundingClientRect();
        const headerBottom = top - 8;
        if (intro && intro.top < headerBottom + shift - 2 && intro.bottom > headerBottom + shift) {
          shift = Math.max(shift, Math.min(spaceAbove, intro.bottom - headerBottom));
        }
      }
      // Keep the prompt and figure in place. If the dock would split a
      // review label, reclaim the padding around this single worked step.
      if (workedAnswer && (stepChanged || shift > 0)
        && !workedAnswer.hasAttribute("data-compact-review")
        && Array.from(secondary).some(action => clippedLabel(action, bottom + clearance + shift))) {
        workedAnswer.setAttribute("data-compact-review", status ? "prompt" : "actions");
        align(true);
        return;
      }
      if (Math.abs(shift) > 0.5) window.scrollBy({ top: shift, behavior: "instant" });
    };
    let frame = requestAnimationFrame(() => {
      align(true);
      // WebKit can position a native fragment after our first measurement,
      // including a different question under the same #return-question.
      if (returning || root.closest(".task-pane:target")) {
        frame = requestAnimationFrame(() => align(true));
      }
    });
    // The worked step can change its own height when a graph finishes
    // measuring. Apply spacing outside the observer's delivery cycle.
    let resizeFrame = 0;
    const observer = new ResizeObserver(() => {
      if (!workedAnswer) return align();
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => align());
    });
    observer.observe(content);
    if (example && prompt) observer.observe(prompt);
    if (givens) observer.observe(givens);
    if (figure) {
      observer.observe(figure);
      figure.querySelectorAll(".focused-coordinate > *").forEach(item=>observer.observe(item));
    }
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      workedAnswer?.removeAttribute("data-compact-review");
    };
  }, [panel, step, enabled, keepHeading]);
}
