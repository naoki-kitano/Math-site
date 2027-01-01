// One small example is shared by the plot, the solution and the counterexample.
export const pairedRecords: [number, number][] = [[1, 1], [2, 3], [3, 2]];

// Keep each y attached to its dot. Only its partner x changes when the
// second column is sorted on its own. Positions between rows are for drawing
// only. Don't count them as observations or compute r during the move.
export function exchangeRows(t: number) {
  const progress = Math.min(1, Math.max(0, 1 - Math.abs(1 - t)));
  return pairedRecords.map(([x, y]) => {
    const row = x + (y - x) * progress;
    const offset = (x - y) * 17 * Math.sin(Math.PI * progress);
    return {x, y, row, offset};
  });
}

// Keep two participants in each group. The other pairs change places in
// opposite arcs, so each participant can be followed across the comparison.
export function balanceExperience(t: number) {
  return Array.from({length:8}, (_, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const direction = [0, 1, -1, 0][col];
    return {
      x: [39, 112, 208, 281][col] + direction * 48 * (1 - Math.cos(Math.PI * t)),
      y: 60 + 70 * row - direction * 19 * Math.sin(Math.PI * t),
      experienced: col < 2,
    };
  });
}
