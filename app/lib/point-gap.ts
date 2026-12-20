import {fraction} from "./exact-tex";

export type Pair=[number,number];
export type Endpoints={a:Pair;b:Pair};

export function displacement({a,b}:Endpoints){
  const dx=b[0]-a[0],dy=b[1]-a[1];
  if(![...a,...b].every(Number.isSafeInteger)||dx===0&&dy===0)throw Error("Expected two distinct lattice points");
  return {dx,dy,squared:dx*dx+dy*dy,axis:dx===0||dy===0};
}

// The two measured changes are already the reduced slope in some cases.
export function slopeRule(dx:number,dy:number,x=String(dx),y=String(dy),showName=true){
  const value=fraction(dy,dx);
  const quotient="\\frac{"+dy+"}{"+dx+"}";
  return (showName?"m=":"")+"\\dfrac{"+y+"}{"+x+"}"+(value===quotient?"":"="+value);
}

// Both directions use the same scale. A zero component leaves a single
// straight segment and no right angle or spurious third vertex.
export function gapFrame(task:Endpoints,t:number){
  const d=displacement(task);
  const {dx,dy,axis}=d;
  const sx=Math.sign(dx),sy=Math.sign(dy);
  // Keep room for both minus signs in A(−1,−1) and a signed Δy.
  const startSpace=102+18*task.a.filter(n=>n<0).length;
  const endSpace=dy<0?120:101;
  const scale=Math.min((axis?190:350-startSpace-endSpace)/Math.abs(dx),(axis?108:96)/Math.abs(dy));
  const w=dx*scale,h=dy*scale;
  const cx=175+(axis?0:(startSpace-endSpace)*sx/2);
  const ax=cx-w/2,bx=cx+w/2,ay=92+h/2,by=92-h/2;
  const move=(start:number,end:number)=>{
    const f=Math.min(1,Math.max(0,(t-start)/(end-start)));
    return f*f*(3-2*f);
  };
  const along=move(.06,axis ? .64 : .37),up=move(axis ? .06 : .37,axis ? .64 : .68);
  const x=along===1?bx:ax+along*w,y=up===1?by:ay-up*h;
  return {...d,sx,sy,ax,bx,ay,by,x,y,cx,scale,
    startOffset:startSpace/2+4,endOffset:endSpace/2+2,
    xLabel:move(.1,.24),yLabel:move(axis ? .1 : .39,axis ? .24 : .53),
    progress:move(.69,.85),show:move(.82,.96)};
}
