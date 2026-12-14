import type { WarmupRepair } from "./warmup-repairs";

// A worked example and an independent check. No lesson credit is given
// for opening the worked solution.
export function card(title: string, text: string, check: string, answer: string, tex = ""): WarmupRepair {
  return { title, text, check, answer, tex };
}

const m = String.raw;
export const signedSquare = card(
  "何を二つ掛けるか",
  "かっこの中の負号も含めて、同じ数を二つ掛けます。負の数どうしの積は正です。",
  "$(-7)^2$ を計算しなさい。",
  m`$(-7)\times(-7)=49$ です。`,
  m`(-6)^2=(-6)\times(-6)=36`,
);
export const monomialSquare = card(
  "数も文字も二つずつ掛ける",
  "$3x$ を二つ掛けると、$3$ も $x$ も二つずつあります。",
  "$(4y)^2$ を計算しなさい。",
  m`$4\times4=16$、$y\cdot y=y^2$ なので $16y^2$ です。`,
  m`(3x)^2=3\cdot3\cdot x\cdot x=9x^2`,
);
export const coordinates = card(
  "横の位置を先に読む",
  "点 $(6,-7)$ は、原点から右へ $6$、下へ $7$ の位置です。",
  "点 $(-3,2)$ の横座標と縦座標は？",
  "左へ $3$、上へ $2$ なので、横座標は $-3$、縦座標は $2$ です。",
);
export const zeroProduct = card(
  "積が 0 になるとき",
  "$0$ でない数どうしの積は $0$ になりません。少なくとも一方の因数が $0$ です。",
  "$(x-4)(x+1)=0$ なら、どんな場合がありますか。",
  "$x-4=0$ または $x+1=0$。つまり $x=4,-1$ です。",
  m`ab=0\ \Longleftrightarrow\ a=0\ \text{または}\ b=0`,
);
export const nonnegativeRoot = card(
  "根号が表す方を選ぶ",
  m`$4$ と $-4$ は、どちらも二乗すると $16$。$\sqrt{16}$ は、そのうち $0$ 以上の方です。`,
  m`$\sqrt{169}$ はいくつですか。`,
  m`$13^2=(-13)^2=169$ なので、負でないほうを選び、$\sqrt{169}=13$ です。`,
);
