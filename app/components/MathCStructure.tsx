"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import {MathText} from "./MathText";

const teal="#176c82",gold="#936114",ink="#293f53",guide="#a6b5bf";
const clamp=(v:number,min=0,max=1)=>Math.min(max,Math.max(min,v));
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;

// Interpolate the mathematical parameter. Moving an ellipse point along a
// screen-space chord would change its distance sum during the transition.
function useStage(stage:number,reduce:boolean){
 const [position,setPosition]=useState(stage);
 const current=useRef(stage);
 useEffect(()=>{
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  const start=current.current;
  const set=(value:number)=>{current.current=value;setPosition(value);};
  const finish=()=>{cancelAnimationFrame(frame);set(stage);};
  const preference=()=>{if(media.matches)finish();};
  if(reduce||media.matches||start===stage){finish();return;}
  const began=performance.now();
  const tick=(time:number)=>{
   const t=clamp((time-began)/760);
   set(mix(start,stage,t*t*(3-2*t)));
   if(t<1)frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  media.addEventListener("change",preference);
  return ()=>{cancelAnimationFrame(frame);media.removeEventListener("change",preference);};
 },[stage,reduce]);
 return reduce?stage:position;
}
function Label({x,y,text,color=ink,width=44}:{x:number;y:number;text:string;color?:string;width?:number}){
 return <foreignObject x={x-width/2} y={y-13} width={width} height={27}>
  <div style={{fontSize:16,color,textAlign:"center",lineHeight:"25px"}}><MathText text={text}/></div>
 </foreignObject>;
}
function Dot({x,y,color=ink}:{x:number;y:number;color?:string}){
 return <circle cx={x} cy={y} r="3.5" fill={color}/>;
}
function Scene({height,label,caption,settled=true,children}:{height:number;label:string;caption:string;settled?:boolean;children:ReactNode}){
 return <figure className="math-b-figure math-c-figure" style={{width:"100%",maxWidth:360,margin:"0.35rem auto",padding:0}}>
  <svg viewBox={"0 0 320 "+height} role="img" aria-label={label} style={{display:"block",width:"100%",height:"auto",maxHeight:"min(31svh,205px)"}}>{children}</svg>
  {caption&&<figcaption style={{textAlign:"center",marginTop:4,visibility:settled?"visible":"hidden"}}><MathText text={caption}/></figcaption>}
 </figure>;
}
function Division({s,stage}:{s:number;stage:number}){
 const x=s<=2?40+40*s:mix(120,280,s-2);
 return <Scene settled={s===stage} height={91} label="線分を三等分し、内分点までの移動を示す" caption={[
  "","$\\overrightarrow{AP}=\\frac13\\overrightarrow{AB}$","$\\overrightarrow{AP}=\\frac23\\overrightarrow{AB}$","$\\overrightarrow{AP}=2\\overrightarrow{AB}$"
 ][stage]}>
  <path d="M40 55H160" stroke={guide} strokeWidth="3"/>
  {[40,80,120,160].map(px=><path key={px} d={"M"+px+" 48v14"} stroke={ink}/>)}
  {s>2&&<path d="M160 55H280" stroke={guide} strokeDasharray="4 4"/>}
  <path d={"M40 55H"+x} stroke={teal} strokeWidth="4"/>
  {s>=2.99&&<path d="M160 50v10" stroke={ink} strokeWidth="2"/>}
  <Label x={40} y={76} text="$A$"/><Label x={160} y={76} text="$B$"/>
  {s>0.02&&<><Dot x={x} y={55} color={teal}/><Label x={x} y={33} text="$P$" color={teal}/></>}
 </Scene>;
}
function Distance({s,stage}:{s:number;stage:number}){
 // Project (x,y,z) onto (117+38x-6y, 144+3x-12y-30z).
 const up=clamp(s),diagonal=clamp(s-1);
 return <Scene settled={s===stage} height={180} label="床の直角三角形の斜辺を空間の直角三角形の底辺にする見取り図" caption={[
  "$OH=\\sqrt{3^2+4^2}=5$","$HP=2,\\quad OH\\perp HP$","$OP=\\sqrt{5^2+2^2}=\\sqrt{29}$"
 ][stage]}>
  <path d="M117 144l114 9 -24 -48 -114 -9z" fill="#e8f1f2" stroke={guide}/>
  <path d="M93 96l-10 -20 M231 153l32 3 M117 144V23" fill="none" stroke={guide}/>
  <Label x={267} y={151} text="$x$"/><Label x={82} y={68} text="$y$"/><Label x={116} y={14} text="$z$"/>
  <path d="M117 144L231 153 207 105" fill="none" stroke={ink} strokeWidth="1.7"/>
  <path d="M117 144L207 105" stroke={teal} strokeWidth="3.6"/>
  <Label x={115} y={162} text="$O$"/><Label x={174} y={163} text="$3$"/><Label x={234} y={129} text="$4$"/>
  <Dot x={207} y={105} color={teal}/><Label x={220} y={103} text="$H$" color={teal}/>
  {up>0&&<g><path d={"M207 105V"+(105-60*up)} stroke={gold} strokeWidth="3.6"/>
   <Dot x={207} y={105-60*up} color={gold}/>
   {up>.8&&<><Label x={218} y={36} text="$P$" color={gold}/><Label x={219} y={75} text="$2$" color={gold}/></>}
  </g>}
  {diagonal>0&&<path d={"M117 144L"+mix(117,207,diagonal)+" "+mix(144,45,diagonal)} stroke={ink} strokeWidth="3.4"/>}
 </Scene>;
}
function Roots({s,stage}:{s:number;stage:number}){
 const angle=s*2*Math.PI/3,cx=160,cy=86,r=62;
 const x=(a:number)=>cx+r*Math.cos(a),y=(a:number)=>cy-r*Math.sin(a);
 return <Scene settled={s===stage} height={179} label="単位円を反時計回りに三等分して三乗根を得る" caption={[
  "","$3\\cdot\\frac{2\\pi}3=2\\pi$","$3\\cdot\\frac{4\\pi}3=4\\pi$"
 ][stage]}>
  <path d="M59 86H263 M160 165V8" stroke={guide}/><circle cx={cx} cy={cy} r={r} stroke={guide} fill="none"/>
  <Label x={272} y={87} text="$\\mathrm{Re}$"/><Label x={181} y={12} text="$\\mathrm{Im}$"/>
  <path d={"M"+cx+" "+cy+"H"+(cx+r)} stroke={guide} strokeWidth="2"/>
  {[0,1,2].filter(k=>s>=k-.005).map(k=><Dot key={k} x={x(k*2*Math.PI/3)} y={y(k*2*Math.PI/3)} color={teal}/>)}
  {s>0&&<path d={"M"+x(0)+" "+y(0)+"A"+r+" "+r+" 0 "+(angle>Math.PI?1:0)+" 0 "+x(angle)+" "+y(angle)} fill="none" stroke={teal} strokeWidth="3"/>}
  <path d={"M"+cx+" "+cy+"L"+x(angle)+" "+y(angle)} stroke={teal} strokeWidth="2.3"/>
  <Dot x={x(angle)} y={y(angle)} color={teal}/><Label x={236} y={102} text="$1$"/>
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
  ["$F_1P+PF_2=5+5=10$","$F_1P+PF_2=9+1=10$","$OF_2^2=5^2-3^2=16$"];
 return <Scene settled={!trace||s===stage} height={trace?170:166} label={trace?"媒介変数を増やしたときの点とその軌跡":"動く点から二焦点までの距離と、その和を示す帯"} caption={!trace&&s!==stage?"$F_1P+PF_2=10$":captions[stage]}>
  {trace&&<><path d="M43 80H271 M160 159V7" stroke={guide}/><Label x={280} y={80} text="$x$"/><Label x={173} y={12} text="$y$"/></>}
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke={guide} strokeWidth="1.6" fill="none"/>
  {trace?s>0&&<path d={"M253 80A"+rx+" "+ry+" 0 0 0 "+(s<1?x:67)+" "+(s<1?y:80)+(s>1?"A"+rx+" "+ry+" 0 0 0 "+x+" "+y:"")} stroke={teal} strokeWidth="3" fill="none"/>:
   <><path d={"M"+left+" 80L"+x+" "+y} stroke={teal} strokeWidth="3"/>
    <path d={"M"+x+" "+y+"L"+right+" 80"} stroke={gold} strokeWidth="3.2"/>
    <Dot x={left} y={80} color={teal}/><Dot x={right} y={80} color={gold}/>
    <Label x={left} y={97} text="$F_1$" color={teal}/><Label x={right} y={97} text="$F_2$" color={gold}/>
    {s>1&&<g opacity={clamp(s-1)}>
     <path d={"M"+cx+" 80L"+x+" "+y+"M"+cx+" 80H"+right} stroke={ink} strokeWidth="1.6" fill="none"/>
     {s>1.99&&<><path d="M160 74h6v6" fill="none" stroke={ink}/><Label x={160} y={95} text="$O$"/></>}
    </g>}
    <path d={"M67 153H"+boundary} stroke={teal} strokeWidth="8"/><path d={"M"+boundary+" 153H253"} stroke={gold} strokeWidth="8"/>
    <path d={"M"+boundary+" 147v12"} stroke="white" strokeWidth="2"/>
   </>}
  <Dot x={x} y={y}/>{!trace&&<Label x={x+11} y={y-10} text="$P$"/>}
 </Scene>;
}
function Sales({s,stage}:{s:number;stage:number}){
 const pairing=clamp(s),alpha=clamp(1-3*pairing),product=clamp((pairing-.75)*4);
 return <Scene settled={s===stage} height={155} label="個数の行と単価の列から同じ商品の数を組にする" caption={[
  "",
  "","$200+150=350$ 円"
 ][stage]}>
  <g opacity={alpha}><path d="M83 50q-9 12 0 25 M157 50q9 12 0 25 M203 35q-15 27 0 57 M249 35q15 27 0 57" stroke={ink} strokeWidth="1.5" fill="none"/>
   <Label x={120} y={30} text="個数"/><Label x={226} y={18} text="単価"/>
  </g>
  <Label x={mix(100,103,pairing)} y={mix(62,50,pairing)} text="$2$" color={teal}/>
  <Label x={mix(140,217,pairing)} y={mix(62,50,pairing)} text="$3$" color={gold}/>
  <Label x={mix(226,103,pairing)} y={mix(49,95,pairing)} text="$100$" color={teal}/>
  <Label x={mix(226,217,pairing)} y={mix(77,95,pairing)} text="$50$" color={gold}/>
  <g opacity={product}><Label x={103} y={21} text="ノート" width={65}/><Label x={217} y={21} text="ペン"/>
   <Label x={103} y={73} text="$\\times$"/><Label x={217} y={73} text="$\\times$"/>
   <path d="M75 111H131 M189 111H245" stroke={guide}/>
   <Label x={103} y={132} text="$200$" color={teal}/><Label x={217} y={132} text="$150$" color={gold}/>
  </g>
  {s>1&&<g opacity={clamp(s-1)}><Label x={160} y={132} text="$+$"/></g>}
 </Scene>;
}
export default function MathCStructure({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 const s=useStage(stage,reduce);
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
