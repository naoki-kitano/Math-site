import type { OperationMap } from "../../lib/lesson-operation";
import {
  along,
  between,
  gold,
  grey,
  indexed,
  navy,
  pale,
  part,
  scene,
  teal,
  type Plot,
  type Point,
} from "./plot";

function coordinates(
  p: Plot,
  t: number,
  kind: "membership" | "dependent" | "slope" | "distance",
) {
  const distance = kind === "distance",
    slope = kind === "slope";
  const start: Point = distance ? [-1, 2] : slope ? [-1, -2] : [0, 0];
  const x =
    kind === "membership"
      ? 2
      : distance
        ? between(-1, 2, part(t))
        : slope
          ? between(-1, 1, part(t))
          : between(-1, 2, part(t));
  const y =
    kind === "membership"
      ? between(4, 5, part(t))
      : distance
        ? between(2, -2, part(t, 1))
        : slope
          ? 2 * x
          : 2 * x + 1;
  const point: Point = [x, y];
  return (
    <>
      {p.axes()}
      {distance
        ? p.line(start, [2, -2], grey, 1.4, true)
        : p.curve((z) => (slope ? 0 : 1) + 2 * z, slope ? -1.5 : -1.25, 2.25)}
      {p.line(start, [x, start[1]], gold, 2)}
      {p.line([x, start[1]], point, navy, 2)}
      {distance && (
        <>
          {p.dot(start, teal)}
          {p.dot([2, -2], teal, 3)}
          {p.label(start, "A", -13, -6)}
          {p.label([2, -2], "B", 13, 2)}
        </>
      )}
      {p.dot(point, gold)}
      {kind === "membership" && p.label([x, 0], "2", 0, 14)}
      {slope && t === 1 && <>
        {p.label([0,-2], "2", -11, 13)}
        {p.label([1,0], "4", 13, -11)}
      </>}
      {distance && t >= 1 && p.label([0.5, 2], "3", 0, -11)}
      {distance && t === 2 && p.label([2, 0], "4", 12, -8)}
      {!distance &&
        p.label(
          point,
          kind === "membership"
            ? t === 1
              ? "(2,5)"
              : t === 0
                ? "(2,4)"
                : "P"
            : kind === "dependent" && Number.isInteger(t)
              ? t === 0 ? "(-1,-1)" : "(2,5)"
              : slope && t === 0 ? "(-1,-2)" : "P",
          x < 0 ? -45 : 32,
          x < 0 ? -3 : -9,
          72,
        )}
    </>
  );
}
function shortest(p: Plot, t: number) {
  const x = between(2, 0, part(t));
  return (
    <>
      {p.line([-2.7, 0], [2.7, 0], teal)}
      {p.dot([0, 2], gold)}
      {p.line([0, 2], [x, 0], gold, 2.8)}
      {p.dot([x, 0], teal)}
      {p.line([0, 0], [0, 2], grey, 1, true)}
      {p.poly(
        [
          [0, 0.24],
          [0.24, 0.24],
          [0.24, 0],
        ],
        grey,
        1.2,
      )}
      {p.label([0, 2], "P", -14, -4)}
    </>
  );
}
function compass(p: Plot, t: number, shift: boolean) {
  const cx = shift ? 2 * part(t) : 1,
    cy = shift ? -part(t) : -1,
    r = 2;
  const theta = 2 * Math.PI * (shift ? part(t, 1) : part(t));
  const pt: Point = [cx + r * Math.cos(theta), cy + r * Math.sin(theta)];
  return (
    <>
      {p.axes()}
      {shift && p.circle([0, 0], 2, "#d2dce3")}
      {p.circle([cx, cy], r, "#c1d6d9")}
      {p.arc([cx, cy], r, 0, theta, teal)}
      {p.line([cx, cy], pt, gold)}
      {p.dot([cx, cy], gold, 3)}
      {p.dot(pt, teal)}
      {cy!==0 && <>
        {p.line([cx, 0], [cx, cy], grey, 1, true)}
        {p.line([0, cy], [cx, cy], grey, 1, true)}
      </>}
      {Number.isInteger(t) && <>
        {p.label([cx,cy],"C", 14,14)}
        {cy!==0 && <>
          {p.label([cx,0],String(cx),0,-13)}
          {p.label([0,cy],String(cy),-13,0)}
        </>}
        {p.label([cx+1,cy],"2",0,-11)}
      </>}
    </>
  );
}
function intersections(p: Plot, t: number) {
  const x = between(-1, 2, part(t)),
    y = x * x;
  return (
    <>
      {p.axes()}
      {p.curve((z) => z * z, -1.9, 2.3, teal)}
      {p.curve((z) => z + 2, -1.9, 2.3, gold)}
      {p.line([x, y], [x, x + 2], navy, 2.6)}
      {p.dot([x, y], teal, 3)}
      {p.dot([x, x + 2], gold, 3)}
      {indexed(
        [-1, 2].map((root) => (
          <>
            {p.dot([root, root * root], navy, 3)}
            {p.label(
              [root, root * root],
              root < 0 ? "(-1,1)" : "(2,4)",
              root < 0 ? -39 : 34,
              -4,
              58,
            )}
          </>
        )),
      )}
    </>
  );
}
function circleLine(p: Plot, t: number) {
  const d = along([0.65, 2, 2.6], t),
    x = Math.sqrt(Math.max(0, 4 - d * d));
  return (
    <>
      {p.circle([0, 0], 2)}
      {p.line([-3, d], [3, d], gold)}
      {p.line([0, 0], [0, d], navy, 2.4)}
      {p.line([0, 0], [-2, 0], teal, 1.7)}
      {p.label([-1, 0], "r", 0, 14)}
      {p.label([0, d/2], "d", 12, d < 1 ? 12 : 0)}
      {p.dot([0, 0], navy, 3)}
      {d <= 2 &&
        indexed((d === 2 ? [0] : [-x, x]).map((x) => p.dot([x, d], gold)))}
      {p.label([0, 0], "C", -12, 14)}
    </>
  );
}
function tangent(p: Plot, t: number) {
  const a = between(0, Math.PI * 0.6, part(t)),
    c = Math.cos(a),
    s = Math.sin(a),
    pt: Point = [2 * c, 2 * s];
  return (
    <>
      {p.circle([0, 0], 2)}
      {p.dot([0, 0], navy, 3)}
      {p.line([0, 0], pt, teal)}
      {p.line(
        [pt[0] - 1.4 * s, pt[1] + 1.4 * c],
        [pt[0] + 1.4 * s, pt[1] - 1.4 * c],
        gold,
        2.6,
      )}
      {p.dot(pt, gold)}
      {p.label([0, 0], "C", -12, 4)}
    </>
  );
}
function circles(p: Plot, t: number, chord: boolean) {
  const r = chord ? 2 : 3,
    s = chord ? 2 : 1,
    d = chord ? along([3, 2, 1.2], t) : along([4, 3, 2], t);
  const x = (d * d + r * r - s * s) / (2 * d),
    y = Math.sqrt(Math.max(0, r * r - x * x));
  return (
    <>
      {p.circle([0, 0], r)}
      {p.circle([d, 0], s, gold)}
      {p.line([0, 0], [d, 0], grey, 1.5, true)}
      {p.dot([0, 0], teal, 3)}
      {p.dot([d, 0], gold, 3)}
      {chord ? p.line([x, -2.3], [x, 2.3], navy, 1.7) : <>
        {p.line([0, 0], [0, -r], teal, 1.3)}
        {p.line([d, 0], [d+s, 0], gold, 1.7)}
        {p.label([0, -r/2], "3", -10)}
        {p.label([d+s, 0], "1", 13, 0)}
        {p.line([0,3.28],[d,3.28],grey,1.2)}
        {p.line([0,3.12],[0,3.44],grey,1.2)}
        {p.line([d,3.12],[d,3.44],grey,1.2)}
        {p.label([d/2, 3.28], Number.isInteger(t) ? `d=${d}` : "d", 0, -12, 55)}
      </>}
      {p.dot([x, y], navy, 3)}
      {y > 0 && p.dot([x, -y], navy, 3)}
    </>
  );
}
const halfPlaneWindow = [-2.45, 2.7, -2.45, 2.7] as const;
function halfPlane(p: Plot, t: number) {
  const x = 1,
    y = along([0, 1, 2], t);
  const [left, right, bottom, top] = halfPlaneWindow;
  return (
    <>
      {p.area(
        [
          [left, bottom],
          [left, top],
          [right, top],
        ],
        pale,
        "none",
      )}
      {p.axes()}
      {p.line([left, bottom], [right, top], teal, 1.8, true)}
      {p.line([x, x], [x, y], gold, 2.5)}
      {p.dot([x, y], gold)}
      {p.label([x, y], Number.isInteger(t) ? `(1,${y})` : "P", t===2?0:34, t===0?14:t===2?-16:4, 55)}
      {p.label([-1.4, 1.3], "y>x", 0, 0, 55)}
    </>
  );
}
export const geometryOperations: OperationMap = {
  points: scene(
    "式が指定する高さと照合する",
    [
      "直線 $y=2x+1$ と点 $(2,4)$ を見ます。横座標が $2$ なら、直線の高さは $5$ です。",
      "点を $(2,5)$ まで上げると直線に重なります。両方の座標が式に合うとき、点はグラフ上にあります。",
    ],
    [-1.5, 2.9, -1.8, 5.9],
    (p, t) => coordinates(p, t, "membership"),
  ),
  "coordinate-conditions": scene(
    "一方を動かすと他方が決まる",
    [
      "$y=2x+1$ を満たす点を動かします。$x=-1$ のときは $y=-1$ です。",
      "$x$ が $3$ 増えると、条件に合う $y$ は $6$ 増えます。青緑の直線が、条件を満たす点の集まりです。",
    ],
    [-1.5, 2.9, -1.7, 5.8],
    (p, t) => coordinates(p, t, "dependent"),
  ),
  "point-distance": scene(
    "直角三角形を作って距離を測る",
    [
      "$A(-1,2)$ から $B(2,-2)$ までの距離を求めます。点線が求める斜辺です。",
      "まず $A$ から右に $3$ 進みます。",
      "次に下へ $4$ 進むと $B$。三平方の定理により距離は $\\sqrt{3^2+4^2}=5$ です。",
    ],
    [-1.9, 3, -2.8, 2.7],
    (p, t) => coordinates(p, t, "distance"),
  ),
  "section-points": "existing",
  "line-equations": scene(
    "一点から横と縦を同じ比で動かす",
    [
      "$(-1,-2)$ から、横に $1$ 進むごとに縦に $2$ 進む点をたどります。",
      "どの点も $y+2=2(x+1)$ を満たします。出発点から測った縦の差は横の差の二倍です。",
    ],
    [-1.6, 2.6, -3.2, 4.8],
    (p, t) => coordinates(p, t, "slope"),
  ),
  "parallel-perpendicular": "existing",
  "point-line-distance": scene(
    "直線上の行き先を動かす",
    [
      "点 $P$ と直線上の点を結びます。直線上の行き先によって線分の長さが変わります。",
      "垂線の足に到着すると最短です。ほかの行き先への線分は、垂線を一辺とする直角三角形の斜辺になります。",
    ],
    [-2.8, 2.8, -0.6, 2.6],
    shortest,
  ),
  "circle-equation": scene(
    "中心までの距離を保って動く",
    [
      "中心 $C(1,-1)$ から距離 $2$ にある点を回します。",
      "横の差と縦の差は変わっても、二乗の和は半径の二乗。円周では $(x-1)^2+(y+1)^2=4$ です。",
    ],
    [-1.8, 3.6, -3.5, 1.6],
    (p, t) => compass(p, t, false),
  ),
  "circle-completing-square": scene(
    "平方から円の中心を読む",
    [
      "$x^2+y^2-4x+2y+1=0$ を平方完成すると $(x-2)^2+(y+1)^2=4$ です。",
      "原点を中心とする半径 $2$ の円を右へ $2$、下へ $1$ 移すと、中心は $(2,-1)$ です。",
      "移した中心から点までの距離は、円周のどこでも $2$ です。",
    ],
    [-2.6, 4.7, -3.6, 2.6],
    (p, t) => compass(p, t, true),
  ),
  "figure-intersections": scene(
    "同じ入力で二つの高さを比べる",
    [
      "$y=x^2$ と $y=x+2$ の同じ横座標に点を置きます。",
      "高さが一致する入力は $x^2=x+2$ の解 $x=-1,2$。対応する高さまで求めると交点が決まります。",
    ],
    [-2.25, 2.8, -0.6, 5.7],
    intersections,
  ),
  "circle-line-position": scene(
    "直線を円から遠ざける",
    [
      "中心から直線までの距離が半径より小さい間、直線は円を二か所で切ります。",
      "距離が半径に等しくなると二つの交点が重なります。",
      "さらに離すと円に届きません。中心から直線までの距離で共有点の数が決まります。",
    ],
    [-3.1, 3.1, -2.25, 3],
    circleLine,
  ),
  "circle-tangents": scene(
    "接点と一緒に半径と接線を回す",
    [
      "円周上の接点を動かします。中心 $C$ と接点を結ぶ青緑の線が半径です。",
      "接点が変わっても黄土色の接線は半径に垂直です。接点とこの方向から直線が決まります。",
    ],
    [-3.2, 3.2, -2.6, 3.25],
    tangent,
  ),
  "two-circle-position": scene(
    "二つの中心の距離を縮める",
    [
      "半径 $3,1$ の二円は、中心間の距離が $4$ のとき外側で接します。",
      "中心を近づけると二か所で交わります。",
      "距離が $3-1=2$ になると内側で接します。接点は二つの中心を通る直線上にあります。",
    ],
    [-3.4, 5.5, -3.3, 4.3],
    (p, t) => circles(p, t, false),
  ),
  "circle-common-chord": scene(
    "共有点を結ぶ直線を追う",
    [
      "半径が等しい二円が二点で交わっています。どちらの共有点も、二つの中心から等距離です。",
      "一方の中心を近づけます。共有点を結ぶ線は、中心を結ぶ線分の中点を通ります。",
      "この例では二つの円の式を引くと、二中心の垂直二等分線の式が残ります。",
    ],
    [-2.45, 5.4, -2.65, 2.65],
    (p, t) => circles(p, t, true),
  ),
  "locus-equations": "existing",
  "inequality-regions": scene(
    "境界線を越えると不等号が変わる",
    [
      "点 $P$ の横座標を $1$ に固定します。$y=0$ では直線 $y=x$ の下側です。",
      "$y=1$ で境界に届きます。条件 $y>x$ に等号はないので、境界は含みません。",
      "$y=2$ まで上げると $y>x$。同じ横座標で境界より高い点が色の領域に入ります。",
    ],
    halfPlaneWindow,
    halfPlane,
  ),
  "chapter-three-check": scene(
    "方程式を解く前に交点の数を読む",
    [
      "円と直線の位置関係を、中心から下ろした垂線で調べます。",
      "垂線が半径と同じ長さになったときの共有点は一つ。連立方程式では重解に対応します。",
      "直線が円から離れると共有点はなくなります。",
    ],
    [-3.1, 3.1, -2.25, 3],
    circleLine,
  ),
};
