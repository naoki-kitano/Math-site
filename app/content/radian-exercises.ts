import {degrees,turn,sector,type Turn,type Angle,type Sector} from "../lib/radians";
import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
type Question=Pick<Exercise,"id"|"lesson"|"family"|"stage"|"repair">&{angle:Angle};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{angle:Angle};
const m=String.raw;
const diagram=(task:Angle)=>({kind:"angle" as const,task});
const rad=(n:string)=>n+m`\,\mathrm{rad}`;
const cm=(n:string)=>n+m`\,\mathrm{cm}`;
const area=(n:string)=>cm(n)+"^2";

function conversion(task:Turn){
  const {degrees:n,ask}=task;
  const {wrap,toDegrees,original,converted,result,factor}=turn(task);
  const unit=toDegrees?"度":"ラジアン";
  const range=toDegrees?m`$0^\circ\le\alpha<360^\circ$`:m`$0\le\theta<2\pi$`;
  const one=m`$${original}$`+(toDegrees?" ラジアン":"");
  const prompt=ask==="wrap"?m`$${original}$ と同じ向きで、${range} にある角を求めなさい。`:
    one+"を"+unit+(wrap?m`で表し、同じ向きで ${range} にある角も求めなさい。`:"で表しなさい。");
  const hint=ask==="wrap"?"向きを変えずに、回った量だけを変えるには、どれだけ足し引きしますか。":
    "半回転を二つの単位で表します。与えられた角は半回転の何倍ですか。";
  const steps:Step[]=[];
  const target=toDegrees?converted:rad(converted);
  if(ask!=="wrap"){
    const text=n===180?m`一周は $2\pi$ ラジアン。$180^\circ$ はその半分です。`:
      toDegrees?m`$\pi$ ラジアンが $180^\circ$ です。$${original}$ ラジアンはその $${factor}$ 倍です。`:
      m`半回転 $180^\circ$ が $\pi$ ラジアンです。$${n}\div180=${factor}$ なので、$\pi$ も同じ倍率にします。`;
    const tex=n===180?m`180^\circ=${target}`:toDegrees?
      m`${factor}\cdot180^\circ=${target}`:m`${factor}\cdot\pi\,\mathrm{rad}=${target}`;
    steps.push({title:"半回転を基準にする",text,tex,...(wrap?{}:{drawing:diagram(task)})});
  }
  if(wrap){
    const change=(n<0?"+":"-")+(toDegrees?degrees(360):m`2\pi`);
    const text=m`一周分を${n<0?"足す":"引く"}と、向きはそのままで ${range} に入ります。`;
    steps.push({title:"終わりの向きをそろえる",text,tex:converted+change+"="+result,drawing:diagram(task)});
  }
  const answer=ask==="wrap"?m`$\theta=${result}$。`:m`$${target}$`+(wrap?m`、指定範囲では $${result}$。`:"。");
  return {prompt,hint,steps,answer};
}

function fan(task:Sector){
  const {radius:r,ask}=task;
  const {theta,arc,area:s,share}=sector(task);
  const radius=m`半径 $${cm(String(r))}$`;
  const length=cm(arc),surface=area(s);
  const drawing=diagram(task);
  if(task.given==="arc"){
    const prompt=m`${radius}、弧の長さ $${length}$ の扇形の中心角をラジアンで求め、面積も求めなさい。`;
    const steps:Step[]=[
      {title:"弧の長さは半径の何倍か",text:"弧の長さを半径で割ると中心角の弧度です。",
       tex:m`\theta=\dfrac{\ell}{r}=`+(arc==="\\pi"?theta:m`\dfrac{${arc}}{${r}}=${theta}`)},
      {title:"面積にも同じ割合を使う",text:m`弧は円周の $${share}$ 倍です。面積も円全体の $${share}$ 倍です。`,
       tex:m`S=${share}\cdot\pi\cdot ${r}^2=${surface}`,drawing},
    ];
    return {prompt,hint:"弧の長さと半径から、角の大きさをどう測りましたか。",steps,answer:m`中心角 $${theta}$ ラジアン、面積 $${surface}$。`};
  }
  const angle=task.given==="degrees"?m`$${degrees(task.degrees)}$ `:m`$${theta}$ ラジアン`;
  const askFor=ask==="arc"?"弧の長さ":ask==="area"?"面積":"弧の長さと面積";
  const prompt=m`${radius}、中心角 ${angle}の扇形の${askFor}を求めなさい。`;
  const hint=ask==="arc"?"弧度法では、中心角は弧の長さと半径のどんな関係を表していますか。":
    "中心角は一周の何倍ですか。円全体に対する割合を考えます。";
  const steps:Step[]=[];
  if(task.given==="degrees")steps.push({title:"一周に占める割合",text:m`$${task.degrees}\div360=${share}$ です。一周は $2\pi$ ラジアンです。`,
    tex:m`${degrees(task.degrees)}=${share}\cdot 2\pi\,\mathrm{rad}=${rad(theta)}`});
  if(ask==="arc"||ask==="both"){
    const text=task.given==="unit"?"$1$ ラジアンでは弧の長さが半径と同じです。":
      m`弧の長さは半径の $\theta$ 倍です。$\theta$ はラジアンで表します。`;
    steps.push({title:"弧の長さ",text,tex:m`\ell=r\theta=${r}\cdot ${theta}=${length}`,
      ...(ask==="arc"?{drawing}:{})});
  }
  if(ask!=="arc"){
    const text=m`中心角は一周の $${share}$ 倍。扇形の面積も円全体の $${share}$ 倍です。`;
    steps.push({title:"扇形の面積",text,tex:m`S=${share}\cdot\pi\cdot ${r}^2=${surface}`,drawing});
  }
  const answer=ask==="both"?m`弧の長さ $${length}$、面積 $${surface}$。`:m`$${ask==="arc"?length:surface}$。`;
  return {prompt,hint,steps,answer};
}
const solve=(task:Angle)=>task.kind==="turn"?conversion(task):fan(task);
export function angleQuestion({angle,...meta}:Question):Exercise{
  const {hint,...body}=solve(angle);
  return {...meta,...body,hints:[hint],kind:"paper",answerInSteps:true};
}
export function angleSample({angle,...meta}:Sample):Example{
  const {prompt,steps}=solve(angle);
  return {...meta,prompt,steps};
}
export function angleReview(task:Angle):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
