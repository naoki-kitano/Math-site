import {balanceExperience,exchangeRows} from "../../lib/paired-records";
import {durationTiles,sortingPositions} from "../../lib/data-motion";
import {coinSimulation} from "../../content/coin-simulation";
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
  return (
    <>
      <g opacity={phase((t-.8)/.15)}>
        <Segment a={[27, 120]} b={[291, 120]} color={line} />
        {[0, 5, 10, 15, 20, 25].map((n, i) => (
          <MathLabel key={n} p={[30 + 50 * i, 136]} tex={String(n)} width={24} />
        ))}
        <g opacity={phase((t-.82)/.18)}>
          <Word p={[20, 36]}>人数</Word>
          {[1, 2, 3].map((n) => <g key={n}>
            <Segment a={[25, 120 - 22 * n]} b={[30, 120 - 22 * n]} color={line} />
            <MathLabel p={[16, 120 - 22 * n]} tex={String(n)} width={21} />
          </g>)}
        </g>
      </g>
      {durationTiles(t).map(({value:n,bin,x,y,width}, i) => {
        return (
          <g key={i}>
            <rect
              x={x - width/2}
              y={y - 10.5}
              width={width}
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
  const positions=sortingPositions([8,1,5,2,7,4,9], t, {
    left:40,step:40,startY:37,endY:59,centerY:61,gap:36,
  });
  const x = (v: number) => 34 + (v - 1) * 31;
  const travel=phase((t-1.1)/.7);
  const draw=phase((t-1.78)/.22);
  return (
    <>
      <g opacity={phase((t-.96)/.04)*(1-phase((t-1)/.12))}>
        {[80,240].map(cx=><g key={cx}>
          <path d={`M${cx-54} 79v6h108v-6`} fill="none" stroke={blue} strokeWidth={1.5}/>
          <circle cx={cx} cy={59} r={14} fill={lightBlue} stroke={blue}/>
        </g>)}
        <circle cx={160} cy={59} r={14} fill={lightAmber} stroke={amber}/>
      </g>
      <g opacity={draw}>
        <Segment a={[23, 119]} b={[295, 119]} color={line} />
        {[1,2,5,8,9].map(n=><Segment key={n} a={[x(n),n===1||n===9?98:104]} b={[x(n),123]} color={n===5?amber:line} dash width={1.2}/>)}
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
      {positions.map(({value:n,x:slot,y}) => {
        const p:Point = t<=1 ? [slot,y] : point([slot,y],[x(n),137],travel);
        const used=[1,2,5,8,9].includes(n);
        return (
          <g
            key={n}
            opacity={used?1:1-phase((t-1)/.2)}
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
// The table and plot use the same row positions throughout the exchange.
// The right-hand square is shown only when the second positive product exists.
function scatter(t: number, compare: boolean) {
  const rows = exchangeRows(compare ? t : 0);
  const x = (v: number) => 155 + 41 * v;
  const y = (v: number) => 134 - 35 * v;
  const rowY = (v: number) => 17 + 37 * v;
  const added = t === 1;
  const colors = [blue, amber, "#5850a1"];
  return (
    <>
      <MathLabel p={[28, 17]} tex="x" width={22} size={17} />
      <MathLabel p={[87, 17]} tex="y" width={22} size={17} />
      <Segment a={[8, 34]} b={[108, 34]} color={line} width={1} />
      <Segment a={[x(0), y(0)]} b={[298, y(0)]} color={line} />
      <Segment a={[x(0), y(0)]} b={[x(0), 14]} color={line} />
      <MathLabel p={[309, y(0)]} tex="x" size={16} width={20} />
      <MathLabel p={[170, 15]} tex="y" size={16} width={20} />
      {compare && <>
        <rect x={x(1)} y={y(2)} width={41} height={35} fill={lightBlue} />
        <MathLabel p={[x(1.5), y(1.5)]} tex="+1" size={16} width={38} color={blue} />
        {added && <g>
          <rect x={x(2)} y={y(3)} width={41} height={35} fill={lightBlue} />
          <MathLabel p={[x(2.5), y(2.5)]} tex="+1" size={16} width={38} color={blue} />
        </g>}
        <Segment a={[x(2), y(0)]} b={[x(2), 14]} color={line} width={1.4} dash />
        <Segment a={[x(0), y(2)]} b={[298, y(2)]} color={line} width={1.4} dash />
      </>}
      {rows.map(({x:a,y:b,row,offset},i) => {
        const color = colors[i];
        const dot:Point = [x(row), y(compare ? b : b * t)];
        return (
          <g key={a} data-pair={a}>
            <MathLabel p={[28, rowY(a)]} tex={String(a)} width={22} size={17} />
            <MathLabel p={[87 + offset, rowY(row)]} tex={String(b)} width={22} size={17} color={color} />
            <MathLabel p={[x(a), 150]} tex={String(a)} width={22} size={15} />
            <MathLabel p={[139, y(a)]} tex={String(a)} width={22} size={15} />
            {!compare && <Segment a={[x(a),y(0)]} b={dot} color={color} dash width={1.3} />}
            <Dot p={dot} color={color} r={4.8} />
          </g>
        );
      })}
    </>
  );
}

function assignment(t: number) {
  return (
    <>
      {[76, 244].map((x, i) => (
        <g key={x}>
          <rect x={x-74} y="24" width="148" height="140" fill="#f5f8fa" rx={10} />
          <text x={x-9} y={12} textAnchor="middle" dominantBaseline="central" fontSize={15} fill="#233d55">方法</text>
          <MathLabel p={[x+16, 12]} tex={i ? "B" : "A"} width={22} size={16} />
        </g>
      ))}
      {balanceExperience(t).map(({x,y,experienced}, i) => {
        const color=experienced ? blue : amber;
        return (
          <g key={i} data-participant={i}>
            <rect x={x-31} y={y-13} width={62} height={26} rx={5}
              stroke={color} fill={experienced ? lightBlue : lightAmber} />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill={color} fontSize={16}>
              {experienced ? "経験者" : "初めて"}
            </text>
          </g>
        );
      })}
    </>
  );
}
function tail(t: number) {
  const {counts}=coinSimulation, base=121, scale=.036;
  return (
    <>
      <Segment a={[42,base]} b={[300,base]} color={line}/>
      <Segment a={[42,base]} b={[42,29]} color={line}/>
      <Word p={[55,13]}>試行の度数</Word>
      {[1000,2000].map(n=><MathLabel key={n} p={[20,base-n*scale]} tex={String(n)} width={40}/>)}
      {counts.map((v,i)=>{
        const x=48+i*23, h=v*scale;
        return <g key={i}>
          <rect x={x} y={base-h} width="16" height={h}
            fill={i>=9&&t>0?amber:blue} opacity={i>=9?1:1-.65*t}/>
          {[0,5,8,9,10].includes(i)&&<MathLabel p={[x+8,136]} tex={String(i)} width={21}/>}
        </g>;
      })}
      {t>0&&<path d="M251 122V99H300V122" stroke={amber} fill="none" strokeWidth="1.6" opacity={t}/>}
      {t>.5&&<>
        {[9,10].map(i=><MathLabel key={i} p={[56+i*23,86]} tex={String(counts[i])} width={24} color={amber}/>)}
        <MathLabel p={[260,36]} tex="99+11=110" width={108} color={amber}/>
        <Segment a={[263,70]} b={[255,52]} color={amber} dash/>
        <Segment a={[286,70]} b={[271,52]} color={amber} dash/>
      </>}
      <Word p={[145,155]}>表の回数</Word>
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
    "一人分を一段にして積む",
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
      m`表の一行が一人分です。まず $x$ の値で点の横の位置を決めます。`,
      m`同じ行の $y$ の高さまで上げます。二人目の点は $(2,3)$ です。`,
    ],
    (t) => scatter(t, false),
  ),
  "m1-correlation-coefficient": {
    ...scene(
      "片方の列だけを並べ替えると？",
      [
        m`例題の三人の記録です。破線はそれぞれの平均。偏差の積が $+1$ なのは左下の点だけで、$r=\frac12$ です。`,
        m`$y$ だけを小さい順にすると、右上にも積が $+1$ の点ができます。二乗和は変わらないのに、$r=\frac{1+1}{2}=1$。`,
        m`二人目と三人目の $y$ を元に戻すと、$r=\frac12$。別の人の値を組にしないよう、並べ替えるときは行ごと動かします。`,
      ],
      (t) => scatter(t, true),
    ),
    duration: 1250,
  },
  "m1-correlation-causality": {
    ...scene(
      "経験の違いをそろえる",
      [
        m`実験前に組分けを見直します。方法 $A$ の $4$ 人は全員が経験者、方法 $B$ の $4$ 人は全員が初めてです。`,
        m`それぞれ $2$ 人ずつ入れ替えると、経験者はどちらも半数です。経験の有無をそろえて、方法の違いを比べられます。`,
      ],
      assignment,
    ),
    duration: 1250,
  },
  "m1-hypothesis-thinking": scene(
    "観測した偏り以上の棒を集める",
    [
      m`公平な硬貨を独立に $10$ 回投げる実験を $10000$ 回まねた結果です。表が $9$ 回出たとき、表に偏る側を調べます。`,
      m`観測した $9$ 回に、さらに多い $10$ 回も含めます。合わせて $110$ 試行で、全体の $\frac{110}{10000}=1.1\%$ です。`,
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
