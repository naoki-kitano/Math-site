// Start with the chord, then bow it into y = -cos(3πx). Both functions
// run from (0, -1) to (1, 1), with rotational symmetry about (1/2, 0).
// Write u = x - 1/2. The convex combination is
//   H(u) = (1-w)·2u - w·sin(3πu).
// Two extra roots emerge when the central slope 2(1-w) - 3πw reaches 0.
// After that choose their distance d first, then solve H(d) = 0 for w.
// This lets the two marks separate gradually, even near the triple root.
export function intermediateMotion(position: number) {
  const trace = Math.min(1, Math.max(0, position));
  const bend = Math.min(1, Math.max(0, position - 1));
  const split = 0.25;
  const distance = Math.max(0, (bend - split) / (1 - split)) / 3;
  const weight = bend === 1 ? 1 : distance > 0
    ? (2 * distance) / (2 * distance + Math.sin(3 * Math.PI * distance))
    : (bend / split) * 2 / (2 + 3 * Math.PI);
  const height = (x: number) => {
    const u = x - 0.5;
    return (1 - weight) * 2 * u - weight * Math.sin(3 * Math.PI * u);
  };
  const roots = distance === 0 ? [0.5] : [0.5 - distance, 0.5, 0.5 + distance];
  return {trace, bend, height, roots, distance};
}
