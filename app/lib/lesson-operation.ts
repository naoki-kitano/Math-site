import type { ReactNode } from "react";

export const operationAnchor = "math-operation";

export type LessonOperation = {
  title: string;
  /** Each caption describes the drawing at the corresponding integer position. */
  frames: readonly string[];
  // Milliseconds per step when several pieces move together.
  duration?: number;
  draw: (position: number) => ReactNode;
};

/** Some lessons already teach the operation with their own interactive diagram. */
export type OperationMap = Record<string, LessonOperation | "existing">;

// Before the subject module arrives, give the learner the same starting
// conditions. Do not send the drawing function or any later conclusions.
export type OperationOpening = Pick<LessonOperation, "title" | "frames">;

export function operationOpening(scene: OperationMap[string]): OperationOpening | undefined {
  if (!scene || scene === "existing") return;
  return { title: scene.title, frames: scene.frames.slice(0, 1) };
}
