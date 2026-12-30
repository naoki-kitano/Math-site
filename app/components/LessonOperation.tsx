"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LessonOperation, OperationOpening } from "../lib/lesson-operation";
import { useStepAlignment } from "../lib/use-step-alignment";
import LearningStepControls from "./LearningStepControls";
import { MathText } from "./MathText";
import { useFigureMotion } from "../lib/use-figure-motion";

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
    const pace = operation.duration ?? 800;
    const duration = Math.max(180, Math.min(pace + 150, Math.abs(stage - from) * pace));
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
  }, [stage, reduced, operation.duration]);

  return (
    <div
      className="operation-drawing"
      data-position={reduced ? stage : position}
    >
      {operation.draw(reduced ? stage : position)}
    </div>
  );
}

// Keep the same heading, math typesetting and controls while waiting
// for a diagram, following a failed request and during playback.
export function OperationPanel({
  operation,
  slug,
  stage = 0,
  drawing,
  children,
}: {
  operation: OperationOpening;
  slug?: string;
  stage?: number;
  drawing: ReactNode;
  children: ReactNode;
}) {
  const panel = useRef<HTMLElement>(null);
  useStepAlignment(panel, stage, true, true);
  return (
    <article
      ref={panel}
      className="panel lesson-operation"
      data-operation={slug}
      data-stage={slug ? stage : undefined}
      data-last={slug ? operation.frames.length - 1 : undefined}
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
        {drawing}
      </div>
      {children}
    </article>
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
  const {system:systemReduce, reduced, setManual:setManualReduce} = useFigureMotion();
  const last = operation.frames.length - 1;

  const go = (next: number) => {
    setStage(next);
    onProgressChange(next / last);
  };
  return (
    <OperationPanel
      operation={operation}
      slug={slug}
      stage={stage}
      drawing={<OperationDrawing operation={operation} stage={stage} reduced={reduced} />}
    >
      <LearningStepControls
        onPrevious={stage > 0 ? () => go(stage - 1) : onBack}
        onNext={stage < last ? () => go(stage + 1) : onContinue}
      />
      {!systemReduce && (
        <label className="formula-reduced">
          <input
            type="checkbox"
            checked={reduced}
            onChange={(event) => setManualReduce(event.target.checked)}
          />
          動きを減らす
        </label>
      )}
    </OperationPanel>
  );
}
