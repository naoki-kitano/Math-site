import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {piRatio} from "../lib/radians";
import {circleSolutions,repeatedSolutions,doubleValue,type Equation,type Cut} from "../lib/trig-equation";
const m=String.raw,theta=m`\theta`;
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{solutions:Equation};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{solutions:Equation};
const name=(fn:Cut["fn"])=>fn==="sin"?"正弦":fn==="cos"?"余弦":"正接";
const axis=(fn:Cut["fn"])=>fn==="sin"?"縦":"横";
const target=({fn}:Cut,angle:string)=>"\\"+fn+" "+angle;
const list=(angles:number[])=>angles.map(a=>piRatio(a)).join(",\\ ");
const oneTurn=m`0\le\theta<2\pi`;

function select(cut:Cut,variable:"theta"|"u"):Step{
  const {fn}=cut,{angles,value,line,coordinate,reference}=circleSolutions(cut);
  const letter=variable==="theta"?theta:"u";
  const ref=piRatio(reference),negative=coordinate<0;
  const title=fn==="tan"?"傾きが同じ二点":(variable==="u"?"一周目の":"")+axis(fn)+"の座標";
  const tex=letter+"="+list(angles);
  const drawing={kind:"solutions",task:{show:"circle",cut,variable}} as const;
  let text:string;
  if(fn==="tan"){
    const point=negative?m`$\pi$ から $${ref}$ 戻った点`:m`角 $${ref}$ の点`;
    text=m`正接は原点からの傾きです（$x\ne0$）。直線 $${line}$ と単位円の交点は、${point}とその正反対です。`;
  }else if(value==="0"){
    text=fn==="sin"?m`単位円の左右の端で正弦が $0$ になります。一周目は $0$ を含み、$2\pi$ を含みません。`:
      m`余弦は横の座標です。横が $0$ になるのは単位円の真上と真下です。`;
  }else{
    const pair=fn==="sin"?negative?m`$\pi$ から $${ref}$ 進む点と $2\pi$ から $${ref}$ 戻る点です。`:
      m`$0$ から $${ref}$ 進む点と $\pi$ から $${ref}$ 戻る点です。`:
      negative?m`$\pi$ から $${ref}$ ずつ戻る点と進む点です。`:
      m`$0$ から $${ref}$ 進む点と $2\pi$ から $${ref}$ 戻る点です。`;
    text=m`$${target(cut,ref)}=${value.replace(/^-/, "")}$ なので、$${line}$ となるのは、${pair}`;
  }
  return {title,text,tex,drawing};
}

function solve(task:Equation){
  const {fn,at,form}=task;
  const cut:Cut={fn,at};
  const {angles,value}=circleSolutions(cut);
  const trig=target(cut,theta),identity=trig+"="+value;
  const steps:Step[]=[];
  if(angles.length!==2)throw Error("This explanation compares two solutions");
  if(form==="scaled"){
    const {scale,turns}=task;
    const {first,second,points,limit,end}=repeatedSolutions(task);
    const arg=scale+theta,solution=theta+"="+points.map(p=>p.theta).join(",\\ ");
    const prompt=m`$0\le\theta<${limit}$ で $${target(cut,"("+arg+")")}=${value}$ を解きなさい。`+
      (turns===1?m`$u=${arg}$ とおきます。`:"");
    const hint=turns===1?m`$u$ が動く範囲は、元の角の何倍ですか。`:"中の角が動く範囲には、単位円が何周分入りますか。";
    steps.push({title:"角と範囲を一緒に変える",text:m`$u=${arg}$ とおくと $${target(cut,"u")}=${value}$。範囲の両端も $${scale}$ 倍になるので、${turns===1?"一":"二"}周分です。`,
      tex:m`0\le u<${end}`});
    steps.push(select(cut,"u"));
    if(turns===2)steps.push({title:"二周目の同じ点",text:m`一周目の $u=${list(first)}$ に $2\pi$ ずつ足します。これで $4\pi$ 未満の残りの解がそろいます。`,tex:m`u=${list(second)}`});
    steps.push({title:"元の角に戻す",text:m`$u=${arg}$ なので、各列で上の角を $${scale}$ で割ります。`,
      tex:solution,drawing:{kind:"solutions",task:{show:"lines",cut:{fn,at,scale,turns}}}});
    return {prompt,hint,steps,answer:"$"+solution+"$。"};
  }
  if(form==="general"){
    if(value!=="0"||fn==="tan")throw Error("Expected a zero coordinate");
    const solution=theta+"="+(angles[0]?piRatio(angles[0])+"+":"")+m`k\pi`;
    const prompt=m`すべての実数 $\theta$ について $${identity}$ を解きなさい。`;
    const hint="まず一周分で、二つの解がどれだけ離れているかを見ます。";
    steps.push({...select(cut,"theta"),title:"最初の一周を調べる"});
    steps.push({title:"半回転ずつ進む、戻る",text:m`${axis(fn)}の座標が $0$ の二点は正反対です。角 $${piRatio(angles[0])}$ から半回転ずつ両方向にたどると、すべての解が得られます。`,tex:m`${solution}\quad(k\in\mathbb Z)`});
    return {prompt,hint,steps,answer:m`$${solution}$（$k$ は整数）。`};
  }
  let equation=identity;
  const condition=fn==="tan"?"傾きが指定された直線は、単位円とどこで交わりますか。":
    m`単位円上で、${name(fn)}を表すのはどちらの座標ですか。`;
  let hint=condition;
  if(form!=="direct"){
    if(fn==="tan"||value==="0")throw Error("Expected a nonzero coordinate");
    const v=doubleValue(value);
    const difference="2"+trig+(v.startsWith("-")?"+"+v.slice(1):"-"+v);
    if(form==="product"){
      const other:Cut=fn==="sin"?{fn:"cos",at:90}:{fn:"sin",at:0};
      const factor=target(other,theta);
      const prompt=m`$${oneTurn}$ で $${factor}(${difference})=0$ を解きなさい。`;
      const hint=m`両辺を $${factor}$ で割ると、どの場合を落としますか。`;
      steps.push({title:"積が 0 になる二通り",text:m`$${factor}=0$ なら積は $0$。それ以外では、この因数で割れるので $${difference}=0$ です。`});
      steps.push(select(other,"theta"));
      steps.push({title:"もう一方の因数",text:m`$${difference}=0$ から定数を移項し、両辺を $2$ で割ります。`,tex:identity});
      steps.push(select(cut,"theta"));
      const all=[...new Set(angles.concat(circleSolutions(other).angles))].sort((x,y)=>x-y);
      const tex=theta+"="+list(all);
      steps.push({title:"二通りの解を合わせる",text:"どちらかの因数が $0$ になればよいので、両方から得た角を小さい順に並べます。",tex});
      return {prompt,hint,steps,answer:"$"+tex+"$。"};
    }
    const twice=form==="twice";
    equation=twice?"2"+trig+"="+v:difference+"=0";
    hint=m`$${trig}$ を一つの文字と見て、一次方程式として解きます。`;
    steps.push({title:name(fn)+"だけを残す",text:(twice?"":"定数を移項し、")+m`両辺を $2$ で割ると、単位円上の点の${axis(fn)}の座標が分かります。`,tex:identity});
  }
  const prompt=m`$${oneTurn}$ で $${equation}$ を解きなさい。`;
  steps.push(select(cut,"theta"));
  return {prompt,hint,steps,answer:"$"+theta+"="+list(angles)+"$。"};
}
export function solutionsQuestion({solutions,...meta}:Question):Exercise{
  const {hint,...fields}=solve(solutions);
  return {...meta,...fields,hints:[hint],answerInSteps:true,kind:"paper"};
}
export function solutionsReview(task:Equation):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
export function solutionsSample({solutions,...meta}:Sample):Example{
  const {prompt,steps}=solve(solutions);
  return {...meta,prompt,steps};
}
