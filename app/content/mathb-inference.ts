import {confidenceQuestion} from "./confidence-comparison";
import type {ConfidenceComparison} from "../lib/confidence";
import {worked} from "./mathb-worked";
import {B,S,m,q,f,nums,areaQuestion,checked,finish,type Q} from "./mathb-authoring";
import {decimal,estimatedArea,normalArea} from "./probability-area";
import {addRepairExample} from "./matha-authoring";
const chapter="統計的な推測",sec=["標本から分布へ","母集団を推定する","仮説を検定する"];
const words=(rows:[string,string,string,ConfidenceComparison?][]):Q[]=>rows.map(([prompt,answer,hint,comparison])=>{
 const task=worked(q(prompt,answer,hint,answer));
 return comparison?confidenceQuestion(task,comparison):task;
});
const sampling=words([
 ["全校生徒の通学時間を知りたいとき、朝早く来た人だけを調べてよいですか。","偏るおそれがあります。到着時刻と通学時間が関係する可能性があるので、全校名簿から無作為に選びます。","選ばれやすさが調べたい量と関係しないか考えます。"],
 ["市民全体の意見を知るため、サイトで回答者を募集しました。人数が多ければ無作為標本ですか。","違います。サイトを使う人や回答したい人に偏る可能性があります。人数だけでは選び方の偏りは消えません。","回答しない人がどのような人か考えます。"],
 ["学校全体の読書時間を、図書委員だけに尋ねて推定してよいですか。","図書委員の読書傾向が全体と違う可能性があるため、そのまま全体へ広げられません。全校名簿から無作為に選びます。","対象集団と実際に選んだ集団を比べます。"],
 ["全校名簿の各人に番号を付け、偏りのない乱数で重複なく抽出しました。これは単純無作為抽出ですか。","はい。各組合せが同じ確率になるよう選べていれば単純無作為抽出です。ただし未回答者による偏りは別に確認します。","同じ人数のどの組合せも、同じ確率で選ばれますか。"],
 ["昼間に駅で聞いた回答を、町の全住民の回答として扱えますか。","その時間に駅へ来ない住民が選ばれにくいため、そのまま町全体を代表するとはいえません。","場所と時間で誰が抜けるか考えます。"],
 ["全社員の働き方を知るため、管理職だけを調べました。十分ですか。","十分ではありません。職種や立場による偏りがあります。全社員を対象に無作為に選ぶなど設計を見直します。","対象集団の一部だけに限っていないか考えます。"],
 ["無作為に選んだ生徒のうち、半数が未回答でした。抽出が無作為なら偏りはありませんか。","いいえ。未回答と調査内容が関係する可能性があります。回答者と未回答者の違いを確認します。","抽出後にも偏りが生じ得ます。"],
 ["学年別に人数に比例して無作為抽出しました。全校を調べる方法として考えられますか。","はい。学年を層とする層化抽出です。各層で無作為に選び、人数比を保って集計します。","層ごとの選び方と集計の重みを確かめます。"]
]);
const population=nums.map(n=>{
 const answer=m`睡眠時間を知りたい全校生徒 $${n*100}$ 人が母集団、そのうち実際に調べた $${n*10}$ 人が標本です。`;
 return worked(q(m`ある学校の全生徒 $${n*100}$ 人の睡眠時間を知るため、無作為に選んだ $${n*10}$ 人に尋ねました。母集団と標本を答えなさい。`,
  answer,"知りたい対象全体と、実際に調べた一部を分けます。",answer));
});
const meanDist=(n:number,variance=false)=>{
 const count=n*n,sigma=variance||n===2?6:n%2?4:5;
 const pop=sigma*sigma,meanVariance=f(pop,count),error=f(sigma,n);
 const ratio=m`\frac{${pop}}{${count}}`;
 const question=m`母平均 $50$、母分散 $${pop}$ の母集団から、独立に同じ分布に従う標本を $${count}$ 個取ります。標本平均の${variance?"期待値と分散":"標準偏差（標準誤差）"}を求めなさい。`;
 const answer=variance?m`期待値 $50$、分散 $${meanVariance}$。`:m`$${error}$。`;
 const hint=variance?"独立な和の分散を求め、標本の個数の二乗で割ります。":"標本平均の分散を求めてから平方根を取ります。";
 const first=m`独立なので、和の分散は $${count}\times${pop}$。平均を取るには和を $${count}$ で割るので、分散は $${count}^2$ で割ります。`;
 const result=m`$\begin{aligned}V(\overline X)&=\dfrac{${count}\times${pop}}{${count}^2}\\&=${ratio}${ratio===meanVariance?"":`=${meanVariance}`}\end{aligned}$
`+(variance?m`期待値は母平均と同じ $50$ です。`:m`標準誤差は $\sqrt{${meanVariance}}=${error}$ です。`);
 return worked(checked(variance?"sample-var":"sample-sd",[count,pop],variance?pop/count:sigma/n,
  question,answer,hint,first+result),first,result);
};
const normalApprox=(n:number,correction=false)=>{
 const trials=100*n*n,mu=trials/2,sd=5*n;
 if(correction){
  const below=n===7 || n===8, edge=mu+sd, boundary=edge+(below?.5:-.5);
  const relation=below?m`\le`:m`\ge`;
  const z=m`1${below?"+":"-"}\frac1{${2*sd}}`;
  const prompt=m`$X\sim B(${trials},\frac12)$ の $P(X${relation}${edge})$ を正規近似します。連続補正後の境界を求め、標準化しなさい。`;
  const bar=m`$${edge}$ の棒を丸ごと含めるので、${below?"右":"左"}端の $${boundary}$ を使います。`;
  const standard=m`平均は $${mu}$、標準偏差は $${sd}$。標準化すると $\frac{${boundary}-${mu}}{${sd}}=${z}$。`;
  return worked(checked("adjusted-boundary",[trials,edge,Number(below)],(boundary-mu)/sd,prompt,
   m`境界は $${boundary}$、標準化すると $${z}$。`,
   "端の整数を表す幅1の棒は、どちらの端まで含めますか。",bar+standard),bar,standard);
 }
 // Choose an integer boundary on either side of the mean. The supplied
 // central area is unsigned. Its place in the answer depends on the sign.
 const thresholds:Record<number,number>={2:.5,3:2,4:1.5,5:1,6:-.5,7:-1,8:-1.5,9:-2};
 const z=thresholds[n],edge=mu+sd*z,abs=Math.abs(z),area=normalArea[abs];
 const region={kind:"tail" as const,boundary:z},probability=estimatedArea(region);
 const side=z<0?"境界は平均の左です。境界から平均までの面積に、右半分を足します。":"境界は平均の右です。右半分から平均と境界の間を引きます。";
 return areaQuestion(region,checked("normal-approx",[trials,edge],probability,
  m`$X\sim B(${trials},\frac12)$ です。連続補正をしない正規近似で $P(X\ge${edge})$ を求めなさい。標準正規変数 $Z$ について $P(0\le Z\le${abs})\approx${area}$ を使います。`,
  m`約 $${probability}$。`,"平均と境界の位置を比べ、どこから右側の面積を求めるかを考えます。",
  m`$np=n(1-p)=${mu}$ で、どちらも十分大きい値です。平均は $${mu}$、標準偏差は $\sqrt{${sd*sd}}=${sd}$。境界を標準化すると $\frac{${edge}-${mu}}{${sd}}=${z}$ です。`),
  m`${side}したがって $P(Z\ge${z})\approx${z<0?area+"+0.5":"0.5-"+area}=${probability}$ です。`);
};
function meanCI(n: number, unknown = false): Q {
 const count = unknown ? (n===8?400:100) : n===7?25:n===8?64:100;
 const mean = 40+n, sd = unknown ? 8 : 10, se = sd/Math.sqrt(count), margin = 1.96*se;
 const sample = unknown ? '有限な分散をもち、大標本の正規近似が妥当な母集団' : '正規母集団';
 const deviation = unknown ? '標本から求めた標準偏差' : '既知の母標準偏差';
 const prompt = m`${sample}から独立に $${count}$ 個を無作為抽出しました。標本平均は $${mean}$、${deviation}は $${sd}$ です。母平均の${unknown?'近似的な':''} $95\%$ 信頼区間を求めなさい。$1.96$ を使います。`;
 const answer = m`約 $[${decimal(mean-margin)},${decimal(mean+margin)}]$。`;
 const error = m`平均の標準誤差${unknown?'の推定値':''}は $\frac{${sd}}{\sqrt{${count}}}=${se}$。`;
 const width = m`標本平均 $${mean}$ から左右に $1.96\times${se}=${decimal(margin)}$ ずつ取ります。`;
 const hint = unknown ? '母標準偏差の代わりに標本の標準偏差を使います。' : '既知の母標準偏差を、標本数の平方根で割ります。';
 const working = `${error}${width}${answer}`;
 return {...checked(unknown?'ci-unknown':'ci-known',[mean,sd,count],margin,prompt,answer,hint,working),
  steps: [{title:'平均のばらつき',text:error}, {title:'区間の両端',text:`${width}${answer}`}], answerInSteps:true};
}
const propCI=(n:number,width=false)=>{
 const p=n/10,success=40*n,failure=400-success,margin=1.96*Math.sqrt(p*(1-p)/400);
 if(width){
  const start=n===7?400:n===8?3600:n*n*100, end=n===7?3600:n===8?400:start*4;
  const ratio=Math.sqrt(start/end);
  const factor=ratio>1?String(ratio):m`\frac1{${Math.round(1/ratio)}}`;
  const prompt=m`独立な無作為標本で、正規近似の条件を満たします。信頼係数と標本比率が同じとき、人数を $${start}$ 人から $${end}$ 人にすると、母比率の信頼区間の幅は何倍ですか。理由も答えなさい。`;
  const answer=m`幅は標準誤差に比例し、人数の平方根に反比例します。したがって $\sqrt{\frac{${start}}{${end}}}=${factor}$ 倍です。`;
  return worked(checked("sample-size-width",[start,end],ratio,prompt,answer,
   "信頼区間の式で、人数を変えるとどの部分が変わりますか。",answer));
 }
 const estimate = m`$\widehat p=\frac{${success}}{400}=${p}$。成功 $${success}$ 件、失敗 $${failure}$ 件と、どちらも十分多いので正規近似を使います。`;
 const se = m`$\widehat{\mathrm{SE}}=\sqrt{\frac{${p}(1-${p})}{400}}\approx${Math.sqrt(p*(1-p)/400).toFixed(5)}$。`;
 const answer = m`約 $[${(p-margin).toFixed(3)},${(p+margin).toFixed(3)}]$。`;
 const interval = m`標本比率 $${p}$ の左右に、標準誤差の推定値の $1.96$ 倍を取ります。${answer}`;
 const prompt = m`独立な無作為標本 $400$ 人のうち $${success}$ 人が賛成しました。母比率の近似的な $95\%$ 信頼区間を、小数第 $3$ 位まで求めなさい。$1.96$ を使います。`;
 return {...checked('ci-proportion',[p,400],margin,prompt,answer,'賛成の割合から、標準誤差を見積もります。',estimate+se+interval),
  steps:[{title:'標本比率',text:estimate},{title:'比率の標準誤差',text:se},{title:'区間の両端',text:interval}],answerInSteps:true};
};
const zs=[2.4,.8,-1.2,-2.4,1.5,2,-.5,-2];
export function testMean(i:number,side:0|1|-1=0){
 const z=zs[i],value=100+z,reject=side===0?Math.abs(z)>1.96:side===1?z>1.645:z< -1.645;
 return checked("hypothesis",[z,side],+reject,m`正規母集団で既知の母標準偏差は $10$。独立な無作為標本 $100$ 個の平均が $${value}$ でした。$H_0:\mu=100$ に対し $H_1:\mu${side===0?"\\ne":side===1?">":"<"}100$ を有意水準 $5\%$ で検定しなさい。${side===0?m`両側の境界は $\pm1.96$。`:m`片側の境界は $${side===1?"":"-"}1.645$。`}`,
 reject?"帰無仮説を棄却します。指定した対立仮説を支持する統計的な証拠があります。":"帰無仮説を棄却しません。指定した対立仮説を支持する証拠は十分ではありません。",
 "観測した平均は、仮説の平均から標準誤差何個分ずれていますか。",
 m`$z=\frac{${value}-100}{\frac{10}{\sqrt{100}}}=${z}$。${side===0?m`$|z|=${Math.abs(z)}$ を $1.96$ と比べます。`:side===1?m`上側なので $z>1.645$ か調べます。`:m`下側なので $z<-1.645$ か調べます。`}`+(reject?"棄却域に入ります。":"棄却域に入りません。"));
}
const propTest=(n:number)=>{
 const count=400,success=200+(n-5)*10,z=(success/count-.5)/.025,reject=Math.abs(z)>1.96;
 return checked("proportion-test",[success,count],+reject,m`独立な無作為標本 $400$ 人中 $${success}$ 人が賛成しました。$H_0:p=\frac12$、$H_1:p\ne\frac12$ を正規近似、有意水準 $5\%$、境界 $\pm1.96$ で検定しなさい。`,
 reject?"帰無仮説を棄却します。母比率が半分と異なる証拠があります。":"帰無仮説を棄却しません。半分と異なる証拠は十分ではありません。",
 "検定の標準誤差は、帰無仮説の比率から作ります。",
 m`$\widehat p=\frac{${success}}{400}$。$H_0$ の下で標準誤差は $\sqrt{\frac{0.5(1-0.5)}{400}}=0.025$。$z=\frac{\widehat p-0.5}{0.025}=${decimal(z)}$。$|z|$ と $1.96$ を比べます。帰無仮説の下の成功・失敗の期待回数はともに $200$ で、正規近似を用います。`);
};
const ciMeaning=words([
 [m`ある手順の信頼係数が $95\%$ とは、何が $95\%$ なのですか。`,"同じ条件で抽出と区間作成を繰り返したとき、その手順でできる区間の約95%が固定された母数を含むという意味です。","変わるのは母数でなく、標本から作る区間です。"],
 [m`母平均の信頼区間に、個人の測定値の $95\%$ が入るという意味ですか。`,"違います。母平均の信頼区間は母平均を推定するものです。個々の測定値の範囲ではありません。","何を推定する区間かを確認します。"],
 ["信頼区間が狭ければ、抽出の偏りも小さいといえますか。","いえません。区間の幅が表す標本の偶然変動と、偏った選び方による誤差は別です。","抽出方法と標準誤差を分けます。"],
 [m`正規分布を使う母平均の両側信頼区間で、標本は同じです。信頼係数を $95\%$ から $99\%$ にすると幅はどうなりますか。`,"広くなります。標準誤差は同じで、正規分布の中央に取る面積が増えるからです。","標本を変えずに、中央に取る面積を増やします。両端はどちらへ動きますか。",{from:95,to:99}],
 ["標本だけから計算した信頼区間が、未知の母平均を含むと断定できますか。","未知の母平均が分からなければ断定できません。信頼係数は区間作成手順の性質です。","母平均は未知の固定値です。"],
 ["標本数を増やせば、どんな調査でも標本平均が母平均に近づくといえますか。","いいえ。無作為抽出などの条件が重要です。偏りのある標本を増やしても、その偏りは解消しません。","量を増やすことと選び方を直すことを区別します。"],
 ["母比率の信頼区間に半分が含まれています。母比率は半分と確定しますか。","確定しません。半分を含む複数の値が、用いた推定方法でデータと整合しているということです。","区間には、半分のほかにどんな値が入りますか。"],
 ["二つの調査の信頼区間が違うとき、一方が必ず誤りですか。","そうとは限りません。標本による偶然変動や、調査対象・方法の違いを確認する必要があります。","標本と対象条件を確認します。"]
]);
const testMeaning=words([
 [m`有意水準 $5\%$ は、観測後に帰無仮説が正しい確率が $5\%$ という意味ですか。`,"違います。帰無仮説が正しいと仮定したとき、誤って棄却する確率を抑える基準です。","仮定している条件の向きを確認します。"],
 ["棄却できなかったので、帰無仮説を証明したといえますか。","いえません。今回のデータでは棄却するだけの証拠がなかったという結論です。","証拠の不足と真であることを分けます。"],
 ["有意差があれば、実用上も大きな差ですか。","限りません。差の大きさ、単位、標本数も見て、実用上の意味を別に検討します。","差が小さくても、標本数がとても多いとどうなりますか。"],
 ["結果を見てから上側検定と下側検定を選んでよいですか。","よくありません。結果に都合のよい側を選ぶと予定した誤判定率が保てません。対立仮説を先に決めます。","検定の計画を立てる時点を考えます。"],
 ["無作為でない回答でも、人数が大きければ検定結果を住民全体へ広げてよいですか。","そのまま広げられません。計算上の有意性では抽出の偏りを解決できません。","母集団への対応を先に点検します。"],
 ["帰無仮説を棄却したら、対立仮説は絶対に正しいですか。","絶対とはいえません。帰無仮説が正しいのに棄却する誤りもあり得ます。モデルの仮定も点検します。","有意水準は、どんな誤りを抑えるための基準ですか。"],
 ["偶然変動のモデルに独立性が必要なのに、同じ人へ繰り返し尋ねた回答を独立な標本としてよいですか。","通常はできません。同じ人の回答は関係する可能性があり、標準誤差の計算を見直す必要があります。","観測どうしの関係を点検します。"],
 ["差が大きく見えるという理由だけで、計画していた有意水準を変更してよいですか。","よくありません。有意水準は事前に決め、変更した場合は当初と同じ検定結果とは扱いません。","結果に合わせて基準を選ぶと、予定した誤棄却の確率は保てますか。"]
]);
export const inferenceBanks=[
 B(chapter,"sampling","母集団と標本調査","誰について知りたいのかを決めてから、調べる人を選びます。",["母集団は知りたい対象全体、標本は実際に調べた一部です。無作為抽出は、選ぶ確率を明確にして抽出する方法です。","無作為は「適当に選ぶ」という意味ではありません。未回答、対象からの漏れ、質問の表現による偏りも確認します。有限集団から非復元で抽出した標本は厳密には独立ではなく、抽出率が十分小さい場合などに独立近似を使います。"],"計算の前に、母集団と選び方を確かめます。",[
  {...S("target","母集団と標本を分ける","知りたい全体と調べた一部を区別します。",population),
   example:{title:"どこまでが調査の対象？",prompt:m`工場で今日作った飲料 $600$ 本の内容量を調べるため、無作為に $30$ 本選びました。母集団と標本を答えなさい。`,steps:[
     {title:"",text:m`量を知りたいのは今日の $600$ 本全部なので、これが母集団です。量を測るために選んだ $30$ 本が標本です。`},
   ]}},
  {...S("bias","抽出方法の偏り","誰が選ばれにくいかを考えます。単純無作為抽出では、決まった人数のどの組合せも等確率で選ばれます。",sampling),
   example:{title:"無作為に選べば十分？",prompt:m`今日の飲料 $600$ 本の平均内容量を知りたいとき、午前の $300$ 本だけから無作為に $30$ 本選んでよいですか。`,steps:[
     {title:"",text:m`午後の製品は選ばれません。午前と午後で内容量に差があると偏るので、今日の全 $600$ 本から無作為に選びます。`},
   ]}}
 ],sec[0]),
 B(chapter,"sample-mean","標本平均の分布","一人ずつの値の散らばりと、平均の散らばりを区別します。",[m`独立で同じ分布に従う $n$ 個の値の平均は $E(\overline X)=\mu,V(\overline X)=\frac{\sigma^2}{n}$。標準誤差は $\frac{\sigma}{\sqrt n}$ です。`,m`母集団が正規分布なら標本平均も正規分布です。そうでなくても有限な分散などの条件の下で、十分大きい標本数なら正規分布で近似できます（中心極限定理）。必要な標本数は分布の形にもよります。`],"標本数が増えると、平均の標準誤差が小さくなります。",[
  {...S("variance","平均の分散",m`独立な和を $n$ で割った分散を計算します。`,nums.map(n=>meanDist(n,true))),
   example:{title:"和から平均に直す",prompt:m`正規分布 $N(40,16)$ から独立に $4$ 個取ります。標本平均 $\overline X$ の期待値と分散を求めなさい。`,steps:[
     {title:"",text:m`まず和を $S$ とします。独立なので分散も足せます。`,tex:m`E(S)=4\times40,\quad V(S)=4\times16`},
     {title:"",text:m`$\overline X=\frac S4$ なので、期待値は $\frac{4\times40}4=40$。分散は $4^2$ で割ります。`,tex:m`V(\overline X)=\frac{4\times16}{4^2}=4`},
   ]}},
  {...S("error","平均の標準誤差","分散の平方根を取ります。",nums.map(n=>meanDist(n))),
   example:{title:"個数を4倍にすると",prompt:m`正規分布 $N(40,16)$ から独立に取る個数 $n$ を $4$ から $16$ に増やすと、標本平均の標準誤差は何倍ですか。`,steps:[
     {title:"",text:m`母標準偏差は $\sqrt{16}=4$。標準誤差はこれを $\sqrt n$ で割った値です。`,tex:m`\mathrm{SE}=\frac{4}{\sqrt n}`},
     {title:"",text:m`標準誤差は $\frac4{\sqrt4}=2$ から $\frac4{\sqrt{16}}=1$ になり、$\frac12$ 倍です。分布は $40$ を中心に狭くなります。`,drawing:{kind:"distribution-cases",task:{mode:"means"}}},
   ]}}
 ],sec[0]),
 B(chapter,"binomial-normal","二項分布の正規近似","回数の分布を連続的な曲線で近似します。",[m`二項分布 $B(n,p)$ は $np,n(1-p)$ がともに十分大きいとき $N(np,np(1-p))$ で近似できます。端に極端に偏る場合は注意が必要です。`,m`整数の値 $k$ は幅一の区間に対応させられます。連続補正では、$X\ge k$ なら $Y\ge k-\frac12$、$X\le k$ なら $Y\le k+\frac12$ とします。近似値と厳密な二項確率は同一ではありません。`],"近似を使える状況と、補正の有無を明記します。",[
  {...S("probability","補正しない近似","平均と標準偏差を計算します。",nums.map(n=>normalApprox(n))),
   example:{title:"補正なしで近似する",prompt:m`$X\sim B(400,0.2)$。連続補正なしで $P(X\ge74)$ を正規近似しなさい。標準正規分布の表より $P(0\le Z\le0.75)\approx0.2734$。`,steps:[
     {title:"",text:m`成功は平均 $80$ 回、失敗は平均 $320$ 回。ともに十分多く、標準偏差は $\sqrt{80\times0.8}=8$。$74$ をそのまま標準化します。`,tex:m`\frac{74-80}{8}=-0.75`,drawing:{kind:"probability",task:{kind:"tail",boundary:-.75}}},
     {title:"",text:m`境目が平均の左なので、右半分に $-0.75$ から $0$ までの面積を足します。`,tex:m`P(X\ge74)\approx0.5+0.2734=0.7734`},
   ]}},
  {...S("boundary","連続補正の境界","整数の境界を半分だけ外へ動かします。",nums.map(n=>normalApprox(n,true))),
   example:{title:"境界は棒のどちらの端？",prompt:m`$X\sim B(400,0.2)$。$P(X\le74)$ を正規近似するとき、連続補正後の境界を求め、標準化しなさい。`,steps:[
     {title:"",text:m`$74$ 以下なので、$74$ の棒全体が残るよう、中心から右端の $74.5$ に境界を移します。`,drawing:{kind:"distribution-cases",task:{mode:"boundary"}}},
     {title:"",text:m`平均は $400\times0.2=80$、標準偏差は $\sqrt{80\times0.8}=8$。境目は平均の左です。`,tex:m`\frac{74.5-80}{8}=-\frac{11}{16}`},
   ]}}
 ],sec[0]),
 B(chapter,"mean-interval","母平均の区間推定","標本平均の周りに、誤差を見込んだ区間を作ります。",[m`正規母集団、母標準偏差 $\sigma$ が既知、独立な無作為標本なら、$95\%$ 信頼区間は $\overline x\pm1.96\frac{\sigma}{\sqrt n}$ です。`,m`標準化した標本平均が $-1.96$ から $1.96$ に入る確率は約 $0.95$。この不等式を母平均について解くと、標本平均の前後に $1.96\frac{\sigma}{\sqrt n}$ ずつ取る区間になります。`,m`母標準偏差が未知の場合、十分な大標本で近似が妥当なら標本からの推定値で置き換えます。ここで標本の標準偏差は、平均との差の二乗の平均の平方根です。小標本に同じ方法を無条件では使えません。`],"平均の区間には、平均の標準誤差を使います。",[
  {...S("known","母標準偏差が既知","既知の標準偏差と標本数を使います。",nums.map(n=>meanCI(n))),
   example:{title:"母標準偏差が分かるとき",prompt:m`正規母集団から独立に $64$ 個取り、標本平均は $30$、既知の母標準偏差は $6$ です。$1.96$ を使い、母平均の $95\%$ 信頼区間を求めなさい。`,steps:[
     {title:"",text:m`区間の幅を決めるのは、個々の値の標準偏差 $6$ ではなく、標本平均の標準誤差です。`,tex:m`\mathrm{SE}=\frac{6}{\sqrt{64}}=0.75`},
     {title:"",text:m`標本平均 $30$ の左右に $1.96\times0.75=1.47$ ずつ取ります。`,tex:m`[28.53,\ 31.47]`,drawing:{kind:"interval-estimate",task:{mode:"mean",mean:30,deviation:6,count:64}}},
   ]}},
  {...S("estimated","大標本で標準偏差を推定","母標準偏差の代用であることを明記します。",nums.map(n=>meanCI(n,true))),
   example:{title:"母標準偏差が未知のとき",prompt:m`独立な無作為標本 $144$ 個の平均は $30$、標準偏差は $6$ です。大標本の正規近似が妥当として、$1.96$ で母平均の近似的な $95\%$ 信頼区間を求めなさい。`,steps:[
     {title:"",text:m`母標準偏差が未知なので、標本から求めた $6$ を使って標準誤差を推定します。`,tex:m`\widehat{\mathrm{SE}}=\frac6{\sqrt{144}}=0.5`},
     {title:"",text:m`中心は標本平均 $30$。その左右に $1.96\times0.5=0.98$ ずつ取ります。`,tex:m`[29.02,\ 30.98]`,drawing:{kind:"interval-estimate",task:{mode:"mean",mean:30,deviation:6,count:144}}},
   ]}}
 ],sec[1]),
 B(chapter,"proportion-interval","母比率の区間推定","人数を割合に直し、標本による変動を考えます。",[m`標本比率 $\widehat p$ と標本数 $n$ から、近似的な $95\%$ 信頼区間は $\widehat p\pm1.96\sqrt{\frac{\widehat p(1-\widehat p)}n}$。独立な無作為標本で、成功と失敗がともに十分多い場合に用います。`,m`賛成なら一、そうでなければ$0$という変数の平均が標本比率です。一人分の分散 $p(1-p)$ を $n$ で割ると平均の分散になり、未知の $p$ を $\widehat p$ で置き換えて標準誤差を推定します。`,m`比率が$0$や一に近い小標本では、この近似は不適切になり得ます。区間が確率の範囲を外れたとき、単に切り詰めて正確な区間と称してはいけません。`],"標本の人数と比率を混同せず、近似条件を確かめます。",[
  {...S("interval","比率の区間を計算する","割合の標準誤差を使います。",nums.map(n=>propCI(n))),
   example:{title:"賛成の割合を推定する",prompt:m`独立な無作為標本 $625$ 人中 $225$ 人が賛成です。$1.96$ を使い、母比率の近似的な $95\%$ 信頼区間を小数第 $3$ 位まで求めなさい。`,steps:[
     {title:"",text:m`賛成 $225$ 人、それ以外 $400$ 人で、どちらも十分多いので正規近似を使います。`,tex:m`\widehat p=\frac{225}{625}=0.36`},
     {title:"",text:m`未知の母比率の代わりに、標本比率 $0.36$ で標準誤差を見積もります。`,tex:m`\widehat{\mathrm{SE}}=\sqrt{\frac{0.36\times0.64}{625}}=0.0192`},
     {title:"",text:m`$0.36$ から左右に $1.96\times0.0192=0.037632$ ずつ取ってから、両端を丸めます。`,tex:m`[0.322,\ 0.398]`,drawing:{kind:"interval-estimate",task:{mode:"proportion",success:225,count:625}}},
   ]}},
  {...S("size","標本数と区間の幅","平方根に反比例する関係を使います。",nums.map(n=>propCI(n,true))),
   example:{title:"人数と区間の幅",prompt:m`独立な無作為標本を $400$ 人から $625$ 人に増やすと、母比率の信頼区間の幅は何倍ですか。標本比率・信頼係数は同じで、正規近似が使えるとします。`,steps:[
     {title:"",text:m`幅は標準誤差に比例し、人数の平方根に反比例するので、$\sqrt{\frac{400}{625}}=\frac45$ 倍です。`,drawing:{kind:"interval-estimate",task:{mode:"size",from:400,to:625}}},
   ]}}
 ],sec[1]),
 B(chapter,"two-sided-test","両側検定","仮説を仮定したとき、両方向の大きなずれを調べます。",[m`帰無仮説 $H_0$ を仮定し、観測結果がその下でどれほど珍しいか調べます。$H_1:\mu\ne\mu_0$ は両方向を見る対立仮説です。`,m`母標準偏差既知の正規母集団では $z=\frac{\overline x-\mu_0}{\frac{\sigma}{\sqrt n}}$。有意水準 $5\%$ の両側検定は $|z|>1.96$ を棄却域とします。比率の検定の標準誤差は、標本比率でなく帰無仮説の比率を使います。`],"仮説・条件・統計量・棄却域・言葉による結論の順に書きます。",[
  {...S("mean","母平均の両側検定","標準誤差何個分のずれかを計算します。",nums.map((_,i)=>testMean(i))),
   example:{title:"平均は30と異なる？",prompt:m`正規母集団の母標準偏差は既知の $4$。独立な無作為標本 $64$ 個の平均は $29.1$ です。$H_0:\mu=30$、$H_1:\mu\ne30$ を有意水準 $5\%$ で検定しなさい。境界は $\pm1.96$ です。`,steps:[
     {title:"",text:m`大きくても小さくても、$30$ から遠いほど「異なる」根拠になります。左右の端が棄却域です。`},
     {title:"",text:m`標準誤差は $\frac4{\sqrt{64}}=0.5$。仮説の平均 $30$ からのずれを $0.5$ で割ります。`,tex:m`z=\frac{29.1-30}{0.5}=-1.8`},
     {title:"",text:m`$|z|=1.8<1.96$ なので $H_0$ を棄却しません。平均が $30$ と異なる証拠は不十分です。`,drawing:{kind:"test-region",task:{mode:"two",z:-1.8}}},
   ]}},
  {...S("proportion","母比率の両側検定","帰無仮説の比率で標準化します。",nums.map(propTest)),
   example:{title:"どの比率で標準化する？",prompt:m`独立な無作為標本 $625$ 人中 $252$ 人が賛成です。賛成率の $H_0:p=0.36$、$H_1:p\ne0.36$ を正規近似で検定しなさい。有意水準は $5\%$、境界は $\pm1.96$ です。`,steps:[
     {title:"",text:m`$H_0$ の下で、賛成とそれ以外の期待人数は $225$ 人と $400$ 人。ともに大きいので正規近似を使います。`},
     {title:"",text:m`標本比率は $\frac{252}{625}=0.4032$。標準誤差は仮説の $0.36$ を使うので $\sqrt{\frac{0.36\times0.64}{625}}=0.0192$ です。`,tex:m`z=\frac{0.4032-0.36}{0.0192}=2.25`},
     {title:"",text:m`$2.25>1.96$ なので $H_0$ を棄却します。賛成率が $0.36$ と異なる根拠があります。`,drawing:{kind:"test-region",task:{mode:"two",z:2.25}}},
   ]}}
 ],sec[2]),
 B(chapter,"one-sided-test","片側検定","増えたか、減ったかという目的に合わせて片側を調べます。",[m`$H_1:\mu>\mu_0$ は上側、$H_1:\mu<\mu_0$ は下側です。有意水準 $5\%$ の標準正規分布の境界は約 $\pm1.645$ です。`,m`データを見てから都合よく側を選びません。反対側へ大きくずれた結果は、その対立仮説を支持する証拠にはなりません。`],"対立仮説の向きと棄却域の向きを一致させます。",[
  {...S("upper","上側の検定","増加という目的に合わせて上側を見ます。",nums.map((_,i)=>testMean(i,1))),
   example:{title:"30を超えるか",prompt:m`調査前に $H_0:\mu=30$、$H_1:\mu>30$ と決めました。正規母集団の母標準偏差は既知の $4$。独立な無作為標本 $64$ 個の平均は $29.1$ です。有意水準 $5\%$、境界 $1.645$ で検定しなさい。`,steps:[
     {title:"",text:m`平均が大きいほど対立仮説を支持します。棄却域は右端の $z>1.645$ です。`},
     {title:"",text:m`標準誤差は $\frac4{\sqrt{64}}=0.5$。仮説の平均 $30$ からのずれを $0.5$ で割ります。`,tex:m`z=\frac{29.1-30}{0.5}=-1.8`},
     {title:"",text:m`$z=-1.8$ は棄却域と反対側です。$H_0$ を棄却せず、平均が $30$ を超えるとはいえません。`,drawing:{kind:"test-region",task:{mode:"upper",z:-1.8}}},
   ]}},
  {...S("lower","下側の検定","減少という目的に合わせて下側を見ます。",nums.map((_,i)=>testMean(i,-1))),
   example:{title:"30を下回るか",prompt:m`調査前に $H_0:\mu=30$、$H_1:\mu<30$ と決めました。正規母集団の母標準偏差は既知の $4$。独立な無作為標本 $64$ 個の平均は $29.1$ です。有意水準 $5\%$、境界 $-1.645$ で検定しなさい。`,steps:[
     {title:"",text:m`平均が小さいほど対立仮説を支持します。棄却域は左端の $z<-1.645$ です。`},
     {title:"",text:m`標準誤差は $\frac4{\sqrt{64}}=0.5$。仮説の平均 $30$ からのずれを $0.5$ で割ります。`,tex:m`z=\frac{29.1-30}{0.5}=-1.8`},
     {title:"",text:m`$-1.8<-1.645$ なので $H_0$ を棄却します。平均が $30$ を下回る根拠があります。`,drawing:{kind:"test-region",task:{mode:"lower",z:-1.8}}},
   ]}}
 ],sec[2]),
 B(chapter,"inference-meaning","推定・検定の結論の読み方","計算で言えることと、言えないことを区別します。",[m`信頼係数は区間を作る手順の性質です。母数は固定され、抽出ごとに区間が変わります。`,m`有意水準は帰無仮説が真のときの誤棄却の基準です。非棄却は帰無仮説の証明ではありません。偶然変動だけでなく、抽出やモデルの仮定も点検します。`],"対象、条件、誤差の意味を添えて結論を述べます。",[S("interval","信頼区間の意味","何が固定され、何が変わるかを考えます。",ciMeaning),S("testing","検定の結論と限界","帰無仮説を条件とする確率の意味を読みます。",testMeaning)],sec[2])
];
addRepairExample(inferenceBanks,"mb-sampling","bias",sampling[3]);
addRepairExample(inferenceBanks,"mb-two-sided-test","mean",testMean(1));
addRepairExample(inferenceBanks,"mb-one-sided-test","upper",testMean(3,1));
addRepairExample(inferenceBanks,"mb-one-sided-test","lower",testMean(3,-1));
addRepairExample(inferenceBanks,"mb-inference-meaning","interval",ciMeaning[1]);
addRepairExample(inferenceBanks,"mb-inference-meaning","interval",ciMeaning[2]);
addRepairExample(inferenceBanks,"mb-inference-meaning","testing",testMeaning[1]);
addRepairExample(inferenceBanks,"mb-inference-meaning","testing",testMeaning[3]);
export const inferenceChapter=finish(chapter,"inference",inferenceBanks,sec,{
 "mb-sampling-target":{
  prompt:m`全校生徒 $600$ 人のうち、$1$ 年生 $200$ 人の通学時間を知るため、$1$ 年生から無作為に $40$ 人を選んで調べました。母集団と標本を答えなさい。`,
  hint:"何人を調べたかと、誰のことを知りたいかを分けます。",
  answer:m`調べたいのは $1$ 年生全体なので、母集団は $1$ 年生 $200$ 人、標本はそのうち実際に調べた $40$ 人です。`,
  review:{
   prompt:m`全校生徒 $480$ 人の通学時間を知るため、$3$ 学年のそれぞれから無作為に $20$ 人ずつ選んで調べました。母集団と標本を人数とともに答えなさい。`,
   hint:"各学年から選んだ人を合わせると、調べたのは何人ですか。",
   answer:m`母集団は通学時間を知りたい全校生徒 $480$ 人です。標本は各学年で選んだ生徒を合わせた $20\times3=60$ 人です。`
  }
 },
 "mb-mean-interval-known":{
  prompt:m`母分散が $36$ と分かっている正規母集団から、独立に $16$ 個を無作為抽出しました。標本平均は $52$ です。$1.96$ を使って母平均の $95\%$ 信頼区間を求めなさい。`,
  hint:"分散と標準偏差のどちらが分かっていますか。標準誤差の式を確かめます。",
  answer:[
   m`母標準偏差は $\sqrt{36}=6$。標本平均の標準誤差は $\frac6{\sqrt{16}}=1.5$ です。`,
   m`標本平均 $52$ から左右に $1.96\times1.5=2.94$ ずつ取るので、信頼区間は約 $[49.06,54.94]$ です。`
  ],
  review:{
   prompt:m`正規母集団の母分散は $16$ と分かっています。独立な無作為標本 $64$ 個の平均は $27$ でした。$1.96$ を使い、母平均の $95\%$ 信頼区間を求めなさい。`,
   hint:"標本平均の分散を求めると、そこから標準誤差が分かります。",
   answer:[
    m`標本平均の分散は $\frac{16}{64}=\frac14$ なので、標準誤差は $\sqrt{\frac14}=0.5$ です。`,
    m`左右の幅はそれぞれ $1.96\times0.5=0.98$。中心は $27$ なので、信頼区間は約 $[26.02,27.98]$ です。`
   ]
  }
 },
 "mb-two-sided-test-mean":{
  prompt:m`正規母集団の母標準偏差は $12$ と分かっています。独立に $36$ 個を無作為抽出しました。標本平均は $95.6$ です。$H_0:\mu=100$ に対し $H_1:\mu\ne100$ を有意水準 $5\%$ で検定しなさい。両側の境界は $\pm1.96$ です。`,
  hint:"平均が小さい側のずれも、対立仮説に含まれますか。",
  answer:[
   m`標準誤差は $\frac{12}{\sqrt{36}}=2$。帰無仮説の平均を基準にすると $z=\frac{95.6-100}{2}=-2.2$ です。`,
   m`両側検定なので左側も調べます。$-2.2<-1.96$ より帰無仮説を棄却します。`
  ],
  review:{
   prompt:m`正規母集団の母標準偏差は $8$ と分かっています。独立に $16$ 個を無作為抽出しました。標本平均は $103.6$ です。$H_0:\mu=100$ に対し $H_1:\mu\ne100$ を有意水準 $5\%$ で検定しなさい。両側の境界は $\pm1.96$ です。`,
   hint:"平均のずれを、個々の値と標本平均のどちらのばらつきで測りますか。",
   answer:[
    m`標準誤差は $\frac8{\sqrt{16}}=2$。帰無仮説の平均を基準にすると $z=\frac{103.6-100}{2}=1.8$ です。`,
    m`$-1.96<1.8<1.96$ なので帰無仮説を棄却しません。母平均が $100$ と異なると判断するには証拠が足りません。`
   ]
  }
 },
 "mb-sampling-bias":{
  prompt:m`全校に $30$ 人ずつのクラスが $10$ 組あります。くじで等確率に $1$ クラスを選び、その全員を調べます。全校から $30$ 人を単純無作為抽出したといえますか。`,
  hint:"違うクラスの生徒が同時に選ばれることはありますか。",
  answer:m`いいえ。各生徒が選ばれる確率は $\frac1{10}$ ですが、複数のクラスにまたがる組は選ばれません。どの $30$ 人の組も等確率、という条件を満たしません。`,
  review:{
   prompt:m`男女 $20$ 人ずつのクラスで、男女からそれぞれ $5$ 人ずつを無作為に選びます。クラス全体からの $10$ 人の単純無作為抽出ですか。`,
   hint:"男女の人数が違う組も選ばれますか。",
   answer:m`いいえ。例えば男子 $6$ 人、女子 $4$ 人の組は選ばれません。各人の選ばれる確率が等しくても、すべての組が等確率にはなりません。`
  }
 },
},{
 "mb-one-sided-test-upper":[2,3,5,6,7],
 "mb-inference-meaning-testing":[1,2,3,4,5,6,7],
 "mb-inference-meaning-interval":[1,2,3,4,5,6,7]
});
import {refineInference} from "./inference-review-decisions";
refineInference(inferenceBanks.find(b=>b.lesson.slug==="mb-inference-meaning")!,inferenceChapter);
