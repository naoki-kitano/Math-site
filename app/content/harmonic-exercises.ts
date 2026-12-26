import type {Example,Exercise,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {piRatio} from "../lib/radians";
import {coefficients,endAngle,extrema,intersections,signedPi,type Harmonic,type Heights} from "../lib/harmonic-angle";

const m=String.raw;
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{harmonic:Harmonic};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{harmonic:Harmonic};
const drawing=(task:Harmonic)=>({kind:"harmonic" as const,task});
const teal=(value:string)=>m`{\color{#176c82}{${value}}}`;
const gold=(value:string)=>m`{\color{#936114}{${value}}}`;
const square=(v:string)=>v==="1"||v==="-1"?"1":"3";
const angles=(items:number[],shift=0)=>items.map(t=>piRatio(t+shift)).join(",");
const argument=(phase:number)=>m`\theta${signedPi(phase)}`;

function combine(task:Extract<Harmonic,{mode:"combine"}>){
  const {a,b,R,cos,sin,combined,value}=coefficients(task);
  const {phase,guided}=task;
  const prompt=m`$${value}$ を $R\sin(\theta+\varphi)$ の形にしなさい。ただし $R>0$、$-\pi<\varphi\le\pi$ とします。`
    +(guided?m` まず $R$ を求めましょう。`:"");
  const hint=guided?"二つの係数を二乗して足すと、何が消えますか。":m`展開したとき、$\sin\theta$ に掛かるのはどの式ですか。`;
  const steps:Step[]=[
    {title:"係数をそろえる",text:m`加法定理で展開すると、$\sin\theta$ の係数は $R\cos\varphi$、$\cos\theta$ の係数は $R\sin\varphi$ です。`,
      tex:m`\begin{aligned}${teal(m`R\cos\varphi`)}&=${teal(a)}\\${gold(m`R\sin\varphi`)}&=${gold(b)}\end{aligned}`},
    {title:"長さで割って単位円へ",text:m`二式を二乗して足すと $R^2=${square(a)}+${square(b)}$。$R>0$ より $R=${R}$ です。`,
      drawing:drawing(task)},
    {title:"二つの座標から角を決める",text:m`$-\pi<\varphi\le\pi$ で横と縦の座標がどちらも合うのは $\varphi=${piRatio(phase)}$ です。`,
      tex:m`${teal(m`\cos\varphi=${cos}`)}\quad ${gold(m`\sin\varphi=${sin}`)}`},
    {title:"一つの正弦で表す",text:m`$R=${R}$、$\varphi=${piRatio(phase)}$ を使います。`,
      tex:m`\begin{aligned}&${value}\\&=${combined}\end{aligned}`},
  ];
  return {prompt,hint,steps,answer:m`$${combined}$。`};
}

function start(task:Heights):Step{
  const {a,b,R,cos,sin,value,combined}=coefficients(task);
  return {title:"二つの係数から角を決める",
    text:m`$(${a},${b})$ の長さは $\sqrt{${square(a)}+${square(b)}}=${R}$。長さで割ると $(${cos},${sin})$ なので、角は $${piRatio(task.phase)}$ です。`,
    tex:m`\begin{aligned}&${value}\\&=${combined}\end{aligned}`};
}
function interval(task:Heights){
  const end=endAngle(task);
  const bound=end===360?"<":m`\le `;
  const original=m`0\le\theta${bound}${piRatio(end)}`;
  const shifted=m`${piRatio(task.phase)}\le u${bound}${piRatio(task.phase+end)}`;
  const shift=m`u=${argument(task.phase)}`;
  const reverse=m`\theta=u${signedPi(-task.phase)}`;
  return {original,shifted,shift,reverse,end};
}
function limits(task:Extract<Heights,{mode:"unrestricted"|"extrema"}>){
  const {R,value,combined}=coefficients(task);
  const {original,shifted,shift,reverse,end}=interval(task);
  const {max,min,top,bottom}=extrema(task);
  if(task.mode==="unrestricted"){
    const prompt=m`すべての実数 $\theta$ について、$${value}$ を合成して最大値と最小値を求めなさい。`;
    const steps:Step[]=[start(task),
      {title:"一周で上下の端まで届く",text:m`$${shift}$ もすべての実数を動くので、$\sin u$ は $1$ と $-1$ をどちらもとります。`,drawing:drawing(task)},
      {title:"振幅と最大・最小",text:m`正弦の値を $${R}$ 倍するので、最大値は $${top}$、最小値は $${bottom}$ です。`,
        tex:m`${bottom}\le ${value}\le ${top}`}];
    return {prompt,hint:m`合成した角は、正弦が最大になる角まで動けますか。`,steps,answer:m`$${combined}$。最大値 $${top}$、最小値 $${bottom}$。`};
  }
  const prompt=m`$${original}$ で $${value}$ の最大値・最小値と、そのときの $\theta$ を求めなさい。`;
  const hint="合成した角の範囲に、円の一番上と一番下に当たる角は入りますか。";
  const why=end===360?"一周するので、円の一番上と一番下を両方通ります。":
    !max.some(t=>t+task.phase===90)?"円の一番上までは届きません。高さは増え続けるので、両端を比べます。":
    max[0]===end?"右端で円の一番上に届きます。そこまで高さは増え続けます。":
    "途中で円の一番上を通ります。一番下までは行かないので、最小値は両端を比べて求めます。";
  const steps:Step[]=[start(task),
    {title:"角の範囲もずらす",text:m`$${shift}$ とおき、もとの範囲の両端も同じだけずらします。`,
      tex:m`\begin{aligned}${original}\\${shifted}\end{aligned}`},
    {title:"動ける範囲で高さを見る",text:why,drawing:drawing(task)},
    {title:"高さを元の角と組にする",text:m`$${reverse}$ で戻します。${min.length===2?"両端の高さは同じです。":""}`,
      tex:m`\begin{aligned}u&=${angles(max,task.phase)} & ${R}\sin u&=${top}\\u&=${angles(min,task.phase)} & ${R}\sin u&=${bottom}\end{aligned}`},
  ];
  const answer=m`最大値 $${top}$（$\theta=${angles(max)}$）、最小値 $${bottom}$（$\theta=${angles(min)}$）。`;
  steps.at(-1)!.text+=" "+answer;
  return {prompt,hint,steps,answer};
}

function solveLevel(task:Extract<Heights,{mode:"roots"}>){
  const {R,value}=coefficients(task);
  const {original,shifted,shift,reverse}=interval(task);
  const {height,sine,all,roots,alpha}=intersections(task);
  const prompt=m`$${original}$ で $${value}=${height}$ を解きなさい。`;
  const hint="角をずらすと、解を探す区間はどう変わりますか。";
  const why=alpha===0?m`正弦が $0$ になるのは $\pi$ の整数倍です。`:
    m`一周の中では $${piRatio(alpha)}$ と $${piRatio(180-alpha)}$ で同じ高さになります。`;
  const excluded=all.includes(360)?m` 右端の $u=${piRatio(task.phase+360)}$ は含めません。`:"";
  const steps:Step[]=[start(task),
    {title:"角の範囲もずらす",text:m`$${shift}$ とおき、両辺を $${R}$ で割ります。`,
      tex:m`\begin{aligned}\sin u&=${sine}\\${piRatio(task.phase)}\le u&<${piRatio(task.phase+360)}\end{aligned}`},
    {title:"同じ高さの点を探す",text:m`$${shifted}$ の中で、高さ $${R}\sin u$ が $${height}$ になる点を探します。`,drawing:drawing(task)},
    {title:"区間に入る角を選ぶ",text:why+excluded,
      tex:m`u=${angles(roots,task.phase)}`},
    {title:"元の角に戻す",text:m`$${reverse}$ に二つの角を入れます。`,
      tex:m`\theta=${angles(roots)}`},
  ];
  return {prompt,hint,steps,answer:m`$\theta=${angles(roots)}$。`};
}
function solve(task:Harmonic){
  switch(task.mode){
    case "combine":return combine(task);
    case "roots":return solveLevel(task);
    default:return limits(task);
  }
}
export function harmonicQuestion({harmonic,...meta}:Question):Exercise{
  const {hint,...fields}=solve(harmonic);
  return {...meta,...fields,hints:[hint],kind:"paper",answerInSteps:true};
}
export function harmonicSample({harmonic,...meta}:Sample):Example{
  const {prompt,steps}=solve(harmonic);
  if(harmonic.mode==="combine"&&harmonic.phase===150){
    steps[1].text=m`二式を二乗して足すと、$\cos^2\varphi+\sin^2\varphi=1$ より $R^2=3+1$。正の長さ $R=2$ で両方の係数を割ります。`;
    steps[2].text=m`横は負、縦は正なので第2象限です。角 $\frac\pi6$ の点を $y$ 軸に映した位置です。`;
    steps[3].text=m`$\varphi=\pi-\frac\pi6=\frac{5\pi}6$ と $R=2$ を使います。`;
  }else if(harmonic.phase===45&&(harmonic.mode==="extrema"||harmonic.mode==="roots")){
    steps[0].title=harmonic.mode==="extrema"?"高さを比べる準備":"高さが決まる方程式";
    steps[0].text=harmonic.mode==="extrema"?
      m`係数の点 $(1,1)$ は原点からの距離が $\sqrt2$、角が $\frac\pi4$。一つの正弦にすると、高さを比べられます。`:
      m`係数がどちらも $1$ なので、長さ $\sqrt2$、角 $\frac\pi4$ を使います。高さが $1$ になる角を探します。`;
  }
  return {...meta,prompt,steps};
}
export function harmonicReview(task:Harmonic):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
