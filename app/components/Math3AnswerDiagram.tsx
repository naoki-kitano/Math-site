import type { Exercise } from "../content/lessons";
import CoordinateDiagram, { type CoordinateDiagramProps as Diagram } from "./CoordinateDiagram";

const m = String.raw;
const reference = "#42648b";

// A filled endpoint belongs to the graph. A missing value or an excluded
// endpoint is always an open circle, even on top of an axis or a curve.
function extrema(left: number, right: number): Diagram {
  const high = Math.max(left * left, right * right);
  return {
    title: "頂点と両端の高さ",
    description: m`区間の内側の頂点で最小値 $0$、原点から遠い端で最大値 $${high}$ をとります。`,
    xRange: [left - 1, right + 1], yRange: [-1, high + 1],
    curves: [{value: x => x * x, from: left, to: right, label: ""}],
    points: [left, 0, right].map(x => ({x, y: x * x, label: `$(${x},${x*x})$`})),
  };
}

function rootTranslation(shift: number): Diagram {
  const after = `${shift>0?"+":""}${shift}`;
  return {
    title: "根号の外で足す量と高さ",
    description: `どの入力でも高さだけが変わり、端も $(0,0)$ から $(0,${shift})$ へ移ります。`,
    xRange: [-1, 6], yRange: shift > 0 ? [-1, 5] : [-4, 3],
    curves: [
      {label: m`$y=\sqrt{x}$`, value: Math.sqrt, from: 0, dashed: true, color: reference},
      {label: m`$y=\sqrt{x}${after}$`, value: x => Math.sqrt(x) + shift, from: 0},
    ],
    segments: [{from: [4, 2], to: [4, 2 + shift], dashed: true, color: "#95601b"}],
    points: [{x:0,y:0,label:"$(0,0)$"},{x:0,y:shift,label:`$(0,${shift})$`}],
  };
}

function rootRange(left: number, closedLeft: boolean): Diagram {
  const right = left + 4;
  return {
    title: "定義域の端と値域の端",
    description: closedLeft ? "左端は含み、右端は含みません。" : "左端は含まず、右端は含みます。",
    xRange: [Math.min(left - 1,-1), right + 1], yRange: [-1, 3],
    curves: [{value: x => Math.sqrt(x - left), from: left, to: right, label: ""}],
    points: [
      {x: left, y: 0, label: `$(${left},0)$`, open: !closedLeft},
      {x: right, y: 2, label: `$(${right},2)$`, open: closedLeft},
    ],
  };
}

function reflectedRoots(offset: number): Diagram {
  const a = offset ? String(offset) : "";
  const y = offset ? 2 : 1, x = y*y-offset;
  return {
    title: "高さが同じ二点",
    description: `横の座標だけが反対になり、二つのグラフは $y$ 軸について対称です。`,
    xRange: [-5,5], yRange: [-1,4],
    curves: [
      {label: m`$y=\sqrt{${offset?"2+":""}x}$`, value: t => Math.sqrt(offset + t), from: -offset, dashed: true, color: reference},
      {label: m`$y=\sqrt{${a}-x}$`, value: t => Math.sqrt(offset - t), to: offset},
    ],
    segments: [{from: [-x,y],to: [x,y],dashed:true,color:"#95601b"}],
    points: [-x,x].map(t=>({x:t,y,label:`$(${t},${y})$`})),
  };
}

function hole(at: number, slope: number, intercept: number, value?: number): Diagram {
  const limit = slope * at + intercept;
  const xRange:[number,number] = [Math.min(at - 3,-1), Math.max(at + 3,1)];
  const yRange:[number,number] = [Math.min(limit - 2,-1), Math.max(limit + 2,(value ?? 0) + 1)];
  return {
    title: "近づく高さと点の値",
    description: `$x=${at}$ に近づくと高さは $${limit}$ に近づきます。`+
      (value === undefined ? "その点では未定義です。" : `その点での値は $${value}$ です。`),
    xRange, yRange,
    curves: [{label:"",value:x=>slope*x+intercept}],
    points: [
      {x:at, y:limit, label:`$(${at},${limit})$ に近づく`, open:true},
      ...(value===undefined ? [] : [{x:at,y:value,label:`$f(${at})=${value}$`}]),
    ],
  };
}

function twoLimits(at: number): Diagram {
  return {
    title: "左右から近づく高さ",
    description: `$x=${at}$ の左では $-1$、右では $1$。白丸の位置はどちらも含みません。`,
    xRange:[Math.min(at-3,-1),Math.max(at+3,1)],yRange:[-2,2],
    curves:[
      {label:`$x<${at}$ で $-1$`, value:()=>-1, to:at, color:reference, dashed:true},
      {label:`$x>${at}$ で $1$`, value:()=>1, from:at},
    ],
    points:[{x:at,y:-1,open:true,label:""},{x:at,y:1,open:true,label:""}],
  };
}

export const limitAndRangeFigures: Record<string, Diagram> = {
  "m3-domain-range-4-v1": extrema(-2,1),
  "review-m3-domain-range-4-v1": extrema(-1,3),
  "m3-radical-functions-5-v1": rootTranslation(-3),
  "review-m3-radical-functions-5-v1": rootTranslation(2),
  "m3-radical-functions-10-v1": rootRange(-1,true),
  "review-m3-radical-functions-10-v1": rootRange(1,false),
  "m3-radical-functions-11-v1": reflectedRoots(0),
  "review-m3-radical-functions-11-v1": reflectedRoots(2),
  "m3-function-limits-check-5-v1": hole(4,1,4),
  "review-m3-function-limits-check-5-v1": hole(-2,1,-2),
  "m3-function-limits-check-6-v1": twoLimits(3),
  "review-m3-function-limits-check-6-v1": twoLimits(-2),
  "m3-function-limits-check-16-v1": hole(2,2,1,0),
  "review-m3-function-limits-check-16-v1": hole(1,3,-4,4),
};

export default function Math3AnswerDiagram({exercise}:{exercise:Exercise}) {
  const figure = limitAndRangeFigures[exercise.id];
  return figure ? <CoordinateDiagram {...figure} integrated/> : null;
}
