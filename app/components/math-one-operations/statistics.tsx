import {
  amber,
  blue,
  Card,
  Dot,
  lightAmber,
  lightBlue,
  line,
  MathLabel,
  m,
  mix,
  phase,
  point,
  scene,
  Segment,
  Word,
} from "./drawing";
import type { Point } from "./drawing";

function durations(t: number) {
  return (
    <>
      {[4, 7, 9].map((value, i) => (
        <g key={i}>
          <Word p={[67 + i * 89, 22]}>{["生徒ア", "生徒イ", "生徒ウ"][i]}</Word>
          <Segment
            a={[67 + 89 * i, 55]}
            b={[67 + 89 * i, mix(55, 95, t)]}
            color={line}
            dash
          />
          <Card p={[67 + 89 * i, mix(53, 110, t)]} value={String(value)} />
        </g>
      ))}
      <Word p={[160, 147]}>通学時間（分）</Word>
    </>
  );
}
function histogram(t: number) {
  const values = [2, 5, 5, 8, 10, 12, 14, 15, 18, 19, 21, 24];
  const stacks = [0, 0, 0, 0, 0];
  return (
    <>
      <Segment a={[27, 120]} b={[291, 120]} color={line} />
      {[0, 5, 10, 15, 20, 25].map((n, i) => (
        <MathLabel key={n} p={[30 + 50 * i, 136]} tex={String(n)} width={24} />
      ))}
      <g opacity={phase((t - 0.45) / 0.35)}>
        <Word p={[20, 36]}>人数</Word>
        {[1, 2, 3].map((n) => <g key={n}>
          <Segment a={[25, 120 - 22 * n]} b={[30, 120 - 22 * n]} color={line} />
          <MathLabel p={[16, 120 - 22 * n]} tex={String(n)} width={21} />
        </g>)}
      </g>
      {values.map((n, i) => {
        const bin = Math.floor(n / 5),
          level = stacks[bin]++;
        const [x, y] = point(
          [39 + 21 * i, 30],
          [55 + 50 * bin, 109 - 22 * level],
          t,
        );
        return (
          <g key={i}>
            <rect
              x={x - mix(9, 24.5, t)}
              y={y - 10.5}
              width={mix(18, 49, t)}
              height={21}
              fill={bin === 1 ? lightAmber : lightBlue}
              stroke={bin === 1 ? amber : blue}
            />
            <MathLabel p={[x, y]} tex={String(n)} width={26} />
          </g>
        );
      })}
      <Word p={[160, 156]}>所要時間（分）</Word>
    </>
  );
}
function leveling(t: number) {
  const vals = [1, 3, 5],
    average = 3;
  return (
    <>
      <Segment a={[29, 130]} b={[286, 130]} color={line} />
      <Segment a={[29, 76]} b={[286, 76]} color={amber} dash />
      {vals.map((n, i) => {
        const h = mix(n, average, t) * 18;
        return (
          <g key={n}>
            <rect
              x={55 + 70 * i}
              y={130 - h}
              width={36}
              height={h}
              stroke={blue}
              fill={lightBlue}
            />
            <MathLabel
              p={[73 + 70 * i, 145]}
              tex={t === 0 ? String(n) : t === 1 ? "3" : ""}
            />
          </g>
        );
      })}
      <MathLabel p={[292, 75]} tex="3" width={20} />
    </>
  );
}
function quartiles(t: number) {
  const values = [8, 1, 5, 2, 7, 4, 9],
    sorted = [...values].sort((a, b) => a - b);
  const x = (v: number) => 34 + (v - 1) * 31;
  // Values in each row already have the same relative order before and after sorting.
  const sortingRows = [25, 61, 97, 61, 97, 61, 61];
  return (
    <>
      <g opacity={phase(t, 1)}>
        <Segment a={[23, 119]} b={[295, 119]} color={line} />
        <Segment a={[x(1), 90]} b={[x(9), 90]} />
        <rect
          x={x(2)}
          y="78"
          width={x(8) - x(2)}
          height="24"
          stroke={blue}
          fill={lightBlue}
        />
        <Segment a={[x(5), 78]} b={[x(5), 102]} color={amber} />
        {[1, 9].map((n) => (
          <Segment key={n} a={[x(n), 83]} b={[x(n), 97]} />
        ))}
      </g>
      {values.map((n, i) => {
        const ordered = sorted.indexOf(n);
        const sortedP: Point = [40 + 40 * ordered, 59];
        const sortingY = sortingRows[i];
        const p: Point = t <= 1
          ? [
              mix(40 + 40 * i, sortedP[0], phase((t - 0.2) / 0.6)),
              t < 0.2 ? mix(37, sortingY, t / 0.2) : mix(sortingY, sortedP[1], phase((t - 0.8) / 0.2)),
            ]
          : point(sortedP, [x(n), 137], t - 1);
        return (
          <g
            key={n}
            opacity={t > 1 && ![1, 2, 5, 8, 9].includes(n) ? 1 - (t - 1) : 1}
          >
            <MathLabel
              p={p}
              tex={String(n)}
              color={n === 5 ? amber : blue}
              width={24}
            />
          </g>
        );
      })}
    </>
  );
}
function comparison(t: number) {
  const x = (v: number) => 44 + 38 * v;
  return (
    <>
      <Segment a={[30, 71]} b={[291, 71]} color={line} />
      {[0, 1, 2, 3, 4, 5, 6].map((v, i) => (
        <Dot
          key={i}
          p={[x(i === 2 ? 2 - t : v), i === 2 ? 59 - 9 * t : 59]}
          color={i === 2 ? amber : blue}
        />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((v) => (
        <MathLabel key={v} p={[x(v), 85]} tex={String(v)} width={20} />
      ))}
      <Segment a={[x(0), 121]} b={[x(6), 121]} color={blue} />
      <rect
        x={x(1)}
        y="108"
        width={x(5) - x(1)}
        height="26"
        stroke={blue}
        fill={lightBlue}
      />
      <Segment a={[x(3), 108]} b={[x(3), 134]} color={amber} />
      {[0, 6].map((n) => (
        <Segment key={n} a={[x(n), 114]} b={[x(n), 128]} />
      ))}
    </>
  );
}
function deviations(t: number) {
  const vals = [2, 4, 4, 6],
    scale = 15,
    q = phase(t, 1);
  return (
    <>
      {vals.map((v, i) => {
        const x = 49 + i * 72,
          dev = v - 4,
          base = 92,
          dist = scale * Math.abs(dev);
        return (
          <g key={i}>
            <MathLabel p={[x, 139]} tex={String(v)} />
            <Segment a={[x - 19, base]} b={[x + 22, base]} color={line} />
            <Dot p={[x, base - scale * dev]} color={dev < 0 ? amber : blue} />
            <Segment
              a={[x, base]}
              b={[x, base - dev * scale * phase(t)]}
              color={dev < 0 ? amber : blue}
              width={3}
            />
            {t === 1 && dev !== 0 && <MathLabel p={[x + 25, base - dev * scale / 2]} tex={String(dev)} width={32} />}
            <rect
              x={x}
              y={dev > 0 ? base - dist : base}
              width={dist * q}
              height={dist}
              fill={dev < 0 ? lightAmber : lightBlue}
              stroke={dev < 0 ? amber : blue}
              opacity={q}
            />
            {q === 1 && dev !== 0 && <MathLabel p={[x + dist / 2, base - dev * scale / 2]} tex="4" width={22} />}
          </g>
        );
      })}
      <Word p={[160, 26]}>平均 4 からのずれ</Word>
    </>
  );
}
function varianceSquares(t: number, standard: boolean) {
  const vals = standard ? [0, 4, 4, 0] : [1, 2, 4, 5];
  const meanArea = vals.reduce((n, v) => n + v * v, 0) / vals.length;
  const scale = 14,
    last = Math.sqrt(meanArea);
  return (
    <>
      <Word p={[158, 25]}>
        {standard ? "偏差の絶対値を一辺にとる" : "記録の値を一辺にとる"}
      </Word>
      {vals.map((n, i) => {
        const area = mix(n * n, meanArea, t),
          w = Math.sqrt(area) * scale,
          c = 47 + i * 73;
        return (
          <g key={i}>
            <rect
              x={c - w / 2}
              y={116 - w}
              width={w}
              height={w}
              fill={lightBlue}
              stroke={blue}
            />
            {w === 0 && <Dot p={[c, 116]} r={2} />}
            {t === 1 && (!standard || i === 0) && (
              <MathLabel p={[c, 116 - w / 2]} tex={standard ? "8" : "11.5"} width={41} />
            )}
            <MathLabel
              p={[c, 138]}
              tex={
                t === 1
                  ? standard
                    ? m`2\sqrt2`
                    : ""
                  : t === 0
                    ? String(n)
                    : ""
              }
              width={69}
            />
          </g>
        );
      })}
      {standard && t === 1 && (
        <Segment
          a={[47 - (last * scale) / 2, 116]}
          b={[47 + (last * scale) / 2, 116]}
          color={amber}
          width={3}
        />
      )}
    </>
  );
}
function scatter(t: number, means: boolean) {
  const x = (n: number) => 65 + n * 55,
    y = (n: number) => 127 - n * 29;
  const records = [
    [1, 1],
    [2, 3],
    [3, 2],
  ];
  return (
    <>
      <Segment a={[48, 127]} b={[270, 127]} color={line} />
      <Segment a={[65, 140]} b={[65, 19]} color={line} />
      <MathLabel p={[281, 127]} tex="x" width={22} />
      <MathLabel p={[58, 12]} tex="y" width={19} />
      {[1, 2, 3].map((v) => (
        <g key={v}>
          <MathLabel p={[x(v), 143]} tex={String(v)} width={20} />
          <MathLabel p={[50, y(v)]} tex={String(v)} width={18} />
        </g>
      ))}
      {means && (
        <>
          <Segment a={[x(2), y(0)]} b={[x(2), y(3.5)]} color={amber} dash />
          <Segment a={[x(0), y(2)]} b={[x(3.5), y(2)]} color={amber} dash />
        </>
      )}
      {records.map(([a, b], i) => (
        <g key={a}>
          {means ? (
            <>
              <Segment a={[x(a), y(b)]} b={[mix(x(a), x(2), t), y(b)]} />
              <Segment
                a={[mix(x(a), x(2), t), y(b)]}
                b={[mix(x(a), x(2), t), mix(y(b), y(2), t)]}
                color={amber}
              />
            </>
          ) : (
            <Segment a={[x(a), y(0)]} b={[x(a), y(b * t)]} dash />
          )}
          <Dot
            p={[x(a), y(means ? b : b * t)]}
            color={i === 0 ? amber : blue}
          />
        </g>
      ))}
    </>
  );
}
function groupPoints(t: number) {
  const groups = [
    [
      [1, 2],
      [2, 1],
      [2, 3],
      [3, 2],
    ],
    [
      [6, 7],
      [7, 6],
      [7, 8],
      [8, 7],
    ],
  ];
  return (
    <>
      <Segment a={[39, 129]} b={[285, 129]} color={line} />
      <Segment a={[39, 129]} b={[39, 18]} color={line} />
      <Word p={[218, 148]}>アイス販売数</Word>
      <Word p={[69, 13]}>プール来場者数</Word>
      {groups.map((group, g) => (
        <g key={g}>
          {group.map(([x, y], i) => (
            <Dot
              key={i}
              p={[48 + x * 25, 125 - y * 11]}
              color={g && t > 0.5 ? amber : blue}
            />
          ))}
          <ellipse
            cx={48 + (g ? 7 : 2) * 25}
            cy={125 - (g ? 7 : 2) * 11}
            rx={32 * t}
            ry={18 * t}
            stroke={g ? amber : blue}
            fill="none"
          />
          <g opacity={t}>
            <Word p={[g ? 251 : 102, g ? 75 : 70]} color={g ? amber : blue}>
              {g ? "暑い日" : "涼しい日"}
            </Word>
          </g>
        </g>
      ))}
    </>
  );
}
function tail(t: number) {
  // Binomial probabilities for ten independent fair tosses, shown in units of one equiprobable ordered outcome.
  const counts = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1],
    base = 123;
  return (
    <>
      <Segment a={[26, base]} b={[298, base]} color={line} />
      <Segment a={[27, base]} b={[27, 40]} color={line} />
      <Word p={[42, 22]}>並び方（通り）</Word>
      {[100, 200].map((n) => <MathLabel key={n} p={[14, base - 0.35 * n]} tex={String(n)} width={28} />)}
      {counts.map((v, i) => {
        const x = 31 + i * 24,
          h = v * 0.35;
        return (
          <g key={i}>
            <rect
              x={x}
              y={base - h}
              width="17"
              height={h}
              fill={i >= 9 ? amber : blue}
              opacity={i >= 9 ? 1 : 1 - 0.65 * t}
            />
            {[0, 5, 9, 10].includes(i) && (
              <MathLabel p={[x + 8, 140]} tex={String(i)} width={21} />
            )}
          </g>
        );
      })}
      <g opacity={t}>
        <path
          d="M244 125V102H291V125"
          stroke={amber}
          fill="none"
          strokeWidth="2"
        />
        <Segment a={[267, 98]} b={[267, 61]} dash color={amber} />
      </g>
      <g opacity={t}>
        <Word p={[267, 49]}>観測以上</Word>
      </g>
      <Word p={[117, 155]}>表の回数</Word>
    </>
  );
}
function survey(t: number) {
  const rows = ["午前", "午後", "夕方"];
  return (
    <>
      <Word p={[87, 19]}>来場した人</Word>
      <Word p={[242, 19]}>聞き取った人</Word>
      {rows.map((word, row) => (
        <g key={word}>
          <Word p={[37, 52 + 39 * row]}>{word}</Word>
          {Array.from({ length: 5 }, (_, i) => {
            const a: Point = [72 + 15 * i, 51 + 39 * row];
            return (
              <g key={i}>
                <Dot p={a} color={row === 0 ? amber : blue} />
                {row === 0 && (
                  <Dot p={point(a, [214 + 15 * i, 51], t)} color={amber} />
                )}
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}
export const dataOperations = {
  "m1-data-reading": scene(
    "一人の記録を一つずつ取り出す",
    [
      m`三人に通学時間を聞きました。一人につき一つ、分を単位に記録します。`,
      m`三つの値を集めると通学時間のデータになります。数値は人を示す番号ではありません。`,
    ],
    durations,
  ),
  "m1-histogram": scene(
    "一人ずつ階級の柱に積む",
    [
      m`十二人の所要時間を幅 $5$ 分の階級に分けます。左端を含み、右端を除きます。`,
      m`$5,5,8$ は同じ階級の三人分。値を一つずつ積んだ高さが度数です。$10$ は次の階級へ入ります。`,
    ],
    histogram,
  ),
  "m1-representative-values": scene(
    "合計を保って同じ高さにならす",
    [
      m`三人の値 $1,3,5$ を柱にします。高い柱から低い柱へ同じ量だけ移します。`,
      m`合計 $9$ を三人に等分すると高さは全て $3$。これが平均です。`,
    ],
    leveling,
  ),
  "m1-boxplot": scene(
    "並べた値から箱とひげの位置を取る",
    [
      m`七つの値 $8,1,5,2,7,4,9$ を小さい順に並べます。`,
      m`全体の中央は $5$。それを除いた上下三個ずつの中央は $2,8$ です。`,
      m`数直線の $2$ から $8$ に箱を作り、$5$ に中央の線を引きます。ひげの端は $1,9$ です。`,
    ],
    quartiles,
  ),
  "m1-distribution-comparison": scene(
    "一つの記録を動かして箱と比べる",
    [
      m`データ $0,1,2,3,4,5,6$ の $2$ だけを $1$ に変えます。`,
      m`平均は $3$ から $\dfrac{20}{7}$ へ変わりますが、最小・最大値と三つの四分位数は動きません。箱ひげ図は同じです。`,
    ],
    comparison,
  ),
  "m1-data-variance": scene(
    "平均からの距離を正方形にする",
    [
      m`四つの記録 $2,4,4,6$ を平均 $4$ と比べます。`,
      m`平均との差は $-2,0,0,2$。符号つきのまま足すと打ち消し合います。`,
      m`距離を一辺とする正方形なら、両端の面積はどちらも $4$。面積の平均 $\dfrac{4+0+0+4}{4}=2$ が分散です。`,
    ],
    deviations,
  ),
  "m1-standard-deviation": scene(
    "偏差の二乗の平均を辺の長さに戻す",
    [
      m`記録 $4,0,8,4$ の平均は $4$。偏差の絶対値 $0,4,4,0$ を正方形の辺にします。`,
      m`面積を等しくならすと分散は $8$。一辺の長さ $\sqrt8=2\sqrt2$ が元の記録と同じ単位の標準偏差です。`,
    ],
    (t) => varianceSquares(t, true),
  ),
  "m1-variance-calculation": scene(
    "四つの二乗を面積で平均する",
    [
      m`記録 $1,2,4,5$ を辺にした正方形。四つの面積を合計の変わらないように同じ大きさへならします。`,
      m`一枚の面積は $\dfrac{46}{4}=11.5$。元の平均の二乗は $3^2=9$ なので、分散は $11.5-9=2.5$ です。`,
    ],
    (t) => varianceSquares(t, false),
  ),
  "m1-data-transformation": "existing" as const,
  "m1-scatterplot": scene(
    "同じ人の二つの値を一点にする",
    [
      m`三人の組 $(1,1),(2,3),(3,2)$ を散布図にします。まず各人の最初の値を横軸に取ります。`,
      m`同じ人の二番目の値だけ上に進みます。値の組を保つので、一点が一人分を表します。`,
    ],
    (t) => scatter(t, false),
  ),
  "m1-correlation-coefficient": scene(
    "横と縦を同じ平均点から測る",
    [
      m`三つの組 $(1,1),(2,3),(3,2)$ の平均点は $(2,2)$。点ごとに横と縦の偏差を取り出します。`,
      m`左下の点では二つの偏差がともに $-1$、積は正。他の点はどちらかの偏差が $0$ です。この積の和が相関係数の分子になります。`,
    ],
    (t) => scatter(t, true),
  ),
  "m1-correlation-causality": scene(
    "同じ気温帯の点を囲んでみる",
    [
      m`アイス販売数とプール来場者数の例です。全体の点は右上がりに見えます。`,
      m`暑い日と涼しい日を分けると、各組の中に同じ右上がりは見えません。両方に関係する気温も考える必要があります。`,
    ],
    groupPoints,
  ),
  "m1-hypothesis-thinking": scene(
    "観測した偏り以上の棒を集める",
    [
      m`公平な硬貨を独立に $10$ 回投げると仮定します。棒の高さは、その回数だけ表が出る並び方の数です。`,
      m`表が $9$ 回出たとき、表に偏る側で同じかそれ以上なのは $9,10$ 回です。二本の確率を合わせて仮定の下での珍しさを調べます。`,
    ],
    tail,
  ),
  "m1-data-judgment": scene(
    "答えた人が全体のどこにいるか",
    [
      m`催しの来場者に満足度を聞きます。午前の来場者だけに聞いた場合を考えます。`,
      m`手元に集まったのは午前の記録です。午後・夕方の人も含めた満足度を言うには、その人たちを含む調査が必要です。`,
    ],
    survey,
  ),
  "m1-data-analysis-check": scene(
    "一つの記録を変えて指標を選び直す",
    [
      m`七個の記録 $0,1,2,3,4,5,6$ で、中央以外の一つを変えます。`,
      m`$2$ を $1$ に変えると合計と平均は変わりますが、中央値と箱の位置は同じ。何の変化を調べたいかで指標を選びます。`,
    ],
    comparison,
  ),
};
