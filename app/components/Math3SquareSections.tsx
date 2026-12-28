import {useSweep} from "../lib/use-figure-motion";
import {usePosition} from "../lib/use-position";
import {Formula} from "./MathText";

const teal="#12697c", ochre="#905411";
const axisY=154;

// Oblique projection. A section perpendicular to x lies in the yz-plane.
function project(x:number, y:number, z:number):[number,number] {
  return [44 + 183*x + 44*y, 81 - 38*y - 85*z];
}

function squareAt(x:number, side=x) {
  const r=side/2;
  return [project(x,-r,-r), project(x,-r,r), project(x,r,r), project(x,r,-r)];
}

function Label({x,y,tex,color,wide=false}:{x:number;y:number;tex:string;color?:string;wide?:boolean}) {
  const w=wide?42:tex.length>1?44:28,h=wide?50:26;
  return <foreignObject x={x-w/2} y={y-h/2} width={w} height={h}>
    <div className="geometry-math" style={{display:"grid",placeItems:"center",height:"100%",color}}>
      <Formula tex={tex}/>
    </div>
  </foreignObject>;
}

function Prism({left,right,sideLength=right,highlight=false}:{left:number; right:number; sideLength?:number; highlight?:boolean}) {
  const back=squareAt(left,sideLength), front=squareAt(right,sideLength);
  const side=highlight?"#f2cd8d":"#cce4e6", top=highlight?"#fbe8ba":"#e3f0f0";
  return <g className="section-prism" stroke={highlight?ochre:"#538b95"} strokeWidth={highlight?1.3:0.85} strokeLinejoin="round">
    <polygon fill={side} points={[back[0],back[1],front[1],front[0]].join(" ")}/>
    <polygon fill={top} points={[back[1],back[2],front[2],front[1]].join(" ")}/>
    <polygon fill={highlight?"#f4dcad":"#b9d8dc"} points={front.join(" ")}/>
  </g>;
}

function RefineSections({reduce}:{reduce:boolean}) {
  const progress=useSweep(reduce,1050);
  // Keep the same interval (1/2, 3/4] ochre as its four new right
  // endpoints replace the single height sampled at 3/4.
  const count=progress===0?4:16;
  return Array.from({length:count},(_,i)=>{
    const right=(i+1)/count, coarseRight=Math.ceil(right*4)/4;
    const sideLength=right+(coarseRight-right)*(1-progress);
    return <Prism key={i} left={i/count} right={right} sideLength={sideLength} highlight={coarseRight===0.75}/>;
  });
}

function Section({x,left}:{x:number;left:number}) {
  const face=squareAt(x);
  const [[edge,bottom],[,top],[far,high]]=face;
  const [at,low]=project(x,0,-x/2);
  const [start]=project(left,x/2,x/2);
  // Follow the actual bottom edge, even while the plane is moving.
  return <>
    {left<x&&<Prism left={left} right={x} highlight/>}
    <polygon className="square-section-plane" points={face.join(" ")} fill="#c3e2e5" fillOpacity=".9" stroke={teal} strokeWidth="2.6"/>
    <line x1={at} x2={at} y1={low} y2={axisY} stroke={teal} strokeDasharray="3 3"/>
    <circle cx={at} cy={axisY} r="3.6" fill={teal}/>
    <path d={`M${edge-3} ${top}h-4 V${bottom}h4`} stroke={teal} strokeWidth="1.6" fill="none"/>
    <circle cx={edge-18} cy={(top+bottom)/2} r="9.5" fill="#f8fbfa"/>
    <Label x={edge-18} y={(top+bottom)/2} tex="x" color={teal}/>
    {left<x&&<>
      <path d={`M${start} ${high-3}v-4 H${far}v4`} stroke={ochre} strokeWidth="1.6" fill="none"/>
      <Label x={(start+far)/2} y={high-21} tex={"\\Delta x"} color={ochre}/>
    </>}
  </>;
}

export default function Math3SquareSections({stage,reduce}:{stage:number;reduce:boolean}) {
  const base=squareAt(1);
  const stop=stage===0?0.5:0.75;
  const position=usePosition(stop,reduce,850);
  const thickness=stage>=2?0.25:0;
  const width=usePosition(thickness,reduce,850);
  const x=reduce?stop:position;
  const left=Math.max(0.5,x-(reduce?thickness:width));
  const compare=stage>=2||left<x;
  const rim=[base[0],project(0,0,0),base[1]].join(" ");
  const labels=[
    "中央で切ると、位置も正方形の一辺も2分の1。",
    "切り口を動かすと、位置と一辺がともに4分の3になる。",
    "4分の3の断面を左へ厚みΔxだけ延ばした角柱は、元の立体からはみ出す。",
    "右端の断面で作った角柱を4本から16本に細分し、余分な部分を小さくする。",
  ];
  return <svg viewBox="0 0 290 208" className={"geometry-structure square-sections"+(reduce?" reduce-motion":"")} role="img" aria-label={labels[stage]}>
    <g fill="none" stroke="#76909c" strokeWidth="1.25">
      <polygon points={base.join(" ")}/>
      {!compare&&<polyline points={rim} strokeLinejoin="round"/>}
      <polyline points={[project(0,0,0),base[2]].join(" ")}/>
      <polyline points={[project(0,0,0),base[3]].join(" ")} strokeDasharray="3 4"/>
    </g>
    <path d="M44 154H265l-5 -3m5 3-5 3M44 151v6 M227 151v6" stroke="#597482" fill="none"/>
    {stage===3&&<RefineSections reduce={reduce}/>}
    {[0.5,0.75].map(tick=>{
      const [at]=project(tick,0,0);
      return <g key={tick}>
        <path d={`M${at} 151v6`} stroke="#597482"/>
        <Label x={at} y={181} tex={tick===0.5?"\\dfrac12":"\\dfrac34"} wide color={stage===3?ochre:x===tick?teal:"#425870"}/>
      </g>;
    })}
    {stage===3?<path d={`M${project(0.5,0,0)[0]} ${axisY}H${project(0.75,0,0)[0]}`} stroke={ochre} strokeWidth="2.4"/>:<Section x={x} left={left}/>}
    {/* Leave both edges of the original solid visible over the approximating prisms. */}
    {compare&&<polyline className="square-section-rim" points={rim} fill="none" stroke={teal} strokeWidth="1.7" strokeLinejoin="round"/>}
    <Label x={44} y={169} tex="0"/>
    <Label x={227} y={169} tex="1"/>
    <Label x={268} y={169} tex="x"/>
  </svg>;
}
