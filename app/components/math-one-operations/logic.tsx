import {
  amber,
  blue,
  Card,
  Dot,
  lightAmber,
  lightBlue,
  line,
  lineX,
  MathLabel,
  mix,
  m,
  NumberLine,
  phase,
  point,
  scene,
  Segment,
  Word,
} from "./drawing";
import {setIntro,setTex} from "../../content/math1-set-membership";
import type { Point } from "./drawing";

function selectIntegers(t: number) {
  return (
    <>
      <Word p={[160, 25]}>整数</Word>
      <NumberLine min={-1} max={5} ticks={[-1, 0, 1, 2, 3, 4, 5]} y={65} />
      <Segment
        a={[lineX(1, -1, 5), 52]}
        b={[lineX(4, -1, 5), 52]}
        color={amber}
      />
      <Dot p={[lineX(1, -1, 5), 52]} color={amber} />
      <Dot p={[lineX(4, -1, 5), 52]} color={amber} open />
      {[1, 2, 3].map((n, i) => (
        <Card
          key={n}
          p={point([lineX(n, -1, 5), 111], [117 + 43 * i, 132], t)}
          value={String(n)}
          width={32}
        />
      ))}
    </>
  );
}
function setSieve(t: number) {
  const {a,b,common}=setIntro;
  const x = (n: number) => 182 + 68 * (n-common);
  const drop = 54 * phase((t-.21)/.72);
  return (
    <>
      <MathLabel size={18} p={[50, 24]} tex="A" color={blue} />
      <MathLabel size={18} p={[50, 76]} tex="B" color={amber} />
      <MathLabel size={18} p={[50, 130]} tex={m`A\cap B`} width={76} />
      <rect x={x(common)-25} y="4" width="50" height="94" rx="8" fill={blue} opacity={0.1*phase(t*5)}/>
      {a.map(n=><Card size={18} key={n} p={[x(n),24]} value={String(n)}/>)}
      {b.map(n=>n!==common || drop>=31
        ? <Card size={18} key={n} p={[x(n),76]} value={String(n)} color={amber} fill={lightAmber}/>
        : <rect key={n} x={x(n)-18.5} y="62" width="37" height="28" rx="5" fill={lightAmber} stroke={amber}/>)}
      <path d="M12 103H308" fill="none" stroke="#96a3ae"/>
      <Card size={18} p={[x(common),76+drop]} value={String(common)} color={amber} fill={lightAmber}/>
    </>
  );
}
function floorBands(t: number, a: number, b: number) {
  const x = (n: number) => lineX(n, 0, 5);
  return (
    <>
      <NumberLine min={0} max={5} ticks={[0, 1, 2, 3, 4, 5]} y={114} />
      <MathLabel p={[x(b) + 28, 96]} tex={`x>${b}`} color={amber} width={56} />
      <MathLabel p={[x(a) + 30, mix(23, 54, t)]} tex={`x>${a}`} width={56} color={blue} />
      <Segment a={[x(b), 77]} b={[302, 77]} color={amber} width={5} />
      <Dot p={[x(b), 77]} color={amber} open />
      <Segment a={[x(a), mix(40, 72, t)]} b={[302, mix(40, 72, t)]} width={4} />
      <Dot p={[x(a), mix(40, 72, t)]} open />
      <g opacity={t}>
        <Dot p={[x(2), 77]} color={amber} />
        <Segment a={[x(2), 85]} b={[x(2), 111]} color={amber} dash />
      </g>
    </>
  );
}
function splitBy(x0: number, t: number) {
  const mid = lineX(x0, -1, 5),
    left = mix(mid, 23, t);
  return (
    <>
      <NumberLine min={-1} max={5} ticks={[-1, 0, 1, 2, 3, 4, 5]} y={106} />
      <Segment a={[mid, 70]} b={[300, 70]} width={4} />
      <Dot p={[mid, 70]} open />
      <Segment a={[left, 83]} b={[mid, 83]} width={4} color={amber} />
      <Dot p={[mid, 83]} color={amber} />
      <MathLabel p={[256, 46]} tex="x>2" width={65} />
      <g opacity={t}>
        <MathLabel p={[81, 58]} tex={m`x\le2`} width={65} />
      </g>
    </>
  );
}
function truthTable(t: number) {
  const rows = [
    [true, true],
    [true, false],
    [false, true],
    [false, false],
  ] as const;
  return (
    <>
      <MathLabel p={[90, 16]} tex="p" />
      <MathLabel p={[153, 16]} tex="q" />
      {rows.map(([p, q], i) => {
        const y = 42 + 31 * i,
          fail = p && !q;
        return (
          <g key={i}>
            <g opacity={fail ? 1 : 1 - 0.68 * t}>
              <rect
                x="56"
                y={y - 12}
                width="129"
                height="25"
                rx="4"
                fill={fail ? lightAmber : lightBlue}
                stroke={fail ? amber : line}
              />
              <Word p={[90, y]}>{p ? "真" : "偽"}</Word>
              <Word p={[153, y]}>{q ? "真" : "偽"}</Word>
            </g>
            {fail && (
              <>
                <Segment a={[192, y]} b={[192 + 48 * t, y]} color={amber} />
                <g opacity={t}>
                  <Word p={[265, y]} color={amber}>
                    反例
                  </Word>
                </g>
              </>
            )}
          </g>
        );
      })}
    </>
  );
}
function pairedCounts(t: number) {
  return (
    <>
      <Word p={[59, 27]}>偶数の例</Word>
      <Word p={[220, 27]}>奇数の例</Word>
      {[4, 5].map((count, row) =>
        Array.from({ length: count }, (_, i) => {
          const start: Point = [
            (row ? 202 : 43) + 22 * (i % 2),
            51 + 25 * Math.floor(i / 2),
          ];
          const dest: Point = [
            73 + 32 * (Math.floor(i / 2) + (row ? 2 : 0)),
            101 + (i % 2) * 22,
          ];
          return (
            <Dot
              key={row + "-" + i}
              p={point(start, dest, t)}
              color={row ? amber : blue}
              r={6}
            />
          );
        }),
      )}
      <g opacity={t}>
        {[0, 1, 2, 3].map((n) => (
          <rect
            key={n}
            x={61 + 32 * n}
            y="90"
            width="24"
            height="43"
            rx="10"
            fill="none"
            stroke={line}
          />
        ))}
      </g>
    </>
  );
}
function addLeft(t: number, contradiction: boolean) {
  const x = (n: number) => lineX(n, -6, 3);
  return (
    <>
      <NumberLine min={-6} max={3} ticks={[-5, -3, -2, 0, 2]} y={112} />
      <Segment a={[x(0), 71]} b={[x(-2), 71]} width={4} />
      <Dot p={[x(-2), 71]} />
      <MathLabel p={[x(-1), 56]} tex="a" width={24} color={blue} />
      <g transform={`translate(${((-2 * 266) / 9) * t} ${-23 * t})`}>
        <Segment a={[x(0), 94]} b={[x(-3), 94]} color={amber} width={4} />
        <Dot p={[x(-3), 94]} color={amber} />
        <MathLabel p={[x(-2.4), 82]} tex="b" width={24} color={amber} />
      </g>
      {contradiction && (
        <>
          <Segment a={[x(0), 43]} b={[300, 43]} color={amber} dash />
          <Dot p={[x(0), 43]} color={amber} open />
          <MathLabel p={[245, 20]} tex="a+b>0" width={93} />
        </>
      )}
      <g opacity={t}>
        <Segment a={[x(-5), 77]} b={[x(-5), 110]} dash />
      </g>
    </>
  );
}
function direction(t: number) {
  const angle = t * Math.PI;
  const a: Point = [160 - 69 * Math.cos(angle), 82 - 32 * Math.sin(angle)],
    b: Point = [160 + 69 * Math.cos(angle), 82 + 32 * Math.sin(angle)];
  return (
    <>
      <Card p={a} width={61} value={t === 1 ? m`\neg p` : "p"} />
      <Card
        p={b}
        width={61}
        value={t === 1 ? m`\neg q` : "q"}
        color={amber}
        fill={lightAmber}
      />
      <MathLabel p={[160, 82]} tex={m`\Rightarrow`} width={39} />
    </>
  );
}
function twoSets(t: number, counterexample: boolean) {
  const candidate = counterexample ? -2 : 2,
    sx = (n: number) => 181 + 35 * n;
  const upper = 51,
    lower = 112,
    from = counterexample ? upper : lower,
    to = counterexample ? lower : upper;
  return (
    <>
      <MathLabel p={[40, upper]} tex="x^2=4" width={69} />
      <MathLabel p={[40, lower]} tex="x=2" width={60} />
      {[upper, lower].map((y) => (
        <Segment key={y} a={[83, y]} b={[292, y]} color={line} />
      ))}
      {[-2, 2].map((n) => (
        <Dot key={n} p={[sx(n), upper]} r={5} />
      ))}
      <Dot p={[sx(2), lower]} r={5} />
      <Segment
        a={[sx(candidate), from]}
        b={[sx(candidate), mix(from, to, t)]}
        dash
        color={amber}
      />
      <Dot p={[sx(candidate), mix(from, to, t)]} r={7} color={amber} open />
      {[-2, 2].map((n) => (
        <MathLabel key={n} p={[sx(n), 142]} tex={String(n)} width={25} />
      ))}
    </>
  );
}
export const logicOperations = {
  "m1-sets-elements": scene(
    "範囲に入る整数を集める",
    [
      m`$1\le x<4$ のうち、整数だけを拾います。`,
      m`$1$ は含み、$4$ は含まないので、集まる要素は $1,2,3$ です。`,
    ],
    selectIntegers,
  ),
  "m1-set-operations": scene(
    "両方に入る数を残す",
    [
      m`$A=${setTex(setIntro.a)}$、$B=${setTex(setIntro.b)}$ の共通部分を探します。`,
      m`上下にそろうのは $${setIntro.common}$ だけです。$A\cap B=${setTex([setIntro.common])}$。`,
    ],
    setSieve,
  ),
  "m1-statements-counterexamples": scene(
    "仮定を満たす値を結論に入れる",
    [
      m`「$x^2=4$ ならば $x=2$」を調べます。仮定に合う値は二つあります。`,
      m`その一つ $-2$ は結論を満たしません。この一例が反例です。`,
    ],
    (t) => twoSets(t, true),
  ),
  "m1-condition-inclusion": scene(
    "二つの範囲を重ねて含まれる向きを読む",
    [
      m`青は $x>3$、黄は $x>1$ の範囲です。`,
      m`青は全て黄に入ります。$2$ は黄だけに入るので、逆向きには言えません。`,
    ],
    (t) => floorBands(t, 3, 1),
  ),
  "m1-necessary-sufficient": scene(
    "保証できる向きを一点で確かめる",
    [
      m`$x=2$ のとき、二乗して $4$ になるか調べます。`,
      m`$2$ は必ず $x^2=4$ の範囲に入ります。逆は $-2$ が反例です。$x=2$ は $x^2=4$ の十分条件です。`,
    ],
    (t) => twoSets(t, false),
  ),
  "m1-condition-negation": scene(
    "残りの範囲で実数全体を埋める",
    [
      m`$x>2$ が占めるのは、境界 $2$ を含まない右側です。`,
      m`残りは $2$ を含む左側。元の条件の否定は $x\le2$ です。`,
    ],
    (t) => splitBy(2, t),
  ),
  "m1-converse-contrapositive": scene(
    "条件を入れ替え、両方を否定する",
    [
      m`命題 $p\Rightarrow q$ の、仮定と結論を一まとまりずつ見ます。`,
      m`入れ替えた両方を否定すると対偶 $\neg q\Rightarrow\neg p$。どちらの命題も、$p$ が真で $q$ が偽のときだけ偽です。`,
    ],
    direction,
  ),
  "m1-direct-proof": scene(
    "二つ組をまとめて余りを見る",
    [
      m`偶数と奇数の和を考えます。図では $4$ と $5$ を二つ組にします。`,
      m`一つ余る仕組みは $2r+(2s+1)=2(r+s)+1$ と表せます。整数 $r,s$ なら和は奇数です。`,
    ],
    pairedCounts,
  ),
  "m1-proof-contrapositive": scene(
    "二つの左向きの移動をつなぐ",
    [
      m`「$a+b>0$ ならば少なくとも一方が正」の対偶を考えます。図は $a=-2,b=-3$ の例です。`,
      m`$a,b\le0$ なら二回の移動はどちらも右に進まないので、$a+b\le0$。対偶が成り立ちます。`,
    ],
    (t) => addLeft(t, false),
  ),
  "m1-proof-contradiction": scene(
    "同じ和に課した二条件を重ねる",
    [
      m`$a+b>0$ とします。もし両方が $0$ 以下ならどうなるでしょう。図は $-2$ と $-3$ を足す例です。`,
      m`左向きか長さ $0$ の移動をつないでも和は $0$ 以下。正の範囲には届かず、初めの仮定と矛盾します。`,
    ],
    (t) => addLeft(t, true),
  ),
  "m1-sets-logic-check": scene(
    "命題を崩せる組合せを選ぶ",
    [
      m`命題 $p\Rightarrow q$ を真偽の四通りで調べます。`,
      m`仮定 $p$ が真で結論 $q$ が偽になる例が一つでもあれば、命題は偽です。`,
    ],
    truthTable,
  ),
};
