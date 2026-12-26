import {worked} from "./mathb-worked";
import {root} from "../lib/exact-tex";
import {B,S,m,q,f,nums,areaQuestion,checked as calculation,finish,comb,type Q} from "./mathb-authoring";
import {binomialConditions,normalConditions} from "./mathb-conditions";
import {addRepairExample} from "./matha-authoring";
import {decimal,estimatedArea,normalArea} from "./probability-area";
export {decimal,normalArea};

const checked = (...args: Parameters<typeof calculation>) => worked(calculation(...args));
const chapter="確率分布",sec=["値と確率","平均と散らばり","代表的な分布"];
const dist=(a:number,center=a,cards:4|8=4)=>{
 const weights=cards===8?m`\frac18,\frac34,\frac18`:m`\frac14,\frac12,\frac14`;
 return m`確率変数 $X$ は $${center-a},${center},${center+a}$ の値を取り、その確率は順に $${weights}$ です。`;
};
// Use the same distribution for the two readings, but vary the weights as
// well as the labels across questions. Each position is a value of X.
type Reading=[step:number,weights:[number,number,number],target:0|1|2,inclusive:boolean];
const readings:Reading[]=[
 [5,[1,2,1],2,true], [2,[3,2,1],1,true], [3,[2,1,2],0,true],
 [4,[1,3,2],1,true], [6,[2,1,5],2,true], [7,[1,1,2],2,false],
 [8,[2,3,5],1,true], [9,[1,1,3],2,false],
];
function readValue([n,weights,position,inclusive]:Reading,cumulative=false){
 const total=weights.reduce((a,b)=>a+b);
 const ps=weights.map(w=>f(w,total));
 const given=m`確率変数 $X$ は $0,${n},${2*n}$ の値を取り、その確率は順に $${ps.join(",")}$ です。`;
 if(cumulative){
  const event=m`P(X${inclusive?m`\le `:"<"}${n})`;
  const count=weights[0]+(inclusive?weights[1]:0),p=f(count,total);
  return checked("dist-cumulative",[n,Number(inclusive),...weights],count/total,
   given+m`$${event}$ を求めなさい。`,m`$${p}$。`,
   m`境界の $${n}$ を含むか、不等号で確かめます。`,
   inclusive?m`条件に合うのは $0,${n}$。同時には起こらないので $${ps[0]}+${ps[1]}=${p}$。`:
    m`$${n}$ 未満は $0$ だけなので、$${event}=P(X=0)=${p}$。`);
 }
 const target=n*position,p=ps[position];
 return checked("dist-point",[n,target,...weights],weights[position]/total,
  given+m`$P(X=${target})$ を求めなさい。`,m`$${p}$。`,
  "値の並びと、確率の並びの同じ位置を見ます。",m`$${target}$ は $${position+1}$ 番目の値です。対応する確率は $${p}$。`);
}
const expected=(n:number,square=false)=>{
 if(!square && (n===3 || n===8)){
  const a=n===3?2:4;
  return checked("expectation",[a,2,1,1],3*a/4,
   m`得点 $X$ は $0,${a},${2*a}$ で、確率は順に $\frac12,\frac14,\frac14$ です。$E(X)$ を求めなさい。`,
   m`$${f(3*a,4)}$。`,"等確率のカード4枚で表すと、どの得点が2枚になりますか。",
   m`$0$ 点が他の得点の $2$ 倍出やすいので、$E(X)=\frac{0+0+${a}+${2*a}}{4}=${f(3*a,4)}$。`);
 }
 const v=square?1.5*n*n:n;
 return checked(square?"second-moment":"expectation",[n,1,2,1],v,dist(n)+m`$${square?"E(X^2)":"E(X)"}$ を求めなさい。`,m`$${f(square?3*n*n:2*n,2)}$。`,square?"値を二乗してから、元の確率を掛けて足します。":"値に、それが起こる確率を掛けて足します。",m`$${square?"E(X^2)":"E(X)"}=0${square?"^2":""}\times\frac14+${n}${square?"^2":""}\times\frac12+${2*n}${square?"^2":""}\times\frac14=${f(square?3*n*n:2*n,2)}$。`);
};
const variance=(n:number,sd=false,cards:4|8=4)=>{
 const center=sd?0:n,value=f(2*n*n,cards);
 const spread=cards===8?f(n,2):n%2===0?root(n*n/2):m`\frac{${n===1?"":n}\sqrt{2}}{2}`;
 const first=cards===8
  ?m`等確率のカード $8$ 枚に直すと、$0$ が $6$ 枚。両端が打ち消し合い、平均は $0$ です。`
  :m`確率の比は $1:2:1$。同じ確率で引く $4$ 枚のカード $${center-n},${center},${center},${center+n}$ で考えると、平均は $${center}$ です。`;
 const reason=cards===8
  ?m`両端のずれは $-${n}$ と $${n}$。ずれが $0$ の $6$ 枚も含めて、$8$ 枚で二乗の平均を取ります。`
  :m`平均からのずれ $-${n},0,0,${n}$ を二乗して平均します。`;
 const deviations=reason+m`
$\begin{aligned}V(X)&=\dfrac{(-${n})^2+${n}^2}{${cards}}=${value}\end{aligned}$`;
 const radical=m`\sqrt{${value}}`;
 const last=m`標準偏差は分散の非負の平方根なので、$${radical}${radical===spread?"":`=${spread}`}$ です。`;
 const question=calculation(sd?"sd":"variance",[n,cards],sd?Math.sqrt(2*n*n/cards):2*n*n/cards,
  dist(n,center,cards)+(sd?"標準偏差を求めなさい。":"分散を求めなさい。"),
  m`$${sd?spread:value}$。`,sd?"平均からのずれを二乗して平均を取り、その平方根を求めます。":"確率に合わせて、中央の値を2枚のカードに書いてみましょう。",
  first+deviations+(sd?last:""));
 const solved=worked(question,first,sd?deviations+"\n"+last:deviations);
 if(cards===8)solved.steps![0].drawing={kind:"score-cards",task:{mode:"eighths",value:n}};
 return solved;
};
const transform=(n:number,spread=false)=>{
 // Changing the shift alone leaves both measures of spread unchanged.
 const scale:Record<number,number>={2:3,3:-1,4:2,5:-2,6:4,7:-3,8:-4,9:5};
 const a=spread?scale[n]:n%2?-2:3,b=n,v=spread?a*a*4:a*5+b;
 const coefficient=a===-1?"-":String(a);
 return checked(spread?"transform-var":"transform-mean",[a,b,5,4],v,m`$E(X)=5,V(X)=4$。$Y=${coefficient}X+${b}$ の${spread?"分散と標準偏差":"期待値"}を求めなさい。`,
 spread?m`分散 $${v}$、標準偏差 $${Math.abs(a)*2}$。`:m`$${v}$。`,
 spread?"変換した値と平均の両方から、同じ定数が消えます。残る倍率を確かめます。":"期待値にも同じ一次変換をします。",
 spread?m`$Y-E(Y)=${coefficient}\{X-E(X)\}$ です。ずれを二乗して平均すると $V(Y)=(${a})^2\times4=${v}$。標準偏差は $\sqrt{${v}}=${Math.abs(a)*2}$ です。`:m`$E(Y)=${a}E(X)+${b}=${a}\times5+${b}=${v}$。`);
};
const independent=(n:number,difference=false)=>{
 const v=n+4;
 return checked("independent-var",[n,4],v,m`$X,Y$ は独立で、$E(X)=${n},E(Y)=2,V(X)=${n},V(Y)=4$ です。$X${difference?"-":"+"}Y$ の期待値と分散を求めなさい。`,m`期待値 $${difference?n-2:n+2}$、分散 $${v}$。`,
 difference?"差を取るのは平均です。符号を反転しても分散は変わりません。":"独立なら二つのずれの積の期待値は0です。",
 m`$E(X${difference?"-":"+"}Y)=${n}${difference?"-":"+"}2=${difference?n-2:n+2}$。独立なので、二つのずれの積の期待値は $0$。$V(X${difference?"-":"+"}Y)=V(X)+V(Y)=${n}+4=${v}$。`);
};
const dependent=(n:number)=>{
 return worked(q(m`$V(X)=${n},Y=X$ とします。$V(X+Y)=V(X)+V(Y)$ としてよいですか。実際の分散も求めなさい。`,m`できません。$V(X+Y)=4V(X)=${4*n}$。`,"同じ値を二度足すと、平均との差も二倍になります。",m`$X+Y=2X$ なので $V(X+Y)=4V(X)=${4*n}$。単純に足すと $${2*n}$ になり一致しません。$V(X)>0$ で同じ変数を見ているため、独立ではありません。`));
};
const binomial=(n:number,tail=false)=>{
 const k=2,p=1/2,v=tail?1-(1-p)**n:comb(n,k)*p**n;
 return checked(tail?"binomial-tail":"binomial",[n,k,p],v,m`表裏が同じ確率の硬貨を独立に $${n}$ 回投げます。表の回数を $X$ とします。${tail?"少なくとも一回表が出る確率":m`$P(X=2)$`}を求めなさい。`,m`$${f(tail?2**n-1:comb(n,2),2**n)}$。`,
 tail?"一回以上の反対は $0$ 回です。":n===k?"表が二回出る並びを挙げてみましょう。":"表になる位置の選び方と、一つの並びの確率を掛けます。",
 tail?m`$P(X\ge1)=1-P(X=0)=1-(\frac12)^{${n}}=${f(2**n-1,2**n)}$。`:n===k?m`二回とも表になる並びは一通りです。各回は独立なので、$P(X=2)=\frac12\cdot\frac12=\frac14$ です。`:m`$X$ は二項分布 $B(${n},\frac12)$ に従います。$P(X=2)={}_{${n}}C_2(\frac12)^2(\frac12)^{${n-2}}=${f(comb(n,2),2**n)}$。`);
};
const binomialMoment=(n:number)=>{
 const trials=n*4;
 return checked("binomial-moments",[trials,1/4],3*n/4,m`$X$ は二項分布 $B(${trials},\frac14)$ に従います。期待値と分散を求めなさい。`,m`$E(X)=${n},V(X)=${f(3*n,4)}$。`,"成功を $1$、失敗を $0$ と書くと、その和が成功回数です。",m`各試行の指標の平均は $\frac14$、分散は $\frac14(1-\frac14)$。独立な $${trials}$ 個を足すので $E(X)=${trials}\times\frac14=${n}$、$V(X)=${trials}\times\frac14\times\frac34=${f(3*n,4)}$。`);
};
const uniform=(n:number,point=false)=>{
 const given=m`$X$ の確率密度は区間 $0\le x\le ${n}$ で高さ $\frac1{${n}}$、その外で $0$ です。`;
 if(point){
  const left=Math.max(1,Math.floor(n/3)),width=n===2?1:Math.ceil(n/3),right=left+width;
  const event=m`P(${left}\le X\le ${right})`;
  const area=f(width,n);
  return areaQuestion({kind:"point",end:n,left,right},calculation("continuous-point",[n,left,right],width/n,
   given+m`$${event}$ と $P(X=${left})$ を求めなさい。`,
   m`順に $${area}$、$0$ です。`,"二つの条件で、それぞれ横の幅はどれだけありますか。",
   m`区間の幅は $${right}-${left}=${width}$。高さは $\frac1{${n}}$ です。`),
   m`$${event}=${width}\times\frac1{${n}}=${area}$。$X=${left}$ の一点は幅が $0$ なので、$P(X=${left})=0$ です。`);
 }
 const left=n===6||n===8?1:0;
 const right=left===0?1:n/2, width=right-left;
 return checked("uniform",[n,left,right],width/n,
  given+m`$P(${left}\le X\le ${right})$ を求めなさい。`,
  m`$${f(width,n)}$。`,"確率を表す長方形の幅と高さを読み取ります。",
  m`幅は $${right}-${left}=${width}$。確率は面積なので $${width}\times\frac1{${n}}=${f(width,n)}$。`);
};
export function normalQuestion(n:number,tail=false):Q{
 // Keep integer endpoints but change the standardized distance even on a retry.
 const mu=50+n,sigma=4,z=[1.5,2,.5,1,.75,1.25,1.75,2.25][n-2],a=normalArea[z];
 const area=tail?{kind:"tail" as const,boundary:z}:{kind:"middle" as const,distance:z};
 const v=estimatedArea(area);
 const setup=m`標準偏差は $\sqrt{16}=4$。`+(tail?m`境界を標準化すると $\frac{${mu+sigma*z}-${mu}}4=${z}$ です。`:
  m`両端を標準化すると $\frac{${mu-sigma*z}-${mu}}4=-${z}$ と $\frac{${mu+sigma*z}-${mu}}4=${z}$ です。`);
 return areaQuestion(area,calculation(tail?"normal-tail":"normal-middle",[mu,sigma,z],v,
  m`$X$ は正規分布 $N(${mu},16)$ に従います。${tail?m`$P(X\ge${mu+sigma*z})$`:m`$P(${mu-sigma*z}\le X\le${mu+sigma*z})$`} を求めなさい。標準正規変数 $Z$ について $P(0\le Z\le${z})\approx${a}$ を使います。`,
  m`約 $${v}$。`,"括弧の二番目は分散です。平均からのずれを標準偏差で割ります。",setup),
  tail?m`右半分から $0$ と $${z}$ の間の面積を引きます。$P(Z\ge${z})\approx0.5-${a}=${v}$ です。`:
   m`左右の面積は等しいので、$P(-${z}\le Z\le${z})\approx2\times${a}=${v}$ です。`);
}
// Vary both endpoint distances. A change of mean alone disappears when
// standardizing and would leave every problem with exactly the same answer.
const intervals:Record<number,[number,number]>={
 2:[.5,1],3:[-2,-1],4:[1,1.5],5:[-1.5,-.5],
 6:[1.5,2],7:[-2.5,-1.5],8:[.5,2],9:[-2.5,-1],
};
function normalBetween(n:number){
 const mu=50+n,[lo,hi]=intervals[n];
 const near=lo<0?-hi:lo,far=lo<0?-lo:hi;
 const small=normalArea[near],large=normalArea[far];
 const region={kind:"between" as const,lo,hi},area=estimatedArea(region);
 return areaQuestion(region,calculation("normal-between",[mu,lo,hi],area,
  m`$X\sim N(${mu},16)$ の $P(${mu+4*lo}\le X\le${mu+4*hi})$ を求めなさい。標準正規変数 $Z$ について $P(0\le Z\le${near})\approx${small}$、$P(0\le Z\le${far})\approx${large}$ を使います。`,
  m`約 $${area}$。`,"標準化して、二つの端が平均のどちら側にあるかを確かめます。",
  m`$Z=\frac{X-${mu}}4$ に直すと $${lo}\le Z\le${hi}$。`+(lo<0?m`左右対称なので、負の側でも正の側の表を使えます。`:"")),
  m`${lo<0?m`$${lo}\le Z\le0$ の面積から $${hi}\le Z\le0$`:m`$0\le Z\le${far}$ の面積から $0\le Z\le${near}$`} の分を引きます。$${large}-${small}=${area}$（近似値）です。`);
}
export const distributionBanks=[
 B(chapter,"random-variable","確率変数と確率分布","起こる結果を数で表し、その値に確率を対応させます。",["硬貨の表の回数のように、結果によって値が変わる変数を確率変数といいます。",m`$P(X=x)$ は、変数 $X$ が値 $x$ を取る確率です。離散分布では各確率は非負、すべて足すと $1$ です。条件を満たす値が複数あれば、その確率を足します。`],"値の一覧と確率の一覧を、一対一で対応させます。",[
  {...S("point","一つの値の確率","値に対応する確率を読み取ります。",readings.map(r=>readValue(r))),
   example:{title:"値とカードを区別する",prompt:m`$1,2,2,3,4,4$ のカードから等確率で $1$ 枚引き、得点を $X$ とします。$P(X=2)$ を求めなさい。`,steps:[
     {title:"",text:m`カード $1$ 枚あたりの確率は $\frac16$。$2$ 点のカードは $2$ 枚あります。`,tex:m`P(X=2)=\frac16+\frac16=\frac13`},
   ]}},
  {...S("cumulative","範囲に入る確率","条件を満たす値を選んで足します。",readings.map(r=>readValue(r,true))),
   example:{title:"境目を含むと何枚？",prompt:m`$1,2,2,3,4,4$ のカードから等確率で $1$ 枚引き、得点を $X$ とします。$P(X<3)$ と $P(X\le3)$ を求めなさい。`,steps:[
     {title:"",text:m`$3$ 未満は $1,2,2$ の $3$ 枚。$3$ 以下なら、$3$ のカードが $1$ 枚加わります。`,drawing:{kind:"score-cards",task:{mode:"boundary"}}},
     {title:"",text:m`増えた確率は $P(X=3)=\frac16$ です。`,tex:m`P(X<3)=\frac36=\frac12,\quad P(X\le3)=\frac46=\frac23`},
   ]}}
 ],sec[0]),
 B(chapter,"expectation","確率変数の期待値","値を、起こりやすさで重み付けして平均します。",[m`$E(X)=\sum_x xP(X=x)$。値の単純平均ではなく、確率を掛けた和です。`,m`$E(X^2)=\sum_x x^2P(X=x)$。こちらは値を二乗してから平均します。$\{E(X)\}^2$ とは違う量です。期待値は一回の結果の予言ではありません。`],"何の期待値かを先に読み、値に行う操作を決めます。",[
  {...S("mean","値の期待値","それぞれの値と確率の積を足します。",nums.map(n=>expected(n))),
   example:{title:"出やすい得点を何枚にするか",prompt:m`得点 $X$ は $1,5,9$ で、確率は順に $\frac12,\frac14,\frac14$ です。期待値を求めなさい。`,steps:[
     {title:"",text:m`$1$ 点は $5$ 点や $9$ 点の $2$ 倍出やすいので、等確率の $4$ 枚のうち $2$ 枚が $1$ 点です。`,tex:m`E(X)=\frac{1+1+5+9}4=4`},
   ]}},
  {...S("square","二乗の期待値","値だけを二乗し、確率は二乗しません。",nums.map(n=>expected(n,true))),
   example:{title:"二乗するのは何か",prompt:m`得点 $X$ は $1,5,9$ で、確率は順に $\frac12,\frac14,\frac14$ です。$E(X^2)$ を求めなさい。`,steps:[
     {title:"",text:m`等確率の $4$ 枚は $1,1,5,9$。得点を二乗しても、枚数は変わりません。`,drawing:{kind:"score-cards",task:{mode:"square"}}},
     {title:"",text:m`二乗した値を平均します。先に平均した値の二乗 $\{E(X)\}^2=4^2=16$ とは異なります。`,tex:m`E(X^2)=\frac{1+1+25+81}4=27`},
   ]}}
 ],sec[1]),
 B(chapter,"variance","確率変数の分散と標準偏差","平均からのずれを二乗して、散らばりを測ります。",[m`平均を $\mu=E(X)$ とすると $V(X)=E((X-\mu)^2)$。展開すると $E(X^2)-2\mu E(X)+\mu^2=E(X^2)-\mu^2$ です。`,m`標準偏差は $\sqrt{V(X)}$。分散が元の単位の二乗なのに対し、標準偏差は元と同じ単位です。分散は非負なので、負になれば計算を見直します。`],"二乗の平均から平均の二乗を引きます。",[
  {...S("variance","分散を求める","確率に合わせてカードを並べ、平均からのずれの二乗を平均します。",nums.map(n=>variance(n))),
   example:{title:"負のずれも二乗する",prompt:m`得点 $X$ は $1,5,9$ で、確率は順に $\frac12,\frac14,\frac14$ です。分散を求めなさい。`,steps:[
     {title:"",text:m`等確率の $4$ 枚は $1,1,5,9$。平均は $4$ なので、ずれは $-3,-3,1,5$ です。`},
     {title:"",text:m`各カードのずれを二乗します。平均より低い得点も、散らばりに加わります。`,drawing:{kind:"score-cards",task:{mode:"spread"}}},
     {title:"",text:m`ずれの二乗の平均を取ります。二乗の平均から平均の二乗を引いても $27-4^2=11$ です。`,tex:m`V(X)=\frac{9+9+1+25}{4}=11`},
   ]}},
  {...S("sd","標準偏差を求める","分散の非負の平方根を取ります。",[...[5,2,3,4,6].map(n=>variance(n,true)),...[2,3,4].map(n=>variance(n,true,8))]),
   example:{title:"平均が同じ二組を比べる",prompt:m`等確率の $4$ 枚の得点が $1,1,7,7$ です。標準偏差を求め、平均 $4$ 点・分散 $11$ の組と散らばりを比べなさい。`,steps:[
     {title:"",text:m`平均は $4$ 点。どのカードも平均から $3$ 点離れているので、ずれの二乗はすべて $9$ です。`,tex:m`V(X)=\frac{9+9+9+9}4=9`},
     {title:"",text:m`分散の非負の平方根を取ります。平均は同じでも、こちらの標準偏差の方が小さくなります。`,tex:m`\sigma=\sqrt9=3<\sqrt{11}`},
   ]}}
 ],sec[1]),
 B(chapter,"random-transform","確率変数の一次変換","値の移動と倍率が、平均と散らばりにどう働くか考えます。",[m`$E(aX+b)=aE(X)+b$。一方 $V(aX+b)=a^2V(X)$ です。`,m`平均との差が $a$ 倍になるため、二乗する分散は $a^2$ 倍、標準偏差は $|a|$ 倍です。定数を足してもずれは変わりません。`],"平均、分散、標準偏差で、倍率の掛け方を区別します。",[
  {...S("mean","変換後の平均","平均にも同じ変換をします。",nums.map(n=>transform(n))),
   example:{title:"平均はどれだけ動くか",prompt:m`$X$ は $1,7$ を等確率で取ります。$Y=-3X+2$、$Z=-3X+9$ の期待値を求めなさい。`,steps:[
     {title:"",text:m`$E(X)=\frac{1+7}2=4$。どちらの期待値にも同じ $-3\times4$ が含まれます。`,tex:m`E(Y)=-3\times4+2=-10`},
     {title:"",text:m`$Z=Y+7$ なので、平均も $7$ だけ大きくなります。`,tex:m`E(Z)=-10+7=-3`},
   ]}},
  {...S("spread","変換後の散らばり","倍率を二乗し、最後に平方根を考えます。",nums.map(n=>transform(n,true))),
   example:{title:"散らばりは変わるか",prompt:m`$X$ は $1,7$ を等確率で取ります。$Y=-3X+2$、$Z=-3X+9$ の分散と標準偏差を求めなさい。`,steps:[
     {title:"",text:m`$X$ の平均は $4$ で、ずれは $\pm3$。$-3$ 倍すると向きが逆になり、ずれの長さは $9$ になります。`},
     {title:"",text:m`$Z=Y+7$。値と平均が一緒に右へ動くので、平均からの距離はどちらも $9$ です。`,drawing:{kind:"score-cards",task:{mode:"shift"}}},
     {title:"",text:m`どちらもずれの二乗は常に $81$。標準偏差はその非負の平方根です。`,tex:m`V(Y)=V(Z)=81,\quad\sigma_Y=\sigma_Z=9`},
   ]}}
 ],sec[1]),
 B(chapter,"independent-sum","確率変数の和と独立性","期待値を足せることと、分散を足せる条件を区別します。",[m`$E(X+Y)=E(X)+E(Y)$ は独立でなくても成立します。`,m`分散は $V(X+Y)=V(X)+V(Y)+2E((X-E(X))(Y-E(Y)))$。独立なら最後の期待値が$0$になり、分散を足せます。差の分散も独立なら $V(X-Y)=V(X)+V(Y)$ です。`],"別々の文字であるだけでは、独立とはいえません。",[
  {...S("sum","独立な和と差","独立性を確かめて分散を足します。",nums.map(n=>independent(n,n%2===0))),
   example:{title:"カードを戻して引く",prompt:m`$2$ と $8$ のカードが $1$ 枚ずつあります。毎回戻して等確率で独立に $2$ 回引きます。出た数を $X,Y$ とし、和の期待値と分散を求めなさい。`,steps:[
     {title:"",text:m`各回の平均は $5$、ずれは $\pm3$。分散は $9$ です。`,tex:m`E(X+Y)=5+5=10`},
     {title:"",text:m`独立なので分散も足せます。表の中の数は各組の和です。`,tex:m`V(X+Y)=9+9=18`,drawing:{kind:"score-cards",task:{mode:"replace"}}},
     {title:"",text:m`直接確かめると、四つの組は等確率です。和の平均 $10$ からのずれは $-6,0,0,6$ です。`,tex:m`\frac{36+0+0+36}4=18`},
   ]}},
  {...S("dependent","同じ変数を二回使う場合","元の変数の定数倍へ直します。",nums.map(dependent)),
   example:{title:"カードを戻さずに引く",prompt:m`$2$ と $8$ のカードが $1$ 枚ずつあります。等確率で $1$ 枚引き、残りを次に取ります。順に $X,Y$ とするとき、和の期待値と分散を求めなさい。`,steps:[
     {title:"",text:m`$X$ を決めると $Y=10-X$ に決まります。同じカードは続けて引けないので、残るのは二通りです。`,drawing:{kind:"score-cards",task:{mode:"draw"}}},
     {title:"",text:m`和は必ず $10$。平均との差がいつも $0$ なので、分散も $0$ です。`,tex:m`E(X+Y)=10,\quad V(X+Y)=0`},
     {title:"",text:m`各回の分散はどちらも $9$ ですが、二つのずれが打ち消し合うので、足した $18$ は和の分散になりません。`,tex:m`(X-5)+(Y-5)=0`},
   ]}}
 ],sec[1]),
 B(chapter,"binomial-distribution","二項分布","同じ条件の独立な試行で、成功の回数を数えます。",[m`各回の成功確率が一定の $p$、試行が独立、回数が $n$ のとき、成功回数は二項分布 $B(n,p)$ です。`,m`$P(X=k)={}_nC_kp^k(1-p)^{n-k}$（$0\le k\le n$）。成功の位置と、一つの並びの確率を掛けます。`,m`$E(X)=np,V(X)=np(1-p)$。非復元抽出では成功確率が変わり独立でもないため、一般には二項分布を使えません。`],"成功とは何かを決め、回数・独立性・一定確率を確かめます。",[
  {...S("exact","ちょうどの回数","成功の位置を選びます。",nums.map(n=>binomial(n))),
   example:{title:"赤が出る位置を選ぶ",prompt:m`赤玉 $2$ 個、白玉 $1$ 個から毎回戻して等確率で独立に $4$ 回引きます。赤が $2$ 回出る確率を求めなさい。`,steps:[
     {title:"",text:"赤が出る $2$ か所を選べば、残りは白です。並びは ${}_4 C_2=6$ 通りあります。",drawing:{kind:"distribution-cases",task:{mode:"positions"}}},
     {title:"",text:m`どの並びも赤が $2$ 回、白が $2$ 回。各並びの確率は同じです。`,tex:m`\left(\frac23\right)^2\left(\frac13\right)^2=\frac4{81}`},
     {title:"",text:m`異なる並びが同時に出ることはないので、六つの確率を足します。`,tex:m`6\times\frac4{81}=\frac8{27}`},
   ]}},
  {...S("tail","少なくとも一回","$0$回の余事象にします。",nums.map(n=>binomial(n,true))),
   example:{title:"一通りの余事象を使う",prompt:m`赤玉 $2$ 個、白玉 $1$ 個から毎回戻して等確率で独立に $4$ 回引きます。赤の回数 $X$ が $1$ 以上になる確率を求めなさい。`,steps:[
     {title:"",text:m`赤が $1$ 回以上出る場合をすべて数えるより、赤が $0$ 回の方が簡単です。白だけを $4$ 回引く一通りです。`,tex:m`P(X=0)=\left(\frac13\right)^4=\frac1{81}`},
     {title:"",text:m`赤の回数は $0$ 回か $1$ 回以上なので、求める確率は残りの分です。`,tex:m`P(X\ge1)=1-\frac1{81}=\frac{80}{81}`},
   ]}},
  {...S("moments","回数の平均と分散","独立な$0$・一の変数の和として考えます。",nums.map(binomialMoment)),
   example:{title:"一回分から回数の分散へ",prompt:m`公平なさいころを独立に $12$ 回投げます。$6$ が出る回数 $X$ の期待値と分散を求めなさい。`,steps:[
     {title:"",text:m`一回の試行で $6$ が出る確率は $\frac16$。出れば $1$、出なければ $0$ として、その和 $X$ は二項分布 $B(12,\frac16)$ に従います。`},
     {title:"",text:m`一回分の平均は $\frac16$、分散は $\frac16\cdot\frac56$。独立なので、どちらも $12$ 回分を足します。`,tex:m`E(X)=12\cdot\frac16=2,\quad V(X)=12\cdot\frac16\cdot\frac56=\frac53`},
   ]}}
 ],sec[2]),
 B(chapter,"continuous-distribution","連続分布と確率密度","確率を表すのは、曲線の高さではなく面積です。",[m`連続分布では区間の確率を、その区間と密度曲線で囲まれた面積で表します。密度は非負、全体の面積は $1$ です。`,m`一点だけの確率は $0$ です。そのため端を含むかどうかで区間確率は変わりません。ここでは長方形の面積で計算できる一様分布から始めます。`],"高さと面積を混同しないよう、区間の幅を確かめます。",[
  {...S("interval","区間の確率","幅と高さを掛けます。",nums.map(n=>uniform(n))),
   example:{title:"面積のある区間を選ぶ",prompt:m`$X$ の確率密度は $0\le x\le6$ で $\frac16$、その外で $0$ です。$P(4\le X\le9)$ を求めなさい。`,steps:[
     {title:"",text:m`$4$ から $9$ のうち、$6$ を超える部分は高さが $0$。面積があるのは $4$ から $6$ です。`,drawing:{kind:"distribution-cases",task:{mode:"support"}}},
     {title:"",text:m`幅 $6-4=2$ に、密度 $\frac16$ を掛けます。`,tex:m`P(4\le X\le9)=2\times\frac16=\frac13`},
   ]}},
  {...S("point","区間と一点の確率","密度を面積に直すときは、区間の幅を使います。",nums.map(n=>uniform(n,true))),
   example:{title:"端の一点を含めると",prompt:m`$X$ の確率密度は $0\le x\le10$ で $\frac1{10}$、その外で $0$ です。$P(3\le X\le7)$ と $P(3<X\le7)$ を求めなさい。`,steps:[
     {title:"",text:m`区間全体の幅は $4$。右端を $3$ まで戻すと幅は $0$ なので $P(X=3)=0$ です。`,drawing:{kind:"probability",task:{kind:"point",end:10,left:3,right:7}}},
     {title:"",text:m`二つの範囲の違いは $3$ の一点だけです。どちらも幅 $4$、高さ $\frac1{10}$ の面積です。`,tex:m`P(3\le X\le7)=P(3<X\le7)=\frac25`},
   ]}}
 ],sec[2]),
 B(chapter,"normal-distribution","正規分布と標準化","平均からのずれを、標準偏差何個分かで表します。",[m`正規分布 $N(\mu,\sigma^2)$ は平均 $\mu$ を中心に左右対称です。第二の数は分散で、標準偏差は $\sigma>0$ です。`,m`$Z=\frac{X-\mu}{\sigma}$ とすると標準正規分布 $N(0,1)$ になります。確率は面積の表から読みます。左右の半分はそれぞれ $\frac12$ です。`],"境界も同じ式で標準化してから、求める面積を決めます。",[
  {...S("middle","中央の区間確率","標準化して対称な二つの面積を足します。",nums.map(n=>normalQuestion(n))),
   example:{title:"平均を挟む区間",prompt:m`$X\sim N(40,100)$。$P(28\le X\le52)$ を求めなさい。標準正規分布の表より $P(0\le Z\le1.2)\approx0.3849$。`,steps:[
     {title:"",text:m`標準偏差は $\sqrt{100}=10$。$Z=\frac{X-40}{10}$ に直すと、両端は $-1.2$ と $1.2$ です。`,drawing:{kind:"probability",task:{kind:"middle",distance:1.2}}},
     {title:"",text:m`平均までの距離が等しいので、右側の面積を $2$ 倍します。`,tex:m`P(28\le X\le52)\approx 2\times0.3849=0.7698`},
   ]}},
  {...S("tail","片側の確率","半分の面積から表の値を引きます。",nums.map(n=>normalQuestion(n,true))),
   example:{title:"境目は平均のどちら側？",prompt:m`$X\sim N(40,100)$。$P(X\ge28)$ を求めなさい。標準正規分布の表より $P(0\le Z\le1.2)\approx0.3849$。`,steps:[
     {title:"",text:m`標準偏差は $10$。境目を標準化すると $\frac{28-40}{10}=-1.2$ で、平均の左です。`,drawing:{kind:"probability",task:{kind:"tail",boundary:-1.2}}},
     {title:"",text:m`右半分に $-1.2$ から $0$ までを足します。左右対称なので、この面積も約 $0.3849$ です。`,tex:m`P(X\ge28)\approx0.5+0.3849=0.8849`},
   ]}}
 ],sec[2])
];
const normalBank=distributionBanks.find(b=>b.lesson.slug==="mb-normal-distribution")!;
distributionBanks[distributionBanks.indexOf(normalBank)]=B(chapter,"normal-distribution",normalBank.lesson.title,normalBank.lesson.description,[...normalBank.lesson.introduction,m`両端が同じ側にある区間は、中央から測った大きな面積から小さな面積を引きます。負の側は左右対称を使って正の側へ移せます。`],normalBank.lesson.rule,[...normalBank.skills,
  {...S("between","同じ側にある区間","中央からの面積の差を取ります。",nums.map(normalBetween)),
   example:{title:"平均の左にある区間",prompt:m`$X\sim N(40,100)$。$P(28\le X\le32)$ を求めなさい。標準正規分布の表より $P(0\le Z\le1.2)\approx0.3849$、$P(0\le Z\le0.8)\approx0.2881$。`,steps:[
     {title:"",text:m`$Z=\frac{X-40}{10}$ に直すと $-1.2\le Z\le-0.8$。両端とも平均の左です。`,drawing:{kind:"probability",task:{kind:"between",lo:-1.2,hi:-.8}}},
     {title:"",text:m`平均までの面積を比べ、広い方から狭い方を引きます。左右対称なので、正の側の表を使えます。`,tex:m`P(28\le X\le32)\approx0.3849-0.2881=0.0968`},
   ]}}
 ],sec[2]);
distributionBanks.push(B(chapter,"distribution-conditions","分布を選ぶ条件","計算の前に、使う分布の条件を確認します。",["二項分布には、固定した試行回数・一定の成功確率・独立性が必要です。計算式へ数を入れる前に三つを確かめます。","調べたい集団を母集団、そこから取り出した値の平均を標本平均といいます。標本平均を正規分布で扱うときは、母集団の分布、抽出方法、標本の大きさを確認します。"],"条件が足りないときは、適用できると決めつけません。",[
  {...S("binomial","二項分布を使えるか","何を数え、どんな試行をしているか確認します。",binomialConditions),
   example:{title:"正解数は二項分布に従う？",prompt:m`前半 $5$ 問は四択、後半 $5$ 問は二択で、正解は各問一つです。毎問独立に等確率で答えると、全体の正解数に二項分布を使えますか。`,steps:[
     {title:"",text:m`使えません。試行回数は一定で独立ですが、正解の確率が前半 $\frac14$、後半 $\frac12$ と変わります。`},
   ]}},
  {...S("normal","正規分布を使えるか","回数なら成功・失敗の期待回数を調べます。標本平均は、母集団から抽出した値の平均です。母集団の分布と抽出方法、個数を確かめます。",normalConditions),
   example:{title:"同じ回数でも形は変わる",prompt:m`二項分布 $B(40,p)$ で、$p=0.5$ と $p=0.95$ のどちらが正規近似に適しますか。`,steps:[
     {title:"",text:m`$p=0.5$ なら成功も失敗も平均 $20$ 回で左右対称です。$0.95$ では失敗が平均 $2$ 回で右端に偏るため、$0.5$ の方が適します。`,drawing:{kind:"distribution-cases",task:{mode:"shape"}}},
   ]}}
 ],sec[2]));
addRepairExample(distributionBanks,"mb-independent-sum","sum",independent(2,true));
addRepairExample(distributionBanks,"mb-normal-distribution","between",normalBetween(7));
addRepairExample(distributionBanks,"mb-distribution-conditions","binomial",binomialConditions[1]);
addRepairExample(distributionBanks,"mb-distribution-conditions","binomial",binomialConditions[3]);
addRepairExample(distributionBanks,"mb-distribution-conditions","binomial",binomialConditions[4]);
addRepairExample(distributionBanks,"mb-distribution-conditions","normal",normalConditions[1]);
addRepairExample(distributionBanks,"mb-distribution-conditions","normal",normalConditions[5]);
addRepairExample(distributionBanks,"mb-distribution-conditions","normal",normalConditions[6]);
export const distributionChapter=finish(chapter,"distributions",distributionBanks,sec,{
 "mb-random-variable-point":{
  prompt:m`$-3,-2,-1,0,1,2$ のカードから等確率で $1$ 枚引きます。書かれた数の絶対値を $X$ とするとき、$P(X=2)$ を求めなさい。`,
  hint:"絶対値が同じになるカードをすべて探します。",
  answer:m`絶対値が $2$ なのは $-2$ と $2$ の $2$ 枚です。全 $6$ 枚は等確率なので $P(X=2)=\frac26=\frac13$。`,
  review:{
   prompt:m`$-2,-1,1,2,4$ のカードから等確率で $1$ 枚引きます。書かれた数の二乗を $X$ とするとき、$P(X=4)$ を求めなさい。`,
   hint:"カードに書かれた数と、二乗した後の値を分けます。",
   answer:m`二乗して $4$ になるのは $-2$ と $2$ の $2$ 枚です。$4$ のカードは二乗すると $16$ なので、$P(X=4)=\frac25$。`
  }
 },
 "mb-expectation-mean":{
  prompt:m`$1$ 回 $100$ 円のくじで、賞金は $0$ 円か $300$ 円、確率は順に $\frac23,\frac13$ です。賞金から代金を引いた損益 $X$ の期待値を求めなさい。`,
  hint:"どちらの結果でも代金を支払います。手元の金額がどう変わるかを先に書きます。",
  answer:m`損益は $-100$ 円か $200$ 円です。確率を掛けて足すと $E(X)=(-100)\times\frac23+200\times\frac13=0$ 円です。`,
  review:{
   prompt:m`$1$ 回 $150$ 円のくじで、賞金は $0$ 円か $500$ 円、確率は順に $\frac45,\frac15$ です。賞金から代金を引いた損益 $X$ の期待値を求めなさい。`,
   hint:"賞金を受け取れなかった場合の損益はいくらですか。",
   answer:m`損益は $-150$ 円か $350$ 円です。確率を掛けて足すと $E(X)=(-150)\times\frac45+350\times\frac15=-50$ 円です。`
  }
 },
 "mb-binomial-distribution-exact":{
  prompt:m`毎回の成功確率が $\frac13$ の試行を独立に $3$ 回行います。ちょうど $1$ 回成功する確率を求めなさい。`,
  hint:"成功する位置の選び方と、一つの並びが起こる確率を分けます。",
  answer:m`成功する位置は $3$ 通り。失敗の確率は $\frac23$ なので、求める確率は $3\times\frac13\times(\frac23)^2=\frac49$ です。`,
  review:{
   prompt:m`毎回の成功確率が $\frac14$ の試行を独立に $3$ 回行います。ちょうど $2$ 回成功する確率を求めなさい。`,
   hint:"失敗する位置を決めると、成功する位置も決まります。",
   answer:m`失敗する位置は $3$ 通り。一つの並びには成功が $2$ 回、失敗が $1$ 回あるので、$3\times(\frac14)^2\times\frac34=\frac9{64}$ です。`
  }
 },
 "mb-random-variable-cumulative":{
  prompt:dist(2)+m`$P(0<X\le2)$ を求めなさい。`,
  hint:"両端の不等号を一つずつ読みます。",
  answer:m`$0$ は含まず、$2$ は含みます。条件に合うのは $2$ だけなので、$P(0<X\le2)=P(X=2)=\frac12$。`,
  review:{
   prompt:dist(3)+m`$P(0\le X<6)$ を求めなさい。`,
   hint:"両端のうち、等号があるのはどちらですか。",
   answer:m`$0$ と $3$ は含み、$6$ は含まないので、$P(0\le X<6)=\frac14+\frac12=\frac34$。`
  }
 },
},{
 "mb-distribution-conditions-binomial":[1,2,3,4,5,6,7],
 "mb-distribution-conditions-normal":[1,2,3,4,5,6,7]
});
