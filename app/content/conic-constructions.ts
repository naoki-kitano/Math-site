import type {Example} from "./lessons";
const m=String.raw;
export type ParabolaTask={mode:"parabola";vertical:boolean;p:number};
export type ConicTask=ParabolaTask|EllipseTask|HyperbolaTask|MoveTask|CircleCutTask|RootTask|RestoreTask;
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

export type CircleCutTask={mode:"circle-cut";radius:4;x:3|5};
export function circleCutModel({radius,x}:CircleCutTask){
  const square=(h:number)=>radius*radius-h*h;
  const height=(h:number)=>square(h)<0?null:Math.sqrt(square(h));
  const at=(t:number)=>x===3?1+2*Math.min(1,t/.79)
    :3+Math.min(1,t/.35)+Math.min(1,Math.max(0,(t-.56)/.29));
  return {square:square(x),height,at};
}

export function circleCutExample(x:3|5):Worked{
  const task:CircleCutTask={mode:"circle-cut",radius:4,x};
  const {radius}=task,{square}=circleCutModel(task);
  return {
    prompt:m`円 $x^2+y^2=${radius**2}$ と直線 $x=${x}$ の共有点をすべて求めなさい。`,
    steps:[
      {title:"",text:m`共有点の $x$ 座標は $${x}$ です。円の式に代入し、$y^2$ の符号を調べます。`,
       tex:m`y^2=${radius**2}-${x}^2=${square}`},
      square>0
        ?{title:"",text:m`$y^2=${square}>0$ なので、$y$ は正負の二つ。$x$ 軸の上下に一点ずつあります。`,
          tex:m`\left(${x},\sqrt{${square}}\right),\quad\left(${x},-\sqrt{${square}}\right)`,
          drawing:{kind:"conic-steps",task}}
        :{title:"",text:m`$y^2=${square}$ を満たす実数はありません。直線が円の右端 $x=${radius}$ を越えると、共有点はなくなります。`,
          drawing:{kind:"conic-steps",task}}
    ]
  };
}

export type RootTask={mode:"root-line";point:[9,6]}|{mode:"right-tangent";a:3;b:2};

export function rootLineModel({point:[a,b]}:Extract<RootTask,{mode:"root-line"}>){
  // x=a+k(y-b) meets y²=4x at y=b and y=4k-b, even when the roots coincide.
  const slope=(progress:number)=>b*(2+progress)/6;
  const second=(k:number):Point=>[(4*k-b)**2/4,4*k-b];
  const yAt=(x:number,k:number)=>b+(x-a)/k;
  return {slope,second,yAt};
}

export function tangentExample(vertical:boolean):Worked{
  if(vertical){
    const task:RootTask={mode:"right-tangent",a:3,b:2};
    const {a,b}=task;
    return {
      prompt:m`楕円 $\frac{x^2}{${a*a}}+\frac{y^2}{${b*b}}=1$ 上の点 $(${a},0)$ における接線を求め、共有点を確かめなさい。`,
      steps:[
        {title:"",text:m`$y^2\geqq0$ から、楕円上の $x$ の最大値が分かります。`,
         tex:m`\frac{x^2}{${a*a}}=1-\frac{y^2}{${b*b}}\leqq 1\quad\Rightarrow\quad x\leqq ${a}`},
        {title:"",text:m`右端の縦線 $x=${a}$ を代入すると、二つの解が $y=0$ に重なります。`,
         tex:m`\text{接線}\ x=${a} \ \Rightarrow\ y^2=0 \ \Rightarrow\ (${a},0)`,
         drawing:{kind:"conic-steps",task}}
      ]
    };
  }
  const task:RootTask={mode:"root-line",point:[9,6]};
  const [a,b]=task.point,k=rootLineModel(task).slope(1);
  return {
    prompt:m`放物線 $y^2=4x$ 上の点 $(${a},${b})$ における接線を求め、共有点を確かめなさい。`,
    steps:[
      {title:"",text:m`この点を通る直線 $x=${a}+k(y-${b})$ を代入します。$y=${b}$ は必ず解なので、$y-${b}$ でくくれます。`,
       tex:m`\begin{aligned}y^2-${b}^2&=4k(y-${b})\\(y-${b})(y+${b}-4k)&=0\end{aligned}`},
      {title:"",text:m`もう一つの解 $4k-${b}$ を $${b}$ に重ねれば、共有点は $(${a},${b})$ だけです。`,
       tex:m`\begin{aligned}4k-${b}=${b}&\ \Rightarrow\ k=${k}\\\text{接線}\quad x&=${k}y-${a}\end{aligned}`,
       drawing:{kind:"conic-steps",task}}
    ]
  };
}

export type RestoreTask={mode:"stretch-tangent";restore:boolean};
export function stretchModel(task:RestoreTask,progress:number){
  // Fixed scale on both axes. Restore x=3u without changing any y value.
  const rx=43*(1+2*(task.restore?progress:0)),ry=43;
  const tangent=(s:number):Point=>[rx*(4+3*s)/5,ry*(3-4*s)/5];
  return {rx,ry,tangent};
}

export const restoreExample:Worked={
  prompt:m`楕円 $\frac{x^2}{225}+\frac{y^2}{25}=1$ 上の点 $P(12,3)$ における接線を求めなさい。`,
  steps:[
    {title:"",text:m`分母の比は $9:1$。横を $\frac13$ に縮めて $u=\frac x3$ とおくと、半径 $5$ の円になります。`,
     tex:m`u^2+y^2=25,\qquad P(12,3)\ \to\ Q(4,3)`},
    {title:"",text:m`半径 $OQ$ と接線が垂直なので、接線上の点 $(u,y)$ では $(4,3)$ と $(u-4,y-3)$ の内積が $0$ です。`,
     tex:m`\begin{aligned}4(u-4)+3(y-3)&=0\\4u+3y&=25\end{aligned}`,
     drawing:{kind:"conic-steps",task:{mode:"stretch-tangent",restore:false}}},
    {title:"",text:m`横を $3$ 倍しても直線は直線に移り、唯一の共有点 $Q$ は $P$ に戻ります。$u=\frac x3$ を代入します。`,
     tex:m`\frac43x+3y=25\ \Rightarrow\ 4x+9y=75`,
     drawing:{kind:"conic-steps",task:{mode:"stretch-tangent",restore:true}}}
  ]
};
