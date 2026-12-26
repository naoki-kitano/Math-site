// A differently worded application can still give away the whole calculation.
// Use the same numbers to reserve the corresponding prerequisite on a retry.
export function hypotenuseQuestion(a:number, b:number) {
  return `直角を挟む二辺が $${a},${b}$ の三角形の斜辺を求めなさい。`;
}
export function legQuestion(c:number, a:number) {
  return `直角三角形の斜辺が $${c}$、直角を挟む二辺の一方が $${a}$ です。もう一方の辺の長さを求めなさい。`;
}

// Reuse the setting, but ask for a different decision at chapter review.
export const squareFrames = `合同な直角三角形4枚を同じ枠で並べ替えます。余白は一辺 $c$ の正方形から、一辺 $a$ と一辺 $b$ の正方形に変わります。`;
export const squareLengths = {a:2,c:5};
export const squareRemainder = {
  prompt: squareFrames+"$b^2$ を $a,c$ で表し、理由を説明しなさい。",
  hint: "同じ枠から何を引きますか。",
  answer: `同じ外枠から同じ4枚の面積を引くので、余白の面積は等しく、$c^2=a^2+b^2$。全体から一方の正方形の面積を引くと、$b^2=c^2-a^2$ です。`,
};
