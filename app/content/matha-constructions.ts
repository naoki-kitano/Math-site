import {m,type Q} from "./matha-authoring";
import type {ConstructionTask,TangentTask} from "../lib/construction";
import type {Step} from "./lessons";

const tools="目盛りのない定規とコンパスを使い、円弧と補助線、根拠を残しなさい。";

function construction(spec:Omit<ConstructionTask,"step">,prompt:string,hint:string,answer:string,steps:Step[]):Q{
  return {
    prompt:prompt+tools,hint,answer,working:steps.map(s=>s.text).join("\n"),
    answerInSteps:true,answerInWorking:true,
    steps:steps.map((s,step)=>({...s,drawing:{kind:"compass",task:{...spec,step}}})),
  };
}

// The same direction determines where the student is asked to place the
// point and where the radius or diameter lies in the construction.
const directions=[
  ["右",0],["左",180],["上",90],["下",-90],["右上",45],["左上",135],["右下",-45],["左下",-135],
] as const;

export function tangents(kind:TangentTask["kind"]){
  const choices=[...directions,kind==="tangent-outside"?["右の遠く",0] as const:["右端の少し上",23] as const];
  return choices.map(([side,angle],i)=>{
    const spec={kind,angle,far:kind==="tangent-outside"&&i===8};
    if(kind==="tangent-point")return construction(spec,
      m`中心 $O$ の円を描き、${side}の円周上に点 $T$ を取ります。$T$ での接線を作図しなさい。`,
      m`接点 $T$ で、半径と接線はどんな角を作りますか。`,
      m`点 $T$ を通り半径 $OT$ に垂直な直線が接線です。`,[
        {title:"接点を通る半径",text:m`接線は接点で半径に垂直です。まず $O$ と $T$ を結びます。`},
        {title:"接点を中点にする",text:m`中心 $T$ の円と直線 $OT$ の交点を $A,B$ とします。$A,B$ を中心に、$AT$ より大きい同じ半径で円弧を描きます。`},
        {title:"接点で直角を作る",text:m`円弧の二交点を結ぶ直線は $AB$ の垂直二等分線です。中点 $T$ を通り、$OT$ に垂直なので接線です。`},
      ]);
    return construction(spec,
      m`中心 $O$ の円を描き、円の${side}${i>=4?"":"側"}に外点 $P$ を取ります。$P$ からの二本の接線を作図しなさい。`,
      m`$O$ と $P$ を結びます。接点を頂点とする角は何度になればよいですか。`,
      m`直径 $OP$ の円と元の円との交点を $T,U$ としたときの $PT,PU$。接点で半径に垂直です。`,[
        {title:"接点で直角を作る",text:m`直径に対する円周角は直角です。$OP$ を直径にするため、$OP$ の垂直二等分線で中点 $M$ を取ります。`},
        {title:"二つの円の交点",text:m`中心 $M$、半径 $MO$ の円を描き、元の円との交点を $T,U$ とします。$PT,PU$ を引きます。`},
        {title:"接線になる理由",text:m`直径 $OP$ に対して $\angle OTP=\angle OUP=90^\circ$。$PT,PU$ は接点で半径に垂直なので、どちらも接線です。`},
      ]);
  });
}
