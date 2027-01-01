import {planeHeights, type PlaneHeights, type PlaneProjection} from "../lib/plane-distance";
import {m,solved,type Q} from "./matha-authoring";

function illustrated(task:PlaneHeights,prompt:string,hint:string,text:string,answer=text):Q{
  return {...solved(prompt,answer,hint,text),steps:[
    {title:"",text,drawing:{kind:"plane-distance",task}},
  ]};
}

export function sameFoot(x:number,y:number,distance:number){
  const task:PlaneHeights={given:"points",foot:[x,y],distance};
  const {h,candidates:[above,below]}=planeHeights(task);
  const point=(p:typeof above)=>p.name+p.point;
  const length=(p:typeof above)=>m`$${p.name}H=|${p.z}-0|=${distance}$`;
  return illustrated(task,
    m`点 $${point(below)}$、$${point(above)}$ から $xy$ 平面に下ろした垂線の足を求め、平面までの距離が等しいかを式で確かめなさい。`,
    m`どちらの点でも、足を求めるときに変わるのは $z$ 座標だけです。`,
    m`$x,y$ は共通で、足はどちらも $${h}$。距離は $z$ 座標の差の絶対値なので、${length(below)}、${length(above)} です。`,
    m`どちらも $${h}$、距離は $${distance}$。$z$ 座標の絶対値が等しいからです。`,
  );
}

export function recoverPoint(x:number,y:number,distance:number,side:"both"|"below"|"above"){
  const task:PlaneHeights={given:"distance",side,foot:[x,y],distance};
  const {h,solutions}=planeHeights(task);
  const location=side==="above"?"上":"下";
  const start=m`点 $P$ から $xy$ 平面に下ろした垂線の足は $${h}$、距離は $PH=${distance}$ です。`;
  const prompt=start+(side==="both"?m`点 $P$ の座標をすべて求めなさい。`:
    m`$P$ が平面より${location}にあるとき、座標を求めなさい。`);
  const hint=side==="both"?m`平面からの距離が同じになるのは、平面のどちら側ですか。`:
    m`平面より${location}にあるとき、$z$ 座標の符号はどうなりますか。`;
  const work=m`垂線に沿って変わるのは $z$ だけです。$P(${x},${y},z)$ とおくと、`;
  const result=side==="both"?
    m`$PH=|z|=${distance}$ から $z=\pm ${distance}$。よって $${solutions[0].point}$ と $${solutions[1].point}$ です。`:
    m`$PH=|z|=${distance}$。平面より${location}なら $z${side==="below"?"<":">"}0$。よって $P${solutions[0].point}$ です。`;
  return illustrated(task,prompt,hint,work+result);
}

// Both chapter examples start at the same point. The first measures the
// perpendicular, the next compares it with a segment to another point.
export function fromBelow(p:PlaneProjection["p"],q:NonNullable<PlaneProjection["q"]>){
  const [x,y,z]=p;
  const [dx,dy]=[q[0]-x,q[1]-y],length=Math.hypot(dx,dy),d=Math.abs(z);
  if(![...p,...q,length].every(Number.isSafeInteger)||z>=0||!length)
    throw Error("Choose a point below the plane and a different in-plane target at an integral distance from H");
  const h=`H(${x},${y},0)`,square=length**2+d**2;
  const distance=Number.isInteger(Math.sqrt(square))?String(Math.sqrt(square)):m`\sqrt{${square}}`;
  const projection:PlaneProjection={p},slant:PlaneProjection={p,q};
  return {
    foot:{
      prompt:m`$P(${p})$ から $xy$ 平面に下ろした垂線の足 $H$ と、距離 $PH$ を求めなさい。`,
      text:m`$x,y$ 座標を保ち、$z$ 座標を $0$ にすると $${h}$。距離は $PH=|0-(${z})|=${d}$ です。`,
      drawing:{kind:"plane-distance" as const,task:projection},
    },
    slant:{
      prompt:m`$P(${p})$ と $Q(${q},0)$ の距離を求めなさい。`,
      text:m`垂線の足は $${h}$。`+(!dx||!dy?
        m`$Q$ とは $${dx?"x":"y"}$ 座標だけが異なるので $HQ=${length}$ です。`:
        m`$HQ^2=${dx<0?"("+dx+")":dx}^2+${dy<0?"("+dy+")":dy}^2=${length**2}$。`)+
        m`$PH=${d}$。$PH$ と $HQ$ は垂直なので $PQ=\sqrt{${length}^2+${d}^2}=${distance}$ です。`,
      drawing:{kind:"plane-distance" as const,task:slant},
    },
  };
}
