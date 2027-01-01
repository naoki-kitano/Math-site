import {useEffect,useRef,useState} from "react";

// Interpolate the mathematical parameter. Moving an ellipse point along a
// screen-space chord would change its distance sum during the transition.
export function useMathCStage(stage:number,reduce:boolean,duration=760){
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
   const t=Math.min(1,Math.max(0,(time-began)/duration));
   set(t===1?stage:start+(stage-start)*t*t*(3-2*t));
   if(t<1)frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  media.addEventListener("change",preference);
  return ()=>{cancelAnimationFrame(frame);media.removeEventListener("change",preference);};
 },[stage,reduce,duration]);
 return reduce?stage:position;
}
