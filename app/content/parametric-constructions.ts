import type {Example} from "./lessons";
const m=String.raw;
type Point=[number,number];
export type TraceTask={mode:"line"|"range"}|EllipseTrace|PolarTask;

export function traceModel(task:Exclude<TraceTask,EllipseTrace|PolarTask>){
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
