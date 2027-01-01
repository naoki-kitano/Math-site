import {fraction} from "../lib/exact-tex";
import {remainingRatio,sideColors,type CevianTask} from "../lib/triangle-ratios";
import type {Example} from "./lessons";

const m=String.raw;

export function sideProduct(first:string,second:string,third:string,align=false){
  return [first,second,third].map((term,i)=>m`\textcolor{${sideColors[i]}}{${term}}`)
    .join(m`\cdot`)+(align?"&=1":"=1");
}

export function workedRatio(task:CevianTask):Example{
  const {bd,dc,ce,ea,external}=task;
  const {af,fb}=remainingRatio(task);
  if(task.given||task.conclusion||external&&af<=fb)throw Error("Expected a valid unknown ratio");
  const midpoint=!external&&ce===ea;
  const conditions=external?
    m`$D,E$ は辺 $BC,CA$ の内点、$F$ は $AB$ の $B$ 側の延長上で、$D,E,F$ は一直線上です。`:
    m`$D,E,F$ は辺 $BC,CA,AB$ の内点。$AD,BE,CF$ は一点で交わります。`;
  const second=midpoint?m`$E$ は辺 $CA$ の中点`:m`$CE:EA=${ce}:${ea}$`;
  const prompt=m`$\triangle ABC$ で ${conditions}$BD:DC=${bd}:${dc}$、${second}です。$AF:FB$ は？`;
  const display=(n:number,d:number)=>fraction(n,d).replace("\\frac","\\dfrac");
  const tex=sideProduct(display(bd,dc),display(ce,ea),m`\dfrac{AF}{FB}`);
  const answer=m`$AF:FB=${af}:${fb}$`;
  const trace={title:"",drawing:{kind:"cevian" as const,task}};
  if(midpoint)return {title:"中点はどんな比になるか",prompt,steps:[
    {...trace,text:m`$E$ は中点なので、$CE:EA=1:1$ です。`},
    {title:"",text:m`チェバの定理で、$${fraction(bd,dc)}$ と $1$ に掛けて積を $1$ にするのは $${fraction(af,fb)}$。よって ${answer} です。`,tex},
  ]};
  return {title:external?"延長上の点までたどる":"三辺を同じ向きにたどる",prompt,steps:[
    {...trace,text:external?m`$A$ から $F$ へ進み、$B$ に戻るので $\frac{AF}{FB}$ です。`:
      m`$B\to C\to A\to B$ と巡り、先に通る部分を分子にします。`},
    {title:"",text:external?"三点が一直線上なので、メネラウスの定理を使います。":
      m`三本が一点で交わるので、チェバの定理より比の積は $1$ です。`,tex},
    {title:"",text:m`初めの二つの積は $${fraction(fb,af)}$。逆数を掛けると $1$ なので、${answer} です。`+
      (external?m`$F$ は $B$ の先なので $AF>FB$ とも一致します。`:"")},
  ]};
}
