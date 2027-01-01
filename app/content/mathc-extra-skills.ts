import {S,calculationSkill,m,q,nums,f,complex} from "./mathc-authoring";
export const spaceAngle=S("angle","空間のなす角","図の見た目でなく、内積と長さで求めます。",nums.map(n=>{
 const sign=n%2?1:-1;
 return q(m`$\vec a=(${n},${n},0),\vec b=(${sign*n},0,${n})$ のなす角を求めなさい。`,m`$${sign>0?60:120}^\circ$。`,"両方の長さと内積を計算し、余弦を求めます。",m`$|\vec a|=|\vec b|=${n===1?"":n}\sqrt2$、内積は $${sign*n*n}$。$\cos\theta=${n===1?f(sign,2):m`\frac{${sign*n*n}}{${2*n*n}}=${f(sign,2)}`}$。$0\leqq\theta\leqq180^\circ$ より角度が決まります。`);
}));
export const planeMembership=S("membership","同じ平面上にあるか","一つの成分の不一致でも、平面上とはいえません。",nums.map(n=>{
 if(n>=4){
  const height=2+n,z=n%2===0?height:2;
  return q(m`平面 $(x,y,z)=(0,0,2)+s(1,0,1)+t(0,1,0)$ に点 $P(${n},1,${z})$ はありますか。理由も答えなさい。`,
   z===height?m`あります。$s=${n},t=1$ で三成分が一致します。`:m`ありません。$x=${n}$ なら $z=${height}$ ですが、点 $P$ では $z=${z}$ です。`,
   m`$x$ に合わせた $s$ を、そのまま $z$ の式にも使います。`,
   m`$x=s,y=t,z=2+s$ です。$x=${n},y=1$ より $s=${n},t=1$。このとき $z=2+${n}=${height}$ です。`);
 }
 const yes=n%2===0,z=yes?2:3;
 return q(m`平面 $(x,y,z)=(0,0,2)+s(1,0,0)+t(0,1,0)$ に点 $P(${n},1,${z})$ はありますか。理由も答えなさい。`,yes?m`あります。$s=${n},t=1$ とすれば三成分がすべて一致します。`:m`ありません。この平面では常に $z=2$ ですが、点 $P$ は $z=3$ です。`,"$x,y$ に合わせて $s,t$ を決め、同じ値で $z$ が合うかを調べます。",m`$x=s,y=t,z=2$。初めの二成分から $s=${n},t=1$ を選んだ後、第三成分が $${z}$ に一致するか確かめます。`);
}));
// Angles are counted in sixths of pi. The result is always an exact quarter
// turn here, so its direction and its Cartesian value come from the same sum.
const sixths:Record<number,string>={
 [-3]:m`-\frac\pi2`,0:"0",1:m`\frac\pi6`,2:m`\frac\pi3`,3:m`\frac\pi2`,
 4:m`\frac{2\pi}3`,5:m`\frac{5\pi}6`,6:m`\pi`,9:m`\frac{3\pi}2`
};
const axes=[
 {x:1,y:0,name:"正の実軸"},{x:0,y:1,name:"正の虚軸"},
 {x:-1,y:0,name:"負の実軸"},{x:0,y:-1,name:"負の虚軸"}
];
function polarOperation(n:number,divide:boolean){
 const lower=[2,4,7].includes(n),real=[5,8].includes(n);
 const [a,b]=divide?(lower?[1,4]:real?[1,1]:[4,1]):(lower?[4,5]:real?[1,5]:[1,2]);
 const turn=divide?a-b:a+b,axis=axes[((turn+12)%12)/3];
 const length=divide?2*n:n,r=divide?length/2:length*2;
 const value=complex(axis.x*r,axis.y*r);
 const op=divide?m`\frac zw`:"zw";
 const point=(length:number,angle:number)=>m`${length===1?"":length}\left(\cos${sixths[angle]}+i\sin${sixths[angle]}\right)`;
 const lengthStep=divide?m`$|w|=2\ne0$ なので絶対値は $\frac{${length}}2=${r}$`:m`絶対値は $${length}\cdot2=${r}$`;
 const direction=turn<0?"正の実軸から時計回りに直角だけ回り、":"";
 return q(m`$z=${point(length,a)}$、$w=${point(2,b)}$ の${divide?"商":"積"} $${op}$ を $a+bi$ の形で求めなさい。`,
  m`$${value}$。`,
  divide?m`分母が $0$ でないことを確認し、分子の偏角から分母の偏角を引きます。`:"絶対値は掛け、偏角は足します。",
  m`${lengthStep}。偏角は $${sixths[a]}${divide?"-":"+"}${sixths[b]}=${sixths[turn]}$。${direction}${axis.name}上に来ます。$${op}=${value}$ です。`);
}
export const polarProduct=calculationSkill("polar-product","極形式同士を掛ける","絶対値の積と偏角の和を別々に計算します。",nums.map(n=>polarOperation(n,false)));
export const polarQuotient=calculationSkill("polar-quotient","極形式同士を割る",m`分母が $0$ でないことを確かめ、角度を引きます。`,nums.map(n=>polarOperation(n,true)));
export const ellipseTangent=S("ellipse","楕円上の点での接線","接点を確かめてから、単位円へ縮めて考えます。",nums.map(n=>
 q(m`${n===1?"円":"楕円"} $\frac{x^2}{${25*n*n}}+\frac{y^2}{25}=1$ 上の点 $(${3*n},4)$ における接線を求めなさい。`,m`$${n===3?"":f(3,n)}x+4y=25$。`,"接点の座標を接線の式に代入します。",m`接点で $\frac{${9*n*n}}{${25*n*n}}+\frac{16}{25}=1$。接線は $\frac{${3*n}x}{${25*n*n}}+\frac{4y}{25}=1$。両辺を $25$ 倍して整理します。`)
));
export const hyperbolaTangent=S("hyperbola","双曲線上の点での接線","負の項の符号を保ち、代入後の重解を確かめます。",nums.map(n=>
 q(m`双曲線 $\frac{x^2}{${n*n}}-\frac{y^2}3=1$ 上の点 $(${2*n},3)$ における接線を求めなさい。`,m`$${n===2?"":f(2,n)}x-y=1$。`,"接点が曲線上にあることを確認し、接線を代入して確かめます。",m`接点で $4-3=1$。接線の式は $\frac{(${2*n})x}{${n*n}}-\frac{3y}3=1$ から得られます。$u=\frac x{${n}}$ と置くと接線は $y=2u-1$。曲線へ代入すると $3u^2-(2u-1)^2=3$、すなわち $(u-2)^2=0$。$u=2$ から $x=${2*n},y=3$ に戻り、接点が重解だと分かります。`)
));
