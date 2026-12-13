import {areaBands,evaluate,type Quadratic,type AreaTask} from "./area-gap";

function extrema(curve:Quadratic,left:number,right:number){
  const [a,b]=curve,v=a?-b/(2*a):left;
  const at=[left,right,...(left<v&&v<right?[v]:[])];
  return at.map(t=>evaluate(curve,t));
}

// Spend time on both sides of a crossing, including a short interval.
// A zero of even order is also a stop, without swapping the curves.
function sweep(stops:number[],time:number){
  const n=stops.length-1;
  const pause=.22,clock=Math.min(1,Math.max(0,time))*(n+pause*(n-1));
  const i=Math.min(n-1,Math.floor(clock/(1+pause)));
  const f=Math.min(1,clock-i*(1+pause));
  if(f===1)return stops[i+1];
  const eased=f*f*(3-2*f);
  return stops[i]+(stops[i+1]-stops[i])*eased;
}

export function areaPlot(task:AreaTask,time:number){
  const data=areaBands(task);
  const {first,second,left,right,contacts}=data;
  const stops=[left,...contacts.filter(x=>x>left&&x<right),right];
  const t=sweep(stops,time);
  const values=[0,...extrema(first,left,right),...extrema(second,left,right)];
  const high=Math.max(...values),low=Math.min(...values);
  const x=(u:number)=>47+266*(u-left)/(right-left);
  const y=(v:number)=>45+112*(high-v)/(high-low);
  const point=(p:Quadratic,u:number)=>x(u)+" "+y(evaluate(p,u));
  // A quadratic Bézier with this control ordinate passes through the exact
  // midpoint. The same arc, reversed, closes the region below the strip.
  function arc(p:Quadratic,a:number,b:number){
    if(p[0]===0)return " L"+point(p,b);
    const mid=(a+b)/2;
    const control=2*evaluate(p,mid)-(evaluate(p,a)+evaluate(p,b))/2;
    return " Q"+x(mid)+" "+y(control)+" "+point(p,b);
  }
  const curve=(p:Quadratic)=>"M"+point(p,left)+arc(p,left,right);
  function patch(a:number,b:number){
    return "M"+point(first,a)+arc(first,a,b)+" L"+point(second,b)+arc(second,b,a)+" Z";
  }
  const samples=stops.slice(1).map((b,i)=>(stops[i]+b)/2);
  // An overview can make the first lobe of y=mx versus y=kx²
  // narrower than the strokes. Use the same arcs and sweep in a separate
  // frame with its own scale. The original axes and bounds do not move.
  const firstPiece=data.pieces[0];
  const b=firstPiece.to,h=evaluate(first,b);
  const lineAndParabola=[first,second].every(([a,b,c])=>!c&&((!a&&b>0)||(!b&&a>0)));
  const magnify=data.pieces.length===2&&left===0&&lineAndParabola&&h>0&&
    (y(0)-y(h))/4<10;
  const detail=magnify?{
    left:75,right:186,top:44,bottom:105,to:b,height:h,
    scaleX:111/(x(b)-x(0)),scaleY:61/(y(0)-y(h)),
    // Trace the first interval in the small frame and retain a sample
    // strip while the main sweep continues in the second interval.
    at:t<=b?t:b/2
  }:undefined;
  return {...data,stops,t,x,y,high,low,curve,patch,samples,arc,point,detail};
}
