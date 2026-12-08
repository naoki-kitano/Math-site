"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { LessonOperation } from "../lib/lesson-operation";
import { useStepAlignment } from "../lib/use-step-alignment";
import LearningStepControls from "./LearningStepControls";
import { MathText } from "./MathText";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

type Props = {
  slug: string;
  operation: LessonOperation;
  onBack?: () => void;
  onContinue?: () => void;
  onProgressChange: (fraction: number) => void;
};

function OperationDrawing({
  operation,
  stage,
  reduced,
}: {
  operation: LessonOperation;
  stage: number;
  reduced: boolean;
}) {
  const [position, setPosition] = useState(0);
  const current = useRef(0);
  useEffect(() => {
    const from = current.current;
    if (from === stage) return;
    let frame: number;
    let start: number | undefined;
    const duration = Math.max(180, Math.min(950, Math.abs(stage - from) * 800));
    const paint = (time: number) => {
      start ??= time;
      const elapsed = reduced ? 1 : Math.min(1, (time - start) / duration);
      const eased = elapsed * elapsed * (3 - 2 * elapsed);
      current.current = from + (stage - from) * eased;
      setPosition(current.current);
      if (elapsed < 1) frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [stage, reduced]);

  return (
    <div
      className="operation-drawing"
      data-position={reduced ? stage : position}
    >
      {operation.draw(reduced ? stage : position)}
    </div>
  );
}

export default function OperationPlayer({
  slug,
  operation,
  onBack,
  onContinue,
  onProgressChange,
}: Props) {
  const [stage, setStage] = useState(0);
  const [manualReduce, setManualReduce] = useState(false);
  const systemReduce = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const reduced = systemReduce || manualReduce;
  const panel = useRef<HTMLElement>(null);
  const last = operation.frames.length - 1;
  useStepAlignment(panel, stage, true, true);

  const go = (next: number) => {
    setStage(next);
    onProgressChange(next / last);
  };
  return (
    <article
      ref={panel}
      className="panel lesson-operation"
      data-operation={slug}
      data-stage={stage}
      data-last={last}
    >
      <h2>
        <MathText text={operation.title} />
      </h2>
      <div className="formula-correspondence-readout">
        <div
          className="operation-captions"
          aria-live="polite"
          aria-atomic="true"
        >
          {operation.frames.map((caption, i) => (
            <p key={i} aria-hidden={i !== stage}>
              <MathText text={caption} />
            </p>
          ))}
        </div>
        <OperationDrawing
          operation={operation}
          stage={stage}
          reduced={reduced}
        />
      </div>
      <LearningStepControls
        onPrevious={stage > 0 ? () => go(stage - 1) : onBack}
        onNext={stage < last ? () => go(stage + 1) : onContinue}
      />
      {!systemReduce && (
        <label className="formula-reduced">
          <input
            type="checkbox"
            checked={manualReduce}
            onChange={(event) => setManualReduce(event.target.checked)}
          />
          動きを減らす
        </label>
      )}
    </article>
  );
}
