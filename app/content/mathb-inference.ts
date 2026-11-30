import {worked} from "./mathb-worked";
import {B,S,m,q,nums,checked,finish,type Q} from "./mathb-authoring";
import {decimal} from "./mathb-distributions";
import {addRepairExample} from "./matha-authoring";
const chapter="統計的な推測",sec=["標本から分布へ","母集団を推定する","仮説を検定する"];
const words=(rows:[string,string,string][]):Q[]=>rows.map(([prompt,answer,hint])=>worked(q(prompt,answer,hint,answer)));
const sampling=words([
 ["全校生徒の通学時間を知りたいとき、朝早く来た人だけを調べてよいですか。","偏るおそれがあります。到着時刻と通学時間が関係する可能性があるので、全校名簿から無作為に選びます。","選ばれやすさが調べたい量と関係しないか考えます。"],
 ["市民全体の意見を知るため、サイトで回答者を募集しました。人数が多ければ無作為標本ですか。","違います。サイトを使う人や回答したい人に偏る可能性があります。人数だけでは選び方の偏りは消えません。","回答しない人がどのような人か考えます。"],
 ["学校全体の読書時間を、図書委員だけに尋ねて推定してよいですか。","図書委員の読書傾向が全体と違う可能性があるため、そのまま全体へ広げられません。全校名簿から無作為に選びます。","対象集団と実際に選んだ集団を比べます。"],
 ["全校名簿の各人に番号を付け、偏りのない乱数で重複なく抽出しました。これは単純無作為抽出ですか。","はい。各組合せが同じ確率になるよう選べていれば単純無作為抽出です。ただし未回答者による偏りは別に確認します。","抽出の方法と、回答が得られたかを分けます。"],
 ["昼間に駅で聞いた回答を、町の全住民の回答として扱えますか。","その時間に駅へ来ない住民が選ばれにくいため、そのまま町全体を代表するとはいえません。","場所と時間で誰が抜けるか考えます。"],
 ["全社員の働き方を知るため、管理職だけを調べました。十分ですか。","十分ではありません。職種や立場による偏りがあります。全社員を対象に無作為に選ぶなど設計を見直します。","対象集団の一部だけに限っていないか考えます。"],
 ["無作為に選んだ生徒のうち、半数が未回答でした。抽出が無作為なら偏りはありませんか。","いいえ。未回答と調査内容が関係する可能性があります。回答者と未回答者の違いを確認します。","抽出後にも偏りが生じ得ます。"],
 ["学年別に人数に比例して無作為抽出しました。全校を調べる方法として考えられますか。","はい。学年を層とする層化抽出です。各層で無作為に選び、人数比を保って集計します。","層ごとの選び方と集計の重みを確かめます。"]
]);
const population=nums.map(n=>q(m`ある学校の全生徒 $${n*100}$ 人の睡眠時間を知るため、無作為に選んだ $${n*10}$ 人に尋ねました。母集団と標本を答えなさい。`,m`母集団は全生徒 $${n*100}$ 人、標本は選ばれた $${n*10}$ 人。`,"知りたい対象全体と、実際に調べた一部を分けます。",m`睡眠時間を知りたいのは全校生徒。そこから抽出した $${n*10}$ 人が標本です。`));
const meanDist=(n:number,variance=false)=>{
 const count=n*n,v=variance?36/count:6/n;
 return checked(variance?"sample-var":"sample-sd",[count,36],v,m`母平均 $50$、母分散 $36$ の母集団から、独立に同じ分布に従う標本を $${count}$ 個取ります。標本平均の${variance?"期待値と分散":"標準偏差（標準誤差）"}を求めなさい。`,
 variance?m`期待値 $50$、分散 $\frac{36}{${count}}$。`:m`$\frac6{${n}}$。`,
 variance?"独立な和では分散を足し、平均にするときは標本数の二乗で割ります。":"平均の分散を求め、その平方根を取ります。",
 m`$\overline X=\frac{X_1+\cdots+X_{${count}}}{${count}}$。独立なので $V(\overline X)=\frac{${count}\times36}{${count}^2}=\frac{36}{${count}}$。`+(variance?m`$E(\overline X)=50$。`:m`標準誤差は $\sqrt{\frac{36}{${count}}}=\frac6{${n}}$。`));
};
const normalApprox=(n:number,correction=false)=>{
 const trials=100*n*n,mu=trials/2,sd=5*n;
 if(correction)return q(m`$X\sim B(${trials},\frac12)$ の $P(X\ge${mu+sd})$ を正規近似します。連続補正後の正規変数の境界と標準化した境界を書きなさい。`,
 m`境界は $${mu+sd} -\frac12$、標準化すると $1-\frac1{${2*sd}}$。`,
 "整数一個分を幅一の区間に対応させ、下端を半分下げます。",
 m`$Y\sim N(${mu},${trials/4})$ として $P(X\ge${mu+sd})\approx P(Y\ge${mu+sd}-\frac12)$。$Z=\frac{Y-${mu}}{${sd}}$ より下端は $1-\frac1{${2*sd}}$。`);
 return checked("normal-approx",[trials],.1587,m`$X\sim B(${trials},\frac12)$ です。連続補正をしない正規近似で $P(X\ge${mu+sd})$ を求めなさい。$P(0\le Z\le1)\approx0.3413$ を使います。`,m`約 $0.1587$。`,"二項分布の平均と分散から、近似する正規分布を決めます。",m`$np=${mu},n(1-p)=${mu}$ は十分大きい値です。平均 $${mu}$、標準偏差 $${sd}$。境界は平均より標準偏差一個分上です。$\frac12-0.3413=0.1587$。`);
};
function meanCI(n: number, unknown = false): Q {
 const mean = 40+n, sd = unknown ? 8 : 10, se = sd/10, margin = 1.96*se;
 const sample = unknown ? '有限な分散をもち、大標本の正規近似が妥当な母集団' : '正規母集団';
 const deviation = unknown ? '標本から求めた標準偏差' : '既知の母標準偏差';
 const prompt = m`${sample}から独立に $100$ 個を無作為抽出しました。標本平均は $${mean}$、${deviation}は $${sd}$ です。母平均の${unknown?'近似的な':''} $95\%$ 信頼区間を求めなさい。$1.96$ を使います。`;
 const answer = m`約 $[${decimal(mean-margin)},${decimal(mean+margin)}]$。`;
 const error = m`平均の標準誤差${unknown?'の推定値':''}は $\frac{${sd}}{\sqrt{100}}=${se}$。`;
 const width = m`標本平均 $${mean}$ から左右に $1.96\times${se}=${decimal(margin)}$ ずつ取ります。`;
 const hint = unknown ? '母標準偏差の代わりに標本の標準偏差を使います。' : '既知の母標準偏差を、標本数の平方根で割ります。';
 const working = `${error}${width}${answer}`;
 return {...checked(unknown?'ci-unknown':'ci-known',[mean,sd,100],margin,prompt,answer,hint,working),
  steps: [{title:'平均のばらつき',text:error}, {title:'区間の両端',text:`${width}${answer}`}], answerInSteps:true};
}
const propCI=(n:number,width=false)=>{
 const p=n/10,success=40*n,failure=400-success,margin=1.96*Math.sqrt(p*(1-p)/400);
 if(width)return checked("sample-size-width",[n*n*100],.5,m`この正規近似による区間で、近似条件を満たすとします。同じ信頼係数、同じ標本比率で、標本数を $${n*n*100}$ から $${n*n*400}$ にすると、母比率の信頼区間の幅は何倍ですか。`,m`$\frac12$ 倍。`,"幅は標本数の平方根に反比例します。",m`標本数が $4$ 倍なので、標準誤差は $\frac1{\sqrt4}=\frac12$ 倍です。信頼区間の幅も同じ倍率です。`);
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
 [m`得られた信頼区間に、個人の測定値の $95\%$ が入るという意味ですか。`,"違います。母平均の信頼区間は母平均を推定するものです。個々の測定値の範囲ではありません。","何を推定する区間かを確認します。"],
 ["信頼区間が狭ければ、抽出の偏りも小さいといえますか。","いえません。区間の幅が表す標本の偶然変動と、偏った選び方による誤差は別です。","抽出方法と標準誤差を分けます。"],
 [m`同じ標本で信頼係数を $95\%$ から $99\%$ にすると区間はどうなりますか。`,"母数を含む割合を高めるため、通常は区間が広くなります。","広さと信頼係数の関係を考えます。"],
 ["一つの信頼区間が母平均を含むか、計算後に断定できますか。","未知の母平均が分からなければ断定できません。信頼係数は区間作成手順の性質です。","母平均は未知の固定値です。"],
 ["標本数を増やすと、どんな調査でも正しい母平均へ近づきますか。","いいえ。無作為抽出などの条件が重要です。偏りのある標本を増やしても、その偏りは解消しません。","量を増やすことと選び方を直すことを区別します。"],
 ["母比率の信頼区間に半分が含まれています。母比率は半分と確定しますか。","確定しません。半分を含む複数の値が、用いた推定方法でデータと整合しているということです。","区間推定は一点の確定ではありません。"],
 ["二つの調査の信頼区間が違うとき、一方が必ず誤りですか。","そうとは限りません。標本による偶然変動や、調査対象・方法の違いを確認する必要があります。","標本と対象条件を確認します。"]
]);
const testMeaning=words([
 [m`有意水準 $5\%$ は、観測後に帰無仮説が正しい確率が $5\%$ という意味ですか。`,"違います。帰無仮説が正しいと仮定したとき、誤って棄却する確率を抑える基準です。","仮定している条件の向きを確認します。"],
 ["棄却できなかったので、帰無仮説を証明したといえますか。","いえません。今回のデータでは棄却するだけの証拠がなかったという結論です。","証拠の不足と真であることを分けます。"],
 ["有意差があれば、実用上も大きな差ですか。","限りません。差の大きさ、単位、標本数も見て、実用上の意味を別に検討します。","有意性と効果の大きさは別です。"],
 ["結果を見てから上側検定と下側検定を選んでよいですか。","よくありません。結果に都合のよい側を選ぶと予定した誤判定率が保てません。対立仮説を先に決めます。","検定の計画を立てる時点を考えます。"],
 ["無作為でない回答でも、人数が大きければ検定結果を住民全体へ広げてよいですか。","そのまま広げられません。計算上の有意性では抽出の偏りを解決できません。","母集団への対応を先に点検します。"],
 ["帰無仮説を棄却したら、対立仮説は絶対に正しいですか。","絶対とはいえません。帰無仮説が正しいのに棄却する誤りもあり得ます。モデルの仮定も点検します。","検定には誤りの可能性があります。"],
 ["偶然変動のモデルに独立性が必要なのに、同じ人へ繰り返し尋ねた回答を独立な標本としてよいですか。","通常はできません。同じ人の回答は関係する可能性があり、標準誤差の計算を見直す必要があります。","観測どうしの関係を点検します。"],
 ["差が大きく見えるという理由だけで、計画していた有意水準を変更してよいですか。","よくありません。有意水準は事前に決め、変更した場合は当初と同じ検定結果とは扱いません。","判定基準をデータに合わせて変えないことが重要です。"]
]);
export const inferenceBanks=[
 B(chapter,"sampling","母集団と標本調査","誰について知りたいのかを決めてから、調べる人を選びます。",["母集団は知りたい対象全体、標本は実際に調べた一部です。無作為抽出は、選ぶ確率を明確にして抽出する方法です。","無作為は「適当に選ぶ」という意味ではありません。未回答、対象からの漏れ、質問の表現による偏りも確認します。有限集団から非復元で抽出した標本は厳密には独立ではなく、抽出率が十分小さい場合などに独立近似を使います。"],"計算の前に、母集団と選び方を確かめます。",[S("target","母集団と標本を分ける","知りたい全体と調べた一部を区別します。",population),S("bias","抽出方法の偏り","誰が選ばれにくいかを考えます。",sampling)],sec[0]),
 B(chapter,"sample-mean","標本平均の分布","一人ずつの値の散らばりと、平均の散らばりを区別します。",[m`独立で同じ分布に従う $n$ 個の値の平均は $E(\overline X)=\mu,V(\overline X)=\frac{\sigma^2}{n}$。標準誤差は $\frac{\sigma}{\sqrt n}$ です。`,m`母集団が正規分布なら標本平均も正規分布です。そうでなくても有限な分散などの条件の下で、十分大きい標本数なら正規分布で近似できます（中心極限定理）。必要な標本数は分布の形にもよります。`],"標本数が増えると、平均の標準誤差が小さくなります。",[S("variance","平均の分散",m`独立な和を $n$ で割った分散を計算します。`,nums.map(n=>meanDist(n,true))),S("error","平均の標準誤差","分散の平方根を取ります。",nums.map(n=>meanDist(n)))],sec[0]),
 B(chapter,"binomial-normal","二項分布の正規近似","回数の分布を連続的な曲線で近似します。",[m`二項分布 $B(n,p)$ は $np,n(1-p)$ がともに十分大きいとき $N(np,np(1-p))$ で近似できます。端に極端に偏る場合は注意が必要です。`,m`整数の値 $k$ は幅一の区間に対応させられます。例えば $X\ge k$ の連続補正は、正規変数 $Y\ge k-\frac12$。近似値と厳密な二項確率は同一ではありません。`],"近似を使える状況と、補正の有無を明記します。",[S("probability","補正しない近似","平均と標準偏差を計算します。",nums.map(n=>normalApprox(n))),S("boundary","連続補正の境界","整数の境界を半分だけ外へ動かします。",nums.map(n=>normalApprox(n,true)))],sec[0]),
 B(chapter,"mean-interval","母平均の区間推定","標本平均の周りに、誤差を見込んだ区間を作ります。",[m`正規母集団、母標準偏差 $\sigma$ が既知、独立な無作為標本なら、$95\%$ 信頼区間は $\overline x\pm1.96\frac{\sigma}{\sqrt n}$ です。`,m`標準化した標本平均が $-1.96$ から $1.96$ に入る確率は約 $0.95$。この不等式を母平均について解くと、標本平均の前後に $1.96\frac{\sigma}{\sqrt n}$ ずつ取る区間になります。`,m`母標準偏差が未知の場合、十分な大標本で近似が妥当なら標本からの推定値で置き換えます。ここで標本の標準偏差は、平均との差の二乗の平均の平方根です。小標本に同じ方法を無条件では使えません。`],"平均の区間には、平均の標準誤差を使います。",[S("known","母標準偏差が既知","既知の標準偏差と標本数を使います。",nums.map(n=>meanCI(n))),S("estimated","大標本で標準偏差を推定","母標準偏差の代用であることを明記します。",nums.map(n=>meanCI(n,true)))],sec[1]),
 B(chapter,"proportion-interval","母比率の区間推定","人数を割合に直し、標本による変動を考えます。",[m`標本比率 $\widehat p$ と標本数 $n$ から、近似的な $95\%$ 信頼区間は $\widehat p\pm1.96\sqrt{\frac{\widehat p(1-\widehat p)}n}$。独立な無作為標本で、成功と失敗がともに十分多い場合に用います。`,m`賛成なら一、そうでなければ$0$という変数の平均が標本比率です。一人分の分散 $p(1-p)$ を $n$ で割ると平均の分散になり、未知の $p$ を $\widehat p$ で置き換えて標準誤差を推定します。`,m`比率が$0$や一に近い小標本では、この近似は不適切になり得ます。区間が確率の範囲を外れたとき、単に切り詰めて正確な区間と称してはいけません。`],"標本の人数と比率を混同せず、近似条件を確かめます。",[S("interval","比率の区間を計算する","割合の標準誤差を使います。",nums.map(n=>propCI(n))),S("size","標本数と区間の幅","平方根に反比例する関係を使います。",nums.map(n=>propCI(n,true)))],sec[1]),
 B(chapter,"two-sided-test","両側検定","仮説を仮定したとき、両方向の大きなずれを調べます。",[m`帰無仮説 $H_0$ を仮定し、観測結果がその下でどれほど珍しいか調べます。$H_1:\mu\ne\mu_0$ は両方向を見る対立仮説です。`,m`母標準偏差既知の正規母集団では $z=\frac{\overline x-\mu_0}{\frac{\sigma}{\sqrt n}}$。有意水準 $5\%$ の両側検定は $|z|>1.96$ を棄却域とします。比率の検定の標準誤差は、標本比率でなく帰無仮説の比率を使います。`],"仮説・条件・統計量・棄却域・言葉による結論の順に書きます。",[S("mean","母平均の両側検定","標準誤差何個分のずれかを計算します。",nums.map((_,i)=>testMean(i))),S("proportion","母比率の両側検定","帰無仮説の比率で標準化します。",nums.map(propTest))],sec[2]),
 B(chapter,"one-sided-test","片側検定","増えたか、減ったかという目的に合わせて片側を調べます。",[m`$H_1:\mu>\mu_0$ は上側、$H_1:\mu<\mu_0$ は下側です。有意水準 $5\%$ の標準正規分布の境界は約 $\pm1.645$ です。`,m`データを見てから都合よく側を選びません。反対側へ大きくずれた結果は、その対立仮説を支持する証拠にはなりません。`],"対立仮説の向きと棄却域の向きを一致させます。",[S("upper","上側の検定","増加という目的に合わせて上側を見ます。",nums.map((_,i)=>testMean(i,1))),S("lower","下側の検定","減少という目的に合わせて下側を見ます。",nums.map((_,i)=>testMean(i,-1)))],sec[2]),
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
 "mb-one-sided-test-upper":[2,3,5,6,7],
 "mb-inference-meaning-testing":[1,2,3,4,5,6,7],
 "mb-inference-meaning-interval":[1,2,3,4,5,6,7]
});
import {refineInference} from "./inference-review-decisions";
refineInference(inferenceBanks.find(b=>b.lesson.slug==="mb-inference-meaning")!,inferenceChapter);
