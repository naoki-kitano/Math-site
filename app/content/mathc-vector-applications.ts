import {C,S,m,q,nums,f} from "./mathc-authoring";
function linear(n:number,dependent=false){
 return dependent?q(m`$\vec a=(1,2),\vec b=(2,4)$ とします。$s\vec a+t\vec b=(${n},${2*n})$ から $s,t$ は一通りに決まりますか。二通りの組で確かめなさい。`,m`決まりません。$(s,t)=(${n},0),(${n-2},1)$ はどちらも成り立ちます。`,"二本のベクトルが平行か調べます。",m`$\vec b=2\vec a$ なので $(s+2t)\vec a=${n}\vec a$、すなわち $s+2t=${n}$ という一つの条件だけです。提示した二組を代入すると、どちらも成り立ちます。`):
 q(m`$\vec a=(1,1),\vec b=(1,-1)$ のとき、$(${n+2},${n-2})=s\vec a+t\vec b$ となる実数 $s,t$ を求めなさい。`,m`$s=${n},t=2$。`,"横と縦の成分をそれぞれ等しいと置きます。",m`$s+t=${n+2},s-t=${n-2}$。二式を足して $2s=${2*n}$、$s=${n}$。戻して $t=2$。二本が平行でないので、この表示は一意です。`);
}
function intersection(n:number,range=false){
 const t=n%2?2:f(1,2),p=n%2?2:.5;
 return range?q(m`$A(0,0),B(${2*n},2)$ に対し、$P(${p*2*n},${p*2})$ は直線 $AB$ 上です。線分 $AB$ 上でもありますか。理由を答えなさい。`,p===2?m`線分上ではありません。$\overrightarrow{OP}=2\overrightarrow{OB}$ で $t=2>1$ だからです。`:m`線分上です。$\overrightarrow{OP}=\frac12\overrightarrow{OB}$ で $0\leqq t\leqq1$ を満たすからです。`,"直線上にあることと、両端の間にあることを分けます。",m`$\overrightarrow{OP}=t(${2*n},2)$ の $t=${t}$ を求め、$0\leqq t\leqq1$ に入るか確かめます。`):
 q(m`直線 $l:(x,y)=t(1,1)$ と $m:(x,y)=(${2*n},0)+s(-1,1)$ の交点を求めなさい。`,m`$(${n},${n})$。`,"二つの直線には別々の実数を使い、同じ点になる条件を立てます。",m`$t=${2*n}-s,t=s$ より $2t=${2*n}$。$s=t=${n}$ をどちらの直線に入れても $(${n},${n})$ です。`);
}
export const vectorApplicationBanks=[
 C("平面ベクトル","vector-basis","二つのベクトルによる表示","成分を比べ、どれだけずつ使うかを求めます。",[m`$\vec0$ でなく平行でない二つの平面ベクトル $\vec a,\vec b$ があれば、任意のベクトルを $s\vec a+t\vec b$ と一通りに表せます。`,m`二通りあると仮定して引くと $(s-s')\vec a=-(t-t')\vec b$。係数が $0$ でないなら平行になってしまうので、両係数は $0$ です。平行な二本では、この一意性は成り立ちません。`],m`平行でない二方向なら表し方は一通りです。同じベクトルを二通りに書いたとき、それぞれの方向の係数が一致します。`,[S("independent","成分から係数を求める","横と縦の連立方程式を解きます。",nums.map(n=>linear(n))),S("dependent","係数が決まらない場合","平行だと一つの条件にまとまります。",nums.map(n=>linear(n,true)))],"点と図形"),
 C("平面ベクトル","vector-intersection","交点と線分上の条件","同じ点を二通りに表し、範囲の条件も確かめます。",[m`二つの直線の交点では、両方の表示が同じ座標になります。それぞれ別の実数 $s,t$ を使って連立します。`,m`線分 $AB$ を $\vec p=\vec a+t(\vec b-\vec a)$ と表したときは、$0\leqq t\leqq1$ か確認します。直線の交点でも、線分の外にある場合があります。`],m`連立で求まるのは直線の交点です。線分どうしの交点なら、両方の媒介変数がそれぞれ $0$ から $1$ に入ります。`,[S("intersection","直線の交点","異なる二つの表示を連立します。",nums.map(n=>intersection(n))),S("segment","線分の内側か","端点に対応する範囲で判定します。",nums.map(n=>intersection(n,true)))],"点と図形")
];
