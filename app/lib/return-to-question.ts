import type { Exercise } from "../content/lessons";

// A return from help is still the same learning session. The next day's
// review or an ordinary question link should start without this marker.
export function returnToQuestion(
  exercise: Exercise,
  reviewOf?: string,
  origin?: Exercise,
  originReview?: string,
) {
  const query = new URLSearchParams({ exercise: exercise.id, afterHelp: "1" });
  if (reviewOf) query.set("reviewOf", reviewOf);
  if (origin && origin.id !== exercise.id) {
    query.set("from", origin.id);
    if (originReview) query.set("fromReview", originReview);
  }
  return `/learn/${exercise.lesson}?${query}#return-question`;
}

export function reviewLesson(
  slug: string,
  guide: Exercise,
  origin: Exercise,
  originReview?: string,
  trail?: string[],
) {
  const query = new URLSearchParams({ from: origin.id });
  if (originReview) query.set("fromReview", originReview);
  if (trail?.length) {
    query.set("guide", guide.id);
    query.set("trail", trail.join(","));
  }
  return `/learn/${slug}?${query}#${trail?.length ? "targeted-review" : "basics"}`;
}
