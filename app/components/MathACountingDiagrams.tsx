import {MathText} from "./MathText";
function Person({x,y,name}:{x:number;y:number;name:string}){
 return <foreignObject x={x-18} y={y-18} width={36} height={36}><div style={{textAlign:"center",fontSize:18}}><MathText text={"$"+name+"$"}/></div></foreignObject>;
}
export default function MathACountingDiagrams({slug,index}:{slug:string;index:number}){
 if(slug==="ma-identical-permutation"&&index===1)return <figure className="math-a-figure">
  <svg viewBox="0 0 260 190" role="img" aria-label="右三回、上二回の格子と一つの最短経路">
   {[0,1,2,3].map(i=><line key={"v"+i} x1={30+i*65} x2={30+i*65} y1="25" y2="155" stroke="#b5c5ce"/>)}
   {[0,1,2].map(i=><line key={"h"+i} x1="30" x2="225" y1={25+i*65} y2={25+i*65} stroke="#b5c5ce"/>)}
   <path d="M30 155 H95 V90 H160 V25 H225" stroke="#4a9285" strokeWidth="5" fill="none"/>
   <Person x={12} y={167} name="S"/><Person x={244} y={25} name="G"/>
  </svg><figcaption><MathText text="$S$ から $G$ へ進む一例は、右・上・右・上・右です。歩く順序を決めれば、経路が一つ決まります。"/></figcaption>
 </figure>;
 return null;
}
