import {openingCase,type ChapterOpening} from "./chapter-opening";
import {paperFields} from "./matha-authoring";
import type {Exercise} from "./lessons";

const m=String.raw;
const deviations=(numbers:string)=>m`データ $${numbers}$ の平均を求め、偏差をもとの順に書き、偏差の和を確かめなさい。`;
const box=(w:number,d:number,h:number)=>m`直方体の底面は $ABCD$、$G$ は $C$ の真上です。$AB=${w},BC=${d},CG=${h}$ のとき、$AC,AG$ の長さを求めなさい。`;
const views=(w:number,d:number,h:number)=>[0,1].map(plane=>({
 kind:"box-section" as const,task:{sides:[w,d,h] as [number,number,number],plane}
}));
const cases:Record<string,ChapterOpening>={
 "m1-number-expression-check":[
  openingCase("m1-substitution-integer-substitution","負の数を入れる場所",
    [m`$x=-1$ のとき、$6x^2-18x$ の値を求めなさい。`,
     m`二乗するのは $-1$ 全体です。後ろの項も、負の数どうしの積なので正になります。$6(-1)^2-18(-1)=6+18=24$。`],
    [m`$x=-2$ のとき、$4x^2+28x$ の値を求めなさい。`,
     m`二つの $x$ に、符号も含めて同じ数を入れます。`,
     m`$(-2)^2=4$ ですが、$28(-2)=-56$ です。$4(-2)^2+28(-2)=16-56=-40$ です。`]),
  openingCase("m1-common-factors-common","同じ式を積で見る",
    [m`$6x^2-18x$ を因数分解しなさい。`,
     m`どちらの項にも $6x$ があるので、$6x\cdot x-6x\cdot3=6x(x-3)$。`,
     m`$6x(x-3)$ を展開すると $6x^2-18x$ に戻ります。どの $x$ でも同じ式なので、前の例の $x=-1$ でも $(-6)(-4)=24$ です。`],
    [m`$4x^2+28x$ を因数分解しなさい。`,
     m`どちらの項にもある数と文字を探します。`,
     m`$4x^2=4x\cdot x$、$28x=4x\cdot7$。共通の $4x$ を取り出すと $4x(x+7)$ です。`]),
 ],
 "m1-sets-logic-check":[
  openingCase("m1-statements-counterexamples-true-reason","仮定を式にする",
    [m`整数 $n$ について「$n$ が奇数ならば $n+1$ は偶数」は真ですか。理由も答えなさい。`,
     m`奇数は整数 $k$ を使って $n=2k+1$ と書けます。$n+1=2(k+1)$ は整数 $k+1$ の $2$ 倍なので真です。`],
    [m`整数 $n$ について「$n$ が偶数ならば $n-1$ は奇数」は真ですか。理由も答えなさい。`,
     m`偶数を $2k$ と書くと、$n-1$ はどんな形ですか。`,
     m`$n=2k$（$k$ は整数）とおくと、$n-1=2(k-1)+1$。$k-1$ は整数なので奇数の形です。よって真です。`]),
  openingCase("m1-direct-proof-parity-plan","二つの整数を別の文字で置く",
    [m`二つの奇数の差が偶数になることを証明しなさい。`,
     m`二つが同じとは限らないので $2r+1,2s+1$（$r,s$ は整数）とおきます。`,
     m`差は $(2r+1)-(2s+1)=2(r-s)$。$r-s$ は整数なので、差は偶数です。`],
    [m`$a=2r+1,b=2s$（$r,s$ は整数）のとき、$a-b=2(\square)+1$。空欄を埋め、差が奇数となる理由を答えなさい。`,
     m`$2r$ と $2s$ を先にまとめると、どの数が残りますか。`,
     m`$a-b=2r+1-2s=2(r-s)+1$。空欄は $r-s$ です。整数の差 $r-s$ も整数なので、$a-b$ は奇数です。`]),
 ],
 "m1-quadratics-check":[
  openingCase("m1-completing-square-integer-completion","二乗で増えた分を戻す",
    [m`$x^2-6x+10$ を平方完成しなさい。`,
     m`$(x+p)^2$ の一次の係数は $2p$。$-6$ の半分の $-3$ を入れると、$(-3)^2=9$ が加わります。`,
     m`増えた $9$ を引くと、定数部分は $10-9=1$。よって $(x-3)^2+1$ です。`],
    [m`$x^2+8x+15$ を平方完成しなさい。`,
     m`$(x+p)^2$ を展開したときの $2px$ と $8x$ を比べます。`,
     m`$2p=8$ なので $p=4$ です。$(x+4)^2$ には $4^2=16$ が含まれます。`,
     m`増えた $16$ を引くと、定数部分は $15-16=-1$。よって $(x+4)^2-1$ です。`],{
       sample:[{kind:"complete",task:{half:-3,constant:10}},undefined],
       guided:[{kind:"complete",task:{half:4,constant:15}},undefined],
    }),
  openingCase("m1-interval-extrema-axis-inside","軸からの距離を比べる",
    [m`$y=(x-3)^2+1$（$1\le x\le4$）の最大値・最小値と、それをとる $x$ をすべて求めなさい。`,
     m`$x=3$ は区間内です。二乗が $0$ になるので、$x=3$ で最小値 $1$ をとります。`,
     m`軸からの距離は左端が $2$、右端が $1$。遠い方ほど二乗が大きいので、$x=1$ で最大値 $2^2+1=5$ をとります。`],
    [m`$y=(x+4)^2-1$（$-6\le x\le-2$）の最大値・最小値と、それをとる $x$ をすべて求めなさい。`,
     m`軸は区間内にありますか。両端から軸までの距離を比べましょう。`,
     m`区間内の $x=-4$ で二乗が $0$ になるので、最小値は $-1$ です。`,
     m`両端は軸から同じ距離 $2$ にあります。$x=-6,-2$ の両方で最大値 $2^2-1=3$ をとります。`],{sample:{kind:"quadratic-trace",task:{mode:"interval",a:1,h:3,k:1,left:1,right:4}}}),
 ],
 "m1-trigonometry-check":[
  openingCase("m1-triangle-choice-choose-triangle-method","向かい合う組と間の角",
    [m`三角形 $ABC$ で $A=45^\circ,B=60^\circ,BC=4\sqrt2$。$AC$ を求め、方法を選んだ理由も答えなさい。`,
     m`角 $A$ と向かいの辺 $BC$ が一組。求める辺 $AC$ の向かいの角 $B$ も分かるので、正弦定理を使えます。`,
     m`$\frac{AC}{\sin60^\circ}=\frac{4\sqrt2}{\sin45^\circ}=8$ なので、$AC=8\sin60^\circ=4\sqrt3$ です。`],
    [m`三角形 $ABC$ で $AB=7,AC=3,A=60^\circ$。$BC$ を求め、方法を選んだ理由も答えなさい。`,
     m`分かっている角は、二辺の間にありますか。どちらかの辺の向かいですか。`,
     m`二辺 $AB,AC$ と間の角 $A$ が分かるので、余弦定理を選びます。`,
     m`$BC^2=7^2+3^2-2\cdot7\cdot3\cos60^\circ=37$。長さは正なので $BC=\sqrt{37}$ です。`],{
       sample:[{kind:"triangle-choice",task:"opposite"},undefined],
       guided:[{kind:"triangle-choice",task:"included"},undefined],
    }),
  openingCase("m1-space-triangles-cuboid-section","斜辺を次の三角形で使う",
    [box(4,7,4),
     m`底面では $AB\perp BC$。$AC^2=4^2+7^2=65$ より $AC=\sqrt{65}$ です。`,
     m`$CG$ は底面に垂直なので $AC\perp CG$。$AG^2=AC^2+CG^2$ に代入すると $65+4^2=81$。よって $AG=9$ です。`],
    [box(4,6,3),
     m`$G$ の真下の $C$ と $A$ を結ぶと、どの二つの直角三角形ができますか。`,
     m`底面では $AB\perp BC$。$AC^2=4^2+6^2=52$ より $AC=2\sqrt{13}$ です。`,
     m`$CG$ は底面に垂直なので $AC\perp CG$。$AG^2=AC^2+CG^2$ に代入すると $52+3^2=61$。よって $AG=\sqrt{61}$ です。`],{
       sample:views(4,7,4),guided:views(4,6,3),
    }),
 ],
 "m1-data-analysis-check":[
  openingCase("m1-data-variance-deviation","平均を基準にする",
    [deviations("1,3,5,7"),
     m`平均は $\frac{1+3+5+7}{4}=4$。各値から $4$ を引くと偏差は $-3,-1,1,3$。同じ距離で左右が逆なので、和は $0$ です。`],
    [deviations("4,6,10,12"),
     m`それぞれの値から同じ平均を引きます。`,
     m`平均は $\frac{4+6+10+12}{4}=8$。偏差は $-4,-2,2,4$ で、和は $-4-2+2+4=0$ です。`],{sample:{kind:"deviation-shapes",task:{mode:"offsets",values:[1,3,5,7]}}}),
  openingCase("m1-correlation-coefficient-correlation-calculation","組を保って偏差を掛ける",
    [m`組 $(x,y)$ が $(1,5),(3,3),(5,7),(7,1)$ です。相関係数を求めなさい。`,
     m`平均はともに $4$ です。同じ点の偏差同士を掛けます。一方が平均より小さく、他方が大きいと積は負です。`,
     m`積の和は $-3+1+3-9=-8$。どちらの偏差も絶対値は $1$ と $3$ が二つずつ。二乗和は $2(1^2+3^2)=20$ なので、$r=\frac{-8}{\sqrt{20\cdot20}}=-\frac25$ です。`],
    [m`組 $(x,y)$ が $(4,2),(6,6),(10,4),(12,8)$ です。相関係数を求めなさい。`,
     m`$x$ と $y$ の平均を別々に求め、同じ組の偏差を掛けます。`,
     m`平均は $x$ が $8$、$y$ が $5$。同じ組の偏差の積を足すと $12-2-2+12=20$ です。`,
     m`偏差の二乗和は $x$ が $40$、$y$ が $20$ です。$r=\frac{20}{\sqrt{40\cdot20}}=\frac1{\sqrt2}$ です。`],{
      sample:[{kind:"products",task:[[1,5],[3,3],[5,7],[7,1]]},undefined],
      guided:[{kind:"products",task:[[4,2],[6,6],[10,4],[12,8]]},undefined],
    }),
 ],
};

// Each guide keeps the original family, answer mode and record ID. Select
// by the chapter's own decision rather than by an ordinary example's index.
export function mathOneOpening(slug:string,questions:Exercise[]){
 const opening=cases[slug];
 if(!opening||new Set(opening.map(x=>x.family)).size!==2)throw Error("Missing chapter decisions "+slug);
 return opening.map((item,index)=>{
  const {family}=item;
  if("fromChapterBank" in item||!questions.some(q=>q.family===family&&q.stage==="practice")){
   throw Error("Unexpected chapter case "+family);
  }
  const id=`${slug}-guided-${index+1}-v1`;
  questions.push({...paperFields(item.title,item.guided),id,lesson:slug,family,repair:family,stage:"guided"});
  return {id:`example-${index+1}`,title:item.title,prompt:item.sample.prompt,steps:item.sample.steps!,guidedIds:[id]};
 });
}
