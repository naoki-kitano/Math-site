import { MathText } from "../components/MathText";
import { afterDraw, firstBlueBag, type Bag } from "../lib/draw-bag";
import { fraction, gcd } from "../lib/exact-tex";
import type { OperationMap } from "../lib/lesson-operation";
import {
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
  red,
  seq,
  tag,
  teal,
  view,
  words,
  type Point,
} from "../components/MathAOperationDrawing";

function grid(
  i: number,
  count: number,
  center: number,
  width: number,
  top: number,
  rows: number,
  rowHeight = 33,
): Point {
  const cols = Math.ceil(count / rows);
  return [
    center + ((i % cols) - (cols - 1) / 2) * Math.min(width / cols, 55),
    top + Math.floor(i / cols) * rowHeight,
  ];
}

// Keep every original outcome visible while the condition separates the two groups.
function sortOutcomes(
  title: string,
  frames: string[],
  items: string[],
  matches: (i: number) => boolean,
  rowNames = ["条件に合う", "残り"],
  countedWithin?: (i: number) => boolean,
) {
  const kept = items.map((_, i) => i).filter(matches),
    rest = items.map((_, i) => i).filter((i) => !matches(i));
  return view(title, frames, (t) => (
    <>
      {t === 1 && (
        <>
          {words([37, 49], rowNames[0], teal)}
          {words([37, 122], rowNames[1], gold)}
          {line([65, 87], [299, 87], gray, 1, true)}
        </>
      )}
      {items.map((name, i) => {
        const yes = matches(i),
          group = yes ? kept : rest;
        const rows = group.length > 6 ? 2 : 1;
        const end = grid(
          group.indexOf(i),
          group.length,
          182,
          222,
          (yes ? 48 : 122) - (rows - 1) * 14,
          rows,
          29,
        );
        const start = grid(i, items.length, 160, 294, 84, 1);
        // Separate the two rows before sliding cards sideways within each row.
        const p: Point = [
          mix(start[0], end[0], 2 * t - 1),
          mix(start[1], end[1], 2 * t),
        ];
        const width = Math.min(
          43,
          215 / Math.ceil(group.length / rows) - 2,
          294 / items.length - 2,
        );
        return (
          <g key={i}>
            {tag(p, name, t === 0 ? ink : yes ? teal : gold, width)}
            {yes && countedWithin?.(i) && (
              <g opacity={clamp(4 * t - 3)}>
                {line([p[0] - 8, p[1] + 9], [p[0] + 8, p[1] + 9], teal, 2.5)}
              </g>
            )}
          </g>
        );
      })}
    </>
  ));
}

function tree(
  title: string,
  frames: string[],
  first: string[],
  next: string[][],
  headings: [string, string],
  wide = false,
) {
  const total = next.reduce((n, row) => n + row.length, 0);
  const rowY = (i: number) => (total === 1 ? 84 : 18 + (138 * i) / (total - 1));
  const starts = next.map((_, i) =>
    next.slice(0, i).reduce((sum, row) => sum + row.length, 0),
  );
  return view(
    title,
    frames,
    (t) => (
      <>
        {words([128, 12], headings[0])}
        {t > 0 && words([268, 12], headings[1])}
        <g transform="translate(0 22)">
          {dot([30, 86], 4, ink)}
          {first.map((key, i) => {
            const row = next[i],
              y = rowY(starts[i] + (row.length - 1) / 2),
              parent: Point = [128, y];
            const firstWidth = wide ? 67 : 34,
              lastWidth = wide ? 81 : 54,
              branchStart: Point = [128 + firstWidth / 2, y];
            const split = clamp(t),
              pt = between([30, 86], parent, split);
            return (
              <g key={i}>
                {line([30, 86], parent, gray, 1, true)}
                {line([30, 86], pt, teal)}
                {tag(parent, key, split > 0 ? teal : ink, firstWidth)}
                {row.map((second, j) => {
                  const child: Point = [268, rowY(starts[i] + j)],
                    progress = clamp(t - 1);
                  const branchEnd: Point = [child[0] - lastWidth / 2, child[1]];
                  return (
                    <g key={j} opacity={split}>
                      {line(branchStart, branchEnd, gray, 1, true)}
                      {line(
                        branchStart,
                        between(branchStart, branchEnd, progress),
                        gold,
                      )}
                      <g opacity={progress}>
                        {tag(child, second, gold, lastWidth)}
                      </g>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      </>
    ),
    196,
  );
}

function swap(
  title: string,
  frames: string[],
  a: string,
  b: string,
  rowLabels: string[],
) {
  return view(title, frames, (t) => {
    const p = clamp(t),
      angle = Math.PI * p,
      y = 75;
    const pts: Point[] = [
      [160 - 47 * Math.cos(angle), y - 32 * Math.sin(angle)],
      [160 + 47 * Math.cos(angle), y + 32 * Math.sin(angle)],
    ];
    return (
      <>
        {[113, 207].map((x, i) => (
          <g key={i}>
            {words([x, 132], rowLabels[i] ?? "")}
            {line([x - 33, 105], [x + 33, 105], gray, 1.5)}
          </g>
        ))}
        {tag(pts[0], a, teal, 62)}
        {tag(pts[1], b, gold, 62)}
      </>
    );
  });
}

function duplicateMembers(
  title: string,
  frames: string[],
  left: number[],
  right: number[],
) {
  const values = [...new Set([...left, ...right])].sort((a, b) => a - b);
  return view(title, frames, (t) => (
    <>
      <g opacity={1 - clamp(t)}>
        {label([40, 47], "A")}
        {label([40, 112], "B")}
      </g>
      {([left, right] as const).map((group, row) =>
        group.map((value, i) => {
          // As identical cards meet, keep a single legible number.
          const opacity = row === 0 && right.includes(value) ? clamp((0.73 - t) * 5) : 1;
          if (opacity === 0) return null;
          const start = grid(i, group.length, 179, 238, row ? 112 : 47, 1),
            end = grid(values.indexOf(value), values.length, 160, 284, 81, 1);
          const p = between(start, end, t);
          return (
            <g key={row + "-" + value} opacity={opacity}>
              {tag(p, String(value), row ? gold : teal, 31)}
            </g>
          );
        }),
      )}
    </>
  ));
}

function probabilityStrip(
  title: string,
  frames: string[],
  cols: number,
  rows: number,
  selectCol: (i: number) => boolean,
  selectRow: (j: number) => boolean,
  dice = false,
) {
  const dx = Math.min(35, 223 / cols),
    dy = Math.min(27, 110 / rows),
    centerY = dice ? 107 : 88,
    x = 165 - (dx * (cols - 1)) / 2,
    y = centerY - (dy * (rows - 1)) / 2;
  const keptCols = seq(cols).filter(selectCol),
    keptRows = seq(rows).filter(selectRow);
  return view(title, frames, (t) => {
    // Dice use rows for the first throw, matching the table in the explanation.
    const rowTime = dice ? t : t - 1;
    const colTime = dice ? t - 1 : t;
    const cx = (i: number) =>
      selectCol(i)
        ? mix(
            x + dx * i,
            165 + (keptCols.indexOf(i) - (keptCols.length - 1) / 2) * dx,
            2 * colTime - 1,
          )
        : x + dx * i;
    const cy = (j: number) =>
      selectRow(j)
        ? mix(
            y + dy * j,
            centerY + (keptRows.indexOf(j) - (keptRows.length - 1) / 2) * dy,
            2 * rowTime - 1,
          )
        : y + dy * j;
    const colOpacity = (i: number) => (selectCol(i) ? 1 : 1 - clamp(2 * colTime));
    const rowOpacity = (j: number) =>
      selectRow(j) ? 1 : 1 - clamp(2 * rowTime);
    const leftEdge =
      mix(x, 165 - ((keptCols.length - 1) * dx) / 2, 2 * colTime - 1) - dx / 2;
    const topEdge =
      mix(y, centerY - ((keptRows.length - 1) * dy) / 2, 2 * rowTime - 1) -
      dy / 2;
    return (
      <>
        {dice && (
          <>
            {words([165, topEdge - 33], "2回目")}
            {["1", "回", "目"].map((text, i) => (
              <g key={i}>{words([leftEdge - 39, centerY + (i - 1) * 18], text)}</g>
            ))}
          </>
        )}
        {seq(cols).map((i) =>
          seq(rows).map((j) => (
            <rect
              key={i + "-" + j}
              x={cx(i) - dx / 2 + 1}
              y={cy(j) - dy / 2 + 1}
              width={dx - 2}
              height={dy - 2}
              rx="2"
              fill={(dice ? t > 1 : t >= 1) && selectCol(i) && selectRow(j) ? teal : "#cbdfdf"}
              stroke="#819c9c"
              strokeWidth=".6"
              opacity={colOpacity(i) * rowOpacity(j)}
            />
          )),
        )}
        {seq(cols).map((i) => (
          <g key={i} opacity={colOpacity(i)}>
            {label([cx(i), topEdge - 13], String(i + 1), 26)}
          </g>
        ))}
        {seq(rows).map((j) => (
          <g key={j} opacity={rowOpacity(j)}>
            {label([leftEdge - 15, cy(j)], String(j + 1), 23)}
          </g>
        ))}
      </>
    );
  });
}

function coins(t: number, onlyOne: boolean) {
  const faces = [
    ["表", "表"],
    ["表", "裏"],
    ["裏", "表"],
    ["裏", "裏"],
  ];
  return (
    <>
      {faces.map((pair, i) => {
        const yes = onlyOne
          ? pair.filter((v) => v === "表").length === 1
          : pair.includes("表");
        const ids = faces
          .map((row, j) =>
            (onlyOne
              ? row.filter((s) => s === "表").length === 1
              : row.includes("表")) === yes
              ? j
              : -1,
          )
          .filter((j) => j >= 0);
        const start: Point = [85 + (i % 2) * 150, 50 + Math.floor(i / 2) * 70];
        const end: Point = [
          yes ? 88 : 232,
          84 + (ids.indexOf(i) - (ids.length - 1) / 2) * 37,
        ];
        const p = between(start, end, t);
        if (onlyOne && i < 2)
          p[1] += (i === 0 ? -31 : 31) * Math.sin(Math.PI * t);
        return (
          <g key={i}>
            {pair.map((s, j) => {
              const cx = p[0] + (j - 0.5) * 30;
              return (
                <g key={j}>
                  <circle
                    cx={cx}
                    cy={p[1]}
                    r="13"
                    fill={s === "表" ? "#d9eeeb" : "#f6ead3"}
                    stroke={s === "表" ? teal : gold}
                  />
                  {words([cx, p[1]], s)}
                </g>
              );
            })}
          </g>
        );
      })}
      {t === 1 && (
        <>
          {words([88, 19], onlyOne ? "表が1回" : "表がある", teal)}
          {words([232, 19], onlyOne ? "そのほか" : "すべて裏", gold)}
        </>
      )}
    </>
  );
}

// Four single items and four pairs happen to have the same count.
// Each frame groups exactly what constitutes ONE outcome in this model.
function menuChoices(t: number) {
  const settle = clamp(t / .42);
  const pair = clamp((t - .4) / .6);
  const row2 = clamp(t - 1);
  const x = (i: number) => 38 + 160 * i;
  const y = (i: number) => 46 + 82 * i;
  const entry = (name:"パン"|"飲み物", index:number, cx:number, cy:number, opacity=1) => {
    const bread = name === "パン";
    const width = bread ? 56 : 76;
    const color = bread ? "#176c82" : "#936114";
    return <g opacity={opacity} data-item={name} data-number={index}>
      <rect x={cx-width/2} y={cy-16} width={width} height={32} rx={6}
        fill={bread?"#e4f5f6":"#fff3db"} stroke={color} strokeOpacity={1-settle}/>
      <foreignObject x={cx-width/2} y={cy-16} width={width} height={32}>
        <div style={{textAlign:"center",lineHeight:"32px",fontSize:16,color}}>
          <MathText text={`${name} $${index}$`}/>
        </div>
      </foreignObject>
    </g>;
  };
  const box = (i:number,j:number,opacity:number) =>
    <rect data-set={`${i+1},${j+1}`} x={5+160*j} y={y(i)-24} width={150} height={48}
      rx={10} fill="#fff" stroke={ink} strokeWidth={1.6} opacity={opacity}/>;
  return (
    <g data-counting="menu">
      {box(0,0,clamp((t-.36)/.24))}
      {box(0,1,clamp((pair-.8)*5))}
      {box(1,0,clamp((row2-.68)*5))}
      {box(1,1,clamp((row2-.8)*5))}
      {entry("パン",1,mix(76,x(0),settle),y(0))}
      {entry("パン",2,mix(76,x(0),settle),y(1),1-.68*(settle-row2))}
      {entry("飲み物",1,mix(244,111,settle),y(0))}
      {entry("飲み物",2,mix(244,271,settle),mix(y(1),y(0),pair))}
      {pair>0&&entry("パン",1,x(1),mix(19,y(0),pair),pair)}
      {row2>0&&<>
        {entry("パン",2,x(1),mix(155,y(1),row2),row2)}
        {[0,1].map(j=>{
          const slide=clamp((row2-j*.18)/.82);
          return <g key={j}>{entry("飲み物",j+1,111+160*j,mix(y(0),y(1),slide),clamp((slide-.45)/.3))}</g>;
        })}
      </>}
    </g>
  );
}

// Use blue here so the learner has to decide which count changes.
function afterBlue(bag: Bag) {
  const outside = afterDraw(bag, "blue", false);
  const inside = afterDraw(bag, "blue", true);
  const chance = ({red, total}: typeof inside) =>
    `\\frac{${red}}{${total}}` + (gcd(red, total) === 1 ? "" : "=" + fraction(red, total));
  const column = (n: number, x: number): Point[] =>
    Array.from({length:n}, (_, i) => [x, 88 + (i - (n-1)/2) * Math.min(37, 56/Math.max(1,n-1))]);
  const balls = [...column(bag.red, 79), ...column(bag.blue, 153)];
  return view(
    "次に赤玉を引く確率",
    [
      `袋には赤玉 $${bag.red}$ 個と青玉 $${bag.blue}$ 個。毎回どの玉も等確率で引きます。引いた青玉を戻さない場合と戻す場合で、次に赤玉を引く確率は？`,
      `青玉を戻さないと、赤玉は $${outside.red}$ 個のまま、全体だけ $${outside.total}$ 個に減ります。赤玉を引く確率は $${chance(outside)}$ です。`,
      `青玉を戻すと、赤玉は同じ $${inside.red}$ 個でも、全体が $${inside.total}$ 個に増えます。赤玉を引く確率は $${chance(inside)}$ に下がります。`,
    ],
    (t) => {
      const p = t <= 1 ? t : 2 - t;
      const firstBlue = between(balls[bag.red], [252, 65], p);
      const left = firstBlue[0] > 190;
      const rest = left ? outside : inside;
      return (
        <>
          <rect x="44" y="42" width="146" height="88" rx="20" stroke={gray} strokeWidth="2" fill="none"/>
          {words([117, 151], "袋")}
          {balls.map((start, i) => {
            const at = i === bag.red ? firstBlue : start;
            return (
              <circle key={i} data-ball={i < bag.red ? "red" : "blue"}
                cx={at[0]} cy={at[1]} r="12"
                fill={i < bag.red ? red : "#d6e9ff"}
                stroke={i < bag.red ? red : blue} strokeWidth="2"
              />
            );
          })}
          {t > 0 && <>
            {words([252, 109], "赤の割合")}
            <foreignObject x={209} y={119} width={86} height={47}>
              <div style={{textAlign:"center", color:ink, fontSize:17}}>
                <MathText text={`$\\dfrac{${rest.red}}{${rest.total}}$`}/>
              </div>
            </foreignObject>
          </>}
        </>
      );
    },
  );
}

export const countingOperations: OperationMap = {
  "ma-listing": view(
    "行を一つずつ埋める",
    [
      "パンを2種類、飲み物を3種類から一つずつ選びます。行がパン、列が飲み物です。",
      "パンを一つ決めると、その行の3マスが選べます。",
      "次のパンでも同じように3マス。全体で6通りです。",
    ],
    (t) => (
      <>
        {[0, 1].map((r) => (
          <g key={r}>
            {words([65, 63 + 55 * r], "パン" + (r + 1))}
            {[0, 1, 2].map((c) => (
              <g key={c}>
                <rect
                  x={96 + c * 57}
                  y={45 + r * 55}
                  width="46"
                  height="36"
                  fill="#f4f8fa"
                  stroke={gray}
                />
                {(t - r) * 3 > c &&
                  dot(
                    between(
                      [87, 63 + 55 * r],
                      [119 + c * 57, 63 + 55 * r],
                      clamp((t - r) * 3 - c),
                    ),
                    4,
                    teal,
                  )}
              </g>
            ))}
          </g>
        ))}
        {[0, 1, 2].map((c) => (
          <g key={c}>{words([119 + 57 * c, 22], "飲み物" + (c + 1))}</g>
        ))}
      </>
    ),
  ),
  "ma-sum-product": view(
    "何を一通りと数えるか",
    [
      "パンも飲み物も $2$ 種類。一品だけなら、パンか飲み物のどちらかなので $2+2=4$ 通りです。",
      "今度は一つずつ選びます。パン $1$ に合わせる飲み物は $2$ 通りです。",
      "パン $2$ にも同じ $2$ 通り。セットは $2\\times2=4$ 通りです。",
    ],
    menuChoices,
  ),
  "ma-changing-options": tree(
    "一の位から候補を分ける",
    [
      "カード $0,4,7$ を一枚ずつ用意し、二枚で二桁の偶数を作ります。",
      "一の位に使える偶数は $0$ と $4$ です。",
      "一の位が $0$ なら十の位は $4,7$。一の位が $4$ なら、残る $0,7$ のうち先頭に置けるのは $7$ だけです。",
    ],
    ["0", "4"],
    [["40", "70"], ["74"]],
    ["一の位", "できた数"],
  ),
  "ma-set-count": duplicateMembers(
    "二つの集まりを重ねる",
    [
      "集合 $A=\\{1,2,3\\}$ と $B=\\{3,4\\}$ を合わせます。",
      "二つの $3$ は同じ要素です。重ねると、異なる要素は4個です。",
    ],
    [1, 2, 3],
    [3, 4],
  ),
  "ma-permutation": tree(
    "使った人を次の枝から外す",
    [
      "3人から代表と副代表を一人ずつ選びます。",
      "代表を先に選ぶと、3本の枝に分かれます。",
      "副代表は残る2人から選ぶので、どの枝も先が2本です。",
    ],
    ["A", "B", "C"],
    [
      ["B", "C"],
      ["A", "C"],
      ["A", "B"],
    ],
    ["代表", "副代表"],
  ),
  "ma-repeated-choice": tree(
    "同じ数字も次の枝に残す",
    [
      "$0,1$ から二文字の暗証番号を作ります。同じ数字も、先頭の $0$ も使えます。",
      "一文字目に $0$ と $1$ の二つの枝があります。",
      "どちらの枝にも $0,1$ が続き、全部で4通りです。",
    ],
    ["0", "1"],
    [
      ["00", "01"],
      ["10", "11"],
    ],
    ["一文字目", "暗証番号"],
  ),
  "ma-restricted-permutation": view(
    "隣り合う二人を一組で動かす",
    [
      "$A,B,C$ を並べます。$A$ と $B$ は隣り合わせです。",
      "$A,B$ を一つの組として動かせば、二人の間に $C$ は入りません。",
      "同じ場所でも、組の中の二人を入れ替えられます。",
    ],
    (t) => {
      const p = clamp(t),
        q = clamp(t - 1);
      const x = mix(111, 186, p),
        c = mix(223, 76, p);
      return (
        <>
          <rect
            x={x - 52}
            y="49"
            width="104"
            height="64"
            rx="8"
            fill="none"
            stroke={teal}
            strokeDasharray="4 3"
          />
          {tag(
            [x - 22 * Math.cos(Math.PI * q), 80 - 17 * Math.sin(Math.PI * q)],
            "A",
          )}
          {tag(
            [x + 22 * Math.cos(Math.PI * q), 80 + 17 * Math.sin(Math.PI * q)],
            "B",
          )}
          {tag([c, 81 + 51 * Math.sin(Math.PI * p)], "C", gold)}
        </>
      );
    },
  ),
  "ma-circular-permutation": "existing",
  "ma-combination": "existing",
  "ma-order-or-selection": swap(
    "二冊を交換する",
    [
      "同じ二冊 $A,B$ を本棚の左と右に置きます。",
      "場所を交換すると本棚の並び方は変わります。持っていく二冊を選ぶだけなら、選んだ本は同じです。",
    ],
    "A",
    "B",
    ["左", "右"],
  ),
  "ma-identical-permutation": view(
    "仮番号を外して二列を重ねる",
    [
      "同じ二文字に仮番号を付け、番号を交換した二通りの並びを書きます。",
      "仮番号を外すと、二列は同じ $AABC$ です。",
      "二列を重ねると一つの並びに戻ります。番号付きでは同じ並びを $2!$ 回ずつ数えていました。",
    ],
    (t) => (
      <>
        {[0, 1].map((row) =>
          [0, 1, 2, 3].map((i) => {
            const opacity = row === 0 ? clamp((1.75 - t) * 5) : 1;
            if (opacity === 0) return null;
            const p: Point = [82 + 52 * i, mix(48 + row * 70, 84, t - 1)];
            const letter = i < 2 ? "A" : i === 2 ? "B" : "C";
            const shade = Math.round(55 + 200 * clamp(t)).toString(16);
            const subscript = 1 + ((i + row) % 2);
            const tex =
              i < 2 && t < 1
                ? `A_{\\color{#${shade}${shade}${shade}}{${subscript}}}`
                : letter;
            return (
              <g key={row + "-" + i} opacity={opacity}>{tag(p, tex, i < 2 ? teal : gold, 39)}</g>
            );
          }),
        )}
      </>
    ),
  ),
  "ma-grouping": swap(
    "班を丸ごと入れ替える",
    [
      "4人を名前のない2班に分けます。今の分け方は $AB$ と $CD$ です。",
      "左右を入れ替えても、誰と誰が同じ班かは変わりません。",
    ],
    "AB",
    "CD",
    ["班", "班"],
  ),
  "ma-count-complement": sortOutcomes(
    "条件から外れる組を取り除く",
    [
      "女子 $A,B$ と男子 $C,D$ から2人を選びます。",
      "女子が少なくとも1人いる組を残すと、外れるのは男子だけの $CD$ です。",
    ],
    ["AB", "AC", "AD", "BC", "BD", "CD"],
    (i) => i !== 5,
    ["女子あり", "男子だけ"],
  ),
  "ma-counting-check": swap(
    "担当を交換して数え方を決める",
    [
      "委員 $A,B$ が司会と記録を一人ずつ受け持ちます。",
      "担当を入れ替えると別の割り当てになります。二人を選ぶだけの場合と区別しましょう。",
    ],
    "A",
    "B",
    ["司会", "記録"],
  ),
  "ma-events": view(
    "結果を事象ごとに集める",
    [
      "硬貨を2回投げます。左が1回目、右が2回目です。",
      "表がちょうど1回の結果は「表・裏」と「裏・表」です。",
    ],
    (t) => coins(t, true),
  ),
  "ma-equally-likely": view(
    "玉を一つずつ数える",
    [
      "同じ大きさの赤玉2個と青玉1個から、どの玉も同じ確率で一つ引きます。",
      "色別に集めると、同じ確率の玉3個のうち赤玉は2個です。",
    ],
    (t) => (
      <>
        {(
          [
            [108, 69],
            [170, 112],
            [202, 51],
          ] as Point[]
        ).map((start, i) => {
          const p = between(
            start,
            (
              [
                [86, 87],
                [125, 87],
                [234, 87],
              ] as Point[]
            )[i],
            t,
          );
          return (
            <g key={i}>
              <circle
                cx={p[0]}
                cy={p[1]}
                r="15"
                fill={i < 2 ? red : "#d6e9ff"}
                stroke={i < 2 ? red : blue}
                strokeWidth="2"
              />
            </g>
          );
        })}
        <g opacity={clamp(t)}>
          {words([105, 133], "赤玉", red)}
          {words([234, 133], "青玉", blue)}
        </g>
      </>
    ),
  ),
  "ma-probability-count": view(
    "同じ数え方で二個組を選ぶ",
    [
      "赤玉 $A,B$、青玉 $C,D$ の4個から、どの2個組も同じ確率で選びます。",
      "色の異なる組を集めます。順番を区別しない6組のうち4組です。",
    ],
    (t) => (
      <>
        <g opacity={clamp(t)}>
          {words([36, 47], "異なる色")}
          {words([36, 121], "同じ色")}
        </g>
        {["AB", "AC", "AD", "BC", "BD", "CD"].map((pair, i) => {
          const start: Point = [74 + 86 * (i % 3), 48 + 73 * Math.floor(i / 3)],
            different = i > 0 && i < 5;
          const end: Point = different
            ? [91 + 58 * (i - 1), 48]
            : [119 + 104 * (i === 5 ? 1 : 0), 121];
          const [x, y] = between(start, end, t);
          return (
            <g key={pair}>
              {[...pair].map((name, j) => {
                const cx = x + (j - 0.5) * 22,
                  isRed = name === "A" || name === "B";
                return (
                  <g key={name}>
                    <circle
                      cx={cx}
                      cy={y}
                      r="11.5"
                      stroke={isRed ? red : blue}
                      fill={isRed ? "#f3d6d5" : "#d6e9ff"}
                      strokeWidth="1.7"
                    />
                    {label([cx, y], name, 22)}
                  </g>
                );
              })}
            </g>
          );
        })}
      </>
    ),
  ),
  "ma-probability-complement": view(
    "全部裏の列を分ける",
    [
      "公平な硬貨を $2$ 回投げます。初めの結果が次の出方に影響しないとき、$4$ 列は等確率です。",
      "表が少なくとも $1$ 回出るのは、裏裏を除いた $3$ 列です。",
    ],
    (t) => coins(t, false),
  ),
  "ma-probability-union": duplicateMembers(
    "共通のカードを一枚に重ねる",
    [
      "$1$ から $6$ のカードを一枚ずつ用意します。$A$ は偶数、$B$ は3の倍数です。",
      "同じカード $6$ を重ねると、「偶数または3の倍数」は4枚になります。",
    ],
    [2, 4, 6],
    [3, 6],
  ),
  "ma-probability-tree": tree(
    "通った枝の確率を掛ける",
    [
      "公平な硬貨を独立に2回投げます。枝は上が表、下が裏です。",
      "1回目の表と裏に、確率を半分ずつ分けます。",
      "各枝の先でさらに半分ずつに分けると、最初から各終点に着く確率は $\\frac14$ です。",
    ],
    ["\\text{表}\\;\\tfrac12", "\\text{裏}\\;\\tfrac12"],
    [
      ["\\text{表表}\\;\\tfrac14", "\\text{表裏}\\;\\tfrac14"],
      ["\\text{裏表}\\;\\tfrac14", "\\text{裏裏}\\;\\tfrac14"],
    ],
    ["1回目", "2回の結果"],
    true,
  ),
  "ma-replacement": afterBlue(firstBlueBag),
  "ma-independent-trials": probabilityStrip(
    "一回目を固定して比べる",
    [
      "公平なさいころを独立に2回振ります。行は $1$ 回目、列は $2$ 回目です。",
      "$1$ 回目が偶数の $3$ 行を残します。",
      "残る $18$ マスのうち、$2$ 回目も偶数なのは $9$ マス。$1$ 回目を偶数に限っても、$2$ 回目が偶数の確率は半分です。",
    ],
    6,
    6,
    (i) => i % 2 === 1,
    (j) => j % 2 === 1,
    true,
  ),
  "ma-repeated-trials": sortOutcomes(
    "表の出る二つの位置を選ぶ",
    [
      "公平な硬貨を独立に3回投げます。$1$ は表、$0$ は裏です。",
      "表が2回の列を集めると3列。どの列も確率は $\\frac18$ なので、合わせて $\\frac38$ です。",
    ],
    ["000", "001", "010", "011", "100", "101", "110", "111"],
    (i) => [3, 5, 6].includes(i),
    ["表2回", "そのほか"],
  ),
  "ma-conditional-probability": sortOutcomes(
    "条件を知ったあとの全体を作る",
    [
      "$1$ から $6$ のカードから、1枚を等確率で引きます。",
      "番号が3以上と分かったので、残る4枚が全体です。偶数はそのうち $4,6$ の2枚です。",
    ],
    ["1", "2", "3", "4", "5", "6"],
    (i) => i >= 2,
    ["3以上", "3未満"],
    (i) => (i + 1) % 2 === 0,
  ),
  "ma-probability-multiplication": probabilityStrip(
    "全体を絞り、その中をさらに絞る",
    [
      "どのマスも同じ確率の横5列、縦2行の表です。",
      "左の3列に入る確率は $\\frac35$ です。",
      "その3列の上半分に入る割合は $\\frac12$。共通部分は元の10マスのうち3マスです。",
    ],
    5,
    2,
    (i) => i < 3,
    (j) => j === 0,
  ),
  "ma-independent-exclusive": sortOutcomes(
    "条件を付けて同じ割合が残るか",
    [
      "公平なさいころで、3の倍数が出る確率は $\\frac26$ です。",
      "偶数に限ると、3の倍数は $6$ の1個。確率は $\\frac13$ のままで、二つの事象は独立です。",
    ],
    ["1", "2", "3", "4", "5", "6"],
    (i) => i % 2 === 1,
    ["偶数", "奇数"],
    (i) => (i + 1) % 3 === 0,
  ),
  "ma-posterior-probability": "existing",
  "ma-expected-value": view(
    "得点を等確率の結果へ配り直す",
    [
      "公平なさいころで、$5,6$ は3点、ほかは0点です。1列が一つの出目です。",
      "6個の点を6列に均等に配ると各列1点。期待値は1点です。",
    ],
    (t) => (
      <>
        {words([160, 158], "出目")}
        {seq(6).map((i) => (
          <g key={i}>
            {line([36 + 44 * i, 121], [65 + 44 * i, 121], gray)}
            {label([50 + 44 * i, 139], String(i + 1))}
          </g>
        ))}
        {seq(6).map((i) => (
          <g key={i}>
            {dot(
              between(
                [50 + 44 * (4 + Math.floor(i / 3)), 109 - 18 * (i % 3)],
                [50 + 44 * i, 109],
                t,
              ),
              7,
              teal,
            )}
          </g>
        ))}
      </>
    ),
  ),
  "ma-expected-profit": view(
    "すべての結果から参加費を引く",
    [
      "$4$ 枚のくじから等確率で一枚引きます。$1$ 番の賞金は $300$ 円、ほかは $0$ 円です。",
      "どの賞金からも参加費 $100$ 円を引きます。収支は $200,-100,-100,-100$ 円で、平均は $-25$ 円です。",
    ],
    (t) => (
      <>
        {words([26, 13], "円")}
        {line([41, 107], [284, 107], gray)}
        {[300, 200, 0, -100].map((value) => (
          <g key={value}>
            {label([26, 107 - 0.24 * value], String(value), 44)}
          </g>
        ))}
        {seq(4).map((i) => {
          const x = 73 + 59 * i,
            y = 107 - (i === 0 ? 72 : 0) + 24 * t;
          return (
            <g key={i}>
              {line([x, 107], [x, y], i === 0 ? teal : gold, 8)}
              {dot([x, y], 4, i === 0 ? teal : gold)}
              {words([x, 155], String(i + 1) + "番")}
            </g>
          );
        })}
      </>
    ),
  ),
  "ma-probability-check": sortOutcomes(
    "見えた情報で分母を選ぶ",
    [
      "$1$ から $8$ のカードを1枚ずつ用意し、1枚を等確率で引きます。",
      "奇数だったと分かったら、残るのは $1,3,5,7$ の4枚。そのうち5以上は $5,7$ の2枚です。",
    ],
    seq(8).map((i) => String(i + 1)),
    (i) => i % 2 === 0,
    ["奇数", "偶数"],
    (i) => i + 1 >= 5,
  ),
};
