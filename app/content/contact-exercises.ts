import {contact,type Contact} from "../lib/circle-contact";
import {lineGap} from "../lib/line-gap";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

type Given=Contact|{radius:number;distance:number};
export type ContactQuestion=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{contact:Given};
export type ContactSample=Pick<Example,"title"|"id"|"guidedIds">&{contact:Contact};
const m=String.raw;
const plus=(v:number)=>v?(v>0?"+":"")+v:"";
const square=(x:string,b:number)=>(b?"("+x+plus(-b)+")":x)+"^2";
const signed=(v:number)=>v<0?"("+v+")":String(v);
const times=(n:number,v:number)=>!v?"":v===1?String(n):m`${n}\cdot${signed(v)}`;
const picture=(task:Contact)=>({kind:"contact" as const,task,workingTex:""});

function compare(task:Contact,onlyCount=false):Step{
  const {radius:r}=task;
  const {distance:d,count}=contact(task);
  const relation=d+(count===0?">":count===1?"=":"<")+r;
  const reason=count===0?"中心に最も近い点 $H$ にも半径が届かないので、共有点はありません。":
    count===1?"直線上で中心に最も近い点 $H$ だけが円周上にあり、そこで接します。":
    d==="0"?"直線は中心を通るので、直径の両端で円と交わります。":
    "垂線の足 $H$ は円の内側です。$H$ の両側に交点が一つずつあります。";
  const prefix=count===1?m`$d=r=${r}$。`:m`$d=${relation}=r$。`;
  return {title:"半径と距離",text:prefix+reason+(onlyCount?m`共有点は $${count}$ 個です。`:""),drawing:picture(task)};
}

function measure(given:Given){
  if("distance" in given){
    const {radius, distance}=given;
    const task={center:[0,0],radius,line:{a:0,b:1,c:-distance}} satisfies Contact;
    return {prompt:m`半径 $${radius}$ の円の中心から直線までの距離は $${distance}$ です。共有点は何個ですか。`,
      hint:"直線上で中心に最も近い点は、円のどこにありますか。",
      steps:[compare(task,true)],answer:m`$${contact(task).count}$ 個。`};
  }
  const {center:[x,y],radius:r,line}=given;
  const {a,b,c}=line;
  const {distance:d,count}=contact(given);
  const straight=a===0&&b===1;
  if(!straight&&!(a>1&&b>1))throw Error("Expected a horizontal line or positive coefficients greater than one");
  const eq=square("x",x)+"+"+square("y",y)+"="+r*r;
  const givenLine=straight?"y="+(-c):a+"x+"+b+"y"+plus(c)+"=0";
  const prompt=m`円 $${eq}$ と直線 $${givenLine}$ の共有点は何個ですか。${straight?"理由も答えなさい。":"距離を使い、理由も答えなさい。"}`;
  const hint=straight?"中心から直線までの最短距離と、半径を比べます。":
    "中心の座標を、点と直線の距離の公式に入れます。";
  const center=m`中心は $C(${x},${y})$、半径は $${r}$ です。`;
  const subtitle=straight?"水平な直線までの距離":"点と直線の距離";
  let tex:string;
  if(straight){
    tex=Number(d)===0?"d=0":m`d=|${-c}${y?"-"+signed(y):""}|=${d}`;
  }else{
    const {scale,numerator}=lineGap({point:given.center,...line});
    if(!Number.isSafeInteger(scale))throw Error("Expected an integer normal length");
    const lhs=x||y?times(a,x)+(y&&x?"+":"")+times(b,y)+plus(c):String(c);
    tex=m`d=\dfrac{|${lhs}|}{\sqrt{${a}^2+${b}^2}}=\dfrac{${numerator}}{${scale}}=${d}`;
  }
  const steps:Step[]=[
    {title:subtitle,text:center+(straight?(Number(d)===0?"中心の $y$ 座標が直線の高さと一致します。":"距離は高さの差の絶対値です。"):
      "直線の式に中心の座標を代入し、距離を求めます。"),tex},
    compare(given)
  ];
  const conclusion=count===0?"共有点はありません。":count===1?"接するので、共有点は $1$ 個。":"二点で交わり、共有点は $2$ 個。";
  const answer=m`中心から直線までの距離 $${d}$ は半径 $${r}$ ${count===1?"と等しい。":count===0?"より長い。":"より短い。"}${conclusion}`;
  return {prompt,hint,answer,steps};
}

export function contactQuestion({contact:given,...meta}:ContactQuestion):Exercise{
  const {hint,...body}=measure(given);
  return {...meta,...body,kind:"paper",hints:[hint],answerInSteps:true};
}
export function contactSample({contact:given,...meta}:ContactSample):Example{
  const {prompt,steps}=measure(given);
  return {...meta,prompt,steps};
}
export function contactReview(radius:number,distance:number):ReviewAlternate{
  return {...measure({radius,distance}),kind:"paper"};
}
