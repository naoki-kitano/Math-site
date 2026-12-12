"use client";
import {useEffect, useRef, useState} from "react";
import {Formula} from "./MathText";

const teal = "#176c82", ochre = "#936114", axis = "#718499";
type Props = {stage: number; reduce: boolean};

function Label({x, y, tex, width = 56}: {x: number; y: number; tex: string; width?: number}) {
  return <foreignObject x={x - width / 2} y={y - 16} width={width} height={32} aria-hidden="true">
    <div className="geometry-math"><Formula tex={tex}/></div>
  </foreignObject>;
}

// Resume at the visible position when the pupil reverses direction mid-transition.
function usePosition(target: number, reduce: boolean) {
  const current = useRef(target);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    const duration = reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 850;
    let frame = 0, start: number | undefined;
    const draw = (now: number) => {
      start ??= now;
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      current.current = from + (target - from) * t * t * (3 - 2 * t);
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [target, reduce]);
  return value;
}

export function IntegralIncrement({stage, reduce}: Props) {
  // A straight line makes the mean height across [x,x+h] exactly the midpoint height.
  const x = 1, h = usePosition([0, .85, .85, .07][stage], reduce);
  const X = (t: number) => 31 + 100 * t, Y = (f: number) => 145 - 34 * f;
  const f = (t: number) => 1 + t;
  const left = X(x), right = X(x + h), baseline = Y(0);
  const height = Y(f(x)), mean = Y(f(x + h / 2));
  return <svg className="geometry-structure" viewBox="0 0 280 182" role="img"
    aria-label={stage === 0 ? "上端までの面積。上端の位置を縦線で示す。" : stage === 1 ? "上端の右に加わった帯。幅は h で、帯の面積が積分の増分。" : "帯と同じ面積の長方形。幅を縮めると平均の高さが左端の高さに近づく。"}>
    <path d={`M${X(0)} ${baseline}V${Y(f(0))}L${left} ${height}V${baseline}Z`} fill="#e2ebf0"/>
    <path d={`M24 ${baseline}H256 M31 150V22`} fill="none" stroke={axis}/>
    <path d={`M${X(0)} ${Y(f(0))}L${X(2.12)} ${Y(f(2.12))}`} stroke="#30475b" strokeWidth="2.5"/>
    <Label x={200} y={29} tex="y=1+t" width={108}/>
    <Label x={21} y={165} tex="0" width={26}/><Label x={262} y={150} tex="t" width={24}/>
    <path d={`M${left} ${baseline}V${height}`} stroke={teal} strokeWidth="2"/>
    {stage > 0 && <>
      <path d={`M${left} ${baseline}V${height}L${right} ${Y(f(x + h))}V${baseline}Z`} fill="#e7c988" fillOpacity=".72" stroke={ochre} strokeWidth="1.3"/>
      {stage < 3 && <Label x={right} y={164} tex="x+h" width={69}/>}
    </>}
    {stage >= 2 && <>
      <rect x={left} y={mean} width={right-left} height={baseline-mean} fill="none" stroke={teal} strokeWidth="2.2" strokeDasharray="4 2"/>
      <path d={`M${X(.48)} ${height}H${left}`} stroke={teal} strokeDasharray="3 3"/>
      <Label x={66} y={height-12} tex="f(x)" width={67}/>
    </>}
    <circle cx={left} cy={height} r="3" fill={teal}/><Label x={left} y={164} tex="x" width={32}/>
  </svg>;
}

function diskPoint(x: number, angle: number) {
  const r = Math.sqrt(x);
  return [35 + 184*x + 27*r*Math.sin(angle), 109 - 56*r*Math.cos(angle) + 10*r*Math.sin(angle)];
}
function rim(x: number, angle: number) {
  return Array.from({length: 49}, (_, k) => diskPoint(x, angle*k/48).map(n=>n.toFixed(2)).join(" ")).join(" L");
}

export function RotatingDisk({stage, reduce}: Props) {
  const x = .36, center = 35 + 184*x, angle = usePosition(stage ? 2*Math.PI : 0, reduce);
  const tip = diskPoint(x, angle);
  return <svg className="geometry-structure" viewBox="0 0 280 187" role="img"
    aria-label={stage === 0 ? "横軸から曲線までの縦の線分。その長さが半径になる。" : stage === 1 ? "同じ線分が横軸のまわりを一周し、軸に垂直な円板を埋める。" : "位置ごとに半径が変わる円板。断面積を横軸に沿って積分する。"}>
    <path d="M35 109Q35 81 219 53V109Z" fill="#f1f5f6"/>
    {stage === 2 && <>
      <path d="M35 109Q35 137 219 165" fill="none" stroke="#a1b5bf" strokeDasharray="4 3"/>
      {[1, .8, .6, .15].map(position => <path key={position} d={`M${rim(position, 2*Math.PI)}Z`} fill="#ebf2f3" fillOpacity=".68" stroke="#a4b9c2"/>)}
    </>}
    <path d="M35 109Q35 81 219 53" fill="none" stroke="#38516a" strokeWidth="2.5"/>
    <Label x={184} y={31} tex={String.raw`y=\sqrt x`} width={100}/>
    <path d="M22 109H252" fill="none" stroke={axis} strokeWidth="1.7"/>
    <Label x={25} y={130} tex="0" width={27}/><Label x={262} y={111} tex="x" width={26}/>
    <path d="M219 105V113" stroke={axis}/>
    {stage < 2 && <Label x={220} y={130} tex="1" width={26}/>}
    <path d={`M${center} 109L${rim(x, angle)}Z`} fill="#d9edee" stroke={teal} strokeWidth="1.7"/>
    <line x1={center} y1="109" x2={tip[0]} y2={tip[1]} stroke={teal} strokeWidth="3.2"/>
    <circle cx={center} cy="109" r="2.6" fill="#30475b"/>
    {stage === 0 && <Label x={center+28} y={92} tex={String.raw`\color{#176c82}{\sqrt x}`} width={58}/>}
  </svg>;
}

export function CrossingCurves({stage, reduce}: Props) {
  const x = usePosition(stage === 0 ? .45 : 1.55, reduce);
  const X = (t: number) => 38 + 94*t, Y = (t: number) => 142 - 53*t;
  const leftRegion = `M${X(0)} ${Y(0)}L${X(0)} ${Y(2)}L${X(1)} ${Y(1)}Z`;
  const rightRegion = `M${X(1)} ${Y(1)}L${X(2)} ${Y(2)}L${X(2)} ${Y(0)}Z`;
  return <svg className="geometry-structure" viewBox="0 0 282 179" role="img"
    aria-label={stage === 0 ? "交点の左では減少する直線が上。帯の高さを二つの点の間の線分で示す。" : stage === 1 ? "交点を越えると高さがいったんゼロになり、今度は増加する直線が上になる。" : "区間の両端0と2の間にできる二つの三角形で、帯の高さを別々に積分する。"}>
    <path d={leftRegion} fill={stage === 1 ? "#f3f4f6" : "#e0eef1"}/>
    <path d={rightRegion} fill={stage === 0 ? "#f3f4f6" : "#f0e6d3"}/>
    <path d="M22 142H250 M38 147V22" fill="none" stroke={axis}/>
    <path d={`M${X(0)} ${Y(0)}L${X(2)} ${Y(2)}`} stroke={ochre} strokeWidth="2.6"/>
    <path d={`M${X(0)} ${Y(2)}L${X(2)} ${Y(0)}`} stroke={teal} strokeWidth="2.6"/>
    <path d={`M${X(1)} ${Y(1)}V${Y(0)}`} stroke={axis} strokeDasharray="4 3"/>
    {stage < 2 && <>
      <line x1={X(x)} x2={X(x)} y1={Y(x)} y2={Y(2-x)} stroke="#20394e" strokeWidth="4"/>
      <circle cx={X(x)} cy={Y(x)} r="4" fill={ochre}/><circle cx={X(x)} cy={Y(2-x)} r="4" fill={teal}/>
    </>}
    <circle cx={X(1)} cy={Y(1)} r="3.2" fill="#20394e"/>
    <Label x={68} y={22} tex={String.raw`\color{#176c82}{y=2-x}`} width={103}/>
    <Label x={220} y={22} tex={String.raw`\color{#936114}{y=x}`} width={63}/>
    {[0, 1, 2].map(t=><Label key={t} x={X(t)} y={164} tex={String(t)} width={28}/>)}
    <Label x={262} y={143} tex="x" width={26}/>
  </svg>;
}

export function PrimitiveFamily({stage, reduce}: Props) {
  const offset = usePosition(stage === 0 ? 0 : 1, reduce);
  const X = (x: number) => 119 + 58*x, Y = (y: number) => 129 - 30*y;
  // A quadratic Bézier exactly represents y=x²+C on this symmetric interval.
  const r = 1.63;
  const parabola = (c: number) => `M ${X(-r)} ${Y(r*r+c)} Q ${X(0)} ${Y(c-r*r)} ${X(r)} ${Y(r*r+c)}`;
  const tangent = (c: number) => `M ${X(.55)} ${Y(.1+c)} L ${X(1.45)} ${Y(1.9+c)}`;
  return <svg className="geometry-structure" viewBox="0 0 260 155" role="img"
    aria-label={['放物線の横座標1の点に接線を引く。','曲線と接線が一緒に上へ動く。点の高さが変わっても接線は平行。','縦軸の高さ1を通る曲線を選ぶと、積分定数が1に決まる。'][stage]}>
    <path d="M15 129H236 M119 140V12" fill="none" stroke={axis}/>
    <Label x={246} y={129} tex="x" width={23}/>
    <Label x={107} y={16} tex="y" width={23}/>
    <Label x={109} y={143} tex="0" width={22}/>
    {stage > 0 && <g fill="none" stroke={axis} strokeDasharray="4 3">
      <path d={parabola(0)}/><path d={tangent(0)}/>
    </g>}
    <path d={parabola(offset)} fill="none" stroke={teal} strokeWidth="2.5"/>
    {stage < 2 && <>
      <path d={tangent(offset)} fill="none" stroke={ochre} strokeWidth="2.5"/>
      <path d={`M ${X(1)} ${Y(0)} V ${Y(1+offset)}`} stroke={axis} strokeDasharray="2 3"/>
      <circle cx={X(1)} cy={Y(1+offset)} r="3" fill={ochre}/>
      <Label x={X(1)} y={143} tex="1" width={20}/>
    </>}
    {stage === 2 && <>
      <circle cx={X(0)} cy={Y(1)} r="4" fill={teal}/>
      <Label x={X(0)+31} y={Y(1)-42} tex="(0,1)" width={58}/>
    </>}
  </svg>;
}

export function OneSidedLimits({stage, reduce}: Props) {
  const right = usePosition(stage >= 1 ? .18 : 1.52, reduce);
  const left = usePosition(stage >= 2 ? -.18 : -1.52, reduce);
  const X = (x: number) => 132 + 57*x;
  return <svg className="geometry-structure" viewBox="0 0 266 144" role="img"
    aria-label={['原点の右に高さ1の枝、左に高さマイナス1の枝がある。','右から0に近づく点の高さは1。','左から近づく点の高さはマイナス1。左右の高さが違う。'][stage]}>
    <path d="M19 73H245 M132 131V13" fill="none" stroke={axis}/>
    <Label x={254} y={74} tex="x" width={21}/>
    <Label x={121} y={85} tex="0" width={21}/>
    <path d="M132 38H230" stroke={teal} strokeWidth="2.5"/>
    <path d="M35 109H132" stroke={ochre} strokeWidth="2.5"/>
    <circle cx={132} cy={38} r="4" fill="white" stroke={teal} strokeWidth="1.7"/>
    <circle cx={132} cy={109} r="4" fill="white" stroke={ochre} strokeWidth="1.7"/>
    <Label x={119} y={32} tex="1" width={20}/><Label x={151} y={110} tex="-1" width={32}/>
    <circle cx={X(right)} cy={38} r="3.6" fill={teal}/>
    {stage >= 1 && <circle cx={X(left)} cy={109} r="3.6" fill={ochre}/>}
  </svg>;
}

export function SignedArea({stage, reduce}: Props) {
  const reflection = usePosition(stage === 0 ? -1 : 1, reduce);
  const X = (x: number) => 98+58*x, Y = (y: number) => 105-38*y;
  return <svg className="geometry-structure" viewBox="0 0 262 159" role="img"
    aria-label={stage === 0 ? '直線y=xの左の三角形は横軸の下、右の三角形は横軸の上にある。' : '左の三角形だけを横軸で折り返し、二つの正の面積を足す。'}>
    <path d={`M${X(-1)} 105 V${Y(-1)} L98 105Z`} fill="none" stroke={axis} strokeDasharray="4 3"/>
    <path d={`M${X(-1)} 105 V${Y(reflection)} L98 105Z`} fill="#f1dab0" stroke={ochre} strokeWidth="2"/>
    <path d={`M98 105 L${X(2)} ${Y(2)} V105Z`} fill="#d5e9eb" stroke={teal} strokeWidth="2"/>
    <path d="M19 105H242 M98 149V16" fill="none" stroke={axis}/>
    <Label x={251} y={105} tex="x" width={20}/><Label x={111} y={123} tex="0" width={20}/>
    <Label x={X(-1)-18} y={123} tex="-1" width={42}/><Label x={X(2)} y={123} tex="2" width={28}/>
  </svg>;
}
