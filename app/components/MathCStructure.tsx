"use client";
import type {ReactNode} from "react";
import {useMathCStage} from "../lib/mathc-stage";
import {MathText} from "./MathText";

const teal="#176c82",gold="#936114",ink="#293f53",guide="#a6b5bf";
const clamp=(v:number,min=0,max=1)=>Math.min(max,Math.max(min,v));
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;

function Label({x,y,text,color=ink,width=44}:{x:number;y:number;text:string;color?:string;width?:number}){
 return <foreignObject x={x-width/2} y={y-13} width={width} height={27}>
  <div style={{fontSize:16,color,textAlign:"center",lineHeight:"25px"}}><MathText text={text}/></div>
 </foreignObject>;
}
function Dot({x,y,color=ink}:{x:number;y:number;color?:string}){
 return <circle cx={x} cy={y} r="3.5" fill={color}/>;
}
function Scene({height,label,caption,position,stage,children}:{height:number;label:string;caption:string;position:number;stage:number;children:ReactNode}){
 return <figure className="math-b-figure math-c-figure" data-position={position} style={{width:"100%",maxWidth:360,margin:"0.35rem auto",padding:0}}>
  <svg viewBox={"0 0 320 "+height} role="img" aria-label={label} style={{display:"block",width:"100%",height:"auto",maxHeight:"min(31svh,205px)"}}>{children}</svg>
  {caption&&<figcaption style={{textAlign:"center",marginTop:4,visibility:position===stage?"visible":"hidden"}}><MathText text={caption}/></figcaption>}
 </figure>;
}
function Division({s,stage}:{s:number;stage:number}){
 // Keep AB fixed. When the external ratio is reversed, draw the other
 // extension from A instead of carrying an exterior point through the segment.
 const a=115,b=205,length=b-a;
 const left=clamp((s-3.5)*2),right=clamp(1-(s-3)*2);
 const x=s<=2?a+s*length/3:s<=3?mix(a+2*length/3,b+length,s-2):s<=3.5?b+length*right:a-length*left;
 const alpha=s<=3?clamp(s*3):Math.max(right,left);
 return <Scene position={s} stage={stage} height={91} label="内分点と、両端の外側にある外分点の位置" caption={[
  "","$\\overrightarrow{AP}=\\frac13\\overrightarrow{AB}$","$\\overrightarrow{AP}=\\frac23\\overrightarrow{AB}$","$\\overrightarrow{AP}=2\\overrightarrow{AB}$","$\\overrightarrow{AP}=-\\overrightarrow{AB}$"
 ][stage]}>
  <path d={`M${a} 55H${b}`} stroke={guide} strokeWidth="3"/>
  {(s<=2?[a,a+length/3,a+2*length/3,b]:[a,b]).map(px=><path key={px} d={"M"+px+" 48v14"} stroke={ink}/>)}
  {s>2&&<path d={s<=3.5?`M${b} 55H${b+length}`:`M${a} 55H${a-length}`} stroke={guide} strokeDasharray="4 4"/>}
  <g opacity={alpha}>
   <path d={`M${a} 55H${x}`} stroke={teal} strokeWidth="4"/>
   <Dot x={x} y={55} color={teal}/><Label x={x} y={33} text="$P$" color={teal}/>
  </g>
  <Label x={a} y={76} text="$A$"/><Label x={b} y={76} text="$B$"/>
 </Scene>;
}
function Distance({s,stage}:{s:number;stage:number}){
 // Project (x,y,z) onto (117+38x-6y, 144+3x-12y-30z).
 const down=clamp(s-2),height=2*clamp(s)-4*down,pointY=105-30*height,diagonal=clamp(s-1);
 return <Scene position={s} stage={stage} height={180} label="床の直角三角形の斜辺を空間の直角三角形の底辺にする見取り図" caption={[
  "$OH=\\sqrt{3^2+4^2}=5$","$HP=2,\\quad OH\\perp HP$","$OP=\\sqrt{5^2+2^2}=\\sqrt{29}$","$HP=|-2|=2$"
 ][stage]}>
  <path d="M117 144l114 9 -24 -48 -114 -9z" fill="#e8f1f2" stroke={guide}/>
  <path d="M93 96l-10 -20 M231 153l32 3 M117 144V28" fill="none" stroke={guide}/>
  <Label x={277} y={155} text="$x$"/><Label x={77} y={62} text="$y$"/><Label x={116} y={14} text="$z$"/>
  <path d="M117 144L231 153 207 105" fill="none" stroke={ink} strokeWidth="1.7"/>
  <path d="M117 144L207 105" stroke={teal} strokeWidth="3.6"/>
  <Label x={115} y={162} text="$O$"/><Label x={174} y={163} text="$3$"/><Label x={234} y={129} text="$4$"/>
  <Dot x={207} y={105} color={teal}/><Label x={220} y={103} text="$H$" color={teal}/>
  {height!==0&&<g>
   <path d={`M207 105V${pointY}`} stroke={gold} strokeWidth="3.6" strokeDasharray={height<0?"5 3":undefined}/>
   <Dot x={207} y={pointY} color={gold}/>
   {s>=1&&s<=2&&<><Label x={218} y={36} text="$P$" color={gold}/><Label x={219} y={75} text="$2$" color={gold}/></>}
   {s===3&&<><Label x={226} y={166} text="$P$" color={gold}/><Label x={194} y={134} text="$2$" color={gold}/></>}
  </g>}
  {diagonal>0&&down<0.5&&<path d={`M117 144L${mix(117,207,diagonal)} ${mix(144,pointY,diagonal)}`} opacity={1-2*down} stroke={ink} strokeWidth="3.4"/>}
 </Scene>;
}
// z and its cube both stay on the unit circle. One third of a turn on
// the left corresponds to one full turn on the right.
function Roots({s,stage}:{s:number;stage:number}){
 const turn=2*Math.PI,theta=s*turn/3;
 const radius=53,cy=93;
 const caption=[
  "",
  "${\\color{#176c82}\\dfrac{2\\pi}3}\\times3={\\color{#936114}2\\pi}$",
  "${\\color{#176c82}\\dfrac{4\\pi}3}\\times3={\\color{#936114}4\\pi}$",
 ][stage];
 function dial(cubed:boolean){
  const cx=cubed?238:78,color=cubed?gold:teal;
  const angle=cubed?3*theta:theta;
  const x=(a:number)=>cx+radius*Math.cos(a),y=(a:number)=>cy-radius*Math.sin(a);
  const travelled=cubed?(s===0?0:s%1||1):s/3;
  return <g data-power={cubed?3:1}>
   <Label x={cx} y={13} text={cubed?"$z^3$":"$z$"} color={color}/>
   <path d={`M${cx-65} ${cy}h130 M${cx} ${cy+65}v-130`} stroke={guide}/>
   <circle cx={cx} cy={cy} r={radius} stroke={guide} fill="none"/>
   {s===stage&&<Label x={cx+11} y={cy+14} text="$O$" width={22}/>}
   <Label x={cx+65} y={cy+10} text="$1$" width={20}/>
   <Label x={cx+12} y={cy-62} text="$i$" width={20}/>
   {travelled>0&&<circle cx={cx} cy={cy} r={radius} stroke={color} strokeWidth={2.5} fill="none"
     transform={`translate(0,${2*cy}) scale(1,-1)`} strokeDasharray={`${travelled*turn*radius} ${turn*radius}`}/>}
   {!cubed&&[0,1,2].filter(k=>s>k).map(k=>
     <Dot key={k} x={x(k*turn/3)} y={y(k*turn/3)} color={color}/>)}
   <line x1={cx} y1={cy} x2={x(angle)} y2={y(angle)} stroke={color} strokeWidth="2.6"/>
   <circle cx={x(angle)} cy={y(angle)} r={4} fill={color}/>
  </g>;
 }
 return <Scene position={s} stage={stage} height={163} label="左の単位円で点 z が一周の三分の一だけ進むたび、右の単位円で三乗した点が一周して 1 に戻る" caption={caption}>
  {dial(false)}{dial(true)}
 </Scene>;
}
function Ellipse({s,stage,trace}:{s:number;stage:number;trace:boolean}){
 const cx=160,cy=80,rx=93,ry=trace?62:55.8;
 const t=trace?s*Math.PI:Math.abs(1-s)*Math.PI/2;
 const x=cx+rx*Math.cos(t),y=cy-ry*Math.sin(t);
 const c=rx*.8,left=cx-c,right=cx+c;
 // For an ellipse (5 cos t, 3 sin t), focal distances are 5 ± 4 cos t.
 const boundary=67+(5+4*Math.cos(t))*18.6;
 const captions=trace?["$t=0,\\quad (x,y)=(3,0)$","$t=\\pi,\\quad (x,y)=(-3,0)$","$t=2\\pi,\\quad (x,y)=(3,0)$"]:
  ["${\\color{#176c82}F_1P}+{\\color{#936114}PF_2}={\\color{#176c82}5}+{\\color{#936114}5}=10$",
   "${\\color{#176c82}F_1P}+{\\color{#936114}PF_2}={\\color{#176c82}9}+{\\color{#936114}1}=10$","$OF_2^2=5^2-3^2=16$"];
 return <Scene position={s} stage={stage} height={trace?184:166} label={trace?"媒介変数を増やしたときの点とその軌跡":"動く点から二焦点までの距離と、その和を示す帯"} caption={!trace&&s!==stage?"$F_1P+PF_2=10$":captions[stage]}>
  <g transform={trace?"translate(0 14)":undefined}>
  {trace&&<><path d="M43 80H271 M160 159V-5" stroke={guide}/><Label x={280} y={80} text="$x$"/><Label x={175} y={0} text="$y$"/></>}
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke={guide} strokeWidth="1.6" fill="none"/>
  {trace?s>0&&<path d={"M253 80A"+rx+" "+ry+" 0 0 0 "+(s<1?x:67)+" "+(s<1?y:80)+(s>1?"A"+rx+" "+ry+" 0 0 0 "+x+" "+y:"")} stroke={teal} strokeWidth="3" fill="none"/>:
   <><path d={"M"+left+" 80L"+x+" "+y} stroke={teal} strokeWidth="3"/>
    <path d={"M"+x+" "+y+"L"+right+" 80"} stroke={gold} strokeWidth="3.2"/>
    <Dot x={left} y={80} color={teal}/><Dot x={right} y={80} color={gold}/>
    <Label x={left} y={97} text="$F_1$" color={teal}/><Label x={right} y={97} text="$F_2$" color={gold}/>
    {s>1&&<g opacity={clamp(s-1)}>
     <path d={"M"+cx+" 80L"+x+" "+y+"M"+cx+" 80H"+right} stroke={ink} strokeWidth="1.6" fill="none"/>
     {s>1.99&&<><path d="M160 74h6v6" fill="none" stroke={ink}/><Label x={160} y={95} text="$O$"/>
      <Label x={150} y={54} text="$3$"/><Label x={207} y={44} text="$5$" color={gold}/></>}
    </g>}
    <path d={"M67 153H"+boundary} stroke={teal} strokeWidth="8"/><path d={"M"+boundary+" 153H253"} stroke={gold} strokeWidth="8"/>
    <path d={"M"+boundary+" 147v12"} stroke="white" strokeWidth="2"/>
   </>}
  <Dot x={x} y={y}/>{!trace&&<Label x={x+11} y={y-10} text="$P$"/>}
  </g>
 </Scene>;
}
function Sales({s,stage}:{s:number;stage:number}){
 const alpha=clamp(1-7*s),pairing=clamp((s-0.15)/0.85),product=clamp((pairing-0.85)/0.15);
 // Route the second count above the first price as the columns cross.
 const upper=mix(62,50,pairing)-20*Math.sin(Math.PI*pairing);
 return <Scene position={s} stage={stage} height={155} label="個数の行と単価の列から同じ商品の数を組にする" caption={[
  "",
  "","$600+200=800$ 円"
 ][stage]}>
  <g opacity={alpha}><path d="M83 50q-9 12 0 25 M157 50q9 12 0 25 M203 35q-15 27 0 57 M249 35q15 27 0 57" stroke={ink} strokeWidth="1.5" fill="none"/>
   <Label x={120} y={30} text="個数"/><Label x={226} y={18} text="単価"/>
  </g>
  <Label x={mix(100,103,pairing)} y={mix(62,50,pairing)} text="$3$" color={teal}/>
  <Label x={mix(140,217,pairing)} y={upper} text="$2$" color={gold}/>
  <Label x={mix(226,103,pairing)} y={mix(49,95,pairing)} text="$200$" color={teal}/>
  <Label x={mix(226,217,pairing)} y={mix(77,95,pairing)} text="$100$" color={gold}/>
  <g opacity={product}><Label x={103} y={21} text="食パン" width={65}/><Label x={217} y={21} text="菓子パン" width={84}/>
   <Label x={103} y={73} text={"$\\times$"}/><Label x={217} y={73} text={"$\\times$"}/>
   <path d="M75 111H131 M189 111H245" stroke={guide}/>
   <Label x={103} y={132} text="$600$" color={teal}/><Label x={217} y={132} text="$200$" color={gold}/>
  </g>
  {s>1&&<g opacity={clamp(s-1)}><Label x={160} y={132} text="$+$"/></g>}
 </Scene>;
}
export default function MathCStructure({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 const s=useMathCStage(stage,reduce,kind==="mc-roots"?1550:760);
 switch(kind){
  case "mc-division":return <Division s={s} stage={stage}/>;
  case "mc-distance":return <Distance s={s} stage={stage}/>;
  case "mc-roots":return <Roots s={s} stage={stage}/>;
  case "mc-ellipse":return <Ellipse s={s} stage={stage} trace={false}/>;
  case "mc-trace":return <Ellipse s={s} stage={stage} trace/>;
  case "mc-sales":return <Sales s={s} stage={stage}/>;
  default:return null;
 }
}
