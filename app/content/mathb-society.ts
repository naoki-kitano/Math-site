import {tank} from "./water-model";
import type {Step} from "./lessons";
import {growth,repaymentYear} from "./balance";
import {worked} from "./mathb-worked";
import {B,S,m,q,nums,checked,finish,type Q} from "./mathb-authoring";
import {decimal} from "./mathb-distributions";
import {addRepairExample} from "./matha-authoring";
const chapter="数学と社会生活",sec=["変化を式にする","データを関数で読む","調査と実験を考える"];
const compound = (years: number, simple = false) => {
 const principal = 10000, rate = .02;
 const interest = principal * rate;
 const value = simple ? principal + interest * years : principal * (1 + rate) ** years;
 const kind = simple ? '単利' : '複利';
 const prompt = m`元金 $${principal}$ 円、年率 $2\%$ の${kind}で毎年末に利息が付きます。入出金・税・手数料はありません。$${years}$ 年後の残高はいくらですか。`
  + (simple ? "" : "最後に円未満を四捨五入します。");
 const hint = simple ? '何を基準に、毎年の利息を計算しますか。' : '二年目の利息は、どの残高を基に計算しますか。';
 const answer = simple
  ? m`毎年の利息は最初の元金の $2\%$ なので、$${principal}\times0.02=${interest}$ 円。$${years}$ 年後は $${principal}+${interest}\times${years}=${value}$ 円です。`
  : m`前年の残高に利息が付くので、毎年 $1.02$ 倍です。$${years}$ 年後は $${principal}(1.02)^{${years}}${Number.isInteger(Number(decimal(value)))?"=":m`\approx `}${Math.round(value)}$ 円です。`;
 return worked(checked(simple ? 'simple-interest' : 'compound-interest', [principal, rate, years], value,
  prompt,answer,hint,answer));
};
type YearEnd={years:number;percent:number;payment:number;initial:number};
const plans:YearEnd[]=[
 {years:5,percent:2,payment:1000,initial:10000},
 {years:2,percent:3,payment:900,initial:10000},
 {years:3,percent:5,payment:1500,initial:12000},
 {years:4,percent:1,payment:800,initial:10000},
 {years:6,percent:4,payment:1200,initial:15000},
 {years:7,percent:3,payment:1500,initial:14000},
 {years:8,percent:2,payment:900,initial:12000},
 {years:9,percent:4,payment:1600,initial:16000},
];
function saving(plan:YearEnd,loan=false){
 const {years:n,percent,payment:d}=plan;
 const initial=loan?plan.initial:0;
 const factor=growth(percent),payment=loan?-d:d,rate=percent/100;
 const change=loan?'返済':'入金';
 let balance=initial;
 for(let year=0;year<n;year++){
  balance=factor*balance+payment;
  if(balance<=0)throw Error("Choose a time before repayment is complete");
 }
 const steps:Step[]=[{title:"",text:
  m`$k$ 年目の${change}直後の残高を $A_k$ とします。初めは $A_0=${initial}$ 円。利息を付けてから${change}します。`,
  tex:m`A_{k+1}=${factor}A_k${loan?"-":"+"}${d}`}];
 if(loan){
  const task={kind:"loan" as const,initial,percent,payment:d};
  const {fixed,before}=repaymentYear(task);
  steps.push(
   {title:"",text:m`利息が返済額と等しければ、残高は元に戻ります。その残高を $L$ 円とします。`,
    tex:m`${rate}L=${d},\quad L=${fixed}`},
   {title:"",text:m`初めの一年で、基準の $L=${fixed}$ 円と借入残高を比べます。利息で差も $${factor}$ 倍。両方から同額を引いても差は変わりません。`,
    tex:m`L-A_{k+1}=${factor}(L-A_k)`,drawing:{kind:"balance",task,workingTex:""}},
   {title:"",text:m`初めの差は $${fixed}-${initial}=${before}$ 円。$n$ 年後の差を基準から引きます。`,
    tex:m`A_n=${fixed}-${before}(${factor})^n`}
  );
 }else{
  const task={kind:"saving" as const,years:n,percent,payment:d};
  steps.push(
   {title:"",text:m`利息が付くのは入金の翌年から。最初の入金は $${n-1}$ 回、最後の入金は $0$ 回です。`,
    tex:n===2?m`${d}(${factor}),\ ${d}`:m`${d}(${factor})^{${n-1}},\ \ldots,\ ${d}`,drawing:{kind:"balance",task,workingTex:""}},
   {title:"",text:m`最後の入金から順にさかのぼって足すと、初項 $${d}$、公比 $${factor}$ の等比数列の和です。`,
    tex:m`A_n=${d}\dfrac{(${factor})^n-1}{${rate}}`}
  );
 }
 // Display the first two decimals, without rounding them into the
 // final answer a second time. "balance" keeps the unrounded amount.
 const rounded=Math.round(balance);
 const cents=Math.floor(balance*100+1e-7);
 const exact=Math.abs(cents-100*balance)<1e-7;
 const shown=exact?String(cents/100):m`${(cents/100).toFixed(2)}\ldots`;
 const result=exact&&cents%100===0?m`$${rounded}$ 円です。`:
  m`$${shown}$ 円。円未満を四捨五入して $${rounded}$ 円です。`;
 steps.push({title:"",text:m`$n=${n}$ を代入すると、${result}`});
 const working=steps.map(s=>s.text+(s.tex?` $${s.tex}$。`:"")).join("\n");
 const question=checked(loan?"loan":"saving",[initial,factor,payment,n],balance,
  m`初めの${loan?"借入残高":"残高"}は $${initial}$ 円。毎年末、残高に $${percent}\%$ の利息を付けた直後に $${d}$ 円を${change}します。$${n}$ 年目の${change}直後の残高を求めなさい。円未満は最後に四捨五入します。`,
  m`$${rounded}$ 円。`,loan?"返済の直前、昨年の残高は何倍ですか。":"最初と最後の入金には、それぞれ何回利息が付きますか。",working);
 return {...question,steps,answerInSteps:true};
}
// Keep the calculation, timeline and rounding from the problem generator.
// Leave room for the diagram alongside the question on narrow screens.
function balanceSkill(loan:boolean){
 const questions=plans.map(plan=>saving(plan,loan));
 const skill=loan?S("loan","年末に返済する","利息を付けてから返済します。",questions):
   S("saving","年末に積み立てる","利息を付けてから入金します。",questions);
 const {initial,percent,payment,years}=plans[0];
 const action=loan?"返済":"入金";
 const prompt=m`${loan?"借入":"残高"} $${loan?initial:0}$ 円。毎年末に $${percent}\%$ の利息を付けて $${payment}$ 円${action}します。$${years}$ 年後の${action}直後の残高は何円ですか。最後に四捨五入します。`;
 const steps=questions[0].steps!.map(step=>{
   if(step.drawing?.kind!=="balance")return step;
   return {...step,text:loan
     ?m`差も $${growth(percent)}$ 倍。同額を引いても差は変わりません。`
     :m`翌年から利息が付くので、初回は $${years-1}$ 回、最後は $0$ 回です。`};
 });
 return {...skill,example:{prompt,steps}};
}
const fitting = (intercept: number, rate = false) => {
 const water = intercept===7 || intercept===8;
 const x0 = water?2:0, x1 = water?6:4;
 const y0 = water?(intercept===7?18:24):intercept, y1 = water?y0-12:y0+8;
 const slope = (y1-y0)/(x1-x0), offset = y0-slope*x0;
 const x = water ? 5 : 3, prediction = slope*x+offset;
 const model = m`y=${slope}x+${offset}`;
 const situation = water
  ? m`$x$ 分後の水量を $y$ L とします。$${x0}$ 分後に $${y0}$ L、$${x1}$ 分後に $${y1}$ L でした。`
  : m`代表点は $(${x0},${y0})$ と $(${x1},${y1})$ です。`;
 const task = rate ? "二点を通る直線の傾きと、その意味を答えなさい。"
  : m`二点を通る一次関数を求め、${water?m`$${x}$ 分後の水量`:m`$x=${x}$ での値`}を予測しなさい。`;
 const change = m`傾きは $\frac{${y1}-${y0}}{${x1}-${x0}}=${slope}$。`;
 const meaning = water ? m`この区間では、平均して毎分 $${-slope}$ L 減っています。`
  : m`$x$ が $1$ 増えると、モデルの $y$ は $${slope}$ 増えます。`;
 const equation = water
  ? m`$(${x0},${y0})$ を通るので切片は $${y0}- (${slope})\times${x0}=${offset}$。`
  : m`$x=0$ のとき $y=${y0}$ なので、切片は $${offset}$。`;
 const estimate = m`$${model}$ に $x=${x}$ を入れると、予測値は $${prediction}$${water?" L ":""}です。`;
 const answer = rate ? change+meaning : change+equation+estimate;
 return worked(checked(rate ? 'fit-slope' : 'fit-prediction', [x0,y0,x1,y1,x], rate ? slope : prediction,
  situation+task,answer,rate?'横の変化量と縦の変化量を同じ順で求めます。':'二点から傾きを求め、どちらかの点を使って切片を決めます。',answer));
};
const residual = (x: number, compare = false, error = x%5 - 2) => {
 const prediction = 2*x + 1, observed = prediction + error;
 const meaning = error > 0 ? '観測点は直線より上です。' : error < 0 ? '観測点は直線より下です。' : '観測点は直線上です。';
 const difference=m`残差は $${observed}-${prediction}=${error}$。`;
 const conclusion=compare?m`残差の二乗は $${error<0?`(${error})`:error}^2=${error**2}$。`:meaning;
 return worked(checked(compare ? 'squared-errors' : 'residual', [x, error], compare ? error**2 : error,
  m`観測点は $(${x},${observed})$、モデルは $y=2x+1$ です。${compare ? '残差を求める式を書き、その二乗を求めなさい。' : '残差（観測値−予測値）と、その符号の意味を答えなさい。'}`,
  compare ? difference+conclusion : m`残差 $${error}$。`+meaning,
  compare ? '同じ横座標での差を求めてから、差全体を二乗します。' : '観測点と、同じ横座標の直線上の点を比べます。',
  m`$x=${x}$ の予測値は $2\times${x}+1=${prediction}$。`+difference+conclusion));
};
const word = (rows: [string, string, string][]): Q[] => rows.map(([prompt, answer, hint]) => ({
 ...q(prompt, answer, hint, answer), steps: [{title: '', text: answer}], answerInSteps: true,
}));
const modelLimits=word([
 ["十代の身長データを直線で近似しました。その直線で百歳の身長を予測してよいですか。","適切ではありません。観測範囲から大きく外れ、身長が年齢に対して同じ傾きで変化し続ける仮定は妥当ではありません。","直線が当てはまる範囲を確認します。"],
 ["売上と広告費に強い相関がありました。広告費だけが売上を変えたと結論できますか。","できません。季節や店舗規模など別の要因が関係しているかもしれません。相関だけで因果は決まりません。","他の要因の可能性を考えます。"],
 ["観測した温度範囲内で予測するときも、直線モデルの予測値は必ず実測値に一致しますか。","一致するとは限りません。測定値にはばらつきがあるため、同じ条件でも予測からずれることがあります。","予測と観測を区別します。"],
 ["散布図が曲がっているのに、直線だけを使い続けてよいですか。","残差が正、負、正とまとまって現れるなら、直線が曲がりを捉えていません。別の関数や範囲分けを検討します。","残差に規則的な形が残っていないか見ます。"],
 ["一つの外れた観測を消すと相関が強くなりました。理由を調べず削除してよいですか。","よくありません。記録ミスか、重要な実際の観測かを確認し、除外する理由と影響を説明します。","都合のよさと妥当な除外理由を区別します。"],
 [m`気温の予測式は、摂氏で $y=2x+1$ です。$x$ はそのままで、気温を華氏 $F=1.8y+32$ に直します。新しい予測式の傾きと切片を求めなさい。`,m`気温の式全体を換算するので、$F=1.8(2x+1)+32=3.6x+33.8$。傾きは $3.6$、切片は $33.8$ です。`,m`換算式の $y$ に、予測式の右辺を入れます。`],
 ["モデルを作ったデータだけで誤差が小さければ、将来にもよく当たりますか。","保証はありません。別のデータで確かめ、社会状況や測定条件が変わっていないか確認します。","モデル作成と確かめるデータを分けます。"],
 ["二つのモデルの精度を比べるとき、それぞれ別の観測点だけで誤差を比べてよいですか。","条件が異なるので公平な比較とは限りません。同じ評価用データと同じ尺度で比べます。","比較条件をそろえます。"]
]);
const simulation=(n:number)=>{
 const tosses=100*n, heads=(48+n%5)*n, value=heads/tosses;
 const answer=m`相対度数は $${decimal(value)}$。公平な硬貨のモデルでは、表の確率は $\frac12$ です。`;
 return worked(checked("frequency",[heads,tosses],value,m`公平な硬貨の計算機実験で、$${tosses}$ 回中 $${heads}$ 回表でした。相対度数を求め、理論確率が変わったといえるか答えなさい。`,answer,
  "相対度数の分母は試行回数、分子は表の出た回数です。",
  m`相対度数は $\frac{${heads}}{${tosses}}=${decimal(value)}$。実験のたびに割合は変わり得ますが、公平なモデルの確率は $\frac12$ のままです。`));
};
const surveyDesign=word([
 ["全校の睡眠時間を調べる計画を立てます。対象、抽出、質問、報告に必要なことを挙げなさい。","全校生徒を対象に、名簿から無作為抽出する。平日か休日かと時間の単位をそろえて尋ね、回答率・分布・平均・調査の限界を報告する。","対象と測り方を先にそろえます。"],
 ["住民の交通手段を調べる計画で、平日と休日の回答を混ぜないための工夫を挙げなさい。","どの日の移動かを明示して質問し、曜日別に記録・集計する。抽出の対象と回答率も示す。","条件の異なる回答を区別します。"],
 ["硬貨が公平な場合の表の回数を計算機で再現するには、どう設計しますか。","各回で独立に同じ確率で表裏を生成し、一回の実験の投げる回数を固定する。同じ設定で実験を繰り返し、表の回数の分布を記録する。","一回の試行と、実験の反復を分けます。"],
 ["調査で「この便利な制度に賛成ですか」と質問してよいですか。","便利という評価が回答を誘導するおそれがある。制度の条件を中立的に示し、賛成・反対・判断できないなどの回答を用意する。","質問文による誘導を点検します。"],
 ["計算機実験の結果を別の人が確かめられるように、何を記録しますか。","モデルの仮定、試行回数、反復回数、乱数生成の方法や種、集計方法を記録する。実測データでなく計算機実験と明記する。","再現できる条件を残します。"],
 ["通学時間の調査で個人を特定できる住所まで集める必要がありますか。","目的に不要なら収集しない。必要な時間や大まかな分類に絞り、個人情報を保護して集計結果だけを報告する。","調べる目的に必要な情報だけを選びます。"],
 ["シミュレーションでは行列が短かったので、実際の店でも必ず短いといえますか。","来客間隔や接客時間の仮定で列の長さは変わる。実際の混雑時の記録と比べる必要がある。","モデルと現実の対応を点検します。"],
 ["学習時間と得点の関係を散布図で発表します。誰に当てはまる結果かを判断できるように、調査条件を二つ挙げ、理由を説明しなさい。","例えば対象学年と生徒の選び方です。一つの学年の希望者しか調べていないなら、結果を全校生徒に当てはめる根拠はありません。","同じ人数でも、全校から無作為に選んだ場合と、一つの部活だけで調べた場合を比べます。"]
]);
// These four examples share the readings and the prediction used by the picture.
const {start,end,first,second,slope,intercept}=tank;
const readings=m`排水開始から $x$ 分後の水量を $y$ L とします。$${start.minutes}$ 分後に $${start.litres}$ L、$${end.minutes}$ 分後に $${end.litres}$ L でした。`;
const model=m`y=${intercept}${slope}x`;
export const societyBanks=[
 B(chapter,"compound-growth","増加率と複利","一定額の増加と、一定割合の増加を区別します。",[m`一定額を足す変化は等差、一定割合を掛ける変化は等比で表せます。年率 $r$ なら一年後は $1+r$ 倍です。`,"税・手数料・途中の入出金・途中の丸めを省いた架空のモデルで考えます。"],"初めの時点と、何回増加するかを対応させます。",[
  {...S("simple","一定額を加えるモデル","毎年の利息の基準が最初の元金か確かめます。",nums.map(n=>compound(n,true))),
   example:{title:"単利の基準は元金",prompt:m`元金 $5000$ 円、年率 $10\%$ の単利で毎年末に利息が付きます。入出金・税・手数料なしで、$3$ 年後の残高は何円ですか。`,steps:[
     {title:"",text:m`元金 $5000$ 円の $10\%$ を足すので、利息は毎年 $500$ 円です。`,tex:m`5000+3\times500=6500`,drawing:{kind:"interest-basis",task:{mode:"simple"}}},
   ]}},
  {...S("compound","割合を繰り返すモデル","直前の残高を基準にします。",nums.map(n=>compound(n))),
   example:{title:"複利の基準は直前の残高",prompt:m`元金 $5000$ 円、年率 $10\%$ の複利で毎年末に利息が付きます。入出金・税・手数料なしで、$3$ 年後の残高は何円ですか。`,steps:[
     {title:"",text:m`利息も翌年の計算に含むので、毎年直前の残高を $1.1$ 倍します。`,tex:m`5000\times1.1^3=6655`,drawing:{kind:"interest-basis",task:{mode:"compound"}}},
   ]}}
 ],sec[0]),
 B(chapter,"balance-recurrence","積立・返済と漸化式","一年間の操作を順番に式へ表します。",[m`$0$年後の残高を $A_0$ と書きます。利息が先、年末の積立が後なら $A_{n+1}=(1+r)A_n+d$。入金が先なら式が変わります。`,m`返済なら、利息を付けた後の借入残高から返済額を引きます。完済後まで同じ式を使って負の借入残高を作らず、最後の支払いを調整します。数値例は税・手数料なし、利率一定の架空のモデルです。`],"一期間に何がどの順番で起きるかを言葉で確認します。",[balanceSkill(false),balanceSkill(true)],sec[0]),
 B(chapter,"data-function","データを一次関数で近似する","散布図の傾向を式に表し、単位と意味を読みます。",["観測値が一つの直線にぴったり乗るとは限りません。ここでは代表的な二点を使い、近似直線を決めます。すべての観測点を使った最小二乗直線とは一致しないことがあります。",m`直線 $y=ax+b$ の傾きは横一単位当たりの縦の変化です。切片は $x=0$ での予測値ですが、その値が現実に意味をもつかは対象によります。`],"軸の意味と単位を決め、予測を観測事実と区別します。",[
  {...S("slope","変化率を読む","二点間の変化量の比を計算します。",nums.map(n=>fitting(n,true))),
   example:{title:"毎分何Lずつ減る？",prompt:m`${readings}この二点を結ぶ直線の傾きと意味を答えなさい。`,steps:[
     {title:"",text:m`$${tank.duration}$ 分間の変化は $${tank.change}$ L。$1$ 分あたり $${-slope}$ L 減るので、傾きは負です。`,tex:m`\frac{${end.litres}-${start.litres}}{${end.minutes}-${start.minutes}}=${slope}`,drawing:{kind:"water-readings",task:{mode:"slope"}}},
   ]}},
  {...S("predict","式を作って予測する","傾きと切片を求め、範囲内の値を代入します。",nums.map(n=>fitting(n))),
   example:{title:"途中の水量を予測する",prompt:m`${readings}この二点を通る直線の式と $${first.minutes}$ 分後の予測値を求めなさい。`,steps:[
     {title:"",text:m`傾きは $${slope}$。点 $(${start.minutes},${start.litres})$ を通るので $y-${start.litres}=${slope}(x-${start.minutes})$。$x=${first.minutes}$ のとき $${first.estimate}$ L と予測できます。`,tex:m`${model}`,drawing:{kind:"water-readings",task:{mode:"estimate"}}},
   ]}}
 ],sec[1]),
 B(chapter,"residuals","残差と予測の限界","予測と観測のずれを調べ、モデルを見直します。",[m`残差は「観測値−予測値」です。異なる点の正負のずれが打ち消し合うため、比較には残差の二乗和なども使います。`,m`残差の二乗和が最小になるように係数を選ぶ方法が最小二乗法です。ただし誤差が小さいだけで因果関係や遠い範囲への予測が保証されるわけではありません。`],"計算した誤差と、モデルの適用範囲を両方確認します。",[
  {...S("residual","観測と予測の差","同じ横座標で値を比べます。",nums.map(n=>residual(n))),
   example:{title:"予測より多い？",prompt:m`$x$ 分後の水量 $y$ L を $${model}$ で予測します。$${first.minutes}$ 分後の実測は $${first.litres}$ L。残差と符号の意味を答えなさい。`,steps:[
     {title:"",text:m`$x=${first.minutes}$ での予測は $${intercept}${slope}\times${first.minutes}=${first.estimate}$ L。同じ時刻の実測値から引きます。`,drawing:{kind:"water-readings",task:{mode:"residual"}}},
     {title:"",text:m`残差は正です。実際には予測より $${first.residual}$ L 多く残っています。`,tex:m`${first.litres}-${first.estimate}=+${first.residual}`},
   ]}},
  {...S("squared","ずれを二乗する","符号の打消しを避けます。",[[5,7],[2,-3],[3,2],[4,-1],[6,0],[7,-6],[8,4],[9,-5]].map(([x,error])=>residual(x,true,error))),
   example:{title:"ずれを足す前に二乗する",prompt:m`予測式は $${model}$、観測点は $(${first.minutes},${first.litres})$ と $(${second.minutes},${second.litres})$ です。残差の二乗和を求めなさい。`,steps:[
     {title:"",text:m`残差は $${first.litres}-${first.estimate}=+${first.residual}$ と $${second.litres}-${second.estimate}=${second.residual}$。足すと $0$ ですが、二乗すれば両方のずれが残ります。`,tex:m`${first.residual}^2+(${second.residual})^2=${first.residual**2+second.residual**2}`,drawing:{kind:"water-readings",task:{mode:"squares"}}},
   ]}},S("limits","モデルを使える範囲","データの範囲、条件、他の要因を確認します。",modelLimits)],sec[1]),
 B(chapter,"survey-simulation","調査とシミュレーション","調べる目的、集め方、結果の読み方をつなぎます。",["調査は現実の対象から情報を集めます。シミュレーションは仮定したモデルの下で結果を作ります。両者を同じデータとは扱いません。","目的→対象と条件→収集・実験→表や図で分析→限界を添えて報告、の順で進めます。自分で調べる場合も個人情報は必要以上に集めません。"],"調査は対象と抽出法、計算機実験は試行の条件と回数を記録します。",[
  {...S("frequency","実験の割合を読む","観測割合と理論確率を区別します。",nums.map(simulation)),
   example:{title:"何を一組として数える？",prompt:m`公平な硬貨を独立に $3$ 回投げて一組とします。$10$ 組のうち表がちょうど $1$ 回の組は $4$ 組でした。この結果の相対度数と理論上の確率を求めなさい。`,steps:[
     {title:"",text:m`一組ごとに表の回数を記録するので、分母は組の総数 $10$ です。`,tex:m`\frac{4}{10}=0.4`},
     {title:"",text:m`どの並びも同じ確率です。表が出る位置は最初、真ん中、最後の $3$ 通りです。`,tex:m`\frac{3}{2^3}=\frac{3}{8}`,drawing:{kind:"event-comparison",task:{mode:"one-head"}}},
   ]}},
  {...S("design","調査・実験を計画する","目的に合う条件を具体的に書きます。",surveyDesign),
   example:{title:"全校の様子を知るには？",prompt:m`全校生徒の月曜から金曜の夜の睡眠時間を調べます。部員だけに「いつも何時間寝る？」と聞く方法をどう直しますか。$100$ 人を選び $80$ 人が答えたときの報告例も挙げなさい。`,steps:[
     {title:"",text:m`部員だけでは生活時間が偏り得ます。全校の名簿から無作為に選び、「先週の月曜から金曜の各晩、何分眠りましたか」と尋ねます。`},
     {title:"",text:m`回答率は $\frac{80}{100}=80\%$。各人の一晩の平均を求め、その分布と全回答者の平均を示し、未回答の $20$ 人は睡眠時間が異なるかもしれないと添えます。`},
   ]}}
 ],sec[2])
];
addRepairExample(societyBanks,"mb-residuals","residual",residual(3));
addRepairExample(societyBanks,"mb-residuals","residual",residual(2));
addRepairExample(societyBanks,"mb-residuals","limits",modelLimits[1]);
addRepairExample(societyBanks,"mb-residuals","limits",modelLimits[3]);
addRepairExample(societyBanks,"mb-survey-simulation","design",surveyDesign[2]);
export const societyChapter=finish(chapter,"society",societyBanks,sec,{
 "mb-data-function-slope":{
  prompt:m`出発から $x$ 時間後の道のりを $y$ km とします。$1$ 時間後に $12$ km、$1$ 時間 $30$ 分後に $22$ km でした。二点を結ぶ直線の傾きと、その意味を答えなさい。`,
  hint:m`横の変化量を $x$ と同じ単位で表します。$30$ 分は何時間ですか。`,
  answer:m`$30$ 分は $0.5$ 時間なので、傾きは $\frac{22-12}{0.5}=20$。この区間での平均の速さは時速 $20$ km です。`,
  review:{
   prompt:m`走り始めて $x$ 分後のゴールまでの残りの道のりを $y$ m とします。$2$ 分後に $600$ m、$2$ 分 $30$ 秒後に $450$ m でした。二点を結ぶ直線の傾きと、その意味を答えなさい。`,
   hint:"時間の単位をそろえ、残りの道のりが増えたか減ったかを確かめます。",
   answer:m`$30$ 秒は $0.5$ 分なので、傾きは $\frac{450-600}{0.5}=-300$。この区間では、残りの道のりが平均して毎分 $300$ m 減っています。`
  }
 },
 "mb-survey-simulation-design":{
  prompt:m`公平な硬貨を独立に $4$ 回投げたときの表の回数を調べます。計算機で $1$ 回分の結果を作り、同じ結果を $4$ 回分に使ってよいですか。理由と改善案を答えなさい。`,
  hint:"同じ結果を使った場合、表が出る回数をすべて挙げてみます。",
  answer:m`同じ結果を使うと表は $0$ 回か $4$ 回に限られます。独立な試行を再現するため、毎回新たに表裏を等確率で選び、$4$ 回ごとに表の回数を記録します。`,
  review:{
   prompt:m`公平な硬貨を独立に $4$ 回投げ、表がちょうど $2$ 回出る確率を推定します。計算機で独立に $400$ 回投げ、表の総数だけを記録しました。どう記録し直せば目的に合いますか。`,
   hint:"一回の実験には何投が必要ですか。その実験を何回行えますか。",
   answer:m`総数だけでは、どの $4$ 投で表が $2$ 回だったか分かりません。$4$ 投ずつ $100$ 組に分けて表の回数を記録し、表が $2$ 回の組数を $100$ で割ります。`
  }
 },
 "mb-compound-growth-simple":{
  prompt:m`元金 $10000$ 円、年率 $2\%$ の単利です。入出金・税・手数料はありません。年末に利息が付くとき、$2$ 年目の利息を $10200\times0.02$ としてよいですか。正しい利息を求めなさい。`,
  hint:"単利で、利率を掛ける金額は毎年変わりますか。",
  answer:m`いいえ。$10200$ 円には初年度の利息が含まれています。単利は最初の元金が基準なので、$2$ 年目も $10000\times0.02=200$ 円です。`,
  review:{
   prompt:m`元金 $12000$ 円、年率 $3\%$ の単利で、年末に利息が付きます。入出金・税・手数料はありません。$3$ 年目だけの利息は、$3$ 年間の利息の合計といくら違いますか。`,
   hint:"一年分の利息を、何回分ずつ比べますか。",
   answer:m`毎年の利息は $12000\times0.03=360$ 円です。$3$ 年間の合計は $1080$ 円で、$3$ 年目だけの利息より $1080-360=720$ 円多くなります。`
  }
 },
},{
 "mb-residuals-residual":[1,2,4,6,7],
 "mb-residuals-squared":[1,2,4,6,7]
});
import {varyPractice} from "./review-family-refinement";
import {variedFrequencies} from "./content-audit-additions";
varyPractice(societyBanks.find(b=>b.lesson.slug==="mb-survey-simulation")!,societyChapter,"frequency",variedFrequencies);
