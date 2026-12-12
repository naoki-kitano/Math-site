"use client";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import LearningStepControls from "./LearningStepControls";
import {useStepAlignment} from "../lib/use-step-alignment";
import { Formula, MathText } from "./MathText";

const m = String.raw;
const query = "(prefers-reduced-motion: reduce)";
const subscribe = (callback: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
type Kind = "equation" | "conditional" | "sum" | "vector";
const kinds: Record<string, Kind> = {
  "jr-linear-equation": "equation", "ma-conditional-probability": "conditional",
  "mb-arithmetic-sum": "sum", "mc-vector-sum": "vector",
};
const titles: Record<Kind, string> = {
  equation: "左右を同じように変える", conditional: "条件を知ったあとの全体",
  sum: "逆順にすると、どの組も同じ和", vector: "矢印の先に、次の矢印をつなぐ",
};
const readouts: Record<Kind, string[]> = {
  equation: ["大きい箱一つは $x$、小さい長方形一つは $1$。左右は同じ量です。", "左右から三つずつ取り除くので、等しさを保てます。", "残った左右をそれぞれ二等分します。一箱は三つ分です。"],
  conditional: ["どのカードも選ばれる確率は同じです。", "選ばれた番号が2以上と分かりました。1を除いた五枚を新しい全体にします。", "残った五枚のうち、偶数は三枚です。最初の六枚では割りません。"],
  sum: ["同じ和をもう一行書きます。二行あるので、合計は元の和の二倍です。", "下の行だけ順序を逆にします。足す順序を変えても和は同じです。", "各組の和は十四。それが五組です。最後に二で割り、一行分の和に戻します。"],
  vector: [
    "二つの移動を順に行うと、どこに着くでしょう。",
    "金色の矢印を平行移動します。向きも長さも同じです。",
    "和は出発点から到着点までの移動です。横と縦でそれぞれ足します。",
    m`始点をそろえます。$\vec b$ にどの移動を足すと $\vec a$ になりますか。`,
    m`$\vec b$ の終点から $\vec a$ の終点へ進む矢印が、差を表します。`,
  ],
};
function Label({ x, y, tex, width = 110 }: { x: number; y: number; tex: string; width?: number }) {
  return <foreignObject x={x - width / 2} y={y - 18} width={width} height="40"><div className="unit-math-label"><Formula tex={tex} /></div></foreignObject>;
}
const num = (x: number) => Number(x.toFixed(3)).toString();
// One grid square represents one unit in either direction.
const unit = 43;
const gx = (x: number) => 194 + unit * x;
const gy = (y: number) => 198 - unit * y;
const vectorColor = { a: "#087c70", b: "#995e12", sum: "#0b1f3a" };
function VectorAxes() {
  return <g>
    {[-3, -2, -1, 1, 2, 3, 4, 5].map(x => <line key={x} x1={gx(x)} x2={gx(x)} y1="23" y2="316" stroke="#e3eaf2" />)}
    {[-2, -1, 1, 2, 3, 4].map(y => <line key={y} x1="50" x2="448" y1={gy(y)} y2={gy(y)} stroke="#e3eaf2" />)}
    <line x1="44" x2="455" y1={gy(0)} y2={gy(0)} stroke="#6b7b8c" /><line x1={gx(0)} x2={gx(0)} y1="18" y2="316" stroke="#6b7b8c" />
    <Label x={472} y={gy(0)} tex="x" width={30} /><Label x={gx(0)+20} y={16} tex="y" width={30} />
    {[-2, -1, 0, 1, 2, 3, 4, 5].map(x => <Label key={x} x={gx(x)} y={334} tex={String(x)} width={44} />)}
    {[-2, 1, 3].map(y => <Label key={y} x={28} y={gy(y)} tex={String(y)} width={44} />)}
  </g>;
}
function Drawing({ kind, progress, id }: { kind: Kind; progress: number; id: string }) {
  const t = Math.min(1, progress), second = Math.max(0, progress - 1);
  if (kind === "equation") return <g>
    <Label x={118} y={32} tex={progress === 2 ? "x" : progress >= 1 ? "2x" : "2x+3"} /><Label x={379} y={32} tex={progress === 2 ? "3" : progress >= 1 ? "6" : "9"} />
    {[0, 1].map(i => <g key={i} opacity={i === 1 ? 1 - second * .82 : 1}>
      <rect x={64 + i * 63} y={95 + i * second * 74} width="53" height="64" rx="6" fill="#e0f1ec" stroke="#087c70" strokeWidth="2" />
      <Label x={90 + i * 63} y={128 + i * second * 74} tex="x" width={35} />
      {[0, 1, 2].map(j => <rect key={j} x={322 + j * 25} y={88 + i * 46 + i * second * 66} width="18" height="31" rx="3" fill="#e0f1ec" stroke="#087c70" />)}
    </g>)}
    {[0, 1, 2].map(i => <g key={i} opacity={1 - t}>
      <rect x={70 + i * 33} y={181 + t * 36} width="24" height="24" rx="3" fill="#f2d9b6" stroke="#bb7c38" />
      <rect x={322 + i * 25} y={181 + t * 36} width="18" height="24" rx="3" fill="#f2d9b6" stroke="#bb7c38" />
    </g>)}
    <Label x={250} y={135} tex="=" width={40} />
    {progress > 0 && <><Label x={115} y={282} tex={progress <= 1 ? "-3" : m`\div2`} /><Label x={375} y={282} tex={progress <= 1 ? "-3" : m`\div2`} /></>}
    <line x1="50" x2="195" y1="255" y2="255" stroke="#c0ccd4" /><line x1="305" x2="440" y1="255" y2="255" stroke="#c0ccd4" />
  </g>;
  if (kind === "conditional") return <g>
    <text x="250" y="40" textAnchor="middle" className="concept-svg-text">6枚から1枚を等確率で選ぶ</text>
    {Array.from({ length: 6 }, (_, i) => {
      const n = i + 1, x = 66 + (i % 3) * 130, y = 88 + Math.floor(i / 3) * 120;
      return <g key={n} opacity={n === 1 ? 1 - .78 * t : 1}>
        <rect x={x} y={y} width="108" height="78" rx="10" fill={n % 2 === 0 && second > 0 ? "#e0f1ec" : "#fff"} stroke={n % 2 === 0 && second > 0 ? "#087c70" : "#b4c3d0"} strokeWidth="2" />
        <Label x={x + 54} y={y + 40} tex={String(n)} width={40} />
        {n === 1 && t > 0 && <line x1={x + 15} y1={y + 60} x2={x + 93} y2={y + 18} stroke="#7b8490" strokeWidth="2" />}
        {n % 2 === 0 && second > 0 && <text x={x + 54} y={y + 103} textAnchor="middle" className="concept-svg-text">偶数</text>}
      </g>;
    })}
  </g>;
  if (kind === "sum") return <g>
    <Label x={38} y={68} tex="S" width={40} /><Label x={38} y={191} tex="S" width={40} />
    {[3, 5, 7, 9, 11].map((n, i) => <g key={n}>
      <rect x={77 + 80 * i} y="43" width="56" height="48" rx="5" fill="#e0f1ec" stroke="#087c70" />
      <Label x={105 + 80 * i} y={68} tex={String(n)} width={48} />
      <g transform={(() => {
        const swap = i === 0 || i === 4 ? Math.min(1, 2 * t) : Math.max(0, 2 * t - 1);
        const arc = i === 2 ? 0 : (i < 2 ? -1 : 1) * 76 * Math.sin(Math.PI * swap);
        return m`translate(${num(80 * (4 - 2 * i) * swap)},${num(arc)})`;
      })()}>
        <rect x={77 + 80 * i} y="166" width="56" height="48" rx="5" fill="#f8e8d3" stroke="#bb7c38" />
        <Label x={105 + 80 * i} y={191} tex={String(n)} width={48} />
      </g>
      {progress >= 1 && <><Label x={105 + 80 * i} y={128} tex="+" width={35} /><line x1={80 + 80 * i} x2={130 + 80 * i} y1="237" y2="237" stroke="#698295" /></>}
      {progress === 2 && <Label x={105 + 80 * i} y={274} tex="14" width={48} />}
    </g>)}
    {progress === 2 && <Label x={250} y={329} tex="2S=5\times14" width={250} />}
  </g>;
  return <VectorDrawing progress={progress} id={id} />;
}

function VectorDrawing({progress,id}:{progress:number;id:string}) {
  // Translate b without rotating it. Return to a common tail before
  // asking for the displacement from the head of b to the head of a.
  const move = Math.max(0,Math.min(1,progress,3-progress));
  const sum = Math.max(0,Math.min(progress-1,3-progress));
  const difference = Math.max(0,progress-3);
  // The label stays outside the triangle at rest, on the free side
  // of the arrow. Leave the shaft clear as it passes underneath.
  const bx = gx(-1.18+4.56*move), by = gy(1.36-2*move);
  const textOpacity = Math.min(1,Math.max(0,Math.abs(move-.47)*5-.9));
  return <g>
    <VectorAxes />
    <defs>{(["a","b","sum"] as const).map(key =>
      <marker key={key} id={`${id}-${key}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" fill={vectorColor[key]} />
      </marker>
    )}</defs>
    {progress === 2 && <path d={m`M${gx(0)},${gy(1)} H${gx(2)} V${gy(0)}`} fill="none" stroke="#8093ab" strokeDasharray="4 5" />}
    {progress === 4 && <g>
      <path d={m`M${gx(-1)},${gy(3)} H${gx(3)} V${gy(-2)}`} fill="none" stroke="#6b7b8c" strokeDasharray="4 5" />
      <Label x={gx(1.25)} y={gy(3.54)} tex="+4" width={60} />
      <Label x={gx(3.66)} y={gy(.55)} tex="-5" width={60} />
    </g>}
    <path data-vector="a" d={m`M${gx(0)},${gy(0)} L${gx(3)},${gy(-2)}`} stroke={vectorColor.a} strokeWidth="3" markerEnd={`url(#${id}-a)`} />
    {move > 0 && <path d={m`M${gx(0)},${gy(0)} L${gx(-1)},${gy(3)}`} stroke="#b4c3d0" strokeWidth="2" strokeDasharray="4 5" />}
    <path data-vector="b" d={m`M${gx(3*move)},${gy(-2*move)} L${gx(-1+3*move)},${gy(3-2*move)}`} stroke={vectorColor.b} strokeWidth="3" markerEnd={`url(#${id}-b)`} />
    {sum > 0 && <path data-vector="sum" d={m`M${gx(0)},${gy(0)} L${gx(2*sum)},${gy(sum)}`} stroke={vectorColor.sum} strokeWidth="3" markerEnd={`url(#${id}-sum)`} />}
    {difference > 0 && <path data-vector="difference" d={m`M${gx(-1)},${gy(3)} L${gx(-1+4*difference)},${gy(3-5*difference)}`} stroke={vectorColor.sum} strokeWidth="3" markerEnd={`url(#${id}-sum)`} />}
    <Label x={gx(1.18)} y={gy(-1.56)} tex={m`\textcolor{${vectorColor.a}}{\vec a}`} width={40} />
    <g opacity={textOpacity}>
      {move>0&&move<1&&<rect x={bx-11} y={by-16} width={22} height={31} rx="4" fill="white" />}
      <Label x={bx} y={by} tex={m`\textcolor{${vectorColor.b}}{\vec b}`} width={40} />
    </g>
    {progress === 2 && <Label x={gx(2.1)} y={gy(1.83)} tex="\vec a+\vec b" width={105} />}
    {progress === 4 && <Label x={gx(1.84)} y={gy(1.84)} tex="\vec a-\vec b" width={105} />}
  </g>;
}

type Flow={onContinue?:()=>void;onBack?:()=>void;onProgressChange?:(value:number)=>void};
function Explorer({kind,onContinue,onBack,onProgressChange}: {kind:Kind}&Flow) {
  const [stage,setStage]=useState(0),[position,setPosition]=useState(0),[manualReduced,setManualReduced]=useState(false);
  const systemReduced=useSyncExternalStore(subscribe,()=>window.matchMedia(query).matches,()=>false);
  const reduced=systemReduced||manualReduced;
  const current=useRef(0),panel=useRef<HTMLElement>(null),id=useId();
  useStepAlignment(panel,stage,true);
  useEffect(()=>{
    if(current.current===stage)return;
    const from=current.current, start=performance.now();
    let frame=requestAnimationFrame(function advance(now){
      const t=reduced?1:Math.min(1,(now-start)/700);
      current.current=from+(stage-from)*t;
      setPosition(current.current);
      if(t<1)frame=requestAnimationFrame(advance);
    });
    return ()=>cancelAnimationFrame(frame);
  },[stage,reduced]);
  const progress=reduced?stage:position;
  const last = readouts[kind].length-1;
  const title = kind==="vector" && stage>=3 ? "差はどちら向きになるか" : titles[kind];
  const go=(next:number)=>{
    if(reduced){current.current=next;setPosition(next);}
    setStage(next);onProgressChange?.(next/last);
  };
  const tex = kind === "equation" ? ["2x+3=9", "2x=6", "x=3"][stage]
    : kind === "conditional" ? [m`P(B)=\frac36`, m`A=\{2,3,4,5,6\}`, m`P_A(B)=\frac35`][stage]
    : kind === "sum" ? ["S=3+5+7+9+11", "3+11=5+9=7+7=14", m`S=\frac{5\times14}{2}=35`][stage]
    : stage === 3 ? m`\vec b+\square=\vec a`
    : stage === 4 ? m`\vec a-\vec b=(4,-5)`
    : (stage === 2
      ? m`\vec a+\vec b=(3-1,-2+3)=(2,1)`
      : m`\textcolor{${vectorColor.a}}{\vec a}=(3,-2),\quad\textcolor{${vectorColor.b}}{\vec b}=(-1,3)`);
  return <section ref={panel} className="concept-explorer panel" data-kind={kind} data-progress={progress} aria-labelledby={`${id}-heading`}>
    <h3 id={`${id}-heading`}>{title}</h3>
    <div className="formula-correspondence-readout"><p aria-live="polite"><MathText text={readouts[kind][stage]}/></p>
    <svg viewBox="0 0 500 355" className="concept-diagram" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>{title}</title><desc id={`${id}-desc`}>{readouts[kind][stage].replace(/\$\\vec ([ab])\$/g,"ベクトル$1").replaceAll("$","")}</desc>
      <Drawing kind={kind} progress={progress} id={id} />
    </svg>
    <Formula tex={tex} display/></div>
    <LearningStepControls onPrevious={stage>0?()=>go(stage-1):onBack} onNext={stage===last?onContinue:()=>go(stage+1)}/>
    <label className="unit-reduced"><input type="checkbox" checked={reduced} disabled={systemReduced} onChange={e=>{
      current.current=stage;setPosition(stage);setManualReduced(e.target.checked);
    }}/>動きを減らす</label>
  </section>;
}
export default function ConceptExplorer({ slug,...flow }: { slug: string }&Flow) {
  const kind = kinds[slug];
  return kind ? <Explorer key={slug} kind={kind} {...flow}/> : null;
}
