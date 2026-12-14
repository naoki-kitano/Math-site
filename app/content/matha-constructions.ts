import {m,gcd,type Q} from "./matha-authoring";
import type {ConstructionSpec,DivisionTask,TangentTask} from "../lib/construction";
import type {Step} from "./lessons";

const tools="目盛りのない定規とコンパスを使い、円弧と補助線、根拠を残しなさい。";

function construction(spec:ConstructionSpec,prompt:string,hint:string,answer:string,steps:Step[],draw=true):Q{
  return {
    prompt:draw?prompt+tools:prompt,hint,answer,working:steps.map(s=>s.text).join("\n"),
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

const orientations=[
  ["水平な",0],["右上がりの",27],["右下がりの",-27],["鉛直な",90],["水平な",0],
  ["水平な",0],["急な右上がりの",62],["緩やかな右上がりの",14],["緩やかな右下がりの",-14],
] as const;
const ray=m`$A$ から直線 $AB$ 上にない半直線を引き、`;
const parallels="平行線は垂線を二回作って引けます。";
const similar=m`$DP\parallel CB$ なので $\triangle ADP\sim\triangle ACB$。`;

export function divisions(kind:DivisionTask["kind"]){
  return orientations.map(([side,angle],i)=>{
    const a=i+2;
    if(kind==="divide")return construction({kind,angle,count:a,part:Math.floor(a/2)},
      m`${side}線分 $AB$ を $${a}$ 等分しなさい。`,
      m`長さを自由に選べる別の半直線なら、等しい区間をどう並べられますか。`,
      m`補助半直線の等間隔の印を平行線で移します。相似により $AB$ も $${a}$ 等分されます。`,[
        {title:"同じ幅で印を付ける",text:ray+m`コンパスの開きを変えずに同じ長さを $${a}$ 回取ります。最後の点を $C$ とします。`},
        {title:"平行線で位置を移す",text:m`$C$ と $B$ を結び、途中の各印を通る $CB$ の平行線を引きます。`+parallels},
        {title:"間隔がそろう理由",text:m`途中の印 $D$ と、そこから移した点 $P$ では、`+similar+m`$AP:AB=AD:AC$ だから、どの一区間も $AB$ の $\frac{1}{${a}}$ に移ります。`},
      ]);
    const b=i===0?3:2,d=gcd(a,b),part=a/d,tail=b/d,count=part+tail;
    const reduced=d===1?"":m`$${a}:${b}=${part}:${tail}$。`;
    const original=d===1?"":m`=${a}:${b}`;
    return construction({kind,angle,count,part},
      m`${side}線分 $AB$ に $AP:PB=${a}:${b}$ となる点 $P$ を作図しなさい。`,
      m`$AP$ と $PB$ を合わせた $AB$ は、比のいくつ分ですか。`,
      m`等しい $${count}$ 区間のうち、$${part}$ 番目の印を移した点 $P$ です。相似により $AP:PB=${a}:${b}$。`,[
        {title:"全体の区間数",text:reduced+m`全体は $${part}+${tail}=${count}$ 区間。`+ray+m`コンパスで同じ長さを $${count}$ 回取ります。`},
        {title:"平行線で位置を移す",text:m`$${part}$ 番目の印を $D$、最後を $C$ とします。$C$ と $B$ を結び、$D$ を通る $CB$ の平行線と $AB$ の交点を $P$ とします。`+parallels},
        {title:"部分と残りの比",text:similar+m`$AP:AB=AD:AC=${part}:${count}$。残りの $${tail}$ 区間が $PB$ に当たるので、$AP:PB=${part}:${tail}${original}$ です。`},
      ]);
  });
}

// Compare a proposed construction with the target. The drawing shows the
// result of the proposal even when it gives the wrong ratio.
export function checkPartition(a:number,b:number,useTotal:boolean):Q {
  const count=useTotal?a+b:b,tail=count-a;
  const decision=useTotal?"作れます。":"作れません。";
  return construction({kind:"ratio",angle:0,count,part:a},
    m`線分 $AB$ を $AP:PB=${a}:${b}$ に内分します。`+ray+m`同じ長さを $${count}$ 回取りました。最後の点と $B$ を結び、$${a}$ 番目の印からそれに平行な直線を引くと、目標の内分点が作れますか。理由も答えなさい。`,
    m`最後の印に対応するのは、$PB$ と $AB$ のどちらですか。`,
    decision+m`全体が $${count}$ 区間だと、$AP:PB=${a}:${tail}$ になります。`,[
      {title:"最後の印が表すもの",text:m`$${a}$ 番目を $D$、最後を $C$ とします。$AC$ 全体は $${count}$ 区間なので、$AD:AC=${a}:${count}$。`},
      {title:"全体と比べる",text:m`$D$ を通る $CB$ の平行線と $AB$ の交点を $P$ とします。`+similar+m`$AP:AB=AD:AC=${a}:${count}$ です。`},
      {title:"残りと比べる",text:m`$PB$ は $${count}-${a}=${tail}$ 区間分。$AP:PB=${a}:${tail}$ なので、`+
        (useTotal?"目標どおりです。":m`目標と異なります。$${a}:${b}$ にするには $${a}+${b}=${a+b}$ 区間取ります。`)},
    ],false);
}
