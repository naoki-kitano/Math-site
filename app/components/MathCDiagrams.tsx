import {MathText} from "./MathText";
function Label({x,y,text,width=100}:{x:number;y:number;text:string;width?:number}){return <foreignObject x={x-width/2} y={y} width={width} height="44"><div style={{textAlign:"center",fontSize:18,lineHeight:1.5}}><MathText text={text}/></div></foreignObject>;}
export default function MathCDiagrams({slug,index}:{slug:string;index:number}){
 if(index!==0)return null;
 if(slug==="mc-discrete-graph")return <figure className="math-b-figure math-c-figure"><svg viewBox="0 0 360 230" role="img" aria-label="三地点間の所要時間を辺に付けたグラフ">
 <path d="M55 175 L175 45 L305 175 Z" fill="none" stroke="#328e7e" strokeWidth="3"/>
 {[["A",55,175],["B",175,45],["C",305,175]].map(([s,x,y])=><g key={s}><circle cx={Number(x)} cy={Number(y)} r="6" fill="#14243f"/><Label x={Number(x)} y={Number(y)+(s==="B"?-35:10)} text={`$${s}$`}/></g>)}
 <Label x={90} y={78} text="$3$ 分"/><Label x={264} y={78} text="$2$ 分"/><Label x={180} y={178} text="$6$ 分"/>
 </svg><figcaption>例題の三地点。辺の見た目の長さではなく、書かれた所要時間を足して比較します。どの道も双方向です。</figcaption></figure>;
 return null;
}
