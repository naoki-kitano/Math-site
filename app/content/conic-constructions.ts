import type {Example} from "./lessons";
const m=String.raw;
export type ParabolaTask={mode:"parabola";vertical:boolean;p:number};
export type ConicTask=ParabolaTask|EllipseTask|HyperbolaTask|MoveTask;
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

export type EllipseTask={mode:"ellipse";vertical:boolean;a:number;b:number};
export function ellipseModel({vertical,a,b}:EllipseTask){
  if(!(a>b&&b>0&&Number.isFinite(a)))throw Error("Expected distinct positive semiaxes");
  const c=Math.sqrt(a*a-b*b);
  const axis=(u:number,v:number):Point=>vertical?[v,u]:[u,v];
  const distance=(p:number)=>vertical?m`(0,\pm${p})`:m`(\pm${p},0)`;
  const short=vertical?m`(\pm${b},0)`:m`(0,\pm${b})`;
  const [rx,ry]=axis(a,b);
  return {axis,rx,ry,c,long:distance(a),short,focus:distance(c)};
}

export function ellipseExample(vertical:boolean):Worked{
  const task:EllipseTask={mode:"ellipse",vertical,a:5,b:4};
  const {rx,ry,c,long,short,focus}=ellipseModel(task);
  const {a,b}=task;
  return {
    prompt:m`楕円 $\frac{x^2}{${rx**2}}+\frac{y^2}{${ry**2}}=1$ の長軸の向き、頂点、焦点を求めなさい。`,
    steps:[
      {title:"",text:m`座標の一方を $0$ にすると軸との交点が分かります。長半径は $\sqrt{${a*a}}=${a}$、短半径は $\sqrt{${b*b}}=${b}$ なので、長軸は${vertical?"縦":"横"}です。`,
       tex:m`\text{頂点}\quad ${long},\quad ${short}`},
      {title:"",text:m`短軸の端 $P$ は両焦点から等距離です。和は $${2*a}$ なので各 $${a}$。$OP=${b}$ から、長軸上の焦点を求めます。`,
       tex:m`\begin{aligned}OF_2&=\sqrt{${a}^2-${b}^2}=${c}\\ \text{焦点}\ &${focus}\end{aligned}`,
       drawing:{kind:"conic-steps",task}}
    ]
  };
}

export type HyperbolaTask={mode:"hyperbola";vertical:boolean;a:number;b:number;view:"focus"|"lines"};
export function hyperbolaModel({vertical,a,b}:HyperbolaTask){
  if(!(a>0&&b>0&&Number.isFinite(a+b)))throw Error("Expected positive lengths");
  const c=Math.hypot(a,b);
  const axis=(u:number,v:number):Point=>vertical?[v,u]:[u,v];
  const at=(sign:number,r:number)=>axis(sign*a*Math.hypot(1,r/b),r);
  const distance=(p:number)=>vertical?m`(0,\pm${p})`:m`(\pm${p},0)`;
  const [run,rise]=axis(a,b);
  return {axis,at,c,run,rise,vertex:distance(a),focus:distance(c)};
}

export function hyperbolaExample(vertical:boolean):Worked{
  const task:HyperbolaTask={mode:"hyperbola",vertical,a:3,b:4,view:"focus"};
  const {c,run,rise,vertex,focus}=hyperbolaModel(task);
  const {a,b}=task,u=vertical?"y":"x",v=vertical?"x":"y";
  return {
    prompt:m`双曲線 $\frac{${u}^2}{${a*a}}-\frac{${v}^2}{${b*b}}=1$ の頂点・焦点・漸近線を求めなさい。`,
    steps:[
      {title:"",text:m`正の項は $${u}^2$ を含みます。$${v}=0$ で $${u}^2=${a*a}$。$${v}$ が $0$ から離れるほど $|${u}|$ が増すので、${vertical?"上下":"左右"}に開きます。`,
       tex:m`\text{頂点}\quad ${vertex}`},
      {title:"",text:m`分母の平方根を縦横に取ると、$c^2=a^2+b^2$ より中心から角までが $c$。この長さを $${u}$ 軸に移します。`,
       tex:m`\begin{aligned}c&=\sqrt{${a}^2+${b}^2}=${c}\\ \text{焦点}\ &${focus}\end{aligned}`,
       drawing:{kind:"conic-steps",task}},
      {title:"",text:m`右辺を $0$ にした式は、長方形の対角線を延ばした二直線です。右に $${run}$、上下に $${rise}$ で、漸近線は`,
       tex:m`y=\pm\frac{${rise}}{${run}}x`,
       drawing:{kind:"conic-steps",task:{...task,view:"lines"}}}
    ]
  };
}

export type MoveTask={mode:"move-parabola";p:number;h:number;k:number}
  |{mode:"return-point";rx:number;ry:number;h:number;k:number};
export function moveModel(task:MoveTask){
  const {h,k}=task;
  const signed=(x:string,r:number)=>x+(r>0?"+"+r:r===0?"":String(r));
  const X=signed("x",-h),Y=signed("y",-k);
  const shift=(x:number,y:number,t=1):Point=>[x+t*h,y+t*k];
  return {X,Y,shift};
}

export function moveExample(ellipse:boolean):Worked{
  const h=-2,k=1;
  const task:MoveTask=ellipse?{mode:"return-point",rx:3,ry:2,h,k}:{mode:"move-parabola",h,k,p:3};
  const {X,Y,shift}=moveModel(task);
  if(task.mode==="move-parabola"){
    const {p}=task;
    return {
      prompt:m`放物線 $(${Y})^2=${4*p}(${X})$ の頂点、焦点、準線を求めなさい。`,
      steps:[
        {title:"",text:m`$${X}=0,\,${Y}=0$ となる点が頂点です。$y^2=${4*p}x$ を左に $${-h}$、上に $${k}$ 移しています。`,
         tex:m`\text{頂点}\quad V(${h},${k})`},
        {title:"",text:m`$4p=${4*p}$ なので、焦点は $V$ の右に $${p}$、準線は左に $${p}$ です。`,
         tex:m`F(${shift(p,0)})\quad\text{準線}\ x=${h-p}`,
         drawing:{kind:"conic-steps",task}}
      ]
    };
  }
  const {rx,ry}=task;
  return {
    prompt:m`楕円 $\frac{x^2}{${rx**2}}+\frac{y^2}{${ry**2}}=1$ を左に $${-h}$、上に $${k}$ 平行移動したときの式と中心を求めなさい。`,
    steps:[
      {title:"",text:m`中心は楕円と同じ向きに動きます。`,
       tex:m`O(0,0)\longrightarrow C(${h},${k})`},
      {title:"",text:m`移動後の $Q(x,y)$ を右に $${-h}$、下に $${k}$ 戻すと、元の楕円上の点 $P(${X},${Y})$ です。`,
       tex:m`\frac{(${X})^2}{${rx**2}}+\frac{(${Y})^2}{${ry**2}}=1`,
       drawing:{kind:"conic-steps",task}}
    ]
  };
}
