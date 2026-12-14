import {movingRecord} from "../lib/data-motion";
import {usePosition} from "../lib/use-position";
import {Label} from "./junior-operations/Drawing";
import {Formula} from "./MathText";


const m=String.raw;
function Fractions({stage,reduce}:{stage:number;reduce:boolean}){
 const position=usePosition(stage,reduce,1100),s=reduce?stage:position;
 const divided=s>=1,joined=s===2,join=Math.max(0,s-1);
 // Keep the original halves and thirds marked. Draw only the missing cuts.
 const cut=Math.min(1,s)*26;
 const extra=(col:number,row:number)=><path key={col} className="jr-strip-rule" d={`M${18+44*col} ${row}v${cut}`}/>;
 // Slide into the empty columns before going up so that the two lengths
 // never occupy the same area, even when the direction changes.
 const x=132*Math.min(1,join/.6),y=-50*Math.max(0,(join-.4)/.6);
 const state=joined?2:divided?1:0;
 return <figure className="jr-strip-figure" data-position={s}>
  <svg viewBox="-30 0 330 100" role="img" aria-label={joined?"六等分した帯で、三切れのすぐ右に二切れが並ぶ":divided?"等しい長さの帯をそれぞれ六等分したところ":"同じ長さの帯で、二分の一と三分の一を示す"}>
   {(joined||join===0)&&<foreignObject x="-26" y="1" width="38" height="48"><div className="jr-strip-amount"><Formula tex={joined?m`\dfrac56`:divided?m`\dfrac36`:m`\dfrac12`}/></div></foreignObject>}
   <g className="jr-strip-second-track" opacity={Math.max(0,1-join*2)}>
    {join===0&&<foreignObject x="-26" y="51" width="38" height="48"><div className="jr-strip-amount"><Formula tex={divided?m`\dfrac26`:m`\dfrac13`}/></div></foreignObject>}
    <rect className="jr-strip-track" x="18" y="62" width="264" height="26"/>
    <path className="jr-strip-rule" d="M106 62v26 M194 62v26"/>
    {[3,5].map(i=>extra(i,62))}
   </g>
   <rect className="jr-strip-track" x="18" y="12" width="264" height="26"/>
   <rect x="18" y="12" width="132" height="26" className="jr-strip-first"/>
   <path className="jr-strip-rule" d="M150 12v26"/>
   {[1,2,4,5].map(i=>extra(i,12))}
   <g className="jr-strip-piece" transform={`translate(${x} ${y})`}>
    <rect x="18" y="62" width="88" height="26" className="jr-strip-second"/>
    {extra(1,62)}
   </g>
  </svg>
  <figcaption><Formula tex={[
    m`{\color{#176c82}\dfrac12}+{\color{#825216}\dfrac13}`,
    m`{\color{#176c82}\dfrac36}+{\color{#825216}\dfrac26}`,
    m`{\color{#176c82}\dfrac36}+{\color{#825216}\dfrac26}=\dfrac56`,
   ][state]}/></figcaption>
 </figure>;
}

function Averages({stage,reduce}:{stage:number;reduce:boolean}){
 const time=usePosition(stage,reduce,1250);
 const {points,mean,median}=movingRecord(time);
 const x=(n:number)=>74+25*(n-1);
 const label=[
  "五つの点は1、2、3、4、5。輪を付けた中央の点と平均値はともに3。",
  "点は1、2、3、4、10。輪の位置は3のままで、平均値は4。",
  "1の点が6に移り、並びは2、3、4、6、10。輪が4に移り、平均値は5。",
 ][stage];
 return <figure className="jr-strip-figure" data-motion={!reduce}>
  <svg viewBox="0 0 320 125" role="img" aria-label={label} data-changing-record={time}>
   <g fill="#17334a" textAnchor="middle" dominantBaseline="central" fontSize={16}>
    <text x={30} y={46}>中央値</text>
    <text x={30} y={103}>平均値</text>
   </g>
   <path className="jr-strip-rule" d="M66 46H307M66 103H307"/>
   {Array.from({length:10},(_,i)=>i+1).map(n=><g key={n}>
    <path stroke="#9aaebd" d={`M${x(n)} 46v6 M${x(n)} 103v-6`}/>
    <Label x={x(n)} y={74} tex={String(n)} w={24}/>
   </g>)}
   {points.map(({value,lift},i)=>
    <circle key={i} data-observation={i} cx={x(value)} cy={46-lift} r={4.8}
      fill={i===(time>1?0:4)?"#976119":"#146a7c"}/>)}
   <circle data-middle="" fill="none" className="jr-strip-middle" cx={x(median)} cy="46" r="9"/>
   <path data-mean={mean} d={`M${x(mean)} 95l8 8-8 8-8-8Z`} fill="#146a7c" />
  </svg>
 </figure>;
}

export default function JuniorStructure({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 if(kind==="jr-fractions")return <Fractions stage={stage} reduce={reduce}/>;
 if(kind==="jr-averages")return <Averages stage={stage} reduce={reduce}/>;
 return null;
}
