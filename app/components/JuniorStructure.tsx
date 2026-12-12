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
 const x=(n:number)=>16+26*(n-1);
 return <figure className="jr-strip-figure" data-motion={!reduce}>
  <svg viewBox="0 0 266 80" role="img" aria-label={stage===0?"五つの点が1から5に並び、中央値は3":"右端の点が10になり、五つの点の中央は3のまま"}>
   <path className="jr-strip-rule" d="M12 38H254"/>
   {Array.from({length:10},(_,i)=>i+1).map(n=><g key={n}>
    <path className="jr-strip-rule" d={'M'+x(n)+' 38v5'}/>
    <foreignObject x={x(n)-10} y="47" width="20" height="24"><div className="jr-strip-tick"><Formula tex={String(n)}/></div></foreignObject>
   </g>)}
   {[1,2,3,4,5].map(n=><circle key={n} cx={x(n)} cy="38" r="4.5" className={n===5?"jr-strip-moving-point":"jr-strip-point"} style={n===5?{transform:stage>0?"translateX(130px)":"translateX(0)"}:undefined}/>)}
   <circle fill="none" className="jr-strip-middle" cx={x(3)} cy="38" r="8"/>
  </svg>
  <figcaption>{stage<2?<>中央値 <Formula tex="3"/></>:<>中央値 <Formula tex="3"/>、平均値 <Formula tex="4"/></>}</figcaption>
 </figure>;
}

export default function JuniorStructure({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 if(kind==="jr-fractions")return <Fractions stage={stage} reduce={reduce}/>;
 if(kind==="jr-averages")return <Averages stage={stage} reduce={reduce}/>;
 return null;
}
