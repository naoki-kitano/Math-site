import {MathText} from "./MathText";
const m=String.raw;
function Label({x,y,text,width=100}:{x:number;y:number;text:string;width?:number}){return <foreignObject x={x-width/2} y={y} width={width} height="44"><div style={{textAlign:"center",fontSize:18,lineHeight:1.5}}><MathText text={text}/></div></foreignObject>;}
export default function MathCDiagrams({slug,index}:{slug:string;index:number}){
 if(index!==0)return null;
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
