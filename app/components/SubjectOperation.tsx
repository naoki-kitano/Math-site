"use client";
import { lazy, Suspense, type ComponentProps } from "react";
import type { Lesson } from "../content/lessons";
import type { OperationMap } from "../lib/lesson-operation";
import OperationPlayer from "./LessonOperation";

type Subject = NonNullable<Lesson["subject"]>;
type Props = Omit<ComponentProps<typeof OperationPlayer>, "operation">;
const loadFor = {
  中学数学: () =>
    import("../content/operations-jr").then((m) => m.operationsJunior),
  数学I: () => import("../content/operations-i").then((m) => m.operationsI),
  数学II: () => import("../content/operations-ii").then((m) => m.operationsII),
  数学III: () =>
    import("../content/operations-iii").then((m) => m.operationsIII),
  数学A: () => import("../content/operations-a").then((m) => m.operationsA),
  数学B: () => import("../content/operations-b").then((m) => m.operationsB),
  数学C: () => import("../content/operations-c").then((m) => m.operationsC),
} satisfies Record<Subject, () => Promise<OperationMap>>;

function playerFor(load: () => Promise<OperationMap>) {
  return lazy(async () => {
    const operations = await load();
    function Player(props: Props) {
      const operation = operations[props.slug];
      if (!operation || operation === "existing") return null;
      return <OperationPlayer {...props} operation={operation} />;
    }
    return { default: Player };
  });
}
const players = Object.fromEntries(
  Object.entries(loadFor).map(([subject, load]) => [subject, playerFor(load)]),
);
export function preloadOperation(subject: Subject) {
  // The actual import also runs when a learner opens a direct link.
  void loadFor[subject]().catch(() => {});
}
export default function SubjectOperation({
  subject,
  ...props
}: Props & { subject: Subject }) {
  const Player = players[subject];
  return (
    <Suspense fallback={<p role="status">図を読み込んでいます。</p>}>
      <Player {...props} />
    </Suspense>
  );
}
