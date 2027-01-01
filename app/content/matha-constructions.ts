import {m,gcd,type Q} from "./matha-authoring";
import type {ConstructionSpec,BisectTask,DivisionTask,StraightTask,TangentTask} from "../lib/construction";
import type {Step} from "./lessons";

const tools="目盛りのない定規とコンパスを使い、円弧と補助線、根拠を残しなさい。";

function illustrate(spec:ConstructionSpec,steps:Step[]):Step[]{
  return steps.map((s,step)=>({...s,drawing:{kind:"compass",task:{...spec,step}}}));
}

function construction(spec:ConstructionSpec,prompt:string,hint:string,answer:string,steps:Step[],draw=true):Q{
  return {
    prompt:draw?prompt+tools:prompt,hint,answer,working:steps.map(s=>s.text).join("\n"),
    answerInSteps:true,answerInWorking:true,
    steps:illustrate(spec,steps),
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
        {title:"間隔がそろう理由",text:m`印 $D$ を $P$ に移すと、`+similar+m`$AP:AB=AD:AC$ なので、印が一つ進むと $AP$ は $AB$ の $\frac{1}{${a}}$ ずつ増えます。`},
      ]);
    const b=i===0?3:2,spec=partition(a,b,angle);
    const {part,count}=spec,tail=count-part;
    const reduced=a===part?"":m`$${a}:${b}=${part}:${tail}$。`;
    const original=a===part?"":m`=${a}:${b}`;
    return construction(spec,
      m`${side}線分 $AB$ に $AP:PB=${a}:${b}$ となる点 $P$ を作図しなさい。`,
      m`$AP$ と $PB$ を合わせた $AB$ は、比のいくつ分ですか。`,
      m`等しい $${count}$ 区間のうち、$${part}$ 番目の印を移した点 $P$ です。相似により $AP:PB=${a}:${b}$。`,[
        {title:"全体の区間数",text:reduced+m`全体は $${part}+${tail}=${count}$ 区間。`+ray+m`コンパスで同じ長さを $${count}$ 回取ります。`},
        {title:"平行線で位置を移す",text:m`$${part}$ 番目の印を $D$、最後を $C$ とします。$C$ と $B$ を結び、$D$ を通る $CB$ の平行線と $AB$ の交点を $P$ とします。`+parallels},
        {title:"部分と残りの比",text:similar+m`$AP:AB=AD:AC=${part}:${count}$。残りの $${tail}$ 区間が $PB$ に当たるので、$AP:PB=${part}:${tail}${original}$ です。`},
      ]);
  });
}

// Keep the requested ratio separate from the number of marks in a
// proposed construction. A correct ordinary drawing can reduce the ratio.
function partition(a:number,b:number,angle=0,proposal?:number):DivisionTask & {kind:"ratio"} {
  if(![a,b].every(n=>Number.isSafeInteger(n)&&n>0)||
      (proposal!==undefined&&(!Number.isSafeInteger(proposal)||proposal<=a)))
    throw Error("A partition needs two positive parts");
  const d=proposal===undefined?gcd(a,b):1;
  const part=a/d,count=proposal??(a+b)/d;
  return {kind:"ratio",angle,count,part,goal:[a,b],compare:proposal!==undefined};
}

export function equalPartsExample(count:number,part:number){
  if(!Number.isSafeInteger(count)||!Number.isSafeInteger(part)||part<=0||part>=count)
    throw Error("Choose an interior mark");
  const spec={kind:"divide" as const,angle:0,count,part};
  const steps:Step[]=[
    {title:"",text:"補助の半直線なら、区間の長さを自由に選べます。"+ray+m`コンパスの開きを変えずに同じ長さを $${count}$ 回取ります。`},
    {title:"",text:m`最後の印 $C$ と $B$ を結び、途中の各印から $CB$ の平行線を引きます。$${part}$ 番目の印 $D$ から引いた平行線と $AB$ の交点が $P$ です。`},
    {title:"",text:similar+m`$AP:AB=AD:AC$ なので、印が一つ進むと $AB$ の $\frac{1}{${count}}$ ずつ進みます。$${part}$ 番目なら $AP:PB=${part}:${count-part}$ です。`},
  ];
  return {title:"等間隔を平行線で移す",
    prompt:m`目盛りのない定規とコンパスで線分 $AB$ を $${count}$ 等分します。$A$ から $${part}$ 番目の分点を $P$ とすると、$AP:PB$ は？`,
    steps:illustrate(spec,steps)};
}

export function ratioExample(a:number,b:number){
  const spec=partition(a,b);
  const {part,count}=spec,tail=count-part;
  const reduced=a===part?"":m`$${a}:${b}=${part}:${tail}$。`;
  const steps:Step[]=[
    {title:"",text:reduced+m`全体は $${part}+${tail}=${count}$ 区間です。`+ray+m`コンパスで同じ長さを $${count}$ 回取ります。`},
    {title:"",text:m`$${part}$ 番目の印を $D$、最後を $C$ とします。$C$ と $B$ を結び、$D$ を通る $CB$ の平行線と $AB$ の交点を $P$ とします。`},
    {title:"",text:similar+m`$AP:AB=AD:AC=${part}:${count}$。残りの $${tail}$ 区間が $PB$ に当たるので、$AP:PB=${a}:${b}$ です。`},
  ];
  return {title:"比の和で全体を分ける",
    prompt:m`線分 $AB$ を $AP:PB=${a}:${b}$ に内分する点 $P$ を作ります。補助の半直線に同じ長さを何回取りますか。`,
    steps:illustrate(spec,steps)};
}

// In a critique, show what this construction actually produces.
export function checkPartition(a:number,b:number,marks:number):Q {
  const spec=partition(a,b,0,marks);
  const {part,count}=spec,tail=count-part;
  const matches=part*b===tail*a;
  const decision=matches?"作れます。":"作れません。";
  const correction=matches?"目標どおりです。":m`$${a}:${b}$ にするには、全体を $${a}+${b}=${a+b}$ 区間にします。`;
  return construction(spec,
    m`線分 $AB$ を $AP:PB=${a}:${b}$ に内分します。`+ray+m`同じ長さを $${count}$ 回取ります。最後の印を $C$ とし、$${part}$ 番目から $CB$ の平行線を引く方法の正誤と理由を答えなさい。`,
    m`最後の印に対応するのは、$PB$ と $AB$ のどちらですか。`,
    decision+m`全体が $${count}$ 区間だと、$AP:PB=${part}:${tail}$ になります。`+(!matches?correction:""),[
      {title:"最後の印が表すもの",text:m`$${part}$ 番目の印を $D$ とします。$AC$ 全体が $${count}$ 区間なので、$AD:AC=${part}:${count}$。`},
      {title:"相似で比を移す",text:m`平行線と $AB$ の交点を $P$ とします。$DP\parallel CB$ より $\triangle ADP\sim\triangle ACB$。$AD:AC$ と同じく $AP:AB=${part}:${count}$。`},
      {title:"残りと比べる",text:m`$PB$ は $${count}-${part}=${tail}$ 区間分なので、$AP:PB=${part}:${tail}$。`+correction},
    ],false);
}

const angles=[
  ["鋭角",32,64],["直角",45,90],["鈍角",57,114],["右に開く鋭角",0,66],
  ["左に開く鋭角",180,74],["上に開く鈍角",90,112],["下に開く鈍角",-90,128],
  ["直角に近い鋭角",41,82],["開きの小さい鋭角",18,36],
] as const;

export function angleBisector(shape:string,angle:number,opening:number):Q{
  return construction({kind:"bisect-angle",angle,opening},
    m`$\angle AOB$ を${shape}に描き、内角の二等分線を作図しなさい。`,
    m`頂点 $O$ から等距離の点を両辺に取ります。その二点から等距離の点を、$O$ のほかにもう一つ作れますか。`,
    m`半直線 $OR$。三辺がそれぞれ等しく $\triangle OPR\equiv\triangle OQR$ なので、$\angle POR=\angle ROQ$ です。`,[
      {title:"角を二等分するための二点",text:m`$O$ を中心に円弧を描き、両辺との交点を $P,Q$ とします。同じ円の半径なので $OP=OQ$ です。`},
      {title:"もう一つの交点",text:m`$P,Q$ を中心に、半径 $OP$ の円弧を角の内側に描きます。$O$ 以外の交点を $R$ とし、半直線 $OR$ を引きます。`},
      {title:"二つの角が重なる理由",text:m`$OP=OQ$、$PR=QR$、$OR$ は共通です。三辺が等しく $\triangle OPR\equiv\triangle OQR$。対応する角は $\angle POR=\angle ROQ$ です。`},
    ]);
}
export function segmentBisector(side:string,angle:number):Q{
  return construction({kind:"bisect-segment",angle},
    m`${side}線分 $AB$ を描き、垂直二等分線を作図しなさい。`,
    m`$A,B$ から等距離の点が二つ必要です。同じ半径の二円が二点で交わるには、どのくらい開きますか。`,
    m`円弧の交点を結ぶ直線 $PQ$。両端から等距離の二点を通り、合同から $AB$ を垂直に二等分します。`,[
      {title:"両端から等距離の二点",text:m`$A,B$ を中心に、$AB$ の半分より大きい同じ半径の円弧を描きます。二つの交点 $P,Q$ を結びます。`},
      {title:"折ると両端が重なる理由",text:m`$PA=PB$、$QA=QB$、$PQ$ は共通です。三辺が等しく $\triangle APQ\equiv\triangle BPQ$ なので、$\angle APQ=\angle BPQ$ です。`},
      {title:"中点と直角",text:m`$PQ$ と $AB$ の交点を $M$ とします。$PA=PB$、$PM$ は共通、挟む角も等しく $\triangle APM\equiv\triangle BPM$。$AM=BM$ で、$M$ の等しい二角は和が $180^\circ$ なので各 $90^\circ$ です。`},
    ]);
}
export function bisectors(kind:BisectTask["kind"]){
  if(kind==="bisect-angle")return angles.map(([shape,angle,opening])=>angleBisector(shape,angle,opening));
  const segments=[
    ["水平な",0],["右上がりの",27],["右下がりの",-27],["鉛直な",90],["急な右下がりの",-62],
    ["斜めの",45],["急な右上がりの",62],["緩やかな右上がりの",14],["緩やかな右下がりの",-14],
  ] as const;
  return segments.map(([side,angle])=>segmentBisector(side,angle));
}

const sides=[
  ["水平な",0,"上",1],["右上がりの",28,"上",1],["右下がりの",-28,"上",1],
  ["鉛直な",90,"右",-1],["水平な",0,"下",-1],["鉛直な",90,"左",1],
  ["急な右上がりの",60,"下",-1],["緩やかな右上がりの",14,"上",1],["緩やかな右下がりの",-14,"下",-1],
] as const;

export function straightLines(kind:StraightTask["kind"]){
  return sides.map(([slope,angle,region,side])=>{
    const spec={kind,angle,side};
    const setup=m`${slope}直線を引き、その${region}側に点 $P$ を取ります。`;
    const first={
      title:kind==="parallel"?"垂線を二度引いて平行に":"垂直二等分線で垂線を引く",
      text:m`$P$ を中心に、直線と二点 $A,B$ で交わる円を描きます。同じ円の半径なので $PA=PB$ です。`,
    };
    const cross=m`$A,B$ を中心に半径 $PA$ の円弧を描き、$P$ と反対側の交点を $Q$ とします。`;
    if(kind==="perpendicular")return construction(spec,
      setup+m`$P$ から直線への垂線を作図しなさい。`,
      m`$P$ を通る垂直二等分線を作るには、直線上にどんな二点が必要ですか。`,
      m`直線 $PQ$。$P,Q$ はともに $A,B$ から等距離なので、$PQ$ は $AB$ の垂直二等分線です。`,[
        first,
        {title:"同じ開きでもう一つの交点",text:cross+m`$P$ と $Q$ を結びます。`},
        {title:"垂直になる理由",text:m`$PA=PB$、$QA=QB$ なので、$P,Q$ はともに $AB$ の垂直二等分線上にあります。よって $PQ$ は $P$ を通る垂線です。`},
      ]);
    return construction(spec,
      setup+m`$P$ を通り、元の直線に平行な直線を作図しなさい。`,
      m`一度垂線を引いたあと、どこでもう一度直角を作ればよいですか。`,
      m`直線 $CD$。$P$ を通り、同じ平面で $AB$ とともに $PQ$ に垂直なので、$AB$ と平行です。`,[
        first,
        {title:"まず垂線を作る",text:cross+m`$P,Q$ はともに $A,B$ から等距離なので、$PQ\perp AB$ です。`},
        {title:"次の垂線も同じ点を通す",text:m`$P$ を中心に円を描き、直線 $PQ$ 上に $PT=PU$ となる二点 $T,U$ を取ります。$T,U$ を中心に、$PT$ より大きい同じ半径で円弧を描きます。`},
        {title:"平行になる理由",text:m`円弧の交点 $C,D$ を結ぶと、$TU$ の垂直二等分線が中点 $P$ を通ります。同じ平面で $CD$ と $AB$ はどちらも $PQ$ に垂直なので、$CD\parallel AB$ です。`},
      ]);
  });
}
