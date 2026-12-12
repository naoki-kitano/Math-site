export type XYZ = [number, number, number];
export const cube: XYZ[] = [
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [1, 1, 1],
  [0, 1, 1],
];
export const edges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];
export function project(v: XYZ, angle: number): [number, number] {
  const [x, y, z] = v;
  const dx = (x - 0.5) * Math.cos(angle) - (y - 0.5) * Math.sin(angle);
  const depth = (x - 0.5) * Math.sin(angle) + (y - 0.5) * Math.cos(angle);
  return [160 + 100 * dx, 87 + 40 * depth - 81 * (z - 0.5)];
}
// Viewed from just below the front face. The projection removes
// (-sin(yaw), -cos(yaw), -40/81), the direction toward the viewer.
// The hidden corner is on the opposite upper edge. At a side-on
// view the two edges on the right coincide, so keep a solid outline.
export function hiddenCorner(yaw: number) {
  return yaw > 0 ? 6 : 7;
}
