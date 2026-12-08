"use client";
import { useRef, useState } from "react";
import { useStepAlignment } from "../lib/use-step-alignment";
import {
  preparationChecks,
  prerequisiteById,
} from "../content/prerequisite-checks";
import { lessons, exercises } from "../content/lessons";
import { knownExercise } from "../content/foundation-links";
import { useQuery } from "../lib/use-query";
import { CheckCard, RepairCard, ReviewLessonLink } from "./ReviewGuide";
import LearningStepControls from "./LearningStepControls";

export default function Preparation({
  slug,
  onComplete,
  onProgressChange,
}: {
  slug: string;
  onComplete: () => void;
  onProgressChange?: (progress: number) => void;
}) {
  const checks = preparationChecks(slug);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<
    "question" | "correct" | "feedback" | "repair"
  >("question");
  const panel = useRef<HTMLDivElement>(null);
  const needsReview = phase === "feedback" || phase === "repair";
  const origin = knownExercise(useQuery().get("from"), exercises);
  const check = checks[index];
  useStepAlignment(panel, `${index}-${phase}`, !!check);
  if (!check) return null;
  const target = prerequisiteById.get(check.id);
  const repair =
    needsReview && target
      ? lessons
          .find((l) => l.slug === target.lesson)
          ?.supplements.find((s) => s.id === target.repair)
      : undefined;
  const next = () => {
    if (index + 1 === checks.length) return onComplete();
    setIndex(index + 1);
    setPhase("question");
  };
  return (
    <>
      <h2>{phase === "repair" ? check.title : "必要な基礎を確かめる"}</h2>
      <div className="panel" ref={panel}>
        <div
          data-step-content=""
          data-answer-feedback={
            phase === "correct" || phase === "feedback" ? "" : undefined
          }
        >
          {phase === "repair" && repair ? (
            <>
              <RepairCard repair={repair} />
              <LearningStepControls
                onNext={() => setPhase("question")}
                nextLabel="元の問いに戻る"
              />
            </>
          ) : (
            <>
              <CheckCard
                key={check.id}
                check={check}
                onResult={(correct) => {
                  setPhase(correct ? "correct" : "feedback");
                  onProgressChange?.((index + 1) / checks.length);
                }}
                advance={{
                  label: index + 1 < checks.length ? "次の確認へ" : "次へ",
                  run: next,
                }}
              />
              {needsReview &&
                (repair ? (
                  <button
                    className="text-link"
                    onClick={() => setPhase("repair")}
                  >
                    {check.title}を復習する
                  </button>
                ) : (
                  origin && (
                    <ReviewLessonLink slug={check.lesson} exercise={origin}>
                      {check.title}を復習する
                    </ReviewLessonLink>
                  )
                ))}
            </>
          )}
        </div>
      </div>
    </>
  );
}
