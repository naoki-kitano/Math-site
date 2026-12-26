import {C,S,type Q,calculationSkill,m,q,nums,complex,f,pi,root,finish} from "./mathc-authoring";
import {complexAngleBanks} from "./mathc-complex-angles";
import {polarCondition} from "./mathc-conditions";
import {zeroArgument} from "./content-audit-additions";
import {polarProduct,polarQuotient} from "./mathc-extra-skills";
const chapter="複素数平面",sec=["複素数と点","極形式と演算","回転と図形"];
function point(a:number,b:number,conjugate:boolean):Q{
 const at=m`$(${a},${b})$`;
 const length=root(a*a+b*b);
 const square=(v:number)=>v<0?`(${v})^2`:`${v}^2`;
 const answer=conjugate?m`$\overline z=${complex(a,-b)}$。実軸に関して対称です。`:m`${at}、$|z|=${length}$。`;
 const prompt=conjugate?m`$z=${complex(a,b)}$ の共役複素数を求め、点の位置がどう変わるか答えなさい。`:
   m`複素数 $z=${complex(a,b)}$ を表す点の座標と、$|z|$ を求めなさい。`;
 const hint=conjugate?"実軸に関して折り返すと、どちらの座標が変わりますか。":"実部と虚部を符号ごと読みます。絶対値はどこからの距離ですか。";
 const working=conjugate?m`虚部の符号だけを変えると $\overline z=${complex(a,-b)}$。点は ${at} から $(${a},${-b})$ に移り、実軸に関して対称です。`:
   m`実部と虚部を順に読むと ${at}。原点からの距離は $|z|=\sqrt{${square(a)}+${square(b)}}=${length}$ です。`;
 return {prompt,answer,hint,working,answerInSteps:true,answerInWorking:true,
   steps:[{title:"",text:working,drawing:{kind:"complex-point",task:{a,b,conjugate}}}]};
}
// Move from quadrant II in the opening to quadrant IV. Keep the same
// point for the norm and its reflection, and vary both signs in practice.
const points=[[4,-3],[2,-1],[-3,1],[4,-1],[-5,-4],[5,6],[-4,7],[7,-5]].map(([a,b])=>point(a,b,false));
const mirrors=[[4,-3],[1,-2],[-2,-1],[3,2],[-5,3],[6,-4],[-7,-3],[8,4]].map(([a,b])=>point(a,b,true));
function difference(n:number,distance=false){
 const a=n,b=2,c=1,d=-1;
 return distance?q(m`複素数 $\alpha=${complex(a,b)},\beta=${complex(c,d)}$ を表す二点の距離を求めなさい。`,m`$|\beta-\alpha|=${root((c-a)**2+9)}$。`,"差を移動とみなし、その絶対値を取ります。",m`$\beta-\alpha=${complex(c-a,d-b)}$ なので、距離は $\sqrt{(${c-a})^2+(-3)^2}=${root((c-a)**2+9)}$。`):
 q(m`点 $z=${complex(a,b)}$ を、横に $-1$、縦に $3$ 移動した点を表す複素数を求めなさい。`,m`$${complex(a-1,5)}$。`,"移動量を複素数にして足します。",m`$(${complex(a,b)})+(-1+3i)=${complex(a-1,5)}$。`);
}
function polar(n:number,axis=false){
 if(axis&&n===1){
  return q(m`$z=-i$ を $0\leqq\theta<2\pi$ の偏角で極形式にしなさい。`,
   m`$\cos\frac{3\pi}{2}+i\sin\frac{3\pi}{2}$。`,"負の虚軸を、正の実軸から反時計回りに測ります。",
   m`$|-i|=1$。真下を向く角 $-\frac{\pi}{2}$ は指定範囲の外です。一周分を足すと $\theta=-\frac{\pi}{2}+2\pi=\frac{3\pi}{2}$ です。`);
 }
 const a=axis?0:(n%2?-n:n),b=axis?(n%2?n:-n):n;
 const theta=axis?(b>0?m`\frac\pi2`:m`\frac{3\pi}2`):(a>0?m`\frac\pi4`:m`\frac{3\pi}4`);
 const r=axis?String(n):`${n===1?"":n}\\sqrt2`;
 return q(m`$z=${complex(a,b)}$ を $0\leqq\theta<2\pi$ の偏角で極形式にしなさい。`,m`$${r}\left(\cos${theta}+i\sin${theta}\right)$。`,"まず絶対値を求め、実部と虚部の符号から角度を選びます。",m`$r=\sqrt{(${a})^2+(${b})^2}=${r}$。$\cos\theta=\frac{${a}}{${r}},\sin\theta=\frac{${b}}{${r}}$ の両方に合う $\theta=${theta}$ を使います。`);
}
function multiply(n:number,divide=false){
 const a=n,b=n%2?-1:1,ans=divide?complex(b,-a):complex(-b,a);
 return q(m`$z=${complex(a,b)}$ ${divide?m`を $i$ で割った`:m`に $i$ を掛けた`}値を求め、回転の向きも答えなさい。`,m`$${ans}$。原点を中心に${divide?"時計回り":"反時計回り"}に $90^\circ$ 回転します。`,divide?m`$\frac1i=-i$ を使います。`:m`$i^2=-1$ を使います。`,divide?m`$\frac z i=-iz=-i(${complex(a,b)})=${ans}$。偏角から $\frac\pi2$ を引きます。`:m`$iz=i(${complex(a,b)})=${ans}$。偏角に $\frac\pi2$ を足します。`);
}
function power(n:number,inverse=false){
 const k=n+1,r=inverse?f(1,2**k):String(2**k),t=inverse?-k:k;
 return q(m`$z=2\left(\cos\frac\pi3+i\sin\frac\pi3\right)$ とします。$z^{${inverse?-k:k}}$ を極形式で表しなさい。`,m`$${r}\Bigl(\cos\left(${pi(t,3)}\right)+i\sin\left(${pi(t,3)}\right)\Bigr)$。`,inverse?m`$0$ でないことを確かめ、絶対値は負の整数乗、偏角は負の整数倍にします。`:"絶対値は累乗し、偏角は指数倍します。",m`$|z|=2\ne0$。絶対値は $2^{${inverse?-k:k}}=${r}$、偏角は $(${inverse?-k:k})\cdot\frac\pi3=${pi(t,3)}$。偏角が一周を越えても極形式として使えます。`);
}
function roots(r:number,negative=false,k=r%2?3:4){
 const theta=negative?m`\pi`:"0",forms=Array.from({length:k},(_,j)=>pi((negative?1:0)+2*j,k));
 return q(m`$z^{${k}}=${negative?"-":""}${r**k}$ の複素数解をすべて極形式で表しなさい。`,m`$z=${r===1?"":r}(\cos\theta+i\sin\theta)$、$\theta=${forms.join(",")}$。`,"絶対値の根だけでなく、一周分の異なる偏角をすべて数えます。",m`$|z|^{${k}}=${r**k}$ より $|z|=${r}$。偏角は $${k}$ 倍すると $${theta}$ と同じ向きになります。一周分ずつ足してから $${k}$ で割ると、$\theta=\frac{${negative?m`\pi+`:""}2j\pi}{${k}}$。$j=${Array.from({length:k},(_,j)=>j).join(",")}$ で一周分の解がそろいます。`);
}
function rotationSteps(n:number,clockwise=false){
 const center=complex(1,2),factor=clockwise?"-i":"i",turned=clockwise?complex(1,-n):complex(-1,n),answer=clockwise?complex(2,2-n):complex(0,n+2);
 return [
  {title:"中心を原点へ移す",text:m`原点を中心とする回転の式を使うため、点と中心の両方から $\alpha$ を引きます。中心は $0$、点は $z-\alpha=${complex(n,1)}$ に移ります。`},
  {title:clockwise?"時計回りに90度回す":"反時計回りに90度回す",text:m`${clockwise?"時計回り":"反時計回り"}に $90^\circ$ 回すので $${factor}$ を掛けます。$(${factor})(${complex(n,1)})=${turned}$。`},
  {title:"中心の位置を戻す",text:m`両方に $\alpha$ を足します。中心は元の位置に戻り、点は $w=(${center})+(${turned})=${answer}$ に移ります。`}
 ];
}
function rotate(n:number,clockwise=false){
 const center=complex(1,2),z=complex(n+1,3),ans=clockwise?complex(2,2-n):complex(0,n+2);
 return q(m`点 $z=${z}$ を、点 $\alpha=${center}$ を中心に${clockwise?"時計回り":"反時計回り"}に $90^\circ$ 回転した点 $w$ を求めなさい。`,m`$w=${ans}$。`,m`原点を中心とする回転の式を使うため、まず点と中心の両方から $\alpha$ を引きます。`,rotationSteps(n,clockwise).map(step=>step.text).join("\n"));
}
function locus(n:number,bisector=false){
 return bisector?q(m`複素数 $z$ が $|z-1|=|z-${2*n+1}|$ を満たすとき、点 $z$ の軌跡を求めなさい。`,m`直線 $x=${n+1}$。`,"二点からの距離が等しい条件を、実部と虚部で表します。",m`$z=x+iy$ と置くと $(x-1)^2+y^2=(x-${2*n+1})^2+y^2$。整理すると $x=${n+1}$。逆にこの直線上では両距離の二乗が等しく、距離は非負なので元の条件も成り立ちます。`):
 q(m`$|z-(1+2i)|=${n}$ を満たす点 $z$ の軌跡を求めなさい。`,m`中心 $(1,2)$、半径 $${n}$ の円。`,"差の絶対値を二点間の距離として読みます。",m`$z=x+iy$ とすると $(x-1)^2+(y-2)^2=${n*n}$。円上の点では距離が $${n}$ であり、逆も成り立ちます。`);
}
export const complexBanks=[
 C(chapter,"complex-point","複素数を点で表す","実部を横軸、虚部を縦軸に対応させます。",[m`実数 $a,b$ を使い、複素数 $a+bi$ を点 $(a,b)$ で表した平面を複素数平面といいます。横が実軸、縦が虚軸です。`,m`原点から点までの距離は、横と縦の成分に三平方の定理を使うと $|a+bi|=\sqrt{a^2+b^2}$ です。共役複素数 $\overline z=a-bi$ は実軸について対称な点です。`],m`複素数 $a+bi$ は点 $(a,b)$ で表します。絶対値は原点からその点までの距離です。`,[S("point","座標と絶対値","実部と虚部から点を置き、原点からの距離を求めます。",points),S("conjugate","共役と対称移動","実軸に関して対称な点では、横の座標は同じで縦の座標だけ符号が変わります。",mirrors)],sec[0]),
 C(chapter,"complex-distance","複素数の和・差と距離","足し算を移動、差の絶対値を距離として読みます。",[m`$z+w$ は点 $z$ を、$w$ が表す移動量だけ動かした点です。`,m`$\beta-\alpha$ は点 $\alpha$ から点 $\beta$ への移動。$|\beta-\alpha|$ はその長さで、順序を逆にしても距離は同じです。`],m`$\beta-\alpha$ は $\alpha$ から $\beta$ への移動です。絶対値 $|\beta-\alpha|$ を取ると二点間の距離になります。`,[
  {...calculationSkill("translate","平行移動","横と縦の移動を足します。",nums.map(n=>difference(n))),
   example:{title:"成分を足して終点を求める",prompt:m`点 $z=3-i$ を左へ $4$、上へ $3$ 移した点を表す複素数を求めなさい。`,steps:[
     {title:"",text:m`左へ動くので実部に $-4$、上へ動くので虚部に $3$ を足します。`,tex:m`(3-i)+(\textcolor{#176c82}{-4}+\textcolor{#936114}{3}i)=-1+2i`,drawing:{kind:"complex-steps",task:{mode:"translate"}}},
   ]}},
  {...calculationSkill("distance","二点間の距離","差を取ってから絶対値を求めます。",nums.map(n=>difference(n,true))),
   example:{title:"矢印の始点を原点に移す",prompt:m`$\alpha=3-i,\ \beta=-1+2i$ を表す二点の距離を求めなさい。`,steps:[
     {title:"",text:m`両端から $\alpha$ を引くと、長さは変わらず、始点は原点、終点は $\beta-\alpha$ になります。`,tex:m`\begin{aligned}\beta-\alpha&=\textcolor{#176c82}{-4}+\textcolor{#936114}{3}i\\|\beta-\alpha|&=\sqrt{(-4)^2+3^2}=5\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"distance"}}},
   ]}}
 ],sec[0]),
 C(chapter,"complex-polar","複素数の極形式","原点からの距離と角度で、同じ点を表し直します。",[m`$z\ne0$ のとき $z=r(\cos\theta+i\sin\theta)$、$r=|z|>0$ と表せます。偏角 $\theta$ は、正の実軸から点 $z$ への半直線まで測る角で、反時計回りを正とします。$2\pi$ の整数倍を加えても同じ点です。`,m`角度は余弦だけでなく正弦も合わせて選びます。$z=0$ には向きがないため、偏角を定めません。`],m`原点以外では、偏角の余弦と正弦の符号が実部と虚部の符号に一致します。軸上では一方が $0$ です。`,[
  {...S("quadrant","象限から偏角を選ぶ","余弦と正弦の両方に合わせます。",nums.map(n=>polar(n))),
   example:{title:"二つの符号で象限を決める",prompt:m`$z=-3-3i$ を $0\leqq\theta<2\pi$ の偏角で極形式にしなさい。`,steps:[
     {title:"",text:m`実部も虚部も負で第3象限。横と縦の長さが等しいので、$\theta=\pi+\frac{\pi}{4}=\frac{5\pi}{4}$ です。`,tex:m`\begin{aligned}|z|&=\sqrt{3^2+3^2}=3\sqrt2\\z&=3\sqrt2\left(\cos\frac{5\pi}{4}+i\sin\frac{5\pi}{4}\right)\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"quadrant"}}},
   ]}},
  {...S("axis","軸上の偏角",m`実部が $0$ なら虚軸上です。`,nums.map(n=>polar(n,true))),
   example:{title:"虚部の符号を読む",steps:[
     {title:"",text:m`実部が $0$、虚部が正なので真上です。長さは $3$、正の実軸から反時計回りに $\frac{\pi}{2}$ 回ります。`,tex:m`z=3\left(\cos\frac{\pi}{2}+i\sin\frac{\pi}{2}\right)`,drawing:{kind:"complex-steps",task:{mode:"axis"}}},
   ]}},
  {...polarCondition,
   example:{title:"同じ向きを範囲内の角で表す",steps:[
     {title:"",text:m`どちら向きの半回転でも $-1$ に着きます。$-\pi$ は範囲外なので、向きを変えずに $2\pi$ を足します。`,tex:m`\theta=\textcolor{#936114}{-\pi}+2\pi=\textcolor{#176c82}{\pi}`,drawing:{kind:"complex-steps",task:{mode:"turns"}}},
   ]}},
  {...zeroArgument,
   example:{title:"向きが定まる条件",prompt:m`$z=2-i,\ w=-2+i$ のとき、$z+w$ の偏角は定まりますか。`,steps:[
     {title:"",text:m`$z+w=0$ です。長さが $0$ ならどの角でも同じ点になるので、偏角は定まりません。`,tex:m`0(\cos\theta+i\sin\theta)=0`},
   ]}}
 ],sec[1]),
 C(chapter,"complex-product","積・商と回転","掛け算は角度を足し、割り算は角度を引きます。",[m`以下では $z,w\ne0$、$r=|z|>0,s=|w|>0$ とします。$z=r(\cos\alpha+i\sin\alpha),w=s(\cos\beta+i\sin\beta)$ の積は、加法定理により $zw=rs\{\cos(\alpha+\beta)+i\sin(\alpha+\beta)\}$。`,m`商は $\frac zw=\frac rs\{\cos(\alpha-\beta)+i\sin(\alpha-\beta)\}$。絶対値は掛け算・割り算、偏角は足し算・引き算です。商自体は $w\ne0$ なら定義されます。$z=0$ なら商は $0$ で、偏角を定めません。`],m`積では絶対値を掛け、偏角を足します。$i$ の絶対値は $1$、偏角は $\frac\pi2$ なので、長さを保って直角だけ回ります。`,[
  {...S("multiply","虚数単位を掛ける","実部と虚部の入れ替わりを確かめます。",nums.map(n=>multiply(n))),
   example:{title:"横と縦を一緒に回す",steps:[
     {title:"",text:m`$i$ を掛けると原点の周りに反時計回りに $90^\circ$ 回ります。右へ $3$ は上へ、下へ $1$ は右へ移ります。`,tex:m`iz=i(3-i)=\textcolor{#936114}{1}+\textcolor{#176c82}{3}i`,drawing:{kind:"complex-steps",task:{mode:"multiply"}}},
   ]}},
  {...S("divide","虚数単位で割る","逆向きの回転です。",nums.map(n=>multiply(n,true))),
   example:{title:"割ると逆向きに回る",steps:[
     {title:"",text:m`$\frac{1}{i}=-i$ なので、原点の周りに時計回りに $90^\circ$ 回ります。右へ $3$ は下へ、下へ $1$ は左へ移ります。`,tex:m`\frac{z}{i}=-i(3-i)=\textcolor{#936114}{-1}\textcolor{#176c82}{-3}i`,drawing:{kind:"complex-steps",task:{mode:"divide"}}},
   ]}},
  {...polarProduct,
   example:{title:"伸ばしてから回す",prompt:m`$z$ の絶対値は $3$、偏角は $\frac{\pi}{6}$。$w$ の絶対値は $2$、偏角は $\frac{\pi}{3}$。積 $zw$ を $a+bi$ の形で求めなさい。`,steps:[
     {title:"",text:m`長さを $2$ 倍し、偏角を $\frac{\pi}{3}$ 増やすと正の虚軸上に来ます。`,tex:m`\begin{aligned}|zw|&=3\cdot2=\textcolor{#176c82}{6}\\ \frac{\pi}{6}+\textcolor{#936114}{\frac{\pi}{3}}&=\frac{\pi}{2}\quad\therefore zw=6i\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"product"}}},
   ]}},
  {...polarQuotient,
   example:{title:"縮めてから回す",prompt:m`$z$ の絶対値は $6$、偏角は $\frac{2\pi}{3}$。$w$ の絶対値は $2$、偏角は $\frac{\pi}{6}$。商 $\frac{z}{w}$ を $a+bi$ の形で求めなさい。`,steps:[
     {title:"",text:m`$|w|=2\ne0$。長さを半分にし、偏角を $\frac{\pi}{6}$ 減らすと正の虚軸上に来ます。`,tex:m`\begin{aligned}\left|\frac{z}{w}\right|&=\frac{6}{2}=\textcolor{#176c82}{3}\\ \frac{2\pi}{3}\textcolor{#936114}{-\frac{\pi}{6}}&=\frac{\pi}{2}\quad\therefore \frac{z}{w}=3i\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"quotient"}}},
   ]}}
 ],sec[1]),
 C(chapter,"complex-powers","ド・モアブルの定理","同じ回転を繰り返すことを、累乗で表します。",[m`実数 $\theta$ と整数 $n$ に対して、$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$。これがド・モアブルの定理です。`,m`正の整数乗では、積の偏角を足す規則を繰り返します。$0$ 乗では両辺とも $1$、負の整数乗では逆数を使います。一般の複素数の負整数乗は、底が $0$ でないときに定義します。$r(\cos\theta+i\sin\theta)$ 全体の累乗では、前の $r$ も累乗します。`],m`累乗では同じ複素数を繰り返し掛けるので、絶対値は累乗、偏角は指数倍になります。`,[
  {...S("positive","正の整数乗","距離は累乗、角度は指数倍です。",nums.map(n=>power(n))),
   example:{title:"掛けるたびに変わる長さと角",prompt:m`$z=3\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$ のとき、$z^4$ を極形式で表しなさい。`,steps:[
     {title:"",text:m`$1$ に $z$ を掛けるたびに、絶対値は $3$ 倍、偏角は $\frac{\pi}{4}$ ずつ増えます。`,tex:m`\begin{gathered}\theta=4\cdot\frac{\pi}{4}=\textcolor{#936114}{\pi}\\ z^4=\textcolor{#176c82}{81}(\cos\theta+i\sin\theta)\end{gathered}`,drawing:{kind:"complex-steps",task:{mode:"power"}}},
   ]}},
  {...S("negative","負の整数乗",m`$0$ でないことを確認し逆数を使います。`,nums.map(n=>power(n,true))),
   example:{title:"逆数を繰り返し掛ける",prompt:m`$z=3\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)$ のとき、$z^{-4}$ を極形式で表しなさい。`,steps:[
     {title:"",text:m`$|z|=3\ne0$。$1$ に $\frac{1}{z}$ を掛けるたびに、絶対値は $3$ 分の $1$、偏角は $\frac{\pi}{4}$ ずつ減ります。`,tex:m`\begin{gathered}\theta=-4\cdot\frac{\pi}{4}=\textcolor{#936114}{-\pi}\\ z^{-4}=\textcolor{#176c82}{\frac{1}{81}}(\cos\theta+i\sin\theta)\end{gathered}`,drawing:{kind:"complex-steps",task:{mode:"inverse"}}},
   ]}}
 ],sec[1]),
 C(chapter,"complex-roots","複素数の累乗根","一周を等しく分け、解を落とさずに数えます。",[m`$n$ は正の整数、$R=|w|>0$ とし、$w=R(\cos\phi+i\sin\phi)$ と表します。累乗すると偏角が $n$ 倍になるため、$n\theta=\phi+2k\pi$ を満たす角を探します。$w$ の $n$ 乗根は、絶対値 $\sqrt[n]{R}$、偏角 $\frac{\phi+2k\pi}{n}$、$k=0,\ldots,n-1$ の $n$ 個です。`,m`隣り合う偏角の差は $\frac{2\pi}{n}$ で、一周を $n$ 等分します。$k=n$ 以降は既に得た点と重なるので、この $n$ 個がすべての解です。実数の正の根だけを答えると複素数解を落としてしまいます。$w=0$ なら解は $z=0$ だけです。`],m`$n$ 乗して同じ向きに戻る根は、原点中心の円上に $\frac{2\pi}{n}$ 間隔で並びます（右辺は $0$ 以外）。`,[
  {...S("positive","正の実数の累乗根",m`偏角 $0$ に一周の整数倍を足してから割ります。`,nums.map(n=>n===1?roots(2,false,3):roots(n))),
   example:{title:"最初の向きから一周を三等分",steps:[
     {title:"",text:m`$|z|^3=27$ なので半径は $3$。三乗で偏角は $3$ 倍。$0$ から $\frac{2\pi}{3}$ ずつ進むと、$3$ 点で一周します。`,tex:m`\begin{gathered}z=3(\cos\theta+i\sin\theta)\\ \theta=0,\ \frac{2\pi}{3},\ \frac{4\pi}{3}\end{gathered}`,drawing:{kind:"complex-steps",task:{mode:"positive"}}},
   ]}},
  {...S("negative","負の実数の累乗根","偏角を半周から始めます。",nums.map(n=>roots(n,true))),
   example:{title:"最初の向きを決める",steps:[
     {title:"",text:m`$|z|^3=27$ なので半径は $3$。三乗で負の実軸に来る角は $\frac{\pi}{3}$ から $\frac{2\pi}{3}$ ごと。$3$ 点で一周します。`,tex:m`\begin{gathered}z=3(\cos\theta+i\sin\theta)\\ \theta=\frac{\pi}{3},\ \pi,\ \frac{5\pi}{3}\end{gathered}`,drawing:{kind:"complex-steps",task:{mode:"negative"}}},
   ]}}
 ],sec[1]),
 C(chapter,"complex-rotation","原点以外を中心とする回転","中心を原点へ移し、回転してから、中心の位置を戻します。",[m`原点を中心とする回転の式を使うため、まず中心 $\alpha$ と点 $z$ の両方から $\alpha$ を引きます。中心は $0$、点は $z-\alpha$ に移り、二点の位置関係は変わりません。`,m`回転する角 $\theta$ は反時計回りを正とします。$\cos\theta+i\sin\theta$ を掛けると、原点からの距離を保ったまま角 $\theta$ だけ回転します。最後に両方へ $\alpha$ を足し、中心の位置を戻します。移った点が答えの $w$ です。`,m`掛ける数の絶対値は $1$ なので、距離は変わりません。また、複素数の積では偏角が足されるので、回転角は $\theta$ です。中心自身なら $z-\alpha=0$ となり、回転後も $w=\alpha$ のままです。`],m`回転の中心 $\alpha$ を原点に移してから回し、最後に元の位置へ戻します。$w=\alpha+(z-\alpha)(\cos\theta+i\sin\theta)$。`,[
  {...S("left","反時計回りに回す",m`中心を原点に移してから $i$ を掛けます。`,nums.map(n=>rotate(n))),
   example:{prompt:m`点 $z=2+3i$ を $\alpha=-1+i$ の周りに反時計回りに $90^\circ$ 回した点 $w$ を求めなさい。`,steps:[
     {title:"",text:m`中心を原点に移すため、両方の点から $\alpha$ を引きます。`,tex:m`\begin{aligned}z-\alpha&=(2+3i)-(-1+i)\\&=\textcolor{#176c82}{3+2i}\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"center",right:false,stage:0}}},
     {title:"",text:m`原点の周りに反時計回りに $90^\circ$ 回すので、$i$ を掛けます。`,tex:m`w-\alpha=i(\textcolor{#176c82}{3+2i})=\textcolor{#936114}{-2+3i}`,drawing:{kind:"complex-steps",task:{mode:"center",right:false,stage:1}}},
     {title:"",text:m`両方の点に $\alpha$ を足して、中心を元の位置に戻します。`,tex:m`\begin{aligned}w&=(-1+i)+(\textcolor{#936114}{-2+3i})\\&=-3+4i\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"center",right:false,stage:2}}},
   ]}},
  {...S("right","時計回りに回す",m`中心を原点に移してから $-i$ を掛けます。`,nums.map(n=>rotate(n,true))),
   example:{prompt:m`点 $z=2+3i$ を $\alpha=-1+i$ の周りに時計回りに $90^\circ$ 回した点 $w$ を求めなさい。`,steps:[
     {title:"",text:m`中心を原点に移すため、両方の点から $\alpha$ を引きます。`,tex:m`\begin{aligned}z-\alpha&=(2+3i)-(-1+i)\\&=\textcolor{#176c82}{3+2i}\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"center",right:true,stage:0}}},
     {title:"",text:m`原点の周りに時計回りに $90^\circ$ 回すので、$-i$ を掛けます。`,tex:m`w-\alpha=-i(\textcolor{#176c82}{3+2i})=\textcolor{#936114}{2-3i}`,drawing:{kind:"complex-steps",task:{mode:"center",right:true,stage:1}}},
     {title:"",text:m`両方の点に $\alpha$ を足して、中心を元の位置に戻します。`,tex:m`\begin{aligned}w&=(-1+i)+(\textcolor{#936114}{2-3i})\\&=1-2i\end{aligned}`,drawing:{kind:"complex-steps",task:{mode:"center",right:true,stage:2}}},
   ]}}
 ],sec[2]),
 C(chapter,"complex-locus","複素数で表す円と直線","絶対値の式を、距離の条件へ読み替えます。",[m`$|z-\alpha|=r$、$r>0$ は中心 $\alpha$、半径 $r$ の円です。`,m`異なる二点 $\alpha,\beta$ に対して $|z-\alpha|=|z-\beta|$ は垂直二等分線です。二乗して整理した後、元の距離の条件と同値かも確かめます。`],m`$|z-\alpha|$ は二点間の距離です。式を距離の条件として読み、図形上のどの点も元の式を満たすか確かめます。`,[
  {...S("circle","一定の距離","中心と半径を読み取ります。",nums.map(n=>locus(n))),
   example:{title:"引いている数が中心",prompt:m`$|z-2+2i|=3$ を満たす点 $z$ の軌跡を求めなさい。`,steps:[
     {title:"",text:m`$z-2+2i=z-(2-2i)$。中心 $\alpha=2-2i$ からの距離が $3$ の点全体なので、半径 $3$ の円です。`},
     {title:"",text:m`$z=x+iy$ と置くと、$\alpha=2-2i$ から横に $x-2$、縦に $y+2$ 移ります。逆に、円上なら $\alpha$ からの距離は必ず $3$ です。`,tex:m`(x-2)^2+(y+2)^2=9`,drawing:{kind:"complex-steps",task:{mode:"circle"}}},
   ]}},
  {...S("bisector","等しい二つの距離","実部と虚部に分け、二乗差を整理します。",nums.map(n=>locus(n,true))),
   example:{title:"二つの距離を比べる",prompt:m`$|z-(2-2i)|=|z-(8-2i)|$ を満たす点 $z$ の軌跡を求めなさい。`,steps:[
     {title:"",text:m`$z=x+iy$ と置きます。距離はどちらも非負なので、二乗して比べられます。両辺から縦の差の二乗 $(y+2)^2$ を引きます。`,tex:m`(x-2)^2=(x-8)^2`},
     {title:"",text:m`$2$ と $8$ から等距離の実数は $5$ だけです。逆に、直線 $x=5$ 上ならどの高さでも二点から等距離です。`,tex:m`|x-2|=|x-8|\iff x=5`,drawing:{kind:"complex-steps",task:{mode:"bisector"}}},
   ]}}
 ],sec[2])
];
// Exercises and their chapter copies use the same three operations.
const rotationBank=complexBanks.find(bank=>bank.lesson.slug==="mc-complex-rotation")!;
for(const skill of rotationBank.skills){
 skill.items.forEach((_,index)=>{
  const exercise=rotationBank.exercises.find(item=>item.id===`mc-complex-rotation-${skill.id}-${index+1}-v1`)!;
  exercise.steps=rotationSteps(nums[index+1],skill.id==="right");
 });
}
complexBanks.push(...complexAngleBanks);
export const complexChapter=finish(chapter,"complex",complexBanks,sec,{
 family:"point",
 otherSections:{
  "mc-complex-polar-quadrant":[
   q(m`$z=-1-i$ の偏角を $\frac{3\pi}4$ としてよいですか。$0\leqq\theta<2\pi$ で正しい偏角を答えなさい。`,
    m`いいえ。$\theta=\frac{5\pi}4$ です。`,
    m`余弦が負になる角のうち、正弦の符号も合うものを選びます。`,
    m`$\sin\frac{3\pi}4>0$ では虚部が正になります。$z$ は実部と虚部がともに負で、第 $3$ 象限にあります。`),
   q(m`$z=1-i$ の偏角を $\frac\pi4$ としてよいですか。$0\leqq\theta<2\pi$ で正しい偏角を答えなさい。`,
    m`いいえ。$\theta=\frac{7\pi}4$ です。`,
    m`実部と虚部それぞれの符号から象限を選びます。`,
    m`$\sin\frac\pi4>0$ ですが、$z$ の虚部は負です。実部は正なので、第 $4$ 象限の角を使います。`)
  ],
  "mc-complex-rotation-left":[
   q(m`点 $z=3+i$ を $1+i$ のまわりに反時計回りに $90^\circ$ 回すと $-1+3i$ になる、という計算は正しいですか。正しい点を求めなさい。`,
    m`誤りです。回転後の点は $1+3i$ です。`,
    m`そのまま $i$ を掛けると、どの点を中心に回りますか。`,
    m`$-1+3i$ は原点を中心に回した点です。指定の中心を引くと $z-(1+i)=2$。$i$ を掛けた $2i$ に中心 $1+i$ を戻します。`),
   q(m`点 $z=2+3i$ を $2+i$ のまわりに反時計回りに $90^\circ$ 回すと $i$ になる、という計算は正しいですか。理由も答えなさい。`,
    m`正しいです。回転後の点は $(2+i)-2=i$ です。`,
    m`指定の中心を原点に移し、回した後に元の位置へ戻します。`,
    m`$z-(2+i)=2i$。これに $i$ を掛けると $-2$ です。ここに中心を足します。`)
  ]
 },
 review:q(m`$z=a+3i$ が第 $2$ 象限にあり、$|z|=5$ です。実数 $a$ と点の座標を求めなさい。`,
  m`$a=-4$、点 $(-4,3)$。`,
  m`絶対値で候補を求め、象限から実部の符号を選びます。`,
  m`$a^2+3^2=25$ より $a^2=16$。第 $2$ 象限では実部は負です。`),
 practice:q(m`$z=3+bi$ が第 $4$ 象限にあり、$|z|=5$ です。実数 $b$ と、$z$ を表す点の座標を求めなさい。`,
  m`$b=-4$、点 $(3,-4)$。`,
  m`原点からの距離で候補を求め、象限から虚部の符号を選びます。`,
  m`$3^2+b^2=5^2$ より $b^2=16$。候補は $4$ と $-4$ ですが、第 $4$ 象限では虚部は負です。`)
});
