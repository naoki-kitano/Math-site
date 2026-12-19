"use client";
import {useFigureMotion} from "../lib/use-figure-motion";
import {useEffect,useId,useRef,useState} from "react";
import {Formula,MathText} from "./MathText";
import LearningStepControls from "./LearningStepControls";
import {quadraticSign,midpointOnSegment,dotProjection} from "../lib/relation-models";
import {useStepAlignment} from "../lib/use-step-alignment";
import {useMathCStage} from "../lib/mathc-stage";

type Flow={
 onCompletionChange?:(complete:boolean)=>void;
 onContinue?:()=>void;
 onBack?:()=>void;
 onProgressChange?:(progress:number)=>void;
};

const m=String.raw;
const num=(v:number)=>String(Number(v.toFixed(3)));
function Label({x,y,tex,width=90}:{x:number;y:number;tex:string;width?:number}){
 return <foreignObject x={x-width/2} y={y-19} width={width} height="82"><div className="relation-label"><Formula tex={tex}/></div></foreignObject>;
}
function FactorSigns({onCompletionChange,onContinue,onBack,onProgressChange}:Flow){
 const panel=useRef<HTMLElement>(null);
 const [x,setX]=useState(0),[stage,setStage]=useState(0),id=useId(),f=quadraticSign(x);
 useStepAlignment(panel,stage,true,true);
 const go=(next:number)=>{setStage(next);onProgressChange?.(next/2);};
 useEffect(()=>{onCompletionChange?.(stage===2);},[stage,onCompletionChange]);
 const X=(t:number)=>64+(t+2)*68,Y=(t:number)=>207-t*31;
 const path=(a:number,b:number)=>Array.from({length:81},(_,i)=>{const t=a+(b-a)*i/80;return `${i?"L":"M"}${X(t)},${Y(quadraticSign(t).value)}`;}).join(" ");
 const sign=(v:number)=>v<0?"<0":v>0?">0":"";
 return <section ref={panel} className="panel relation-explorer mathi-paced-visual" data-relation="signs" data-stage={stage}>
  <h3>二つの因数の符号を比べる</h3>
  <div data-step-content="">
  <Formula tex="(x+1)(x-2)<0" display/>
  {stage===1&&<p><MathText text={m`$x=-1,2$ では積が $0$ なので、解に含めません。`}/></p>}
  <div className="mathi-current-reading" aria-live="polite">
   {stage!==2&&(stage===0?<><p><MathText text="因数が $0$ になるところを境に、符号を調べる範囲を分けます。"/></p><Formula tex="x+1=0\ \Longleftrightarrow\ x=-1" display/><Formula tex="x-2=0\ \Longleftrightarrow\ x=2" display/></>:<p>積が負になるのは、二つの因数の符号が異なるときです。</p>)}
  </div>
  {stage===1&&<table className="mathi-sign-table"><caption>二つの境目で区切った範囲</caption><thead><tr><th scope="col">式</th>{[m`x<-1`,m`-1<x<2`,m`2<x`].map(tex=><th key={tex} scope="col"><Formula tex={tex}/></th>)}</tr></thead><tbody>{[["x+1","-","+","+"],["x-2","-","-","+"],["(x+1)(x-2)","+","-","+"]].map(([label,...signs],row)=><tr key={label}><th scope="row">{row===2?"積":<Formula tex={label}/>}</th>{signs.map((value,i)=><td key={i} className={i===1?"mathi-negative-range":undefined}><Formula tex={value}/><span className="sr-only">{value==="+"?"正":"負"}</span></td>)}</tr>)}</tbody></table>}
  {stage===2&&<>
  <p><MathText text={m`$-1<x<2$ では $x+1>0$、$x-2<0$。積が負となり、グラフは横軸の下にあります。`}/></p>
  <Formula tex="-1<x<2" display/>
  <Formula tex="y=(x+1)(x-2)" display/>
  <svg viewBox="0 0 480 325" role="img" aria-label="横軸との二つの交点の間では曲線が横軸の下にあり、外側では上にある">
   <path d={`M35,${Y(0)}H445 M${X(0)},30V298`} stroke="#8195a9" fill="none"/>
   {[[-2,-1],[-1,2],[2,3]].map(([a,b],i)=><path key={i} d={path(a,b)} fill="none" stroke={i===1?"#bb7020":"#087c70"} strokeWidth="3"/> )}
   <line x1={X(x)} x2={X(x)} y1={Y(0)} y2={Y(f.value)} stroke="#526d89" strokeDasharray="4 4"/>
   <circle cx={X(x)} cy={Y(f.value)} r="6" fill="#0b1f3a"/>
   {[-1,0,2].map(t=><Label key={t} x={X(t)+(t===0?22:t===-1?12:-12)} y={Y(0)-24} tex={String(t)} width={38}/>)}
   <Label x={446} y={Y(0)+22} tex="x" width={30}/><Label x={X(0)-22} y={28} tex="y" width={30}/>
  </svg>
  </>}
  </div>
  <LearningStepControls className="unit-controls mathi-stage-controls" onPrevious={stage>0?()=>go(stage-1):onBack} onNext={stage<2?()=>go(stage+1):onContinue}/>
  {stage===2&&<details className="mathi-visual-options"><summary>別の点で確かめる</summary>
  <label htmlFor={id}><MathText text={`$x=${num(x)}$`}/></label>
  <input id={id} className="relation-slider" aria-label="調べる横座標" type="range" min="-2" max="3" step=".1" value={x} onChange={e=>setX(Number(e.target.value))}/>
  <div className="relation-factors" aria-live="polite"><Formula tex={`x+1=${num(f.left)}${sign(f.left)}`}/><Formula tex={`x-2=${num(f.right)}${sign(f.right)}`}/></div>
  <p aria-live="polite"><MathText text={f.value===0?"一方の因数が $0$ なので、積も $0$ です。":f.value<0?"符号が異なるので積は負。グラフは横軸より下です。":"符号が同じなので積は正。グラフは横軸より上です。"}/></p>
  </details>}
 </section>;
}
function MidpointLocus({onCompletionChange,onContinue,onBack,onProgressChange}:Flow){
 const [t,setT]=useState(1),[stage,setStage]=useState(0),id=useId(),{p,q}=midpointOnSegment(t);
 const panel=useRef<HTMLElement>(null),show=stage>0,reverse=stage===2;
 useStepAlignment(panel,stage,true,true);
 const go=(n:number)=>{setStage(n);onProgressChange?.(n/2);onCompletionChange?.(n===2);};
 const X=(v:number)=>240+68*v,Y=(v:number)=>209-68*v;
 // Place both letters outside the moving segment. Close to O the
 // distance between the points is smaller than a single letter.
 const pointName=(point:number[],mid:boolean)=>{
  const y=Y(point[1]);
  const row=t>0
   ?mid?Math.min(183,y+15):Math.min(136,y+8)
   :mid?Math.max(236,y-15):Math.max(286,y-8);
  const x=t>0?354:300;
  const color=mid?"#087c70":"#936114";
  return <g>
   <line x1={X(point[0])} y1={y} x2={x-18} y2={row} stroke={color} strokeWidth="1.7"/>
   <Label x={x} y={row} tex={m`\color{${color}}{${mid?"P":"Q"}}`} width={34}/>
  </g>;
 };
 return <section ref={panel} className="panel relation-explorer" data-relation="locus" data-stage={stage}>
  <h3>{["中点の軌跡","両端を含めて範囲を求める","線分のどの点も中点になるか"][stage]}</h3>
  <div data-step-content="">
  {stage===0?<><p><MathText text={m`条件に合う点の集まりが軌跡です。$Q$ は $y=2x$ 上を $-1\le x\le 1$ で動き、$P$ は原点 $O$ と $Q$ の中点です。`}/></p>
   <Formula tex={m`Q=(t,2t)\ \longrightarrow\ P=\left(\frac t2,t\right)`} display/></>
   :stage===1?<><p><MathText text={m`$P=(\frac t2,t)$ では $y=2x$。$-1\le t\le1$ から、横座標の範囲も半分になります。`}/></p>
    <Formula tex={m`y=2x,\quad-\frac12\le x\le\frac12`} display/></>
   :<><p><MathText text={m`濃い線分上のどの $P=(x,2x)$ も、座標を倍にすれば元の線分上の $Q$ に戻ります。`}/></p>
    <Formula tex={m`Q=(2x,4x),\quad -1\le 2x\le 1`} display/></>}
  <svg viewBox="0 0 480 415" role="img" aria-label={reverse?"濃い線分上のPから、座標を倍にしたQを元の線分上に作る":"灰色の線分をQが動くと、原点との中点Pは長さが半分の線分上を動く"}>
   <path d="M95 209H392 M240 35V382" fill="none" stroke="#8195a9"/>
   <line x1={X(-1)} y1={Y(-2)} x2={X(1)} y2={Y(2)} stroke="#bbc7d1" strokeWidth="4"/>
   {[-1,1].map(v=><g key={v}>
    <circle cx={X(v)} cy={Y(2*v)} r="4" fill="#8498a7"/>
    <Label x={v<0?94:382} y={v<0?352:42} tex={`(${v},${2*v})`} width={154}/>
   </g>)}
   {show&&<g>
    <line x1={X(-.5)} y1={Y(-1)} x2={X(.5)} y2={Y(1)} stroke="#087c70" strokeWidth="7"/>
    {[-1,1].map(v=><g key={v}>
     <circle cx={X(v/2)} cy={Y(v)} r="5" fill="#087c70"/>
     <line x1={v<0?163:201} y1={Y(v)} x2={X(v/2)-8} y2={Y(v)} stroke="#669c94" strokeDasharray="4 4"/>
     <Label x={v<0?86:144} y={Y(v)} tex={m`\left(${v<0?"-":""}\dfrac12,${v}\right)`} width={170}/>
    </g>)}
   </g>}
   <line x1={X(0)} y1={Y(0)} x2={X(q[0])} y2={Y(q[1])} stroke="#bb7020" strokeWidth="2"/>
   {t!==0&&<>{pointName(p,true)}{pointName(q,false)}</>}
   <circle cx={X(q[0])} cy={Y(q[1])} r="6" fill="#bb7020"/>
   <circle cx={X(p[0])} cy={Y(p[1])} r="6" fill="#087c70" stroke="white" strokeWidth="2"/>
   {t===0?<Label x={X(0)+102} y={Y(0)-34} tex="P=Q=O" width={155}/>:<Label x={X(0)-24} y={Y(0)-24} tex="O" width={30}/>}
   <Label x={398} y={230} tex="x" width={30}/><Label x={263} y={35} tex="y" width={30}/>
  </svg>
  <div className="relation-input">
    <label htmlFor={id}><MathText text={reverse?`$x=${num(t/2)}$`:`$t=${num(t)}$`}/></label>
    <input id={id} className="relation-slider" aria-label={reverse?"中点Pの横座標":"点Qの横座標"} type="range"
      min={reverse?-.5:-1} max={reverse ? .5 : 1} step={reverse ? .025 : .05} value={reverse?t/2:t}
      onChange={e=>setT(Number(e.target.value)*(reverse?2:1))}/>
   </div>
  </div>
  <LearningStepControls onPrevious={stage>0?()=>go(stage-1):onBack} onNext={stage<2?()=>go(stage+1):onContinue}/>
 </section>;
}
function DotProjection({onCompletionChange,onContinue,onBack,onProgressChange}:Flow){
 const [stage,setStage]=useState(0),[angle,setAngle]=useState(60);
 const {reduced:reduce,setManual:setReduce,system}=useFigureMotion();
 const panel=useRef<HTMLElement>(null),id=useId().replace(/:/g,"");
 useStepAlignment(panel,stage,true,true);
 const go=(n:number)=>{setStage(n);onProgressChange?.(n/2);onCompletionChange?.(n===2);};
 const current=useMathCStage(stage===0?60:angle,reduce||stage!==1);
 const settled=stage===0||current===angle;
 const {x,y}=dotProjection(current);
 const X=(v:number)=>240+48*v,Y=(v:number)=>258-48*v;
 const value=current===60?"2":current===90?"0":"-2",dot=angle===60?"6":angle===90?"0":"-6";
 const arc=Array.from({length:41},(_,i)=>{const a=current*Math.PI/180*i/40;return `${i?"L":"M"}${X(.65*Math.cos(a)).toFixed(2)},${Y(.65*Math.sin(a)).toFixed(2)}`;}).join(" ");
 return <section ref={panel} className="panel relation-explorer" data-relation="projection" data-stage={stage}>
  <h3>{["内積とベクトルの向き","垂線の足と内積の符号","成分どうしを掛けて足す理由"][stage]}</h3>
  <div data-step-content="">
  {stage===2?<div className="component-proof">
    <p><MathText text={m`$\vec a=(a_1,a_2)$、$\vec b=(b_1,b_2)$ とします。同じ始点から描いた二本の終点間の距離の二乗を、余弦定理と座標で表します。`}/></p>
    <Formula tex={m`|\vec a-\vec b|^2=|\vec a|^2+|\vec b|^2-2\vec a\cdot\vec b`} display/>
    <Formula tex={m`=(a_1-b_1)^2+(a_2-b_2)^2`} display/>
    <p><MathText text={m`下の式を展開し、両方にある $|\vec a|^2+|\vec b|^2$ を引くと、残るのは積の項です。`}/></p>
    <Formula tex={m`-2\vec a\cdot\vec b=-2a_1b_1-2a_2b_2`} display/>
    <Formula tex={m`\vec a\cdot\vec b=a_1b_1+a_2b_2`} display/>
    <p><MathText text={m`一方が $\vec0$ なら角度は定めず、内積を $0$ とします。成分の式も $0$ です。`}/></p>
   </div>:<>
  {stage===0?<><p><MathText text={m`$\vec0$ でない $\vec a,\vec b$ のなす角を $\theta$ とします。$\vec b$ の先から $\vec a$ に沿う直線へ垂線を下ろします。`}/></p>
    <Formula tex={m`\vec a\cdot\vec b=|\vec a|\textcolor{#936114}{(|\vec b|\cos\theta)}`} display/>
   </>:<p><MathText text={m`$|\vec a|=3,\ |\vec b|=4$。角度だけを変えます。`}/></p>}
  {stage===1&&<div className="graph-controls" role="group" aria-label="なす角">{[60,90,120].map(a=><button key={a} aria-pressed={angle===a} onClick={()=>setAngle(a)}><Formula tex={`${a}^\\circ`}/></button>)}</div>}
  <svg viewBox="0 0 480 340" role="img" aria-label={stage===0?"二本の矢印のなす角は60度。垂線の足は始点より右にある。":`なす角${angle}度。垂線の足は原点の${angle===60?"右":angle===90?"位置":"左"}にある。`}>
   <defs>{[["a","#0b1f3a"],["b","#087c70"],["p","#bb7020"]].map(([key,color])=><marker key={key} id={id+key} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill={color}/></marker>)}</defs>
   <line x1="60" x2="435" y1={Y(0)} y2={Y(0)} stroke="#b2c1cc"/>
   <line x1={X(0)} y1={Y(0)} x2={X(3)} y2={Y(0)} stroke="#0b1f3a" strokeWidth="3" markerEnd={`url(#${id}a)`}/>
   <line x1={X(0)} y1={Y(0)} x2={X(x)} y2={Y(y)} stroke="#087c70" strokeWidth="3" markerEnd={`url(#${id}b)`}/>
   <line x1={X(x)} y1={Y(y)} x2={X(x)} y2={Y(0)} stroke="#bb7020" strokeDasharray="4 4"/>
   {Math.abs(x)>.27&&<path d={`M${X(x)},${Y(0)-12}h${x>0?-12:12}v12`} fill="none" stroke="#bb7020"/>}
   {Math.abs(x)>.15&&<line x1={X(0)} y1={Y(0)+10} x2={X(x)} y2={Y(0)+10} stroke="#bb7020" strokeWidth="4" markerEnd={`url(#${id}p)`}/>}
   <path d={arc} fill="none" stroke="#8195a9"/>
   {settled&&<Label x={X(1.1)} y={Y(.7)} tex={`${current}^\\circ`} width={74}/>}
   <Label x={X(3)} y={Y(0)-26} tex="\overrightarrow{a}" width={55}/><Label x={X(x)-28} y={Y(y)-18} tex="\overrightarrow{b}" width={55}/>
   <Label x={X(0)} y={Y(0)+42} tex="O" width={30}/>
   {stage===1&&settled&&x!==0&&<Label x={X(x)} y={Y(0)+42} tex={value} width={40}/>}
  </svg>
  {stage===0?<p><MathText text={m`金色の矢印は $\vec a$ の向きに測った $\vec b$ の成分です。これに $\vec a$ の長さを掛けた値が内積です。`}/></p>
    :<div className="projection-value" aria-live="polite">
     <p><MathText text={!settled?m`垂線の足がどちら側に移るかを見ます。`:angle===60?m`足は右側。$4\cos60^\circ=2$ です。`:angle===90?m`足は原点。$4\cos90^\circ=0$ です。`:m`足は左側。$4\cos120^\circ=-2$ です。`}/></p>
     <Formula tex={settled?m`\vec a\cdot\vec b=3\times\textcolor{#936114}{(${value})}=${dot}`:m`\vec a\cdot\vec b=3\times\textcolor{#936114}{(4\cos\theta)}`} display/>
    </div>}
   </>}
  </div>
  <LearningStepControls onPrevious={stage>0?()=>go(stage-1):onBack} onNext={stage<2?()=>go(stage+1):onContinue}/>
  {stage===1&&!system&&<label className="unit-reduced"><input type="checkbox" checked={reduce} onChange={e=>setReduce(e.target.checked)}/>動きを減らす</label>}
 </section>;
}
export default function RelationExplorer({slug,...flow}:{slug:string}&Flow){
 if(slug==="m1-quadratic-inequality")return <FactorSigns {...flow}/>;
 if(slug==="locus-equations")return <MidpointLocus {...flow}/>;
 if(slug==="mc-vector-dot")return <DotProjection {...flow}/>;
 return null;
}
