import {C,S,m,q,nums,complex} from "./mathc-authoring";
function quotient(n:number,collinear=false){
 const angle45=[2,4,7].includes(n),negative=n===6||n===8;
 const opposite=[2,4,7].includes(n),offLine=n===5||n===8;
 const [x,y]=collinear?(offLine?[2,1]:[opposite?-2:2,0]):angle45?[1,1]:negative?[-1,1]:[0,1];
 const a=complex(1,1),b=complex(n+1,1),c=complex(1+x*n,1+y*n),ratio=complex(x,y);
 const common=m`$\beta-\alpha=${n}\ne0$、$\gamma-\alpha=${complex(x*n,y*n)}$。`;
 const prompt=m`$\alpha=${a},\beta=${b},\gamma=${c}$ を表す点を $A,B,C$ とします。$\frac{\gamma-\alpha}{\beta-\alpha}$ を求め、`;
 if(collinear){
  return q(prompt+"三点が一直線上にあるか答えなさい。",
   m`商は $${ratio}$。${offLine?"実数ではないので三点は一直線上にありません。":"実数なので三点は一直線上にあります。"}`,
   m`$A$ を始点とする二つの移動が、互いに実数倍かを調べます。`,
   common+(offLine?m`商の虚部は $1$ で、実数倍ではありません。`:m`$\gamma-\alpha=${ratio}(\beta-\alpha)$ です。二つの移動は${opposite?"反対向き":"同じ向き"}です。`));
 }
 const angle=angle45?45:negative?135:90;
 const orientation=angle45?"実部も虚部も正で等しく、第 $1$ 象限の二等分線上です。":negative?"実部は負、虚部は正で、絶対値が等しく第 $2$ 象限の二等分線上です。":"正の虚軸上です。";
 return q(prompt+m`$\angle BAC$ を答えなさい。`,
  m`商は $${ratio}$。$\angle BAC=${angle}^\circ$。`,
  m`頂点 $A$ からの二つの移動を求め、商が複素数平面のどの方向を向くか考えます。`,
  common+m`商は $${ratio}$ で、${orientation}`);
}
export const complexAngleBanks=[
 C("複素数平面","complex-angle","複素数の商と図形の角度","同じ頂点からの二本の移動を、割り算で比べます。",[m`互いに異なる点 $A,B,C$ を表す複素数を、それぞれ $\alpha,\beta,\gamma$ とします。$\frac{\gamma-\alpha}{\beta-\alpha}$ の偏角は、$\overrightarrow{AB}$ から $\overrightarrow{AC}$ への回転角です。`,m`商が $0$ でない実数なら三点は一直線上、純虚数なら二本は垂直です。分母が $0$ になる $A=B$ や、角を作れない $A=C$ を除きます。通常のなす角は $0$ から $\pi$ の範囲で答えます。`],m`$\beta-\alpha$ と $\gamma-\alpha$ は頂点をそろえた二方向です。どちらも $0$ でなければ、商の偏角がその間の回転角になります。`,[S("angle","商から角度へ","同じ頂点から測ります。",nums.map(n=>quotient(n))),S("collinear","一直線上の判定","商が実数かを確かめます。",nums.map(n=>quotient(n,true)))],"回転と図形")
];
