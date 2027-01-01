"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,gold,teal,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type VectorTask={mode:"outbound"|"inbound"|"sum"|"difference"|"scale"|"parallel"|"length"|"unit"|"products"|"orthogonal"|"project"};
const m=String.raw;
function along(a:Point,b:Point,t:number):Point{
  return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
}

function Components({t,reverse}:{t:number;reverse:boolean}){
  const a:Point=[197,168],b:Point=[163,32];
  const start=reverse?b:a,finish=reverse?a:b;
  const turn:Point=[finish[0],start[1]];
  const x=phase(t,.04,.28),y=phase(t,.28,.63),direct=phase(t,.63,.96);
  return <svg role="img" aria-label={reverse?"B から右に 1、下に 4 進むと A。":"A から左に 1、上に 4 進むと B。"}
    viewBox="0 0 360 202" data-time={t}>
    <g data-vector="x"><Arrow a={start} b={along(start,turn,x)} color={teal}/></g>
    <g data-vector="y"><Arrow a={turn} b={along(turn,finish,y)} color={gold}/></g>
    <g data-vector="result"><Arrow a={start} b={along(start,finish,direct)} color={ink}/></g>
    <circle cx={a[0]} cy={a[1]} r="3.5" fill={ink}/>
    <circle cx={b[0]} cy={b[1]} r="3.5" fill={ink}/>
    <Label tex="A(3,-1)" x={264} y={168} width={116} color={ink}/>
    <Label tex="B(2,3)" x={103} y={32} width={108} color={ink}/>
    <g opacity={x}><Label tex={reverse?"+1":"-1"} x={180} y={reverse?14:187} color={teal}/></g>
    <g opacity={y}><Label tex={reverse?"-4":"+4"} x={reverse?229:130} y={100} color={gold}/></g>
  </svg>;
}

function Combine({t,difference}:{t:number;difference:boolean}){
  const o:Point=[155,170],a:Point=[290,125],b:Point=[65,80];
  const start=difference?b:o;
  const end:Point=difference?a:[a[0]+b[0]-o[0],a[1]+b[1]-o[1]];
  const p=difference?0:phase(t,.08,.55);
  const q=phase(t,difference?.18:.58,.95);
  const tail=along(o,a,p),tip=along(b,end,p);
  return <svg role="img" aria-label={difference?"始点をそろえ、b の先から a の先へ進む矢印が差。":"b を a の先に移す。出発点から到着点への矢印が和。"} viewBox="0 0 360 205" data-time={t}>
    <g opacity={.19*p}><Arrow a={o} b={b} color={gold}/></g>
    <g data-vector="a"><Arrow a={o} b={a} color={teal}/></g>
    <g data-vector="b"><Arrow a={tail} b={tip} color={gold}/></g>
    <g data-vector="result"><Arrow a={start} b={along(start,end,q)} color={ink}/></g>
    <Label tex="O" x={155} y={189} color={ink}/>
    <Label tex={m`\vec a`} x={269} y={154} color={teal}/>
    <Label tex={m`\vec b`} x={tip[0]-27} y={tip[1]-4} color={gold}/>
    <g opacity={q}>
      <Label tex={difference?m`\vec a-\vec b`:m`\vec a+\vec b`} x={difference?186:258} y={difference?69:33} color={ink} width={110}/>
    </g>
  </svg>;
}
function Scale({t,parallel}:{t:number;parallel:boolean}){
  const p=phase(t,.08,.76),q=phase(t,.7,.96);
  if(parallel){
    const o:Point=[60,145],a:Point=[156,113],b:Point=[252,49],c:Point=[252,81];
    return <svg role="img" aria-label="a を二倍すると横が 6 でそろう。縦は 2 で、b に 1 届かない。" viewBox="0 0 360 184" data-time={t}>
      <g data-vector="b"><Arrow a={o} b={b} color={gold}/></g>
      <g data-vector="result"><Arrow a={o} b={along(a,c,p)} color={teal}/></g>
      <path d="M153 104l6 18" stroke={teal} strokeWidth="2.5" opacity={p}/>
      <Label tex="O" x={41} y={150} color={ink}/>
      <Label tex={m`\vec a`} x={154} y={149} color={teal}/>
      <Label tex={m`\vec b=(6,3)`} x={269} y={22} width={156} color={gold}/>
      <g opacity={q}>
        <path d="M258 49h12v32h-12" fill="none" stroke={ink} strokeWidth="2"/>
        <Label tex="1" x={289} y={65} color={ink}/>
        <Label tex={m`2\vec a=(6,2)`} x={261} y={123} width={170} color={teal}/>
      </g>
    </svg>;
  }
  const o:Point=[214,91],a:Point=[295,118],end:Point=[52,37];
  return <svg role="img" aria-label="倍率が 1 から 0 を通ってマイナス 2 へ。反対向きに元の長さ二つ分進む。" viewBox="0 0 360 171" data-time={t}>
    <g data-vector="a"><Arrow a={o} b={a} color={teal}/></g>
    <g data-vector="result" opacity={phase(t,.08,.24)}><Arrow a={o} b={along(a,end,p)} color={gold}/></g>
    <path d="M130 73l6 -18" stroke={gold} strokeWidth="2.5" opacity={q}/>
    <Label tex={m`\vec a`} x={289} y={144} color={teal}/>
    <Label tex="O" x={215} y={119} color={ink}/>
    <g opacity={q}>
      <Label tex={m`-2\vec a`} x={57} y={68} width={85} color={gold}/>
    </g>
  </svg>;
}

function Length({t,unit}:{t:number;unit:boolean}){
  const p=phase(t,.04,.6),q=phase(t,.55,.96);
  const o:Point=[148,34],end:Point=[208,178];
  if(!unit)return <svg role="img" aria-label="右へ 5、下へ 12。直角三角形の斜辺が長さ 13 の矢印になる。" viewBox="0 0 360 203" data-time={t}>
    <path d="M148 34H208V178" stroke={teal} strokeWidth="2" fill="none" strokeDasharray="204" strokeDashoffset={204*(1-p)}/>
    <path d="M197 34v11h11" stroke={teal} strokeWidth="2" fill="none" opacity={p}/>
    <g data-vector="result"><Arrow a={o} b={along(o,end,q)} color={ink}/></g>
    <Label tex="O" x={127} y={34} color={ink}/>
    <Label tex="5" x={178} y={15} color={teal}/>
    <Label tex="12" x={232} y={106} color={teal}/>
    <Label tex="(5,-12)" x={273} y={178} width={113} color={ink}/>
    <g opacity={q}><Label tex="13" x={146} y={106} color={ink}/></g>
  </svg>;
  // Twelve equally spaced marks divide the vector into thirteen unit lengths.
  const start:Point=[48,28],finish:Point=[108,172];
  const r=1-12/13*phase(t,.28,.75),zoom=phase(t,.74,.96);
  return <svg role="img" aria-label="長さ 13 の矢印を十三等分。始点から一つ分に縮め、拡大して横と縦の成分を確かめる。" viewBox="0 0 360 205" data-time={t}>
    <path d="M48 28L108 172" stroke="#8c9ead" strokeWidth="2"/>
    {Array.from({length:12},(_,i)=>{
      const [x,y]=along(start,finish,(i+1)/13);
      return <path key={i} data-unit={i+1} d={`M${x-6} ${y+2.5}l12 -5`} stroke="#6a7f92" strokeWidth="1.8" opacity={phase(t,.015*i,.17+.015*i)}/>;
    })}
    <g data-vector="result"><Arrow a={start} b={along(start,finish,r)} color={teal}/></g>
    <Label tex="O" x={48} y={14} color={ink}/>
    <path d="M20 40l60 144M14 42.5l12 -5M74 186.5l12 -5" fill="none" stroke={ink} strokeWidth="1.5"/>
    <Label tex="13" x={24} y={115} color={ink}/>
    <g opacity={zoom}>
      <path d="M55 28L208 52M60 40L258 172" stroke="#7994a6" strokeDasharray="4 5" fill="none" strokeWidth="1.5"/>
      <path d="M208 52H258V172" stroke={gold} strokeWidth="2" fill="none"/>
      <g data-vector="zoom"><Arrow a={[208,52]} b={[258,172]} color={teal}/></g>
      <Label tex="1" x={213} y={109} color={teal}/>
      <Label tex={m`\frac5{13}`} x={233} y={25} height={48} color={gold}/>
      <Label tex={m`-\frac{12}{13}`} x={297} y={110} width={72} height={48} color={gold}/>
    </g>
  </svg>;
}

// Keep columns aligned until the corresponding components meet in a product.
function Products({t,perpendicular}:{t:number;perpendicular:boolean}){
  const p=phase(t,.12,.78),q=phase(t,.8,.97);
  const first=perpendicular?"6":"5";
  return <svg role="img" aria-label={perpendicular?"横の積 12 と縦の積 マイナス 12 が打ち消し合う。":"横の積 10 と縦の積 マイナス 12 を足す。"} viewBox="0 0 360 185" data-time={t}>
    <Label tex={m`\vec a`} x={32} y={34} color={ink}/>
    <Label tex={m`\vec b`} x={32} y={89} color={ink}/>
    {[["2",first],["-3","4"]].map((pair,i)=>{
      const x=i?264:111,color=i?gold:teal;
      return <g key={i} data-component={i}>
        <rect x={x-58} y={10} width="116" height={103} rx="13" fill={i?"#fbf1de":"#e4f4f2"}/>
        {pair.map((tex,k)=>{
          const y=k?89:34;
          const end=x+(k?30:i?-43:-30);
          const cx=x+(end-x)*p+(k?1:-1)*19*Math.sin(Math.PI*p);
          return <g key={k}>
            {p===1&&<g opacity={q}><Label tex={tex} x={x} y={y} width={55} color={color}/></g>}
            <g data-factor={k}>
              <Label tex={i&&!k&&p>.6?"(-3)":tex} x={cx} y={y+(159-y)*p} width={i&&!k?72:42} color={color}/>
            </g>
          </g>;
        })}
        {p===1&&<g opacity={q}><Label tex={m`\times`} x={x} y={159} width={22} color={color}/></g>}
      </g>;
    })}
    {p===1&&<g opacity={q}><Label tex="+" x={174} y={159} width={30} color={ink}/></g>}
  </svg>;
}

// Project the second arrow onto the oriented line through the first one.
function SignedComponent({t}:{t:number}){
  const foot:Point=[84,158],o:Point=[171,158],a:Point=[316,158];
  const b:Point=[84,158-87*Math.sqrt(3)];
  const p=phase(t,.08,.5),q=phase(t,.49,.93);
  return <svg role="img" aria-label="二本のなす角は 120 度。長さ 6 の矢印の先から垂線を下ろすと、足は始点から左へ 3 の位置に来る。" viewBox="0 0 360 198" data-time={t}>
    <path d="M26 158H171" stroke="#8796a5" strokeWidth="1.6"/>
    <path d="M198 158A27 27 0 0 0 157.5 134.617" fill="none" stroke={ink} strokeWidth="1.6"/>
    <g data-vector="a"><Arrow a={o} b={a} color={ink}/></g>
    <g data-vector="b"><Arrow a={o} b={b} color={teal}/></g>
    <line data-plumb="" x1={b[0]} y1={b[1]} x2={foot[0]} y2={along(b,foot,p)[1]} stroke={gold} strokeWidth="2" strokeDasharray="5 4"/>
    <path d="M84 146H96V158" fill="none" stroke={gold} strokeWidth="1.8" opacity={q}/>
    <g data-vector="result"><Arrow a={o} b={along(o,foot,q)} color={gold}/></g>
    <Label tex="O" x={171} y={180} color={ink}/>
    <Label tex={m`|\vec a|=5`} x={270} y={134} color={ink} width={112}/>
    <Label tex={m`|\vec b|=6`} x={196} y={37} color={teal} width={112}/>
    <Label tex={m`120^\circ`} x={211} y={99} width={84} color={ink}/>
    <g opacity={q}><Label tex="-3" x={109} y={180} color={gold}/></g>
  </svg>;
}

function Scene({mode,reduced}:{mode:VectorTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3000);
  if(mode==="outbound"||mode==="inbound")return <Components t={t} reverse={mode==="inbound"}/>;
  if(mode==="scale"||mode==="parallel")return <Scale t={t} parallel={mode==="parallel"}/>;
  if(mode==="length"||mode==="unit")return <Length t={t} unit={mode==="unit"}/>;
  if(mode==="products"||mode==="orthogonal")return <Products t={t} perpendicular={mode==="orthogonal"}/>;
  if(mode==="project")return <SignedComponent t={t}/>;
  return <Combine t={t} difference={mode==="difference"}/>;
}
export default function VectorSteps({task}:{task:VectorTask}){
  return <MovingFigure className="vector-steps">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
