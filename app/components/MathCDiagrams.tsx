import {MathText} from "./MathText";
import {placeLabels,type XY,type LabelBox,type Stroke} from "../lib/diagram-labels";
import {mathCPlots} from "../content/mathc-diagrams";
const m=String.raw;
function Label({x,y,text,width=100}:{x:number;y:number;text:string;width?:number}){return <foreignObject x={x-width/2} y={y} width={width} height="44"><div style={{textAlign:"center",fontSize:18,lineHeight:1.5}}><MathText text={text}/></div></foreignObject>;}
export default function MathCDiagrams({slug,index}:{slug:string;index:number}){
 const target=["mc-parametric-elimination","mc-polar-equation"].includes(slug)?1:0;
 if(index!==target)return null;
 const plot=mathCPlots[slug];
 if(plot){
  const scale=130/plot.limit,X=(x:number)=>180+x*scale,Y=(y:number)=>180-y*scale,id=slug+"-arrow";
  const project=([x,y]:XY):XY=>[X(x),Y(y)];
  const dots=plot.points.map(p=>project(p.at));
  const paths=plot.paths.map(p=>p.points.map(project));
  const lines:Stroke[]=[[[25,180],[335,180]],[[180,25],[180,335]]];
  for(const path of paths)for(let i=1;i<path.length;i++)lines.push([path[i-1],path[i]]);
  const originX=slug==="mc-hyperbola"?155:slug==="mc-vector-scalar"?196:165;
  const originY=plot.xTicksAbove||plot.originAbove||slug==="mc-hyperbola"?151:184;
  const tickX=(x:number)=>X(x)+(plot.xTickShifts?.[x]??0),xRow=plot.xTicksAbove?148:190;
  const yColumn=plot.yTicksRight?200:159;
  const reserved:LabelBox[]=[
   {center:[originX,originY+14],width:18,height:21},
   {center:[330,201],width:42,height:23},{center:[180,17],width:42,height:23},
   ...(plot.xTicks??[1]).map(x=>({center:[tickX(x),xRow+14] as XY,width:x<0?32:14,height:19})),
   ...(plot.yTicks??[]).map(y=>({center:[yColumn,Y(y)] as XY,width:y<0?32:14,height:19})),
   ...(plot.labels??[]).map(({at})=>({center:project(at),width:18,height:20})),
  ];
  const centers=placeLabels({width:360,height:360,dots,lines,reserved},plot.points.map(({label,offset},i)=>{
   const complex=label.includes("=")||label.includes(",");
   const vector=/\\(?:vec|overrightarrow)/.test(label);
   return {anchor:dots[i],offset:[offset?.[0]??0,(offset?.[1]??-35)+14],
    width:label.includes(",-")?78:complex?61:vector?47:label.includes("_")?25:18,height:label.includes("\\frac")?37:vector?29:21};
  }));
  return <figure className="math-b-figure math-c-figure"><svg viewBox="0 0 360 360" role="img" aria-label="例題の座標図。横軸と縦軸の一単位を同じ長さで表示">
   <defs><marker id={id} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="#328e7e"/></marker></defs>
   <path d="M25 180 H335 M180 335 V25" stroke="#8293a5" fill="none"/>
   <Label x={330} y={187} width={54} text={plot.axis?.[0]??"$x$"}/><Label x={180} y={3} text={plot.axis?.[1]??"$y$"}/>
   <Label x={originX} y={originY} text={slug==="mc-vector-sum"?"$O$":"$0$"}/>
   {(plot.xTicks??[1]).map(x=><g key={x}><line x1={X(x)} x2={X(x)} y1="176" y2="184" stroke="#8293a5"/><Label x={tickX(x)} y={xRow} text={`$${x}$`}/></g>)}
   {(plot.yTicks??[1]).map(y=><g key={y}><line x1="176" x2="184" y1={Y(y)} y2={Y(y)} stroke="#8293a5"/>{plot.yTicks&&<Label x={yColumn} y={Y(y)-14} text={`$${y}$`}/>}</g>)}
   {plot.paths.map((p,i)=><polyline key={i} points={paths[i].map(([x,y])=>`${x.toFixed(2)},${y.toFixed(2)}`).join(" ")} fill="none" stroke={p.color??(p.dashed?"#8293a5":"#328e7e")} strokeWidth={p.dashed?1.4:2.4} strokeDasharray={p.dashed?"5 4":undefined} markerEnd={p.arrow?`url(#${id})`:undefined}/>)}
   {plot.labels?.map(({at,text})=><Label key={text} x={X(at[0])} y={Y(at[1])-14} text={text} width={44}/>)}
   {plot.points.map((p,i)=><g key={i}><circle cx={X(p.at[0])} cy={Y(p.at[1])} r="4" fill="#14243f"/><Label x={centers[i][0]} y={centers[i][1]-14} text={p.label}/></g>)}
  </svg><figcaption><MathText text={plot.caption}/></figcaption></figure>;
 }
 if(slug==="mc-space-coordinates")return <figure className="math-b-figure math-c-figure"><svg viewBox="0 0 360 310" role="img" aria-label="空間の点から座標平面へ下ろした垂線の見取り図">
 <path d="M118 240L268 252 212 172 62 160Z" fill="#e8f1f2" stroke="#8293a5"/>
 <path d="M268 252L315 256 M62 160L46 137 M118 240V32" fill="none" stroke="#8293a5"/>
 <path d="M118 240L212 172" fill="none" stroke="#176c82" strokeWidth="3"/>
 <path d="M212 172V52" stroke="#936114" strokeWidth="3"/>
 <circle cx="212" cy="52" r="4" fill="#936114"/><circle cx="212" cy="172" r="4" fill="#176c82"/>
 <Label x={320} y={258} text="$x$"/><Label x={39} y={109} text="$y$"/><Label x={118} y={1} text="$z$"/><Label x={99} y={242} text="$O$"/>
 <Label x={278} y={35} text="$P(3,4,3)$" width={144}/><Label x={282} y={155} text="$H(3,4,0)$" width={144}/><Label x={235} y={96} text="$3$"/>
 </svg><figcaption><MathText text={m`$P$ から $xy$ 平面に垂線を下ろすと、$x,y$ はそのままで $z$ だけが $0$ になります。`}/></figcaption></figure>;
 if(slug==="mc-data-representation")return <figure className="math-b-figure math-c-figure"><svg viewBox="0 0 360 260" role="img" aria-label="例題の要望件数を降順に並べた棒と累積比率">
 <path d="M40 20 V200 H305 V20" fill="none" stroke="#8293a5"/>
 {[15,9,6].map((n,i)=><g key={i}><rect x={65+i*80} y={200-n*10} width="38" height={n*10} fill="#80c5b5"/><Label x={84+i*80} y={170-n*10} text={`$${n}$`}/></g>)}
 <polyline points="84,110 164,56 244,20" fill="none" stroke="#14243f" strokeWidth="2"/>
 {[[84,110],[164,56],[244,20]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.7" fill="#14243f"/>)}
 <Label x={151} y={18} text={m`$80\%$`}/>
 <Label x={84} y={212} text="蔵書"/><Label x={164} y={212} text="開室時間"/><Label x={244} y={212} text="座席"/>
 <Label x={332} y={5} text={m`$100\%$`}/><Label x={334} y={95} text={m`$50\%$`}/><Label x={332} y={185} text={m`$0\%$`}/>
 </svg><figcaption><MathText text={m`棒は件数、折れ線は右の目盛りで読む累積比率です。`}/></figcaption></figure>;
 if(slug==="mc-discrete-graph")return <figure className="math-b-figure math-c-figure"><svg viewBox="0 0 360 230" role="img" aria-label="三地点間の所要時間を辺に付けたグラフ">
 <path d="M55 175 L175 45 L305 175 Z" fill="none" stroke="#328e7e" strokeWidth="3"/>
 {[["A",55,175],["B",175,45],["C",305,175]].map(([s,x,y])=><g key={s}><circle cx={Number(x)} cy={Number(y)} r="6" fill="#14243f"/><Label x={Number(x)} y={Number(y)+(s==="B"?-35:10)} text={`$${s}$`}/></g>)}
 <Label x={90} y={78} text="$3$ 分"/><Label x={264} y={78} text="$2$ 分"/><Label x={180} y={178} text="$6$ 分"/>
 </svg><figcaption>例題の三地点。辺の見た目の長さではなく、書かれた所要時間を足して比較します。どの道も双方向です。</figcaption></figure>;
 return null;
}
