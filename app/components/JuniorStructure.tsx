import {movingRecord} from "../lib/data-motion";
import {usePosition} from "../lib/use-position";
import {Label} from "./junior-operations/Drawing";
import {Formula} from "./MathText";


const m=String.raw;
function Fractions({stage,reduce}:{stage:number;reduce:boolean}){
 const joined=stage===2,divided=stage>0;
 return <figure className="jr-strip-figure" data-motion={!reduce}>
  <svg viewBox="-30 0 330 100" role="img" aria-label={joined?"六等分した帯で、三切れのすぐ右に二切れが並ぶ":divided?"等しい長さの帯をそれぞれ六等分したところ":"同じ長さの帯で、二分の一と三分の一を示す"}>
   <foreignObject x="-26" y="5" width="38" height="39"><div><Formula tex={joined?m`\tfrac56`:divided?m`\tfrac36`:m`\tfrac12`}/></div></foreignObject>
   <g className="jr-strip-second-track" style={{opacity:joined?0:1}}>
    {!joined&&<foreignObject x="-26" y="55" width="38" height="39"><div><Formula tex={divided?m`\tfrac26`:m`\tfrac13`}/></div></foreignObject>}
    <rect className="jr-strip-track" x="18" y="62" width="264" height="26"/>
    {Array.from({length:divided?5:2},(_,i)=>18+(i+1)*264/(divided?6:3)).map(x=><path key={x} className="jr-strip-rule" d={'M'+x+' 62v26'}/>)}
   </g>
   <rect className="jr-strip-track" x="18" y="12" width="264" height="26"/>
   <rect x="18" y="12" width="132" height="26" className="jr-strip-first"/>
   {Array.from({length:divided?5:1},(_,i)=>18+(i+1)*264/(divided?6:2)).map(x=><path key={x} className="jr-strip-rule" d={'M'+x+' 12v26'}/>)}
   <g className="jr-strip-piece" style={{transform:joined?"translate(132px,-50px)":"translate(0,0)"}}>
    <rect x="18" y="62" width="88" height="26" className="jr-strip-second"/>
    {divided&&<path className="jr-strip-rule" d="M62 62v26"/>}
   </g>
  </svg>
  <figcaption><Formula tex={[m`\frac12+\frac13`,m`\frac36+\frac26`,m`\frac36+\frac26=\frac56`][stage]}/></figcaption>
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
