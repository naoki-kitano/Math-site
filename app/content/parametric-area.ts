import {fraction} from "../lib/exact-tex";
import {pointAlong,type StripPath} from "../lib/parametric-strip";

const m=String.raw;

// x = w t², y = h t on [0,1]. The first and second halves take equal
// time. Their horizontal widths come from x(t), not from the area formula.
export function wideningStrip(width:number,height:number){
  if(![width,height].every(n=>Number.isSafeInteger(n)&&n>0))throw Error("Expected positive integer dimensions");
  const path={kind:"power",width,height,left:false,xPower:2,yPower:1} satisfies StripPath;
  const middle=pointAlong(path,.5);
  const coefficient=width===1?"":width;
  const x=`${coefficient}t^2`,y=`${height===1?"":height}t`;
  const atHalf=m`${coefficient}\left(\frac12\right)^2`;
  const rate=`${2*width}t`,dx=m`${rate}\,dt`;
  const product=m`${y}\cdot ${dx}`,integrand=`${2*width*height}t^2`;
  const area=fraction(2*width*height,3).replace("\\frac","\\dfrac");
  const region=m`$x=${x}$、$y=${y}$、$0\le t\le1$ の曲線と $x$ 軸、直線 $x=${width}$ で囲まれる`;
  return {path,x,y,rate,dx,product,integrand,area,region,middle,atHalf,
    firstWidth:fraction(4*middle.x,4),lastWidth:fraction(4*(width-middle.x),4),
    midHeight:fraction(2*middle.y,2),
  };
}

export const introductoryStrip=wideningStrip(1,1);
