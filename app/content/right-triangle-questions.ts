// A differently worded application can still give away the whole calculation.
// Use the same numbers to reserve the corresponding prerequisite on a retry.
export function hypotenuseQuestion(a:number, b:number) {
  return `直角を挟む二辺が $${a},${b}$ の三角形の斜辺を求めなさい。`;
}
export function legQuestion(c:number, a:number) {
  return `直角三角形の斜辺が $${c}$、直角を挟む二辺の一方が $${a}$ です。もう一方の辺の長さを求めなさい。`;
}
