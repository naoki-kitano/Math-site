// Keep the diagram and the fraction tied to the same physical balls.
// R1 leaves the bag for the second draw without replacement.
export const bagBalls = ["R_1", "R_2", "R_3", "B_1", "B_2"];
export function contentsAfterRed(stage:number) {
  const remaining = stage===1 ? bagBalls.slice(1) : bagBalls;
  const red = remaining.filter(ball=>ball.startsWith("R")).length;
  const total = remaining.length;
  return {red, blue:total-red, total};
}

export function redDrawProbability(stage:number) {
  const {red,total} = contentsAfterRed(stage);
  const draw = stage===0 ? "最初" : "次";
  return String.raw`\text{${draw}に赤を引く確率}=\frac${red}${total}`;
}
