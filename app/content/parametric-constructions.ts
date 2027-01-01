import type {Example} from "./lessons";
import type {Q} from "./matha-counting-authoring";
const m=String.raw;
type Point=[number,number];
type SimpleTrace={mode:"line"|"range"};
export type BoundedTrace={mode:"bounded";low:number;high:number;shift:number;includeLow:boolean};
export type TraceTask=SimpleTrace|EllipseTrace|PolarTask|EquationTask|BoundedTrace;

export function onParabola(task:BoundedTrace,t:number):Point{
  return [t*t,t+task.shift];
}

// The y coordinate determines a unique t, so each end has the same
// inclusion status as its parameter, even when the x values coincide.
export function boundedParabola(task:BoundedTrace):Q{
  const {low,high,shift,includeLow}=task;
  const height=(t:number)=>onParabola(task,t)[1];
  const point=(t:number)=>"("+onParabola(task,t).join(",")+")";
  const signed=(n:number)=>(n<0?"":"+")+n;
  const [left,right]=includeLow?[m`\leqq`,"<"]:["<",m`\leqq`];
  const inverse="y"+signed(-shift);
  const relation=`x=(${inverse})^2`;
  const range=height(low)+left+(includeLow?" y":"y")+right+height(high);
  const ends=`$${point(low)}$ は${includeLow?"含み":"含まず"}、$${point(high)}$ は${includeLow?"含みません":"含みます"}。`;
  const unravel=`$t=${inverse}$ を $x$ の式と $t$ の範囲に代入します。`;
  const [inside,outside]=includeLow?[low,high]:[high,low];
  const why=`$${point(inside)}$ は $t=${inside}$ で通ります。$${point(outside)}$ に必要な $t=${outside}$ は範囲外です。`;
  return {
    prompt:m`$x=t^2,y=t${signed(shift)}$、$${low}${left}${includeLow?" t":"t"}${right}${high}$ のときの軌跡を求め、両端の点が含まれるか答えなさい。`,
    hint:m`$t$ を $y$ で表し、範囲のどちらの端に等号が付くか確かめます。`,
    answer:m`$${relation}$、$${range}$。${ends}`,working:unravel+m`$${relation}$、$${range}$。`+why,
    answerInSteps:true,
    steps:[
      {title:"式と範囲を一緒に移す",text:unravel,
        tex:m`\begin{gathered}${low}${left}${includeLow?" ":""}${inverse}${right}${high}\\${relation},\quad ${range}\end{gathered}`},
      {title:"両端の点を確かめる",text:why,drawing:{kind:"parametric-steps",task}}
    ]
  };
}

export function traceModel(task:SimpleTrace){
  const line=task.mode==="line";
  const at=(t:number):Point=>line?[t+3,2*t-1]:[t*t,t+3];
  const from=line?-3:0;
  const current=(k:number)=>from+(2-from)*k;
  return {at,from,current};
}

export function traceExample(line:boolean):Pick<Example,"prompt"|"steps">{
  const task:TraceTask={mode:line?"line":"range"};
  return line?{
    prompt:m`$x=t+3,\ y=2t-1$、$t\in\mathbb R$ のとき、媒介変数を消去し、軌跡を求めなさい。`,
    steps:[
      {title:"",text:m`$x=t+3$ から $t=x-3$。同じ $t$ を $y$ の式に入れます。`,
       tex:m`y=2(x-3)-1=2x-7`},
      {title:"",text:m`どの $x$ にも $t=x-3$ が対応します。$t$ に制限はないので、軌跡は直線 $y=2x-7$ 全体です。`,
       drawing:{kind:"parametric-steps",task}}
    ]
  }:{
    prompt:m`$x=t^2,\ y=t+3$、$t\geqq0$ のとき、点 $(x,y)$ の軌跡を条件付きの式で表しなさい。`,
    steps:[
      {title:"",text:m`$y=t+3$ から $t=y-3$。$x$ の式にも $t$ の条件にも入れます。`,
       tex:m`x=(y-3)^2,\qquad y-3\geqq0`},
      {title:"",text:m`$y\geqq3$ なら $t=y-3$ でその点に戻れます。頂点より下は $t<0$ なので通りません。`,
       tex:m`x=(y-3)^2\quad(y\geqq3)`,
       drawing:{kind:"parametric-steps",task}}
    ]
  };
}

export type EllipseTrace={mode:"ellipse";half:boolean};
export function ellipseTraceModel({half}:EllipseTrace){
  const limit=half?Math.PI:2*Math.PI;
  const at=(t:number):Point=>[4*Math.cos(t),3*Math.sin(t)];
  const includes=(t:number)=>t>=0&&(half?t<=limit:t<limit);
  return {at,limit,includes};
}

export function ellipseTrace(half:boolean):Pick<Example,"prompt"|"steps">{
  const task:EllipseTrace={mode:"ellipse",half};
  const range=half?m`0\leqq t\leqq\pi`:m`0\leqq t<2\pi`;
  return {
    prompt:m`$x=4\cos t,\ y=3\sin t$、$${range}$ の軌跡と、$t=0$ から進む向きを答えなさい。`,
    steps:[
      {title:"",text:m`$\cos t=\frac x4,\ \sin t=\frac y3$ なので、二乗して足すと $t$ が消えます。`,
       tex:m`\frac{x^2}{16}+\frac{y^2}{9}=1`},
      {title:"",text:half
        ?m`$\sin t\geqq0$ なので上半分です。$(4,0)$ から反時計回りに進み、$t=\pi$ で $(-4,0)$ に着きます。`
        :m`$(4,0)$ から $(0,3)$ へ反時計回りに一周します。$2\pi$ は含みませんが、右端は $t=0$ で通ります。`,
       drawing:{kind:"parametric-steps",task}}
    ]
  };
}

export type PolarTask={mode:"projection"}|{mode:"bearing"};
export const cartesian=(r:number,angle:number):Point=>[r*Math.cos(angle),r*Math.sin(angle)];
export function polarPointModel(task:PolarTask){
  const projection=task.mode==="projection",radius=projection?6:3,end=projection?Math.PI/3:Math.PI;
  const at=(progress:number)=>cartesian(radius,progress*end);
  return {at,radius,end};
}

export function polarExample(inverse:boolean):Pick<Example,"prompt"|"steps">{
  return inverse?{
    prompt:m`直交座標 $(-3,0)$ を、$r\geqq0,\ 0\leqq\theta<2\pi$ の極座標で表しなさい。`,
    steps:[
      {title:"",text:m`原点からの距離は $3$。負の $x$ 軸上なので、正の $x$ 軸から半回転です。`,
       tex:m`(r,\theta)=(3,\pi)`,
       drawing:{kind:"parametric-steps",task:{mode:"bearing"}}}
    ]
  }:{
    prompt:m`極座標 $(r,\theta)=\left(6,\frac{\pi}{3}\right)$ を直交座標で表しなさい。`,
    steps:[
      {title:"",text:m`正の $x$ 軸から測るので、横は $\textcolor{#08776f}{r\cos\theta}$、縦は $\textcolor{#946018}{r\sin\theta}$ です。`,
       tex:m`\begin{aligned}(x,y)&=\left(6\cos\frac{\pi}{3},6\sin\frac{\pi}{3}\right)\\&=(\textcolor{#08776f}{3},\textcolor{#946018}{3\sqrt3})\end{aligned}`,
       drawing:{kind:"parametric-steps",task:{mode:"projection"}}}
    ]
  };
}

export type EquationTask={mode:"abscissa"}|{mode:"diameter"};
export function polarLocus(task:EquationTask,progress:number){
  const line=task.mode==="abscissa";
  // The two angles at the pole describe the same point. Wrap there so r
  // stays nonnegative for the entire circuit, including the lower arc.
  const angle=line?Math.atan(2*progress-1):Math.PI*(progress+(progress<=.25 ? .25 : -.75));
  const r=line?3/Math.cos(angle):6*Math.cos(angle);
  const point=cartesian(r,angle);
  return {r,angle,point};
}

export function polarEquationExample(circle:boolean):Pick<Example,"prompt"|"steps">{
  return circle?{
    prompt:m`$r\geqq0$ とします。$r=6\cos\theta$ を直交座標で表し、原点を含むか答えなさい。`,
    steps:[
      {title:"",text:m`両辺に $r$ を掛けると、$r^2=x^2+y^2$ と $r\cos\theta=x$ を使えます。`,
       tex:m`\begin{aligned}x^2+y^2&=6x\\(x-3)^2+y^2&=9\end{aligned}`},
      {title:"",text:m`$A(6,0)$ から半直線に下ろした垂線の足を $P$ とすると $OP=6\cos\theta$。両端を除き $P$ で直角なので、直径は $OA$ です。`,
       drawing:{kind:"parametric-steps",task:{mode:"diameter"}}},
      {title:"",text:m`原点以外は $r>0$ なので、割って元の式に戻せます。$A(6,0)$ は $\theta=0$、原点も $\theta=\frac\pi2$ で元の式を満たします。`,
       tex:m`(x-3)^2+y^2=9`}
    ]
  }:{
    prompt:m`極方程式 $r\cos\theta=3$ を直交座標で表し、その図形を答えなさい。ただし $r\geqq0$。`,
    steps:[
      {title:"",text:m`距離と角度が変わっても、横の成分 $r\cos\theta=x$ は $3$。縦の座標は自由なので、縦の直線です。`,
       tex:m`x=3`,drawing:{kind:"parametric-steps",task:{mode:"abscissa"}}}
    ]
  };
}
