import { twentieths, hundredths } from "./matha-decimal-values";
import type { OperationMap } from "../lib/lesson-operation";
import {
  between,
  clamp,
  dot,
  gold,
  gray,
  ink,
  label,
  line,
  mix,
  polygon,
  ring,
  seq,
  tag,
  teal,
  view,
  words,
  type Point,
} from "../components/MathAOperationDrawing";

function factorArrays(t: number) {
  function tile(i: number, cols: number): Point {
    return [
      160 + ((i % cols) - (cols - 1) / 2) * 21,
      83 + (Math.floor(i / cols) - (12 / cols - 1) / 2) * 21,
    ];
  }
  const start = t <= 1 ? 12 : 6,
    end = t <= 1 ? 6 : 4,
    phase = t <= 1 ? t : t - 1;
  return (
    <>
      {seq(12).map((i) => {
        const p = between(tile(i, start), tile(i, end), phase);
        return (
          <rect
            key={i}
            x={p[0] - 9}
            y={p[1] - 9}
            width="18"
            height="18"
            rx="2"
            fill="#d9eeeb"
            stroke={teal}
          />
        );
      })}
      {Number.isInteger(t) &&
        label([160, 142], ["1\\times12", "2\\times6", "3\\times4"][t], 86)}
    </>
  );
}
function lattice([x, y]: Point): Point {
  return [64 + 29 * x, 132 - 23 * y];
}
function latticeAxes() {
  return (
    <>
      {seq(7).map((i) => (
        <g key={"x" + i}>
          {line(lattice([i, 0]), lattice([i, 4]), "#dae6ea", 1)}
          {label(lattice([i, -0.68]), String(i), 21)}
        </g>
      ))}
      {seq(5).map((i) => (
        <g key={"y" + i}>
          {line(lattice([0, i]), lattice([6, i]), "#dae6ea", 1)}
          {i > 0 && label(lattice([-0.55, i]), String(i), 22)}
        </g>
      ))}
      {line(lattice([0, 0]), lattice([6.5, 0]), ink)}
      {line(lattice([0, 0]), lattice([0, 4.5]), ink)}
      {label(lattice([6.88, 0]), "x", 23)}
      {label(lattice([0.4, 4.7]), "y", 23)}
    </>
  );
}
export const integerOperations: OperationMap = {
  "ma-divisors-primes": view(
    "長方形の縦と横を対にする",
    [
      "12枚の同じタイルを、1行に並べます。",
      "2行にすると、各行は6枚です。",
      "3行にすると、各行は4枚です。縦と横を入れ替えた組も含めると、12の約数が全部見つかります。",
    ],
    factorArrays,
  ),
  "ma-prime-factorization": view(
    "二つの指数の選択を掛け合わせる",
    [
      "$12=2^2\\times3$ の約数を作ります。まず $2$ の因数を使わない、1個使う、2個使う場合に分けます。",
      "それぞれに $3$ を掛けない場合と掛ける場合があり、一組の選択が一つの約数になります。",
    ],
    (t) => (
      <>
        {words([41, 76], "そのまま")}
        {label([41, 125], "\\times3", 50)}
        {[1, 2, 4].map((v, i) => {
          const x = 99 + 70 * i;
          const productY = mix(103, 122, t);
          return (
            <g key={i}>
              {label([x, 31], "2^" + i)}
              {tag([x, 69], String(v), teal)}
              <g opacity={clamp(t)}>
                {line([x, 84], [x, productY - 14], gray)}
                {tag([x, productY], String(3 * v), gold)}
              </g>
            </g>
          );
        })}
      </>
    ),
  ),
  "ma-gcd-lcm": view(
    "両方にある素因数を対にする",
    [
      "$12=2\\times2\\times3$ と $18=2\\times3\\times3$ の素因数を並べます。",
      "両方にある $2$ 一つと $3$ 一つを重ねると、共通に取れる最大の積は $6$ です。",
    ],
    (t) => {
      const vals = [2, 2, 3, 2, 3, 3],
        start: Point[] = [
          [103, 49],
          [156, 49],
          [209, 49],
          [103, 118],
          [156, 118],
          [209, 118],
        ];
      const end: Point[] = [
        [59, 49],
        [123, 81],
        [194, 81],
        [123, 81],
        [194, 81],
        [257, 118],
      ];
      return (
        <>
          <g opacity={1 - clamp(t*3)}>
            {label([47, 49], "12")}
            {label([47, 118], "18")}
          </g>
          {vals.map(
            (v, i) =>
              (t !== 1 || (i !== 3 && i !== 4)) && (
                <g key={i}>
                  {tag(
                    [mix(start[i][0],end[i][0],t*2),mix(start[i][1],end[i][1],2*t-1)],
                    String(v),
                    v === 2 ? teal : gold,
                  )}
                </g>
              ),
          )}
          {t === 1 && words([158, 117], "共通の因数")}
        </>
      );
    },
  ),
  "ma-quotient-remainder": view(
    "下の倍数から右へ進む",
    [
      "$-7$ は、$3$ の倍数 $-9$ と $-6$ の間にあります。",
      "小さい方の $-9$ から右へ $2$ 進むと $-7$。商は $-3$、余りは $2$ です。",
    ],
    (t) => {
      const x = (n: number) => 65 + 34 * (n + 10);
      return (
        <>
          {line([42, 89], [281, 89], ink)}
          {seq(7).map((i) => {
            const n = i - 10;
            return (
              <g key={n}>
                {line([x(n), 84], [x(n), 95], gray)}
                {label([x(n), 111], String(n), 28)}
              </g>
            );
          })}
          {[-9, -6].map((n) => (
            <g key={n}>{dot([x(n), 89], 4, ink)}</g>
          ))}
          {line([x(-9), 71], [mix(x(-9), x(-7), t), 71], teal, 3)}
          {dot([mix(x(-9), x(-7), t), 71], 5, teal)}
        </>
      );
    },
  ),
  "ma-parity-proofs": view(
    "二つの余りを一組にする",
    [
      "奇数の $3$ 個と $5$ 個を二つずつ組にすると、それぞれ一つ余ります。",
      "余った二つも組になります。奇数どうしの和では、この二つの余りが偶数の組を作ります。",
    ],
    (t) => {
      const start: Point[] = [
        [52, 73],
        [72, 73],
        [109, 73],
        [169, 73],
        [189, 73],
        [223, 73],
        [243, 73],
        [277, 73],
      ];
      return (
        <>
          {[
            [62, 73],
            [179, 73],
            [233, 73],
          ].map(([x, y], i) => (
            <rect
              key={i}
              x={x - 19}
              y={y - 12}
              width="38"
              height="24"
              rx="8"
              fill="none"
              stroke={gray}
            />
          ))}
          {start.map((p, i) => {
            const end: Point = i === 2 ? [151, 115] : i === 7 ? [171, 115] : p;
            return (
              <g key={i}>
                {dot(between(p, end, t), 6, i === 2 || i === 7 ? gold : teal)}
              </g>
            );
          })}
          <rect
            x="142"
            y="103"
            width="38"
            height="24"
            rx="8"
            fill="none"
            stroke={gold}
            opacity={clamp(t)}
          />
        </>
      );
    },
  ),
  "ma-remainder-classification": view(
    "三つの余りを二乗して振り分ける",
    [
      "$3$ で割った余りが $0,1,2$ の整数は、二乗したときそれぞれ $0^2,1^2,2^2$ と同じ余りになります。",
      "$0$ は余り $0$ へ、$1$ と $4$ は余り $1$ へ。平方の余りとして $2$ は現れません。",
    ],
    (t) => {
      const start: Point[] = [
          [72, 58],
          [157, 58],
          [244, 58],
        ],
        end: Point[] = [
          [81, 113],
          [201, 113],
          [248, 113],
        ];
      return (
        <>
          <g opacity={clamp(t)}>
            {words([81, 148], "余り0")}
            {words([226, 148], "余り1")}
          </g>
          {[0, 1, 2].map((n, i) => (
            <g key={n}>
              {tag(
                between(start[i], end[i], t),
                n + "^2",
                i === 0 ? gold : teal,
                40,
              )}
            </g>
          ))}
        </>
      );
    },
  ),
  "ma-divisibility-digits": view(
    "十のまとまりから3の倍数を取る",
    [
      "$23$ を十のまとまり2個と、一の玉3個に分けます。",
      "各まとまりから9個ずつ取り除くと、残るのは $2+3=5$ 個。3の倍数を取り除いたので、3で割る余りは変わりません。",
    ],
    (t) => {
      return (
        <>
          {seq(23).map((i) => {
            const group = Math.floor(i / 10),
              idx = i % 10,
              keep = group === 2 || idx === 9;
            const from: Point =
              group < 2
                ? [
                    51 + group * 86 + (idx % 3) * 17,
                    40 + Math.floor(idx / 3) * 17,
                  ]
                : [232 + (idx % 2) * 18, 53 + Math.floor(idx / 2) * 19];
            const survivor = group < 2 ? group : 2 + idx,
              end: Point = keep
                ? [103 + survivor * 29, 113]
                : [from[0], from[1] - 18];
            const p = between(from, end, t);
            return (
              <g key={i} opacity={keep ? 1 : 1 - 0.88 * clamp(t)}>
                {dot(p, 6, keep ? teal : gray)}
              </g>
            );
          })}
        </>
      );
    },
  ),
  "ma-euclidean-algorithm": view(
    "同じ長さを取って余りを比べる",
    [
      "長さ21と15の二本の帯を同じ目盛りで測ります。",
      "上の帯から長さ15を取ると6が残ります。21と15をともに割り切る長さは6も割り切り、逆に15と6を割り切れば21も割り切れます。",
    ],
    (t) => {
      const unit = 9,
        left = 57,
        y = mix(66, 107, t);
      return (
        <>
          {label([34, 66], "21", 32)}
          {label([34, 107], "15", 32)}
          <rect
            x={left}
            y="59"
            width={21 * unit}
            height="14"
            fill="none"
            stroke={gray}
            strokeDasharray="4 3"
          />
          <rect
            x={left}
            y="100"
            width={15 * unit}
            height="14"
            fill="#e2eeec"
            stroke={teal}
          />
          <rect
            x={left}
            y={y - 7}
            width={15 * unit}
            height="14"
            fill="#d5eee8"
            stroke={teal}
          />
          <rect
            x={left + 15 * unit}
            y="59"
            width={6 * unit}
            height="14"
            fill="#f4e2c2"
            stroke={gold}
          />
          <g opacity={clamp(t)}>{label([left + 18 * unit, 42], "6")}</g>
        </>
      );
    },
  ),
  "ma-linear-diophantine": view(
    "一定の歩幅で整数解をたどる",
    [
      "$2x+3y=12$ 上の格子点 $(0,4)$ から始めます。",
      "$x$ を3増やし、$y$ を2減らすと左辺の増減が相殺します。二つの格子点の間には別の整数解はありません。",
      "もう一歩で $(6,0)$ です。この歩幅を逆にも繰り返せます。",
    ],
    (t) => {
      const p = lattice([3 * t, 4 - 2 * t]);
      return (
        <>
          {latticeAxes()}
          {line(lattice([0, 4]), lattice([6, 0]), gray, 1.5, true)}
          {[0, 1, 2].map((i) => (
            <g key={i}>{dot(lattice([3 * i, 4 - 2 * i]), 4, ink)}</g>
          ))}
          {line(lattice([0, 4]), p, teal, 3)}
          {ring(p, 6, gold)}
        </>
      );
    },
  ),
  "ma-integer-count-conditions": view(
    "使える格子点を残す",
    [
      "$2x+3y=12$ を満たし $x,y$ がともに $0$ 以上になる格子点は、軸上の両端も含む三点です。",
      "両方が正という条件にすると、軸上の二点が外れて $(3,2)$ だけが残ります。",
    ],
    (t) => (
      <>
        {latticeAxes()}
        {line(lattice([0, 4]), lattice([6, 0]), gray, 1.5, true)}
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={i === 1 ? 1 : 1 - 0.7 * t}>
            {dot(lattice([3 * i, 4 - 2 * i]), 5, i === 1 ? teal : gold)}
          </g>
        ))}
        {(
          [
            [0, 4],
            [6, 0],
          ] as Point[]
        ).map((v, i) => {
          const [x, y] = lattice(v);
          return (
            <g key={i}>
              {line(
                [x - 7, y + 7],
                between([x - 7, y + 7], [x + 7, y - 7], t),
                ink,
                2,
              )}
            </g>
          );
        })}
      </>
    ),
  ),
  "ma-terminating-recurring": view(
    "一つの区画をさらに五等分する",
    [
      `帯を20等分し、${twentieths}区画を塗ります。`,
      `各区画をさらに5等分すると、塗った部分は100等分のうち${hundredths}区画です。$\\frac{${twentieths}}{20}=\\frac{${hundredths}}{100}=${hundredths/100}$`,
    ],
    (t) => {
      const x = 40,
        y = 32,
        w = 240,
        h = 106;
      return (
        <>
          <rect x={x} y={y} width={w} height={h} fill="white" stroke={ink} />
          <rect
            x={x}
            y={y}
            data-twentieths={twentieths}
            width={(twentieths * w) / 10}
            height={h / 2}
            fill="#b6e0d8"
          />
          {seq(11).map((i) => (
            <g key={i}>
              {line([x + (w * i) / 10, y], [x + (w * i) / 10, y + h], gray, 1)}
            </g>
          ))}
          {line([x, y + h / 2], [x + w, y + h / 2], gray, 1)}
          {seq(9)
            .filter((i) => i !== 4)
            .map((i) => {
              const yy = y + (h * (i + 1)) / 10;
              return (
                <g key={i}>{line([x, yy], [mix(x, x + w, t), yy], gray, 1)}</g>
              );
            })}
        </>
      );
    },
  ),
  "ma-binary-notation": view(
    "13個を2の累乗のまとまりへ移す",
    [
      "13個の同じ玉を $8,4,2,1$ 個のまとまりで表します。",
      "8個と4個のまとまりを取り、1個余ります。2の位は空いたままなので、二進法で $1101_{(2)}$ です。",
    ],
    (t) => (
      <>
        {[8, 4, 2, 1].map((n, i) => (
          <g key={n}>
            {label([56 + 69 * i, 143], String(n))}
            {line([31 + 69 * i, 125], [81 + 69 * i, 125], gray)}
          </g>
        ))}
        {seq(13).map((i) => {
          const start: Point = [46 + (i % 7) * 37, 48 + Math.floor(i / 7) * 37];
          const group = i < 8 ? 0 : i < 12 ? 1 : 3,
            idx = i < 8 ? i : i < 12 ? i - 8 : 0;
          const dest: Point = [
            42 + 69 * group + (idx % 3) * 14,
            110 - Math.floor(idx / 3) * 17,
          ];
          return <g key={i}>{dot(between(start, dest, t), 5.8, teal)}</g>;
        })}
      </>
    ),
  ),
  "ma-coordinates-space": view(
    "$y$ 座標が $0$ の点はどこにあるか",
    [
      "原点から点 $(3,0,-2)$ まで、座標の順に移動します。",
      "$x$ 軸の正の向きに $3$ 進みます。$y$ 座標は $0$ なので奥へは進みません。",
      "$z$ 軸の負の向きに $2$ 進みます。$y$ 座標はずっと $0$ なので、点は $xz$ 平面上にあります。",
    ],
    (t) => {
      const unit = 33;
      const o: Point = [100, 70],
        p: Point = [o[0] + 3 * unit, o[1]],
        q: Point = [p[0], p[1] + 2 * unit];
      return (
        <>
          {polygon(
            [
              [60, 31],
              [229, 31],
              [229, 150],
              [60, 150],
            ],
            "#e5f2ee",
            gray,
          )}
          {line([60, o[1]], [248, o[1]], ink)}
          {line([o[0], 154], [o[0], 24], ink)}
          {line(o, [48, 38], gray, 1.5, true)}
          {label([257, o[1]], "x")}
          {label([o[0], 13], "z")}
          {label([40, 29], "y")}
          {label([o[0] - 12, o[1] + 13], "O")}
          {line(o, between(o, p, t), teal, 3)}
          {line(p, between(p, q, t - 1), gold, t > 1 ? 3 : 0)}
          {t >= 1 && label([p[0], p[1] - 16], "3", 25)}
          {t === 2 && (
            <>
              {line([o[0], q[1]], q, gray, 1, true)}
              {label([o[0] - 18, q[1]], "-2", 32)}
            </>
          )}
          {dot(t <= 1 ? between(o, p, t) : between(p, q, t - 1), 4, ink)}
        </>
      );
    },
  ),
  "ma-mathematics-activities": view(
    "二人で取る数を3個にそろえる",
    [
      "石を1個か2個ずつ交互に取り、最後に取った人が勝ちです。相手の番に6個残っています。",
      "相手が2個取ったら、自分は1個取ります。相手の番に3個残ります。",
      "次に相手が1個取ったら、自分は2個取って終わります。各回、相手と自分の合計は3個です。",
    ],
    (t) => (
      <>
        {seq(6).map((i) => {
          const pair = i < 3 ? 0 : 1,
            idx = i % 3,
            them = pair === 0 ? idx < 2 : idx === 0;
          const phase = clamp(2 * (t - pair) - (them ? 0 : 1));
          const start: Point = [60 + 40 * i, 87],
            end: Point = [60 + 40 * i, them ? 43 : 129];
          return (
            <g key={i}>
              {dot(
                between(start, end, phase),
                9,
                phase > 0 ? (them ? gold : teal) : ink,
              )}
            </g>
          );
        })}
        {words([27, 42], "相手", gold)}
        {words([27, 129], "自分", teal)}
      </>
    ),
  ),
  "ma-integers-check": view(
    "長方形を同じ正方形で敷きつめる",
    [
      "縦12、横18の長方形に、まず一辺12の正方形を一つ置きます。",
      "残る長方形は横6、縦12です。ここに入る一辺6の正方形で元の長方形も敷きつめられます。",
    ],
    (t) => {
      const x = 74,
        y = 33,
        s = 9;
      return (
        <>
          <rect
            x={x}
            y={y}
            width={18 * s}
            height={12 * s}
            fill="#f1f8f7"
            stroke={ink}
            strokeWidth="2"
          />
          <rect
            x={x}
            y={y}
            width={12 * s}
            height={12 * s}
            fill="#d8ede8"
            stroke={teal}
            strokeWidth="2"
          />
          {line(
            [x + 12 * s, y + 6 * s],
            [mix(x + 12 * s, x + 18 * s, t), y + 6 * s],
            gold,
            2.3,
          )}
          {line([x, y + 6 * s], [mix(x, x + 12 * s, t), y + 6 * s], teal, 1.6)}
          {line([x + 6 * s, y], [x + 6 * s, mix(y, y + 12 * s, t)], teal, 1.6)}
          {label([x + 9 * s, 155], "18")}
          {label([x - 20, y + 6 * s], "12")}
          {label([x + 15 * s, y - 14], "6", 32)}
        </>
      );
    },
  ),
};
