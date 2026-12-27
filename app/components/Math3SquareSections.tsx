import {useEffect,useState} from "react";
import {Formula} from "./MathText";

// Orthographic projection. A section perpendicular to x lies in the yz-plane.
function project(x:number, y:number, z:number) {
  return [44 + 183*x + 44*y, 81 - 38*y - 85*z].join(",");
}

function squareAt(x:number, side=x) {
  const r=side/2;
  return [project(x,-r,-r), project(x,-r,r), project(x,r,r), project(x,r,-r)];
}

function Prism({left,right,sideLength=right,highlight=false}:{left:number; right:number; sideLength?:number; highlight?:boolean}) {
  const back=squareAt(left,sideLength), front=squareAt(right,sideLength);
  const side=highlight?"#f2cd8d":"#cce4e6", top=highlight?"#fbe8ba":"#e3f0f0";
  return <g stroke={highlight?"#936114":"#538b95"} strokeWidth={highlight?1.8:0.85} strokeLinejoin="round">
    <polygon fill={side} points={[back[0],back[1],front[1],front[0]].join(" ")}/>
    <polygon fill={top} points={[back[1],back[2],front[2],front[1]].join(" ")}/>
    <polygon fill={highlight?"#f4dcad":"#b9d8dc"} points={front.join(" ")}/>
  </g>;
}

function RefineSections({reduce}:{reduce:boolean}) {
  const [progress,setProgress]=useState(0);
  useEffect(()=>{
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const start=performance.now();
    function advance(time:number) {
      const fraction=reduce||preference.matches?1:Math.min(1,(time-start)/1000);
      setProgress(fraction);
      if(fraction<1)frame=requestAnimationFrame(advance);
    }
    frame=requestAnimationFrame(advance);
    return ()=>cancelAnimationFrame(frame);
  },[reduce]);
  return Array.from({length:16},(_,i)=>{
    const right=(i+1)/16, coarseRight=Math.ceil((i+1)/4)/4;
    const sideLength=right+(coarseRight-right)*(1-progress);
    return <Prism key={i} left={i/16} right={right} sideLength={sideLength}/>;
  });
}

export default function Math3SquareSections({stage,reduce}:{stage:number;reduce:boolean}) {
  const base=squareAt(1);
  const position=stage===0?0.5:0.75;
  const outline=<g fill="none" stroke="#76909c" strokeWidth="1.25">
    <polygon points={base.join(" ")}/>
    {base.map((point,i)=><polyline key={point} points={project(0,0,0)+" "+point} strokeDasharray={i===3?"3 4":undefined}/>)}
  </g>;
  const labels=["中央で切った正方形の断面。","切る位置が進むと正方形の辺も長くなる。","右端の断面を奥まで延ばした角柱。実際の立体より外に出る。","右端の断面を使った角柱を細かくすると、立体の輪郭に近づく。"];
  return <svg viewBox="0 0 290 208" className={"geometry-structure square-sections"+(reduce?" reduce-motion":"")} role="img" aria-label={labels[stage]}>
    {outline}
    {stage===2&&<Prism left={0.5} right={0.75} highlight/>}
    {stage===3&&<g>
      <RefineSections reduce={reduce}/>
      <polyline points={project(0,0,0)+" "+base[1]} fill="none" stroke="#176c82" strokeWidth="1.8"/>
    </g>}
    {stage<3&&<g className="square-section-plane" style={{transform:`translate(44px,81px) scale(${position}) translate(-44px,-81px)`}}>
      <polygon points={base.join(" ")} fill="#c3e2e5" fillOpacity=".86" stroke="#176c82" strokeWidth="2.6" vectorEffect="non-scaling-stroke"/>
    </g>}
    <g stroke="#597482" fill="none">
      <path d="M44 154H265l-5 -3m5 3-5 3"/>
      <path d="M44 151v6 M227 151v6"/>
      {stage<3&&<line x1={44+183*position} x2={44+183*position} y1={81+62*position} y2="153" stroke="#176c82" strokeDasharray="3 3"/>}
      {stage===2&&<path d="M135.5 145v4h45.75v-4" stroke="#936114" strokeWidth="2"/>}
    </g>
    {[[44,"0"],[227,"1"],[268,"x"]].map(([x,tex])=><foreignObject key={tex} x={Number(x)-14} y="157" width="28" height="31">
      <div className="geometry-math"><Formula tex={String(tex)}/></div>
    </foreignObject>)}
    {stage<3&&<foreignObject x={44+183*position-19} y="156" width="38" height="50">
      <div className="geometry-math" style={{display:"grid",placeItems:"center",height:"100%"}}>
        <Formula tex={stage===0?"\\dfrac12":"\\dfrac34"}/>
      </div>
    </foreignObject>}
  </svg>;
}
