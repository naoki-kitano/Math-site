import type {Example} from "./lessons";
const m=String.raw;
export type ParabolaTask={mode:"parabola";vertical:boolean;p:number};
export type ConicTask=ParabolaTask;
type Point=[number,number];
type Worked=Pick<Example,"prompt"|"steps">;

// The same signed parameter determines the equation, both marked points
// and every sample of the curve. The transverse coordinate is free.
export function parabolaModel({vertical,p}:ParabolaTask){
  if(!Number.isFinite(p)||!p)throw Error("The focal parameter must be nonzero");
  const axis=(u:number,v:number):Point=>vertical?[v,u]:[u,v];
  const focus=axis(p,0),foot=axis(-p,0);
  const variable=vertical?"y":"x",square=vertical?"x^2":"y^2";
  const at=(v:number)=>axis(v*v/(4*p),v);
  return {axis,at,focus,foot,square,variable,directrix:variable+"="+(-p)};
}

export function focalExample(vertical:boolean,p:number):Worked{
  const task:ParabolaTask={mode:"parabola",vertical,p};
  const {focus,square,variable,directrix}=parabolaModel(task);
  const direction=vertical?(p<0?"下":"上"):(p<0?"左":"右");
  return {
    prompt:m`放物線 $${square}=${4*p}${variable}$ の焦点と準線を求めなさい。`,
    steps:[
      {title:"",text:vertical?
        m`$y^2=4px$ で $x$ と $y$ を入れ替えると、$y$ 軸を軸とする $x^2=4py$ になります。`:
        m`$y$ が二乗なので軸は $x$ 軸です。$y^2=4px$ と比べます。`,
       tex:m`4p=${4*p}\quad\Longrightarrow\quad p=${p}`},
      {title:"",text:m`焦点 $F$ は原点から${direction}に $${Math.abs(p)}$。準線は反対側に同じだけ離れた点 $H$ を通り、軸に垂直です。`,
       tex:m`F(${focus.join(",")})\qquad ${directrix}`,drawing:{kind:"conic-steps",task}}
    ]
  };
}
