import { Formula } from "../components/MathText";
import type { OperationMap } from "../lib/lesson-operation";
import {
  arc,
  between,
  blue,
  clamp,
  dot,
  gold,
  gray,
  ink,
  label,
  line,
  mix,
  polar,
  polygon,
  ring,
  seq,
  teal,
  view,
  type Point,
} from "../components/MathAOperationDrawing";

const pi = Math.PI;
const A: Point = [126, 27],
  B: Point = [65, 140],
  C: Point = [243, 140];
const center: Point = [157, 86],
  radius = 62;
function pointOnCircle(angle: number) {
  return polar(center, radius, angle);
}
function trace(a: Point, b: Point, t: number, color = teal, width = 3) {
  return t > 0 ? line(a, between(a, b, t), color, width) : null;
}
function direction(a: Point, b: Point) {
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}
function rightAngle(p: Point, along: number, across: number, size = 8) {
  const u = polar(p, size, along),
    v = polar(p, size, across);
  const corner: Point = [u[0] + v[0] - p[0], u[1] + v[1] - p[1]];
  return (
    <>
      {line(u, corner, ink, 1.3)}
      {line(corner, v, ink, 1.3)}
    </>
  );
}
function sideWithEndpoints(a: Point, b: Point, t: number, color = teal) {
  return (
    <>
      {trace(a, b, t, color)}
      {dot(a, 3, color)}
      {dot(between(a, b, t), 3, color)}
    </>
  );
}
function vertices(a: Point, b: Point, c: Point) {
  return (
    <>
      {label([a[0], a[1] - 14], "A")}
      {label([b[0] - 12, b[1] + 10], "B")}
      {label([c[0] + 13, c[1] + 10], "C")}
    </>
  );
}
// Ratios use the same area names on the diagram, in the three identities,
// and in the product. A pair is crossed out only once all factors are present.
function cevaFormula(x: number, y: number, width: number, tex: string) {
  return (
    <foreignObject x={x} y={y} width={width} height={54}>
      <div style={{ display: "grid", placeItems: "center", height: "100%", fontSize: 15, color: ink }}>
        <Formula tex={tex} />
      </div>
    </foreignObject>
  );
}
function cevaAreas(t: number) {
  const a: Point = [84, 29], b: Point = [24, 146], c: Point = [168, 146];
  // P has positive barycentric coordinates throughout. Initially the ratios
  // BD/DC = 2/3, CE/EA = 3/4, AF/FB = 2 agree with the first example.
  const move = clamp(t - 3);
  const x = mix(3, 6, move), y = mix(6, 4, move), z = mix(4, 5, move);
  const d = between(b, c, z / (y + z));
  const e = between(c, a, x / (z + x));
  const f = between(a, b, y / (x + y));
  const p = between(a, d, (y + z) / (x + y + z));
  const divide = clamp(t), remove = clamp(t - 1), all = clamp(t - 2);
  const color = (name: string, tone: string) => String.raw`{\color{${tone}}{[${name}]}}`;
  const left = color("PAB", teal), right = color("PCA", gold), base = color("PBC", blue);
  const ratio = (side: string, part: string, whole: string) =>
    String.raw`\dfrac{${side.slice(0,2)}}{${side.slice(2)}}=\dfrac{${part}}{${whole}}`;
  // Chromium and WebKit render the MathML cancellation mark differently.
  // Give each fraction a fixed cell and draw matching strokes in SVG units.
  function crossedRatio(center: number, above: string, below: string, first: number, second: number) {
    const strike = (mid: number, pair: number) => {
      const progress = clamp(move*3-pair);
      return progress>0 && trace([center-25,mid+7],[center+25,mid-7],progress,ink,1.5);
    };
    return (
      <g>
        {cevaFormula(center-32,174,64,String.raw`\dfrac{${above}}{${below}}`)}
        {strike(188,first)}
        {strike(211,second)}
      </g>
    );
  }
  return (
    <>
      <g opacity=".16">
        {polygon([p,a,b],teal,"none")}
        {polygon([p,c,a],gold,"none")}
      </g>
      <g opacity={(1-remove)*(.16+.25*divide)}>
        {polygon([p,b,d],teal,"none")}
        {polygon([p,d,c],gold,"none")}
      </g>
      <g opacity={all*.18}>{polygon([p,b,c],blue,"none")}</g>
      {polygon([a,b,c])}
      {line(a,d,ink,1.6)}
      {dot(d,3,ink)}
      {label([84,15],"A",22)}
      {label([15,155],"B",22)}
      {label([180,155],"C",22)}
      {label([d[0],161],"D",22)}
      <g opacity={divide}>
        {line(p,between(p,b,divide),ink,1.6)}
        {line(p,between(p,c,divide),ink,1.6)}
        {dot(p,3.5,ink)}
        {label([p[0]-11-5*move,p[1]-17-7*move],"P",22)}
      </g>
      {all > 0 && <g opacity={all}>
        {line(p,between(p,e,all),ink,1.4)}
        {line(p,between(p,f,all),ink,1.4)}
        {dot(e,3,ink)}
        {dot(f,3,ink)}
        {label([e[0]+14,e[1]-6],"E",22)}
        {label([f[0]-15,f[1]-5],"F",22)}
      </g>}
      {all < 1 && <g opacity={clamp(1-2*all)}>
        {cevaFormula(189,6,130,ratio("BDDC",color("ABD",teal),color("ACD",gold)))}
        {divide > 0 && <g opacity={divide}>
          {cevaFormula(189,61,130,ratio("BDDC",color("PBD",teal),color("PCD",gold)))}
        </g>}
        {remove > 0 && <g opacity={remove}>
          {cevaFormula(189,116,130,ratio("BDDC",left,right))}
          {cevaFormula(0,174,320,String.raw`\dfrac{[ABD]-[PBD]}{[ACD]-[PCD]}=\dfrac{${left}}{${right}}`)}
        </g>}
      </g>}
      {all > 0 && <g opacity={clamp(2*all-1)}>
        {cevaFormula(189,6,130,ratio("BDDC",left,right))}
        {cevaFormula(189,61,130,ratio("CEEA",base,left))}
        {cevaFormula(189,116,130,ratio("AFFB",right,base))}
        {crossedRatio(76,left,right,0,1)}
        {label([111,201],"\\cdot",14)}
        {crossedRatio(146,base,left,2,0)}
        {label([181,201],"\\cdot",14)}
        {crossedRatio(216,right,base,1,2)}
        {move===1 && label([267,201],"=1",40)}
      </g>}
    </>
  );
}
function transversal(t: number) {
  const a: Point = [62,25], b: Point = [62,108], c: Point = [246,108];
  const d = between(b,c,1/3);
  // Keep D on BC. Vary BF while preserving the order A, B, F and
  // the collinearity of F, D, E. Initially AF:FB = 6:1 as in the example.
  const bf = mix(83/5,83/2,t);
  const f: Point = [b[0],b[1]+bf];
  const e = between(c,a,2*bf/(83+3*bf));
  return (
    <>
      {polygon([a,b,c])}
      {line(a,b,teal,3)}
      {line(b,f,gold,3)}
      {line(f,e,ink,2)}
      {dot(b,3,ink)}
      {dot(d,3,ink)}
      {dot(e,3,ink)}
      {dot(f,3,ink)}
      {label([a[0]-12,a[1]-8],"A",24)}
      {label([b[0]-14,b[1]-5],"B",24)}
      {label([c[0]+15,c[1]+6],"C",24)}
      {label([d[0],d[1]+15],"D",24)}
      {label([e[0]+2,e[1]-16],"E",24)}
      {label([f[0]-14,f[1]+5],"F",24)}
    </>
  );
}
function commonTangent(t: number) {
  // Rotate only the two radii when switching tangents. The circles are fixed,
  // and no intermediate line is shown as a common tangent.
  const unit=18, o: Point=[116,111], p: Point=[116+Math.sqrt(21)*unit,75];
  const turn=clamp((t-1.2)/.6), inner=t>=1.8;
  const theta=mix(-pi/2,direction(o,p)-Math.acos(4/5),turn);
  const T=polar(o,3*unit,theta), U=polar(p,unit,theta+pi*turn);
  const shift=t<=1?t:t<=1.2?clamp(6-5*t):clamp(t-2);
  const h=between(p,polar(o,(inner?4:2)*unit,theta),shift);
  const top=between(U,T,shift);
  const tangent=turn===0||turn===1;
  return (
    <>
      {ring(o,3*unit,teal)}
      {ring(p,unit,gold)}
      {line(o,p,gray,1.7,true)}
      {line(o,T,teal,3)}
      {line(p,U,gold,3)}
      {dot(o,3,ink)}
      {dot(p,3,ink)}
      {label([o[0]-14,o[1]+10],"O",22)}
      {label([p[0]+32,p[1]+2],"P",22)}
      {label([148,112],"5",22)}
      {tangent && <>
        {line(polar(T,42,theta-pi/2),polar(U,42,theta+pi/2),ink,2)}
        {line(top,h,gold,3.5)}
        {shift>0 && line(h,p,gray,1.6,true)}
        {dot(T,3,ink)}
        {dot(U,3,ink)}
        {label([T[0]-13,T[1]-(inner?19:14)],"T",22)}
        {label([U[0]+(inner?-7:10),U[1]+(inner?17:-15)],"U",22)}
        {shift<1 && label([o[0]-13+turn*17,o[1]-26],"3",22)}
        {label([p[0]+10,p[1]-1],"1",18)}
        {shift===1 && <>
          {dot(h,3,ink)}
          {label([h[0]+(inner?13:-16),h[1]-(inner?9:0)],"H",22)}
          {rightAngle(h,direction(h,o),direction(h,p))}
          {label([165,20],inner?"OH=3+1=4":"OH=3-1=2",140)}
        </>}
      </>}
    </>
  );
}
type XYZ = [number, number, number];
const cube: XYZ[] = [
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [1, 1, 1],
  [0, 1, 1],
];
const edges = [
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
function project(v: XYZ, angle: number): Point {
  const [x, y, z] = v;
  const dx = (x - 0.5) * Math.cos(angle) - (y - 0.5) * Math.sin(angle);
  const depth = (x - 0.5) * Math.sin(angle) + (y - 0.5) * Math.cos(angle);
  return [160 + 100 * dx, 87 + 40 * depth - 81 * (z - 0.5)];
}
function solid(
  mode: "skew" | "planes" | "section" | "prism" | "check",
  t: number,
) {
  const yaw = mode === "skew" || mode === "check" ? mix(0.57, -0.63, t) : 0.55;
  const projection = (v: XYZ) =>
    project(mode === "prism" ? [v[0], v[1], v[2] * clamp(t)] : v, yaw);
  const pt = cube.map(projection);
  return (
    <>
      {edges.map(([i, j]) => (
        <g key={i + "-" + j}>
          {line(pt[i], pt[j], gray, 1.4, i === 3 || j === 3)}
        </g>
      ))}
      {(mode === "skew" || mode === "check") && (
        <>
          {line(pt[0], pt[1], teal, 4)}
          {line(pt[2], pt[6], gold, 4)}
          {label([pt[0][0] - 11, pt[0][1] + 7], "A")}
          {label([pt[1][0] + 12, pt[1][1] + 8], "B")}
          {label([pt[2][0] + 13, pt[2][1] + 7], "C")}
          {label([pt[6][0] + 12, pt[6][1] - 5], "G")}
        </>
      )}
      {mode === "planes" && (
        <>
          {polygon([pt[0], pt[1], pt[2], pt[3]], "#dcefeb", teal)}
          {line(pt[0], pt[1], teal, 3)}
          {line(pt[0], pt[3], teal, 3)}
          {sideWithEndpoints(pt[0], pt[4], t, gold)}
        </>
      )}
      {mode === "section" &&
        (() => {
          const h = mix(0.24, 0.93, t);
          const section = (
            [
              [h, 0, 0],
              [0, h, 0],
              [0, 0, h],
            ] as XYZ[]
          ).map(projection);
          return (
            <>
              {polygon(section, "#fae7c5", gold)}
              {section.map((p, i) => (
                <g key={i}>{dot(p, 3, gold)}</g>
              ))}
            </>
          );
        })()}
      {mode === "prism" && (
        <>
          {polygon(pt.slice(0, 4), "none", gold)}
          {polygon(pt.slice(4, 8), "none", teal)}
          {pt.map((p, i) => (
            <g key={i}>{dot(p, 3, i < 4 ? gold : teal)}</g>
          ))}
        </>
      )}
    </>
  );
}
function bisectorConstructions(t: number, fromOutside: boolean) {
  const left: Point = [105, 99],
    right: Point = [207, 99],
    mid: Point = [156, 99];
  const r = 73,
    h = Math.sqrt(r * r - 51 * 51),
    top: Point = [156, 99 - h],
    bottom: Point = [156, 99 + h];
  const l = clamp(t),
    second = clamp(t - 1);
  return (
    <>
      {line([56, 99], [257, 99], ink)}
      {dot(left, 3, ink)}
      {dot(right, 3, ink)}
      {fromOutside && (
        <>
          {arc(
            top,
            r,
            direction(top, right) - 0.12,
            direction(top, left) + 0.12,
            gray,
            1.3,
          )}
          {line(top, left, gray, 1, true)}
          {line(top, right, gray, 1, true)}
          {dot(top, 4, gold)}
          {label([top[0], top[1] - 15], "P")}
        </>
      )}
      {arc(left, r, -0.96, mix(-0.96, 0.96, l), teal)}
      {arc(right, r, pi - 0.96, mix(pi - 0.96, pi + 0.96, l), gold)}
      <g opacity={l}>
        {dot(top, 3)}
        {dot(bottom, 3)}
      </g>
      {trace(top, bottom, second, ink, 2.5)}
      {second > 0 && (
        <g opacity={second}>
          {line([mid[0] + 7, mid[1]], [mid[0] + 7, mid[1] - 7], gray)}
          {line([mid[0] + 7, mid[1] - 7], [mid[0], mid[1] - 7], gray)}
        </g>
      )}
    </>
  );
}
const geometry: OperationMap = {
  "ma-figure-angles": view(
    "二つの角を三つ目の頂点へ運ぶ",
    [
      "三角形の上の頂点を通り、底辺に平行な直線を引きます。",
      "平行線の錯角を使い、下の二つの角を上の頂点へ移すと、三つの内角が一直線に並びます。",
    ],
    (t) => {
      const a: Point = [76, 125],
        b: Point = [238, 125],
        c: Point = [144, 53];
      const turn = Math.PI * clamp(t);
      return (
        <>
          {polygon([a, b, c])}
          {line([35, 53], [281, 53], gray, 1.5, true)}
          {arc(between(a, c, t), 22, direction(a, c) + turn, turn, teal, 4)}
          {arc(
            between(b, c, t),
            22,
            pi + turn,
            2 * pi + direction(b, c) + turn,
            gold,
            4,
          )}
          {arc(c, 22, direction(c, b), direction(c, a), ink, 4)}
        </>
      );
    },
  ),
  "ma-congruence-similarity": view(
    "対応する頂点を重ねる",
    [
      "二つの直角三角形は同じ向きで、右の辺の長さは左の2倍です。",
      "左の三角形を2倍に拡大して移すと、直角の頂点と二辺が同時に重なります。",
    ],
    (t) => {
      const first: Point[] = [
          [46, 106],
          [95, 106],
          [46, 74],
        ],
        second: Point[] = [
          [166, 118],
          [264, 118],
          [166, 54],
        ];
      const moving = first.map((p, i) => between(p, second[i], t));
      return (
        <>
          {polygon(first, "none", gray)}
          {polygon(second, "none", gray)}
          {polygon(moving, "#e0f2ed", teal)}
          {line(moving[0], moving[1], gold, 4)}
          {dot(moving[0], 4, ink)}
        </>
      );
    },
  ),
  "ma-parallel-ratios": view(
    "平行を保ったまま辺を広げる",
    [
      "$AB,AC$ の中点 $D,E$ を結ぶと、$DE$ は底辺 $BC$ に平行です。",
      "$A$ を中心に2倍に拡大すると、$D$ は $B$ に、$E$ は $C$ に重なります。$BC$ の長さは $DE$ の2倍です。",
    ],
    (t) => {
      const k = mix(0.5, 1, t),
        v = between(A, B, k),
        w = between(A, C, k);
      return (
        <>
          {polygon([A, B, C], "none", gray)}
          {polygon([A, v, w], "#dcf0ea", teal)}
          {line(v, w, gold, 3)}
          {dot(v)}
          {dot(w)}
          {vertices(A, B, C)}
          {t === 0 && label([v[0] - 13, v[1] - 2], "D", 24)}
          {t === 0 && label([w[0] + 13, w[1] - 2], "E", 24)}
        </>
      );
    },
  ),
  "ma-area-ratios": view(
    "高さを保って底辺を伸ばす",
    [
      "頂点から底辺の直線へ下ろした垂線が高さです。まず底辺を2目盛り取ります。",
      "右端を1目盛り伸ばしても高さは同じ。面積は底辺と同じ $\\frac32$ 倍です。",
    ],
    (t) => {
      const a: Point = [110, 32],
        b: Point = [68, 124],
        h: Point = [110, 124],
        c: Point = [mix(168, 218, t), 124];
      return (
        <>
          {polygon([a, b, c], "#deefeb", teal)}
          {line(a, h, gold, 2, true)}
          {label([h[0] - 11, 82], "h", 22)}
          {rightAngle(h, 0, -pi / 2)}
          {line(b, [233, 124], ink)}
          {seq(4).map((i) => (
            <g key={i}>
              {line([68 + 50 * i, 125], [68 + 50 * i, 132], ink)}
              {label([68 + 50 * i, 147], String(i), 24)}
            </g>
          ))}
          {dot(c, 4, teal)}
        </>
      );
    },
  ),
  "ma-triangle-sides-angles": view(
    "二辺の長さを保って底辺を変える",
    [
      "長さ $2$ と $3$ の二辺を、底辺の両端から伸ばします。$2+3=5$ では先端が一直線上で重なるだけです。",
      "底辺を $4$ に縮めます。$2+3>4$ なので、先端が底辺から離れた点 $A$ で重なり、三角形ができます。",
      "底辺を $6$ に伸ばすと、$2+3<6$。二辺をまっすぐ伸ばしても届きません。",
    ],
    (t) => {
      const unit=34, r=2*unit, s=3*unit;
      const d=unit*(t<=1?mix(5,4,t):mix(4,6,t-1));
      const b: Point=[160-d/2,128], c: Point=[160+d/2,128];
      const x=(r*r+d*d-s*s)/(2*d);
      const p: Point=d<=r+s?[b[0]+x,b[1]-Math.sqrt(Math.max(0,r*r-x*x))]:[b[0]+r,b[1]];
      const q: Point=d<=r+s?p:[c[0]-s,c[1]];
      return (
        <>
          {arc(b,r,-pi/2,0,gray,1)}
          {arc(c,s,pi,pi*1.5,gray,1)}
          {line(b,c,ink,2)}
          {line(b,p,teal,4)}
          {line(c,q,gold,4)}
          {dot(b,3,ink)}
          {dot(c,3,ink)}
          {dot(p,3,d<=r+s?ink:teal)}
          {d>r+s&&dot(q,3,gold)}
          {d<=r+s&&<>{dot([p[0],p[1]-16],10,"white")}{label([p[0],p[1]-16],"A",22)}</>}
          {label([b[0]-13,136],"B",22)}
          {label([c[0]+13,136],"C",22)}
          {label([(b[0]+p[0])/2-10,(b[1]+p[1])/2-14],"2",20)}
          {label([(c[0]+q[0])/2+10,(c[1]+q[1])/2-14],"3",20)}
          {Number.isInteger(t)&&label([160,150],"BC="+d/unit,80)}
        </>
      );
    },
  ),
  "ma-angle-bisector": view(
    "頂点の角を二等分する",
    [
      "頂点から伸びる線を動かし、両側の角を比べます。左右の辺の長さは、それぞれ $5,4$ です。",
      "二つの角が等しくなると、対辺も同じ順の $5:4$ に分かれます。",
    ],
    (t) => {
      const b: Point = [72, 134],
        c: Point = [222, 134];
      const a: Point = [165.75, 134 - Math.sqrt(125 ** 2 - 93.75 ** 2)];
      const d = between(b, c, mix(0.14, 5 / 9, t));
      return (
        <>
          {polygon([a, b, c])}
          {label([107, 84], "5", 26)}
          {label([205, 85], "4", 26)}
          {line(a, d, teal, 2.5)}
          {arc(a, 19, direction(a, c), direction(a, d), gold)}
          {arc(a, 22, direction(a, d), direction(a, b), teal)}
          {dot(d, 4, teal)}
          {t === 1 && (
            <>
              {label([between(b, d, 0.5)[0], 151], "5", 24)}
              {label([d[0], 151], ":", 16)}
              {label([between(d, c, 0.5)[0], 151], "4", 24)}
            </>
          )}
        </>
      );
    },
  ),
  "ma-centroid": view(
    "中線を三等分してたどる",
    [
      "頂点 $A$ と対辺の中点 $D$ を結びます。ほかの中線との交点 $G$ が重心です。",
      "$A$ から同じ長さを二つ進むと、重心 $G$ に着きます。",
      "あと一つ進むと中点 $D$。したがって $AG:GD=2:1$ です。",
    ],
    (t) => {
      const m = between(B, C, 0.5),
        other = between(A, C, 0.5),
        g = between(A, m, 2 / 3),
        k = t <= 1 ? (2 * t) / 3 : (1 + t) / 3;
      return (
        <>
          {polygon([A, B, C], "none", gray)}
          {line(A, m, ink)}
          {line(B, other, ink)}
          {ring(g, 5, gold)}
          {dot(m, 3, ink)}
          {line(A, between(A, m, k), teal, 4)}
          {dot(between(A, m, k), 4, teal)}
          {seq(4).map((i) => (
            <g key={i}>{dot(between(A, m, i / 3), 2, gold)}</g>
          ))}
          {label([A[0], A[1] - 14], "A", 22)}
          {label([g[0] + 14, g[1] - 5], "G", 22)}
          {label([m[0], m[1] + 14], "D", 22)}
        </>
      );
    },
  ),
  "ma-incenter-circumcenter": view(
    "内心から各辺へ同じ長さを測る",
    [
      "この直角三角形で、内心から底辺へ垂線を下ろします。",
      "この長さを半径にして円を描くと、ほかの二辺にもちょうど接します。三辺への距離が等しいためです。",
    ],
    (t) => {
      const a: Point = [69, 139],
        b: Point = [229, 139],
        c: Point = [69, 19],
        o: Point = [109, 99];
      const tip = polar(o, 40, pi / 2 + 2 * pi * t);
      return (
        <>
          {polygon([a, b, c])}
          {arc(o, 40, pi / 2, pi / 2 + 2 * pi * t, teal, 2)}
          {line(o, tip, gold, 2)}
          {dot(o)}
          {dot(tip, 3, gold)}
          {label([o[0] - 12, o[1] - 8], "I", 22)}
          {t === 0 && rightAngle([o[0], a[1]], 0, -pi / 2)}
        </>
      );
    },
  ),
  "ma-ceva": view(
    "三つの面積が約分できる理由",
    [
      "角括弧は三角形の面積です。$ABD$ と $ACD$ は高さが同じなので、面積比は底辺の比 $BD:DC$ です。",
      "$AD$ 上に点 $P$ を取ります。下の二つの三角形も高さが同じで、面積比は $BD:DC$ です。",
      "同じ比で分かれた面積を左右から引くと、残る $PAB$ と $PCA$ の面積比も $BD:DC$ です。",
      "$BE,CF$ も $P$ を通るように引きます。同じ考えで、残りの二つの辺の比も面積比に直せます。",
      "$P$ を動かすと面積は変わります。それでも各面積が分子と分母に一度ずつ現れ、積は $1$ です。",
    ],
    cevaAreas,
    230,
  ),
  "ma-menelaus": view(
    "一直線が切る三つの点を追う",
    [
      "直線が辺 $BC,CA$ と交わる点を $D,E$、辺 $AB$ の延長と交わる点を $F$ とします。",
      "この動きでは $A,B,F$ の順が変わりません。$AF=AB+BF$ なので、常に $AF>FB$ です。",
    ],
    transversal,
  ),
  "ma-geometry-converses": view(
    "二本の交点から三本目を引く",
    [
      "三辺の中点を取ります。一つの頂点とその対辺の中点を結んだ線を、二本引きます。",
      "残る頂点から二本の交点を通って進むと、三つ目の中点に届きます。三つの比の積が1で、三点はすべて辺の内側です。",
    ],
    (t) => {
      const m = between(B, C, 0.5),
        n = between(A, C, 0.5),
        k = between(A, B, 0.5);
      return (
        <>
          {polygon([A, B, C])}
          {line(A, m, teal)}
          {line(B, n, teal)}
          {[m, n, k].map((v, i) => (
            <g key={i}>{dot(v, 4, gold)}</g>
          ))}
          {trace(C, k, t, gold, 3)}
        </>
      );
    },
  ),
  "ma-inscribed-angle": view(
    "同じ弧を見込む頂点を動かす",
    [
      "円の下側にある色付きの弧の両端を結ぶ二本の線で、円周角を作ります。",
      "頂点を反対側の円周に沿って動かしても、見込む弧は同じです。円周角の大きさも変わりません。",
    ],
    (t) => {
      const a = pointOnCircle(0.48),
        b = pointOnCircle(2.48),
        p = pointOnCircle(mix(3.45, 5.65, t));
      return (
        <>
          {ring(center, radius, gray)}
          {arc(center, radius, 0.48, 2.48, gold, 4)}
          {line(p, a, teal)}
          {line(p, b, teal)}
          {arc(p, 16, direction(p, a), direction(p, b), teal)}
          {dot(p, 4, teal)}
        </>
      );
    },
  ),
  "ma-cyclic-quadrilateral": view(
    "向かい合う角が見る弧を合わせる",
    [
      "円に内接する四角形で、一方の角が見込む弧をたどります。",
      "向かいの角が見込む残りの弧をつなぐと一周です。二つの円周角の和は $180^\\circ$ です。",
    ],
    (t) => {
      const a = -0.2,
        b = 1.15,
        c = 2.64,
        d = 4.5;
      return (
        <>
          {ring(center, radius, gray)}
          {polygon([a, b, c, d].map(pointOnCircle))}
          {arc(center, radius, a, c, teal, 4)}
          {arc(center, radius, c, mix(c, a + 2 * pi, t), gold, 4)}
          {dot(pointOnCircle(d), 4, teal)}
          {dot(pointOnCircle(b), 4, gold)}
        </>
      );
    },
  ),
  "ma-circle-tangent": view(
    "半径を保って接線を回す",
    [
      "接点に引いた半径と接線は直角です。",
      "接点を円周に沿って動かすと、接線も向きを変え、いつも半径に垂直です。",
    ],
    (t) => {
      const angle = mix(-pi / 2, -0.22, t),
        r = 45,
        p = polar(center, r, angle);
      return (
        <>
          {ring(center, r, gray)}
          {line(center, p, teal, 3)}
          {line(
            polar(p, 72, angle + pi / 2),
            polar(p, 72, angle - pi / 2),
            gold,
            2.5,
          )}
          {dot(p, 4)}
          {dot(center, 3, ink)}
          {rightAngle(p, angle + pi, angle + pi / 2)}
        </>
      );
    },
  ),
  "ma-tangent-chord": view(
    "弦を見る位置と接線の向きをそろえる",
    [
      "円のいちばん下の点で右向きの接線を引き、その点と右端の点を弦で結びます。",
      "上側の弧を動く点から同じ弦を見ると、円周角は右向きの接線と弦が作る角に等しくなります。",
    ],
    (t) => {
      const a = pointOnCircle(pi / 2),
        b = pointOnCircle(0),
        c = pointOnCircle(mix(3.05, 4.6, t));
      return (
        <>
          {ring(center, radius, gray)}
          {line(a, [272, a[1]], gold, 3)}
          {line(a, b, ink, 2.5)}
          {arc(a, 19, -pi / 4, 0, gold)}
          {line(c, a, teal)}
          {line(c, b, teal)}
          {arc(c, 15, direction(c, b), direction(c, a), teal)}
          {dot(c)}
        </>
      );
    },
  ),
  "ma-power-of-point": view(
    "割線を回して二つの距離を測る",
    [
      "円の外の点 $P$ から直線を引き、近い交点を $A$、遠い交点を $B$ とします。",
      "直線を回すと $PA,PB$ は変わりますが、積 $PA\\cdot PB$ は一定です。どちらの長さも $P$ から測ります。",
    ],
    (t) => {
      const p: Point = [45, 88],
        o: Point = [174, 88],
        r = 53,
        a = mix(-0.34, 0.08, t),
        d = o[0] - p[0],
        root = Math.sqrt(r * r - d * d * Math.sin(a) ** 2);
      const near = polar(p, d * Math.cos(a) - root, a),
        far = polar(p, d * Math.cos(a) + root, a);
      // Offset the two rulers to show that BOTH start at P, including the longer one.
      const offset = (point: Point, distance: number): Point =>
        polar(point, distance, a + pi / 2);
      return (
        <>
          {ring(o, r, ink)}
          {line(p, polar(p, 219, a), gray)}
          {line(offset(p, 7), offset(far, 7), gold, 3)}
          {line(offset(p, -7), offset(near, -7), teal, 3)}
          {line(offset(p, -9), offset(p, 9), gray, 1)}
          {line(near, offset(near, -9), teal, 1.2)}
          {line(far, offset(far, 9), gold, 1.2)}
          {dot(near, 4, teal)}
          {dot(far, 4, gold)}
          {dot(p, 4, ink)}
          {label([p[0] - 4, p[1] + 16], "P")}
          {label(offset(near, -20), "A", 24)}
          {label(offset(far, 20), "B", 24)}
        </>
      );
    },
  ),
  "ma-two-circles": view(
    "中心を近づけて交点を追う",
    [
      "二円の半径は一定です。最初は中心間の距離が半径の和より大きく、離れています。",
      "中心間の距離が半径の和に等しくなると、一点で外接します。",
      "さらに近づけると、二つの交点に分かれます。",
    ],
    (t) => {
      const o: Point = [116, 86],
        r = 50,
        s = 32,
        d = t <= 1 ? mix(110, 82, t) : mix(82, 56, t - 1),
        p: Point = [o[0] + d, o[1]];
      const x = (r * r - s * s + d * d) / (2 * d),
        y = Math.sqrt(Math.max(0, r * r - x * x));
      return (
        <>
          {ring(o, r, teal)}
          {ring(p, s, gold)}
          {line(o, p, gray, 1, true)}
          {dot(o, 3, teal)}
          {dot(p, 3, gold)}
          {d <= 82 && (
            <>
              {dot([o[0] + x, o[1] + y], 4, ink)}
              {dot([o[0] + x, o[1] - y], 4, ink)}
            </>
          )}
        </>
      );
    },
  ),
  "ma-common-tangents": view(
    "同じ二円で半径の差と和を比べる",
    [
      "外共通接線では、両方の中心が接線の同じ側にあります。接点から中心への向きは同じです。",
      "$UP$ を $T$ まで平行移動すると、$OT$ から半径 $1$ を引いた長さが残ります。",
      "今度は内共通接線です。二つの中心は接線の反対側にあり、接点から中心への向きも逆になります。",
      "$UP$ を $T$ まで移すと、半径 $1$ だけ長くなります。斜辺 $OP$ は同じなので、接点間の長さ $TU=HP$ は短くなります。",
    ],
    commonTangent,
  ),
  "ma-plane-geometry-check": view(
    "三辺の交点を一直線に保つ",
    [
      "二つの辺と一本の延長上にある三点を通る直線を考えます。",
      "切る向きを変えても三点は一直線です。この配置で辺の比を結び付けるのがメネラウスの定理です。",
    ],
    transversal,
  ),
};

const constructionAndSpace: OperationMap = {
  "ma-construction-bisectors": view(
    "両端から同じ半径の円弧を描く",
    [
      "線分の両端を中心に取り、コンパスを同じ開きに保ちます。",
      "上下にできた二つの交点は、それぞれ両端から等距離です。",
      "二つの交点を結ぶと、線分の垂直二等分線になります。",
    ],
    (t) => bisectorConstructions(t, false),
  ),
  "ma-construction-perpendicular": view(
    "外の点を通る垂線を作る",
    [
      "点 $P$ を中心とする円が、直線を二点で切ります。その二点は $P$ から等距離です。",
      "直線上の二点を中心に、$P$ を通る同じ半径の円弧を描くと、下側にも交点ができます。",
      "上下の交点を結ぶと、$P$ を通り元の直線に垂直な線になります。",
    ],
    (t) => bisectorConstructions(t, true),
  ),
  "ma-construction-division": view(
    "平行線で等分した目盛りを移す",
    [
      "$A$ から補助半直線に同じ長さを $5$ 回取ります。二つ目の印を $D$ とし、最後の印 $C$ と $B$ を結びます。",
      "$CB$ を平行に移して $D$ に合わせます。相似から $AP:AB=2:5$。残りが $3$ なので $AP:PB=2:3$ です。",
    ],
    (t) => {
      const a: Point = [55, 136],
        b: Point = [263, 136],
        u: Point = [171, 32],
        k = mix(1, 0.4, t),
        p = between(a, u, k),
        q = between(a, b, k);
      return (
        <>
          {line(a, u, ink)}
          {line(a, b, ink)}
          {line(u, b, gray)}
          {seq(6).map((i) => (
            <g key={i}>{dot(between(a, u, i / 5), 3, ink)}</g>
          ))}
          {line(p, q, teal, 3)}
          {dot(q, 4, gold)}
          {label([40,143],"A",22)}
          {label([278,143],"B",22)}
          {label([171,17],"C",22)}
          {label([88,86],"D",22)}
          {t === 1 && label([between(a, q, 0.5)[0], 152], "2", 24)}
          {t === 1 && label([q[0], 152], "P", 22)}
          {t === 1 && label([between(q, b, 0.5)[0], 152], "3", 24)}
        </>
      );
    },
  ),
  "ma-construction-tangents": view(
    "直径の円を使って接点を作る",
    [
      "円の中心と外の点を結び、その中点を取ります。",
      "中点を中心に、両端を通る補助円を描きます。元の円との交点で、直径に対する円周角が直角になります。",
      "外の点と交点を結ぶと、半径に垂直な二本の接線ができます。",
    ],
    (t) => {
      const o: Point = [109, 84],
        p: Point = [239, 84],
        r = 50,
        d = 130,
        m = between(o, p, 0.5);
      const x = (r * r) / d,
        y = Math.sqrt(r * r - x * x);
      const ends: Point[] = [
        [o[0] + x, o[1] - y],
        [o[0] + x, o[1] + y],
      ];
      return (
        <>
          {ring(o, r, ink)}
          {line(o, p, gray)}
          {dot(o)}
          {dot(m, 3, ink)}
          {dot(p, 3, ink)}
          {label([o[0] - 12, o[1] + 14], "O", 22)}
          {label([p[0] + 14, p[1]], "P", 22)}
          {label([m[0], m[1] + 16], "M", 22)}
          {arc(m, d / 2, pi, pi + 2 * pi * clamp(t), teal, 1.6)}
          {ends.map((e, i) => (
            <g key={i} opacity={clamp(t)}>
              {line(o, e, gold, 1.5)}
              {trace(p, e, t - 1, teal, 2.8)}
              {dot(e, 3, gold)}
              {t === 2 && rightAngle(e, direction(e, o), direction(e, p))}
            </g>
          ))}
        </>
      );
    },
  ),
  "ma-space-lines": view(
    "立方体を回して二直線の位置を見る",
    [
      "下の辺 $AB$ と、奥にある縦の辺 $CG$ に注目します。",
      "見る向きを変えると、二直線が別の奥行きにあることが分かります。平行でも交わりもしない、ねじれの位置です。",
    ],
    (t) => solid("skew", t),
  ),
  "ma-space-lines-planes": view(
    "底面の二方向と縦の辺を比べる",
    [
      "立方体の底面で、一つの頂点から出る二辺を取ります。",
      "同じ頂点から縦の辺を伸ばすと、底面で交わる二辺の両方に垂直です。したがって底面に垂直です。",
    ],
    (t) => solid("planes", t),
  ),
  "ma-space-angle-distance": "existing",
  "ma-solid-sections": view(
    "平行な切断面を立方体の中へ進める",
    [
      "立方体の一つの頂点から出る三辺に、頂点から等しい距離の点を取ります。同じ面にある点どうしを結びます。",
      "三点を同じ速さで進めると、切り口の正三角形が頂点から離れながら大きくなります。",
    ],
    (t) => solid("section", t),
  ),
  "ma-polyhedron-counts": view(
    "正方形を持ち上げて角柱を作る",
    [
      "底面に正方形を置き、同じ正方形を重ねます。",
      "上の正方形を持ち上げて対応する頂点をつなぐと、側面が4枚できます。頂点は8個、辺は12本、面は6枚です。",
    ],
    (t) => solid("prism", t),
  ),
  "ma-space-construction-check": view(
    "見取図の重なりを別の向きから調べる",
    [
      "立方体の手前の辺 $AB$ と、奥で立つ辺 $CG$ を別の方向から見ます。",
      "見取図での距離や重なりは変わります。実際の二直線は平行でも交わりもしないので、同じ平面に載りません。",
    ],
    (t) => solid("check", t),
  ),
};
export const geometryOperations: OperationMap = {
  ...geometry,
  ...constructionAndSpace,
};
