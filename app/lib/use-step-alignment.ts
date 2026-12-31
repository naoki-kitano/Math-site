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
    const controls = root.querySelector(".learning-step-controls");
    if (!controls || getComputedStyle(controls).position !== "fixed") return;
    // Opening the full text removes the single step above the disclosure.
    // Restore the start of the reading once, then let the learner scroll.
    const summary = step === "overview" && root.querySelector(":scope > .supplement[open] > summary");
    if (summary) {
      const frame = requestAnimationFrame(() => {
        if (!summary.getClientRects().length) return;
        const first = summary.nextElementSibling;
        const passage = first?.querySelector(".step") ?? first ?? summary;
        const top = (document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0) + 8;
        const bottom = controls.getBoundingClientRect().top - 8;
        const shift = Math.min(summary.getBoundingClientRect().top - top,
          Math.max(0, passage.getBoundingClientRect().bottom - bottom));
        if (Math.abs(shift) > 0.5) window.scrollBy({ top: shift, behavior: "instant" });
      });
      return () => cancelAnimationFrame(frame);
    }
    const content = root.querySelector("[data-step-content],.basic-passage,.formula-correspondence-readout,.walkthrough-current");
    if (!content) return;
    const figure = root.querySelector(".walkthrough-visuals");
    const example = root.closest("article.example");
    const exampleAction = example && root.querySelector(":scope > .supplement:not([open]) > summary");
    const answer = root.closest(".feedback");
    const workedAnswer = root.parentElement === answer ? answer : null;
    const question = answer?.closest(".question");
    const returnPane = workedAnswer?.closest<HTMLElement>("#return-question");
    const prompt = example?.querySelector(":scope > p") ?? question?.querySelector(":scope > div > h3");
    const givens = question?.querySelector(":scope > .question-body > [data-junior-diagram]");
    const returning = root.classList.contains("question") && !!root.closest("#return-question");
    const heading = example?.querySelector(":scope > h2") ?? answer?.querySelector(":scope > h4")
      ?? root.querySelector(":scope > h3") ?? root.closest("section.block")?.querySelector(":scope > h2");
    const saved = heading?.hasAttribute("data-review-saved") ? heading : null;
    const stepTitle = saved && content.querySelector(":scope > .steps > .step > div > strong:first-child");
    const formulaTitle = heading?.parentElement === root && root.classList.contains("formula-correspondence")
      ? heading : null;
    const secondary = root.querySelectorAll(
      ":scope > :is(.supplement,.mathi-visual-options):not([open]) > summary, :scope > .formula-reduced, :scope > .unit-reduced, :scope.repair-reading > .text-link, :scope > .question-help > .text-link",
    );
    // A visual lesson keeps its reference outside the panel so opening it
    // never changes the space for the drawing. Include its closed label
    // only when doing so keeps the entire current step in view.
    const reference = () => root.nextElementSibling?.matches("details.original-explanation:not([open])")
      ? root.nextElementSibling.querySelector(":scope > summary") : null;
    let layoutWidth = window.innerWidth;
    let awaitingFigure = !!(exampleAction && figure?.querySelector("[data-picture-loading]"));
    const align = (stepChanged = false) => {
      if (!root.getClientRects().length) return;
      // A new line for the save confirmation can push the whole question
      // away. Only share the heading row if both labels fit at their
      // actual size. The compact spacing trial below still has to fit.
      if (workedAnswer) {
        const share = !!(saved && stepTitle &&
          content.getBoundingClientRect().right - stepTitle.getBoundingClientRect().right >= saved.getBoundingClientRect().width + 12);
        // Reconsider a clipped prompt on rotation or a change in text
        // size. Keep the scroll offset on an ordinary scroll or toolbar resize.
        if (!stepChanged && (layoutWidth !== window.innerWidth || share !== workedAnswer.hasAttribute("data-share-result"))) {
          workedAnswer.removeAttribute("data-compact-review");
          stepChanged = true;
        }
        layoutWidth = window.innerWidth;
        workedAnswer.toggleAttribute("data-share-result", share);
      }
      const headerBottom = document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0;
      const dock = controls.getBoundingClientRect().top;
      const phoneExample = exampleAction && window.matchMedia("(max-width:759px)").matches;
      // The 44px motion switch already includes space below its text.
      // On short screens keep that padding available for the prompt.
      const switchAtEnd = example && figure?.querySelector(":scope > .moving-figure:only-child > .formula-reduced:last-child");
      const normalClearance = switchAtEnd && window.innerHeight <= 650 ? 4 : 8;
      // A late drawing can push only the last line below the dock.
      // Align once when it arrives, even if the drawing itself fits.
      if (awaitingFigure && !figure?.querySelector("[data-picture-loading]")) {
        awaitingFigure = false;
        if (phoneExample && prompt && prompt.getBoundingClientRect().top >= headerBottom
          && exampleAction.getBoundingClientRect().bottom > dock) stepChanged = true;
      }
      let useOuterPadding = false;
      // Use tighter text spacing only if it keeps the whole question,
      // diagram and disclosure together. The progress line needs 4px.
      // A figure can arrive after the initial step. Recheck the disclosure
      // against the actual drawing as well as its loading placeholder.
      if (phoneExample && example && prompt && !example.hasAttribute("data-compact-example")) {
        // A formula animation can also live inside the worked step itself.
        const height = () => Math.max(exampleAction.getBoundingClientRect().bottom,
          content.getBoundingClientRect().bottom, figure?.getBoundingClientRect().bottom ?? 0)
          - prompt.getBoundingClientRect().top;
        const available = dock - headerBottom - 4;
        const needed = height();
        if (needed > available) {
          example.setAttribute("data-compact-example", "");
          if (height() > available) example.removeAttribute("data-compact-example");
          else stepChanged = true;
        } else {
          // The drawing can fit above the dock with room for the progress
          // bar but not both optional gaps. Don't scroll the entire prompt
          // away over a few pixels or change its line breaks.
          useOuterPadding = needed > dock - headerBottom - 8 - normalClearance;
        }
      }
      const compactExample = useOuterPadding || (phoneExample && example?.hasAttribute("data-compact-example"));
      const top = headerBottom + (compactExample ? 4 : 8);
      const clearance = compactExample ? 0 : normalClearance;
      const bottom = dock - clearance;
      // Keep the entire motion switch above the fixed controls. Reclaim
      // whitespace only when scrolling as far as the title isn't enough.
      const motion = formulaTitle && root.querySelector(":scope > .formula-reduced");
      if (motion && formulaTitle && !root.hasAttribute("data-compact-motion")
        && motion.getBoundingClientRect().bottom - formulaTitle.getBoundingClientRect().top > dock - top) {
        root.setAttribute("data-compact-motion", "");
      }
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
      // Count the last 8px inside the 44px target as clearance. On a very
      // short viewport keep the explanation and its conditions together.
      const motionBottom = motion?.getBoundingClientRect().bottom ?? 0;
      const includeSwitch = motion && formulaTitle && motionBottom - formulaTitle.getBoundingClientRect().top <= dock - top;
      const end = Math.max(measureEnd(box), includeSwitch ? motionBottom - clearance : 0);
      // After a tall step, bring the title back as soon as the next one
      // fits. The panel's padding is optional, the last line is not.
      const titleStart = heading?.parentElement === root && heading.getClientRects().length
        ? heading : root;
      // The initial HTML may already have used the padding to fit a
      // closed row. Keep a visible heading in place when the controls
      // replace their reserved space and the parabola starts to move.
      const panelTop = root.getBoundingClientRect().top;
      const usedPadding = panelTop < top - 1 && (root.hasAttribute("data-opening")
        || (root.classList.contains("parabola-explorer") && titleStart.getBoundingClientRect().top >= top - 1));
      const start = !usedPadding && end - panelTop <= bottom - top ? root : titleStart;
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
      // Use the space from the question to the last action, independently
      // of the scroll offset left by a hint. Fit the drawing and its links
      // together only if reducing the gaps is enough for the whole group.
      // After grading, reserve room for the result at every screen size.
      const status = heading?.parentElement === workedAnswer ? heading : null;
      const room = bottom - top;
      // Tall phones can also run out of space with a multi-line prompt.
      // Use the actual remaining room instead of a viewport height cutoff.
      const narrowReview = workedAnswer && secondary.length > 0
        && window.matchMedia("(max-width:759px)").matches;
      // The upper 8px gap includes the 4px progress line. Its other half
      // can keep the entire tap area above the bottom bar on a short screen.
      const spare = narrowReview || (phoneExample && !compactExample) ? 4 : 0;
      const actionsEnd = () => Math.max(0, ...Array.from(secondary,
        item => item.getBoundingClientRect().bottom - clearance));
      // Saving can leave the graph in view while the last two tap targets
      // extend behind the controls. Check their lower edge after saving too.
      if (prompt && workedAnswer && (stepChanged || shift > 0)
        && ((status && !fitsPrompt)
          || (narrowReview && (!fitsPrompt || promptTop !== statementTop || actionsEnd() - promptTop > room)))) {
        const statusTop = status?.getBoundingClientRect().top;
        if (!workedAnswer.hasAttribute("data-compact-review")) {
          // Even if a long prompt must stay above the viewport, keep the
          // current step and the full tap targets together.
          const needsSpace = Math.max(end, actionsEnd()) - (statusTop ?? box.top) > room;
          workedAnswer.setAttribute("data-compact-review", "prompt");
          const start = prompt.getBoundingClientRect().top;
          const last = measureEnd(content.getBoundingClientRect());
          const includePrompt = last - start <= room && actionsEnd() - start <= room + spare;
          if (includePrompt || (needsSpace && last - start > room)) {
            align(true);
            return;
          }
          workedAnswer.removeAttribute("data-compact-review");
        }
        // With a tall diagram, start at the result instead of hiding
        // the confirmation or letting the top bar cut through it.
        if (statusTop !== undefined && !fitsPrompt && end - statusTop <= dock - headerBottom - 4) {
          spaceAbove = statusTop - top;
          // Use the outer padding when it would otherwise push the saved
          // result behind the header. Leave room for the progress line.
          shift = Math.max(spaceAbove, end - dock);
        }
      }
      // Use spare space for the optional action below a short passage.
      // Never sacrifice the prompt or move a page the learner is reading.
      if (stepChanged || shift > 0) {
        const limit = fitsPrompt ? Math.min(spaceAbove, promptTop - top) : spaceAbove;
        const notes = reference();
        for (const action of notes ? [...secondary, notes] : secondary) {
          const rect = action.getBoundingClientRect();
          // A tall example may already be showing just the diagram.
          // Its upper padding can still fit the entire disclosure below.
          const canUsePadding = (phoneExample && action === exampleAction)
            || (narrowReview && fitsPrompt && promptTop === statementTop);
          if (rect.height && rect.top < bottom + clearance + shift && rect.bottom - bottom <= limit) {
            shift = Math.max(shift, rect.bottom - bottom);
          } else if (canUsePadding && rect.height && rect.bottom - dock <= limit + spare) {
            shift = Math.max(shift, rect.bottom - dock);
          } else if (keepHeading && (root.matches(".mathi-paced-visual, .complex-rotation")
            || (formulaTitle && action === notes))) {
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
        const headingTop = heading === status ? headerBottom + 4 : top;
        if (title.top < headingTop + shift && title.bottom > headerBottom + shift) {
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
        if (intro && intro.top < headerBottom + shift - 2 && intro.bottom > headerBottom + shift) {
          shift = Math.max(shift, Math.min(spaceAbove, intro.bottom - headerBottom));
        }
      }
      // Keep the prompt and figure in place. Try the answer padding first.
      // If the dock still cuts through a label, use the prompt's spare
      // line spacing as well. Each pass advances to the next spacing mode.
      const spacing = workedAnswer?.getAttribute("data-compact-review");
      if (workedAnswer && (stepChanged || shift > 0)
        && spacing !== "prompt"
        && Array.from(secondary).some(action => clippedLabel(action, bottom + clearance + shift))) {
        workedAnswer.setAttribute("data-compact-review", status || spacing === "actions" ? "prompt" : "actions");
        align(true);
        return;
      }
      if (Math.abs(shift) > 0.5) window.scrollBy({ top: shift, behavior: "instant" });
      // A late fragment scroll after a history change targets the section,
      // even if the learner has already opened the explanation. Make that
      // target coincide with the aligned answer without tracking user scroll.
      if (returnPane && (stepChanged || shift > 0)) {
        // The usual sticky progress bar is absent on a return link, so
        // native scroll padding can differ from the top bar's height.
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const offset = returnPane.getBoundingClientRect().top - padding;
        returnPane.style.scrollMarginTop = Math.min(0, offset) + "px";
      }
    };
    let frame = requestAnimationFrame(() => {
      const initialY = window.scrollY;
      align(true);
      // Moving the introduction off a short screen can make the reserved
      // controls fit. Account for them before the first aligned paint so
      // the equation stays put when the real panel takes over.
      if (root.hasAttribute("data-opening") && window.scrollY !== initialY) align(true);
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
      if (!workedAnswer && !formulaTitle && !exampleAction) return align();
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => align());
    });
    observer.observe(content);
    if (saved && stepTitle) {
      observer.observe(saved);
      observer.observe(stepTitle);
    }
    if (formulaTitle) observer.observe(root);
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
      if (formulaTitle) root.removeAttribute("data-compact-motion");
      workedAnswer?.removeAttribute("data-compact-review");
      workedAnswer?.removeAttribute("data-share-result");
      returnPane?.style.removeProperty("scroll-margin-top");
      example?.removeAttribute("data-compact-example");
    };
  }, [panel, step, enabled, keepHeading]);
}
