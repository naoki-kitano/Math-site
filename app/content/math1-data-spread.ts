import {math1DataReadingContext} from "./math1-data-reading-context";
import {m,w,skill,dataTopic,addDataCases,appendData,regroupData,frac,list,records,staged,sum,mean,variance} from "./math1-data-authoring";
import {answered,type Worked} from "./math1-topic";

function deviation(xs:number[]):Worked{
 const n=xs.length,s=sum(xs),av=frac(s,n),ds=xs.map(x=>frac(n*x-s,n));
 return w(m`データ $${list(xs)}$ の平均と、もとの順序での偏差を求め、偏差の和を確かめなさい。`,m`平均は $${av}$、偏差は $${ds.join(",")}$、その和は $0$。`,"偏差は「値から平均を引く」です。",m`平均は $\frac{${s}}{${n}}=${av}$。各値からこの平均を引いた偏差は $${ds.join(",")}$。平均より下は負、上は正になり、和は $0$ です。`);
}
export const deviationData=[2,4,4,6];
const deviations=skill("deviation","平均からのずれ",m`偏差は $x_i-\bar x$。値の合計は $n\bar x$。各値から平均を引いて全部足すと、平均も $n$ 個分引くので、$n\bar x-n\bar x=0$ です。偏差をそのまま足しても散らばりは測れません。`,deviation(deviationData),[[1,2,3],[2,2,5],[0,2,4,6],[1,2,4,5],[-4,-1,2,3],[1,2,3,4]].map(deviation));
function varianceFromData(xs:number[]):Worked{
 const n=xs.length,s=sum(xs),av=frac(s,n),numer=sum(xs.map(x=>(n*x-s)**2)),v=frac(numer,n*n*n);
 const dev=xs.map(x=>frac(n*x-s,n));
 const quotient=m`\frac{${frac(numer,n*n)}}{${n}}`,squareTerms=dev.map(d=>m`$(${d})^2$`).join('、');
 const steps=[
  {title:'平均からの偏差',text:m`平均は $${av}$。各値から平均を引いた偏差は ${dev.map(d=>`$${d}$`).join('、')} です。`},
  {title:'偏差を二乗する',text:m`符号の違うずれも正の量として数えるため、偏差を二乗します。${squareTerms} の合計は $${frac(numer,n*n)}$。`},
  {title:'二乗した値の平均',text:m`分散はこの $${n}$ 個の二乗の平均なので、$s^2=${quotient}${quotient===v?'':`=${v}`}$ です。`}
 ];
 return staged(w(m`${records(xs)} の分散を、偏差の二乗の平均として求めなさい。`,m`分散は $${v}$。`,"平均との差を二乗し、記録の個数で割ります。",steps.map(s=>s.text).join('\n')),steps);
}
const variances=skill("deviation-variance","二乗してから平均する",m`分散 $s^2$ は偏差を一つずつ二乗して合計し、データの個数 $n$ で割った値です。負のずれも二乗で正になり、平均から離れた値ほど大きく数えられます。`,varianceFromData(deviationData),[[1,3,5],[2,2,5],[1,2,3,4],[0,2,4,6],[-2,0,2],[1,3,7,9]].map(varianceFromData));
const exampleReadings=[5,3,8,4];
deviations.example={title:"平均との差を向きも含めて読む",prompt:m`記録 ${records(exampleReadings)} の平均を求め、もとの順に偏差を並べなさい。偏差の和も確かめなさい。`,steps:[
  {title:"",text:m`平均は $\bar x=20\div4=5$。各記録から $5$ を引くので、平均より左は負、右は正です。`,tex:m`0,\ \textcolor{#936114}{-2},\ \textcolor{#176c82}{+3},\ \textcolor{#936114}{-1}`,drawing:{kind:"deviation-shapes",task:{mode:"offsets",values:exampleReadings}}},
  {title:"",text:m`平均より少ない分と多い分が打ち消し合います。`,tex:m`0-2+3-1=0`},
]};
variances.example={title:"偏差の二乗を面積として見る",prompt:m`記録 ${records(exampleReadings)} の分散 $s^2$ を、偏差の二乗の平均として求めなさい。`,steps:[
  {title:"",text:m`平均は $5$。偏差の絶対値を一辺にすると、偏差が $-2$ でも面積は $4$ になります。`,drawing:{kind:"deviation-shapes",task:{mode:"squares",values:exampleReadings}}},
  {title:"",text:m`面積が $0$ の記録も一つに数え、四つの面積の合計を $4$ で割ります。`,tex:m`s^2=\frac{0+4+9+1}{4}=\frac72`},
]};
export const dataVariance=dataTopic("m1-data-variance","偏差と分散","正負のずれが打ち消し合わないように、平均からの距離をどう集めよう？",["同じ平均でも、一か所に集まるデータと広く散らばるデータがあります。平均からどれだけ離れているかを、一つずつ見ます。",m`$n$ 個の記録を $x_1,x_2,\ldots,x_n$ と書きます。$x_i$ は $i$ 番目の値、$\bar x$ は全体の平均です。添字は何番目の記録かを表します。`],m`偏差を二乗し、その平均を取って散らばりを表します。分散は必ず $0$ 以上です。`,[deviations,variances]);

function radical(n:number):string{if(n===0)return "0";let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return n===k*k?String(k):m`${k===1?"":k}\sqrt{${n/(k*k)}}`;}
function sd(v:number,unit:string):Worked{const root=m`\sqrt{${v}}`,result=radical(v);return w(m`${unit}単位のデータの分散が $${v}$ です。標準偏差とその単位を求めなさい。`,m`標準偏差は $${result}$ ${unit}。`,"分散の非負の平方根を取ります。単位はもとの量に戻ります。",m`標準偏差は分散の非負の平方根なので、$s=${root}${root===result?'':`=${result}`}$。分散の単位は${unit}の二乗、標準偏差は${unit}です。`);}
const standard=skill("standard-deviation","もとの単位に戻す",m`標準偏差は分散の非負の平方根 $s=\sqrt{s^2}$。たとえば分なら、分散は分の二乗、標準偏差は分で表します。`,sd(4,"分"),[sd(9,"分"),sd(2,"センチメートル"),sd(0,"秒"),sd(8,"分"),sd(16,"秒"),sd(5,"センチメートル")]);
function sdCompare(a:number,b:number,av:number):Worked{return w(m`同じ単位の二群の平均はどちらも $${av}$。標準偏差は $A$ が $${a}$、$B$ が $${b}$ です。平均のまわりの散らばりを比較しなさい。`,a===b?"標準偏差で測った散らばりは同じです。":m`標準偏差で測った散らばりは $${a>b?"A":"B"}$ の方が大きい。`,"標準偏差は、偏差の二乗の平均の非負の平方根です。",a===b?m`両群とも分散は $${a}^2=${a*a}$ なので、この指標で測る散らばりは同じです。個々の値まで一致するとは限りません。`:m`分散は $A$ が $${a*a}$、$B$ が $${b*b}$。平均からのずれの二乗が平均として大きいのは $${a>b?'A':'B'}$ なので、標準偏差で測る散らばりもこちらが大きいです。`);}
const compareSD=skill("compare-sd","平均と散らばりを分けて読む","同じ種類・単位の量を比べます。平均が同じでも、標準偏差が同じとは限りません。",sdCompare(1,3,5),[sdCompare(2,4,10),sdCompare(5,2,20),sdCompare(0,2,3),sdCompare(3,3,12),sdCompare(4,1,6),sdCompare(2,2,8)]);
const zeroSpread=skill("zero-spread","散らばりがないということ",m`分散は非負の二乗の平均なので、分散が $0$ になるのは全ての偏差が $0$ のとき。全ての値が平均と等しいことを意味します。`,w(m`平均 $5$、分散 $0$ のデータについて、各値は何ですか。`,m`全て $5$ です。`,"二乗の和が$0$になるには、それぞれの二乗が$0$である必要があります。",m`各 $(x_i-5)^2$ は非負。その平均が $0$ なら全て $0$ なので、全て $x_i=5$。`),[
 w(m`平均 $3$、標準偏差 $0$。全ての値は何ですか。`,m`全て $3$。`,"標準偏差を二乗すると分散です。",m`分散も $0$ なので全ての偏差が $0$。全ての値が平均 $3$ と一致します。`),
 w(m`$4,4,4,4$ の標準偏差を求め、理由を述べなさい。`,m`$0$。全て平均と等しいためです。`,"平均からのずれを考えます。",m`平均は $4$。全ての偏差が $0$ なので分散も標準偏差も $0$。`),
 w(m`標準偏差が $0$ なら、元の値も全て $0$ ですか。`,"そうとは限りません。全て同じ値であればよく、その値は平均です。","全て$0$ でない同じ値の例を考えます。",m`$2,2,2$ の平均は $2$ で、偏差は全て $0$。標準偏差は $0$ ですが元の値は $2$ なので、元の値が全て $0$ とは限りません。`),
 w(m`$-1,-1,-1$ の分散と標準偏差を求めなさい。`,m`どちらも $0$。`,"元の値の符号でなく、平均からのずれを見ます。",m`平均は $-1$。偏差は全て $0$ なので、分散もその非負の平方根も $0$。`),
 w(m`平均 $8$、分散 $0$。各値を答えなさい。`,m`全て $8$。`,"二乗した偏差は負にならないことを使います。",m`非負の二乗の平均が $0$ なので各偏差が $0$。各値は平均 $8$ と同じです。`),
 w(m`$7,7,7,7,7$ の標準偏差と、その意味を答えなさい。`,m`$0$。平均のまわりに散らばっていません。`,"全て同じ値のときの偏差を考えます。",m`平均は $7$ で偏差は全て $0$。分散は $0$、標準偏差も $0$ です。`)
]);
standard.example={title:"元の単位に戻す",prompt:m`分単位で測った時間の分散が $12$ です。標準偏差とその単位を答えなさい。`,steps:[
  {title:"",text:m`分散は偏差を二乗して求めるので、単位も分の二乗です。非負の平方根を取ると、単位は分に戻ります。`,tex:m`s=\sqrt{12}=2\sqrt3\ \text{分}`},
]};
compareSD.example={title:"平均からどれだけ離れているか",prompt:m`同じテストで、$A$ 組の得点は $4,4,6,6$、$B$ 組は $2,2,8,8$ です。標準偏差で散らばりを比べなさい。`,steps:[
  {title:"",text:m`平均はともに $5$ 点です。平均からの距離は、$A$ 組は全員 $1$ 点、$B$ 組は全員 $3$ 点です。`,drawing:{kind:"deviation-shapes",task:{mode:"scatter"}}},
  {title:"",text:m`偏差の二乗の平均は $A$ 組が $1$、$B$ 組が $9$。標準偏差は $B$ 組の方が大きく、より散らばっています。`,tex:m`s_A=\sqrt1=1,\qquad s_B=\sqrt9=3`},
]};
zeroSpread.example={title:"分散が0なら",prompt:m`平均が $5$、分散が $0$ のとき、各記録の値は何ですか。理由も答えなさい。`,steps:[
  {title:"",text:m`偏差の二乗はどれも $0$ 以上です。一つでも正なら平均も正になるので、すべて $0$ です。`,tex:m`(x_i-5)^2=0\ \Longrightarrow\ x_i=5`},
]};
export const dataSD=dataTopic("m1-standard-deviation","標準偏差","分散から、元のデータと同じ単位で散らばりを表そう。",["時間を分で測ると、分散の単位は分の二乗です。分散が $25$ なら、標準偏差は $\\sqrt{25}=5$ 分。平方根をとると元の単位に戻ります。"],"標準偏差は分散の非負の平方根。比較では量の種類と単位をそろえます。",[standard,compareSD,zeroSpread]);

function secondMoment(xs:number[]):Worked{
 const n=xs.length,s=sum(xs),ss=sum(xs.map(x=>x*x)),ans=frac(n*ss-s*s,n*n);
 const steps=[
  {title:'二乗してから平均',text:m`各値を二乗すると ${records(xs.map(x=>x*x))}。合計 $${ss}$ を $${n}$ 個で割り、二乗の平均は $${frac(ss,n)}$ です。`},
  {title:'平均してから二乗',text:m`元の値の平均は $${frac(s,n)}$。その二乗は $\left(${frac(s,n)}\right)^2=${frac(s*s,n*n)}$ です。`},
  {title:'二つの量の差',text:m`分散は二乗の平均から平均の二乗を引いた値なので、$s^2=${frac(ss,n)}-${frac(s*s,n*n)}=${ans}$。`}
 ];
 return staged(w(m`${records(xs)} の分散を「二乗の平均から平均の二乗を引く」方法で求めなさい。`,m`分散は $${ans}$。`,"平均と、各値を二乗したものの平均を別々に求めます。",steps.map(s=>s.text).join('\n')),steps);
}
const moments=skill("variance-moments","二乗の平均を使う",m`$(x_i-\bar x)^2=x_i^2-2\bar x x_i+\bar x^2$ と展開し、全ての記録について平均します。$x_i$ の平均は $\bar x$ なので、後ろの二項の平均は $-2\bar x\cdot\bar x+\bar x^2=-(\bar x)^2$。したがって分散は「二乗の平均から平均の二乗を引く」と求まります。`,secondMoment([1,2,4,5]),[[0,1,2,3],[1,1,3,3],[2,3,5],[0,0,3,5],[-2,0,2,4],[2,4,4,6]].map(secondMoment));
function shifted(xs:number[],base:number):Worked{
 const ys=xs.map(x=>x-base),av=mean(xs),v=variance(xs);
 if(!Number.isInteger(av)||!Number.isInteger(v))throw new Error("Use simple shift data");
 return w(m`$${list(xs)}$ の分散を求めなさい。各値から $${base}$ を引いて計算を簡単にし、分散が変わらない理由も説明しなさい。`,m`分散は $${v}$。平均も同じだけ移動するので、偏差が変わりません。`,"値から基準を引いた小さな数を作り、その平均からのずれを調べます。",m`新しい値は $${list(ys)}$、平均は $${mean(ys)}$。元の平均 $${av}$ とも $${base}$ の差です。$(x_i-${base})-(\bar x-${base})=x_i-\bar x$ なので偏差は不変。元の分散も、新しい値で計算した $${frac(sum(ys.map(x=>x*x)),ys.length)}-(${mean(ys)})^2=${v}$ です。`);
}
const convenient=skill("variance-shift-method","近い基準からの差で計算する","各値から、データに近い基準の数を引くと、小さな数で計算できる場合があります。偏差が変わらないので分散も変わりません。",shifted([98,100,100,102],100),[
 shifted([20,20,22,22],20),shifted([47,49,51,53],50),shifted([101,101,105,105],100),
 shifted([196,200,200,204],200),shifted([27,29,33,35],30),shifted([76,76,82,82],80)]);
const centeredReadings=[97,101,103,107];
moments.example={title:"二乗と平均の順序を比べる",prompt:m`記録 ${records(exampleReadings)} の分散を、二乗の平均を使って求めなさい。`,steps:[
  {title:"",text:m`各値を二乗してから平均するので、足すのは $5^2,3^2,8^2,4^2$ です。`,tex:m`\textcolor{#176c82}{\overline{x^2}}=\frac{25+9+64+16}{4}=\textcolor{#176c82}{28.5}`},
  {title:"",text:m`平均の二乗は、先に四つの記録を平均してから二乗します。`,tex:m`\textcolor{#936114}{(\bar x)^2}=\left(\frac{20}{4}\right)^2=\textcolor{#936114}{25}`},
  {title:"",text:m`二乗の平均から平均の二乗を引くと、偏差から求めた分散と一致します。`,tex:m`s^2=\textcolor{#176c82}{28.5}-\textcolor{#936114}{25}=3.5=\frac72`,drawing:{kind:"data-changes",task:{mode:"order",values:exampleReadings}}},
]};
convenient.example={title:"大きな値から同じ数を引く",prompt:m`記録 ${records(centeredReadings)} の分散を、各値から $100$ を引いて求めなさい。分散が変わらない理由も答えなさい。`,steps:[
  {title:"",text:m`各値から $100$ を引くと $-3,1,3,7$。平均も $102$ から $2$ に移るので、平均との差は同じです。`,drawing:{kind:"data-changes",task:{mode:"translate",values:centeredReadings}}},
  {title:"",text:m`偏差が変わらないので分散も同じです。小さな値の二乗の平均は $17$。移した後の平均 $2$ の二乗を引きます。`,tex:m`s^2=\frac{9+1+9+49}{4}-2^2=13`},
]};
export const varianceMethods=dataTopic("m1-variance-calculation","分散の計算方法","一つずつ二乗した平均と、平均を二乗した値を比べよう。",["偏差の二乗を一つずつ出す方法と、二乗の平均を使う方法は、同じ量を計算しています。数値を見て計算しやすい方を選びます。"],m`$s^2=\overline{x^2}-(\bar x)^2$。$\overline{x^2}$ と $(\bar x)^2$ は別の量です。`,[moments,convenient]);

export function affineTex(a:number,b:number){return a===0?String(b):(a===1?"x":a===-1?"-x":`${a}x`)+(b===0?"":b<0?String(b):"+"+b);}
function transformedMean(av:number,a:number,b:number):Worked{return w(m`元のデータの平均は $${av}$。全ての値を $y=${affineTex(a,b)}$ に変えます。新しい平均を求めなさい。`,m`$${a*av+b}$。`,"各値を足すとき、倍率と加えた定数がどうまとまるかを考えます。",m`新しい平均は $\bar y=${a}\bar x${b<0?b:"+"+b}=${a}\cdot${av}${b<0?b:"+"+b}=${a*av+b}$。同じ変換を全ての値に行っているので、平均にも同じ変換を適用できます。`);}
const transformedCenters=skill("transformed-mean","平均にも同じ変換を行う",m`$y_i=ax_i+b$ を全て足すと、元の合計の $a$ 倍に $nb$ を足した値になります。これを $n$ で割ると $\bar y=a\bar x+b$。足す定数も平均に残ります。`,transformedMean(5,2,3),[transformedMean(4,1,5),transformedMean(3,2,0),transformedMean(6,-1,10),transformedMean(5,0,7),transformedMean(8,-2,20),transformedMean(7,3,-2)]);
const scaledReadings=[2,4,6,8];
transformedCenters.example={title:"平均も同じように動く",prompt:m`記録 ${records(scaledReadings)} の平均は $5$ です。各値を $y=2x+3$ に変えると、平均はいくつですか。`,steps:[
  {title:"",text:m`全ての記録を $2$ 倍すると、合計も $2$ 倍。個数は同じなので、平均も $5$ から $10$ になります。`},
  {title:"",text:m`一つずつ $3$ を足すと、合計は $3$ の四つ分増えます。四つで割ると平均の増加は $3$ です。`,tex:m`\bar y=2\bar x+3=2\cdot5+3=13`,drawing:{kind:"data-changes",task:{mode:"mean",values:scaledReadings}}},
]};
export const transformCases=[{sd:2,a:1,b:5},{sd:3,a:2,b:0},{sd:2,a:-1,b:10},{sd:4,a:0,b:7},{sd:3,a:-2,b:20},{sd:2,a:3,b:-2}];
function transformedSpread(s:number,a:number,b:number):Worked{return w(m`元の標準偏差は $${s}$。全ての値を $y=${affineTex(a,b)}$ に変えます。新しい分散と標準偏差を求めなさい。`,m`分散は $${a*a*s*s}$、標準偏差は $${Math.abs(a)*s}$。`,"加える定数は偏差から消えます。倍率は二乗と絶対値で使い分けます。",m`$y_i-\bar y=${a}(x_i-\bar x)$。変換後の分散は $(${a})^2\cdot${s*s}=${a*a*s*s}$、その非負の平方根である標準偏差は $|${a}|\cdot${s}=${Math.abs(a)*s}$。${a===0?"全ての値が同じ定数になるので、散らばりは$0$です。":a<0?m`向きは反転しても、平均からの距離は $${Math.abs(a)}$ 倍です。`:"定数を加えても平均からの距離は変わりません。"}`);}
const transformedSpreads=skill("transformed-spread","偏差の変化から散らばりへ",m`$y_i-\bar y=a(x_i-\bar x)$ だから分散は $a^2$ 倍、標準偏差は $|a|$ 倍。加えた定数 $b$ は偏差から消えます。`,transformedSpread(2,-3,8),transformCases.map(c=>transformedSpread(c.sd,c.a,c.b)));
transformedSpreads.example={title:"偏差の向きと長さを分ける",prompt:m`標準偏差が $2$ の記録を全て $y=-3x+8$ に変えます。新しい分散と標準偏差を求めなさい。`,steps:[
  {title:"",text:m`各値と平均に同じ $8$ を足すので、差には残りません。例えば偏差が $+1$ なら $-3$ になり、向きが反転します。`,tex:m`y_i-\bar y=-3(x_i-\bar x)`,drawing:{kind:"data-changes",task:{mode:"reverse"}}},
  {title:"",text:m`偏差を二乗すると倍率は $(-3)^2=9$。分散は $9$ 倍、標準偏差はその平方根の $3$ 倍です。`,tex:m`s_y^2=9\cdot2^2=36,\qquad s_y=6`},
]};
export const dataTransform=dataTopic("m1-data-transformation","データの変換","すべての値を同じだけずらすと、平均との差はどうなるだろう？",["値の目盛りや基準を変えたとき、平均と散らばりは違う変化をします。変換後の値を一つずつ計算し直す代わりに、偏差がどう変わるかに着目します。"],m`$y=ax+b$ では、平均は $a\bar x+b$、分散は $a^2s_x^2$、標準偏差は $|a|s_x$。`,[transformedCenters,transformedSpreads]);
export const dataSpreadTopics=[dataVariance,dataSD,varianceMethods,dataTransform];
for(const bank of dataSpreadTopics)for(const family of new Set(bank.exercises.filter(e=>e.stage==="guided").map(e=>e.family)))addDataCases(bank,family,[2,3,4]);
const dataNotation=m`$x_i$ は一つずつの記録、$\bar x$ はその平均、$n$ は個数です。`+math1DataReadingContext["m1-standard-deviation"];
for(const bank of dataSpreadTopics){
 if(bank!==dataVariance)bank.lesson.introduction.splice(1,0,dataNotation);
 for(const supplement of bank.lesson.supplements)if(supplement.text.includes("x_i"))supplement.text=dataNotation+"\n"+supplement.text;
}
dataSD.lesson.prerequisites=[{slug:dataVariance.lesson.slug,label:"偏差と分散"}];
varianceMethods.lesson.prerequisites=[{slug:dataVariance.lesson.slug,label:"偏差と分散"}];
dataTransform.lesson.prerequisites=[{slug:dataSD.lesson.slug,label:"標準偏差"},{slug:varianceMethods.lesson.slug,label:"分散の計算方法"}];
const methodChoices:Worked[]=[
 answered(w(m`$99,100,100,105$ の分散を求めなさい。計算法を自分で選び、その方法を選んだ理由も書きなさい。`,m`例えば各値から $100$ を引きます。小さな整数で計算でき、偏差は変わらないからです。分散は $\dfrac{22}4=\dfrac{11}2$ です。他の方法でも、計算と理由が正しければ正解です。`,"近い数を基準にして、平均と各値を同じだけ移してみましょう。",m`値が $100$ に近いので、すべてから $100$ を引いて $-1,0,0,5$ にします。平均も同じだけ移るので、偏差は変わりません。新しい平均は $1$。偏差は $-2,-1,-1,4$ で、二乗和は $4+1+1+16=22$ です。分散は $\dfrac{22}4=\dfrac{11}2$ です。`)),
 answered(w(m`$0,1,1,4$ の分散を求めなさい。計算法を自分で選び、その方法を選んだ理由も書きなさい。`,m`例えば元の値が小さいので、二乗の平均を使います。分散は $\dfrac{18}4-\left(\dfrac32\right)^2=\dfrac94$ です。他の方法でも、計算と理由が正しければ正解です。`,"平均が分数のときに、偏差を一つずつ使わずに計算する方法はありますか。",m`元の値が小さいので、先に二乗すると計算が簡単です。二乗の平均は $\dfrac{0+1+1+16}4=\dfrac{18}4$。ここから平均 $\dfrac{0+1+1+4}4=\dfrac32$ の二乗を引きます。分散は $\dfrac{18}4-\left(\dfrac32\right)^2=\dfrac94$ です。`)),
 answered(w(m`$47,49,50,54$ の分散を求めなさい。使う計算法と、それを選んだ理由も述べなさい。`,m`例えば平均 $50$ との差が小さいので、偏差を使います。分散は $\dfrac{26}4=\dfrac{13}2$ です。他の方法でも、計算と理由が正しければ正解です。`,"値の合計から平均を求め、平均からの差を見ます。",m`平均は $\dfrac{47+49+50+54}4=50$。平均との差が小さいので、偏差を使うと簡単です。偏差は $-3,-1,0,4$ で、二乗和は $9+1+0+16=26$ です。分散は $\dfrac{26}4=\dfrac{13}2$ です。`)),
 answered(w(m`$1,3,4,4$ の分散を求めなさい。使う計算法と選んだ理由を述べなさい。`,m`例えば平均 $3$ との差が小さいので、偏差を使います。分散は $\dfrac64=\dfrac32$ です。他の方法でも、計算と理由が正しければ正解です。`,"平均からのずれと元の値では、どちらが二乗しやすいですか。",m`平均は $\dfrac{1+3+4+4}4=3$ です。偏差は $-2,0,1,1$ と小さいので、偏差を二乗して足すと簡単です。二乗和は $4+0+1+1=6$ です。分散は $\dfrac64=\dfrac32$ です。`)),
];
methodChoices.forEach((q,i)=>appendData(varianceMethods,"variance-method-choice",String(i+1),q,i<2?"practice":"review"));
regroupData(varianceMethods,methodChoices.map((_,i)=>"variance-method-choice-"+(i+1)),"variance-method-choice","計算しやすい方法を選ぶ","平均からのずれが簡単なら偏差の二乗、元の値の二乗が簡単なら二乗の平均、値が大きくても近い基準があるなら平行移動を考えます。方法は一つに決まりません。選んだ理由を添え、同じ分散が得られることを確かめます。");
