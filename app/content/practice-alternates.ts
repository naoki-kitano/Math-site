import { squareFrames, squareLengths, squareRemainder } from "./right-triangle-questions";
import { linePlane } from "./matha-space-questions";
import type { ReviewAlternate } from "./review-alternates";
const m = String.raw;

// The statement, illustration and explanation use the same edge as
// the lesson and chapter questions. Never carry over the original drawing.
function boxReview(edge:string,relation:string,reason:string):ReviewAlternate {
  const {prompt,hint,answer,steps}=linePlane(edge,"ABCD",relation,reason);
  if(!steps?.[0]?.drawing)throw Error("Missing line and plane diagram");
  return {kind:"paper",prompt,hint,answer,steps};
}

export const practiceAlternates = {
  "ma-space-lines-planes-line-plane-6-v1": boxReview("BG","一点で交わるが、垂直ではない",
    m`底面との交点は $B$ だけです。直角三角形 $BCG$ の $\angle CBG$ は鋭角なので、$BG$ は底面上の $BC$ と直角に交わりません。したがって底面に垂直ではありません。`),
  "ma-space-construction-check-ma-space-lines-planes-line-plane-3-v1": boxReview("FG","平行",
    m`上面と底面は平行です。$FG$ は上面に含まれ、底面と交わらないので、平面 $ABCD$ に平行です。`),
  "ma-space-construction-check-ma-space-lines-planes-line-plane-6-v1": boxReview("AH","一点で交わるが、垂直ではない",
    m`底面との交点は $A$ だけです。直角三角形 $ADH$ の $\angle DAH$ は鋭角です。$AH$ は底面上の $AD$ と垂直でないので、底面にも垂直ではありません。`),
  // 座標と関数の基礎の章末確認
  "jr-functions-check-jr-proportion-direct-4-v1": {
    kind: "paper", prompt: m`$y$ は $x$ に比例または反比例します。$(x,y)$ が $(2,9)$ と $(3,6)$ をとるとき、どちらかを理由とともに答え、式を求めなさい。`,
    hint: m`入力と出力の比と積を、二組の値で比べます。`,
    title: "変わらない量を探す", reason: m`$2\cdot9=3\cdot6=18$。比は違っても積は一定なので反比例し、$y=\dfrac{18}{x}$ です。`,
    answer: m`反比例し、$y=\dfrac{18}{x}$。`,
  },
  // 図形の基礎の章末確認
  "jr-geometry-check-jr-pythagoras-area-proof-4-v1": {
    kind: "paper", reserveDuringRepair:[squareRemainder.prompt],
    juniorDiagram:{kind:"square-areas",lengths:squareLengths},
    prompt: squareFrames+m`$c=${squareLengths.c},a=${squareLengths.a}$ なら $b=${squareLengths.c}-${squareLengths.a}$ ですか。面積で確かめなさい。`,
    hint: squareRemainder.hint,
    title: "引くのは長さか、面積か",
    reason: m`同じ枠から同じ4枚を除くので、余白の面積は等しく、$5^2=2^2+b^2$。したがって $b^2=25-4=21$ です。$3^2=9$ なので、$b$ は $5-2=3$ ではありません。`,
    answer: m`いいえ。$b^2=21$ で、$3^2=9$ とは異なります。`,
  },
  // データと確率の基礎の章末確認
  "jr-data-check-jr-probability-count-4-v1": {
    kind: "paper", prompt: m`青玉 $2$ 個と白玉 $6$ 個から、どの玉も同じ確率で一つ引きます。「青か白だから青の確率は $\dfrac12$」は正しいですか。理由も答えなさい。`,
    hint: m`同じ確率で選ばれるのは色ですか、玉一つずつですか。`,
    title: "同じ確率のものを数える", reason: m`同じ確率で選ばれる玉 $8$ 個のうち青は $2$ 個。青の確率は $\dfrac28=\dfrac14$ なので、半分にはなりません。`,
    answer: m`正しくありません。青の確率は $\dfrac14$ です。`,
  },
  // 平面ベクトルの章末確認
  "mc-vectors-check-guided-2-v1": {
    kind: "paper", prompt: m`$A(4,1),B(1,2)$ とします。$\overrightarrow{BA}$ を求め、$\vec u=(-6,2),\ \vec v=(1,3)$ のどちらがこれと平行で、どちらが垂直か示しなさい。`,
    hint: m`終点から始点の座標を引き、実数倍と内積を調べます。`,
    title: "実数倍と内積で確かめる", reason: m`$\overrightarrow{BA}=(4-1,1-2)=(3,-1)$。$\vec u$ はその $-2$ 倍なので平行です。$\vec v$ とは内積が $3-3=0$ なので垂直です。`,
    answer: m`$\overrightarrow{BA}=(3,-1)$。$\vec u$ は平行、$\vec v$ は垂直。`,
  },
  // 二項分布
  "mb-binomial-distribution-exact-1-v1": {
    kind: "paper", prompt: m`公平な硬貨を独立に $3$ 回投げます。表の回数を $X$ とするとき、$P(X=3)$ を求めなさい。`,
    hint: m`この場合に当てはまる表と裏の並びを思い浮かべます。`,
    title: "すべて表になる確率", reason: m`並びは表・表・表の一通り。各回は独立なので、$P(X=3)=\left(\dfrac12\right)^3=\dfrac18$ です。`,
    answer: m`$\dfrac18$`,
  },
  // 残差と予測の限界
  "mb-residuals-limits-2-v1": {
    kind: "paper", prompt: m`身長 $150$〜$180$ cm の人のデータから、身長で靴のサイズを予測する直線を作りました。身長 $165$ cm の人でも、予測が外れることはありますか。理由も答えなさい。`,
    hint: m`同じ身長の人の靴のサイズを考えます。`,
    title: "範囲内でもばらつく", reason: m`同じ身長でも靴のサイズにはばらつきがあります。直線は全体の傾向を表すので、観測範囲内でも外れることがあります。`,
    answer: m`あります。直線は傾向を表し、各観測点を通るとは限りません。`,
  },
  "mb-residuals-limits-3-v1": {
    kind: "paper", prompt: m`気温から電気使用量を予測します。散布図は気温の低い所と高い所で使用量が多く、中ほどで少ない形です。直線を当てはめる際の問題点は何ですか。`,
    hint: m`気温が上がるにつれて、使用量はどう変化しますか。`,
    title: "変化の向きを読む", reason: m`減少から増加へ向きが変わります。傾きが一定の直線ではこの形を表せないので、曲線も検討します。`,
    answer: m`直線のままでよいかを見直し、曲線も検討します。`,
  },
  "mb-residuals-limits-4-v1": {
    kind: "paper", prompt: m`走る距離と消費エネルギーの散布図に、傾向から離れた点が一つあります。直線に近づけるためだけに、この点を除いてよいですか。理由も答えなさい。`,
    hint: m`測り間違いと、実際に起きた珍しい結果を区別できますか。`,
    title: "外れた理由を調べる", reason: m`離れているだけでは測定ミスといえません。単位や記録を調べ、正しい観測なら、直線に近づけるために取り除くと傾向をゆがめます。`,
    answer: m`外れた理由を確認してから扱いを決めます。`,
  },
  "mb-residuals-limits-5-v1": {
    kind: "paper", prompt: m`摂氏での気温の予測式は $y=3x-4$ です。$x$ はそのままで、華氏 $F=1.8y+32$ に直した予測式の傾きと切片を求めなさい。`,
    hint: m`気温を表す式全体を括弧でくくって代入します。`,
    title: "換算式に予測式を入れる", reason: m`$F=1.8(3x-4)+32=5.4x+24.8$。傾きは $5.4$、切片は $24.8$ です。`,
    answer: m`傾き $5.4$、切片 $24.8$。`,
  },
  "mb-residuals-limits-1-v1": {
    kind: "paper", prompt: m`日ごとのアイスの販売数と冷房の使用時間に正の相関がありました。アイスの販売が冷房の使用を増やしたといえますか。理由も答えなさい。`,
    hint: m`両方に影響する別の量を考えます。`,
    title: "共通の原因を探す", reason: m`例えば気温が高い日に、販売数も使用時間も増えるかもしれません。相関だけで販売が原因だとはいえません。`,
    answer: m`相関だけでは原因といえません。`,
  },
  "mb-residuals-limits-6-v1": {
    kind: "paper", prompt: m`先月の売上をほぼ再現する予測式を先月のデータで作りました。今後もよく当たるか、どのデータで確かめますか。`,
    hint: m`式を作る際に見たことのある日と、ない日を区別します。`,
    title: "予測したい状況を再現する", reason: m`先月の偶然の変動にまで合わせた可能性があります。作成に使わなかった日の売上で、予測値と実測値の差を調べます。`,
    answer: m`使わなかった日のデータで誤差を調べます。`,
  },
  "mb-residuals-limits-7-v1": {
    kind: "paper", prompt: m`式 $A$ は晴天の日だけ、式 $B$ は雨天の日だけで誤差を測りました。どちらが正確かを公平に比べるには、どうしますか。`,
    hint: m`天気によって予測の難しさが違うかもしれません。`,
    title: "比べる条件をそろえる", reason: m`天気の違いが誤差に影響します。どちらの式を作るのにも使わなかった同じ日のデータで、同じ指標を使って比べます。`,
    answer: m`同じ未使用のデータで、同じ指標を使って比べます。`,
  },
  // 調査とシミュレーション
  "mb-survey-simulation-design-2-v1": {
    kind: "paper", prompt: m`公平なさいころを独立に $20$ 回投げたときに、6の目が出る回数を計算機で再現したい。どんな乱数をどう使いますか。`,
    hint: m`一度の乱数でさいころ一回を表します。`,
    title: "一回ごとの確率を再現する", reason: m`例えば $1$ から $6$ までの整数を同じ確率で独立に $20$ 回発生させ、$6$ が出た回数を数えます。`,
    answer: m`各回に独立な乱数を使い、6の回数を数える。`,
  },
  "mb-survey-simulation-design-3-v1": {
    kind: "paper", prompt: m`「好評の昼食サービスを続けるべきですか」という質問の問題点を挙げ、聞き方を直しなさい。`,
    hint: m`回答する前に、どの言葉が評価を伝えていますか。`,
    title: "評価を質問に入れない", reason: m`「好評の」が賛成に誘導しかねません。例えば「昼食サービスの継続についてどう考えますか」と尋ね、賛成、反対、判断できないなどから答えてもらいます。`,
    answer: m`「好評の」を除いて中立的に尋ねます。`,
  },
  "mb-survey-simulation-design-4-v1": {
    kind: "paper", prompt: m`乱数で行った実験を別の人が同じ手順で再現できるようにしたい。結果のグラフのほかに、何を残しますか。`,
    hint: m`同じ乱数列から始めるには何が必要ですか。`,
    title: "結果を作った条件を残す", reason: m`条件、試行回数、数え方、使用したプログラムの版、乱数の生成方法と初期値などを残します。グラフだけでは乱数列や集計手順をたどれません。`,
    answer: m`計算方法、試行回数、乱数の生成方法と初期値など。`,
  },
  "mb-survey-simulation-design-5-v1": {
    kind: "paper", prompt: m`学年別の平均読書時間だけを調べます。学年と読書時間のほかに、生徒の氏名を集める必要はありますか。理由も答えなさい。`,
    hint: m`平均を計算するのに必要な項目を考えます。`,
    title: "集計目的に照らす", reason: m`学年ごとに時間の合計と人数が分かれば平均を出せます。氏名は集計に不要で、個人を特定する情報なので集めません。`,
    answer: m`学年と読書時間で足り、氏名は不要です。`,
  },
  "mb-survey-simulation-design-1-v1": {
    kind: "paper", prompt: m`公園の利用時間を調べます。雨の日と晴れの日の違いが集計で消えないようにするには、どうしますか。`,
    hint: m`回答を後で二つの集団に分けるには何を記録しますか。`,
    title: "比較条件を記録する", reason: m`利用日ごとに天候と利用時間を一緒に記録します。天候別に人数や平均時間を出せば、両方をまとめた平均に隠れる違いも比べられます。`,
    answer: m`天候を記録し、雨の日と晴れの日を分けて集計する。`,
  },
  "mb-survey-simulation-design-6-v1": {
    kind: "paper", prompt: m`駅で改札を一つ増やすと、計算機実験では待ち時間が半分になりました。実際も必ず半分になりますか。理由も答えなさい。`,
    hint: m`どんな混み方や通過時間を仮定したかに注目します。`,
    title: "仮定と現実を比べる", reason: m`必ず半分になるとはいえません。到着の集中や一人の通過時間が仮定と異なれば待ち時間も変わるため、実測値と照らして確かめます。`,
    answer: m`断定できません。実際の条件と比べる必要があります。`,
  },
  "mb-survey-simulation-design-7-v1": {
    kind: "paper", prompt: m`生徒の睡眠時間と反応時間の関係を散布図で発表します。結果の解釈に必要な調査条件を三つ挙げ、理由を説明しなさい。`,
    hint: m`別の学校の生徒にも同じことをいえるか考えます。`,
    title: "結論の及ぶ範囲を示す", reason: m`例えば対象学年、人数、選び方です。誰をどの程度代表する結果か判断できます。測定時期や軸の単位も明示し、相関だけで因果は断定しません。`,
    answer: m`調査対象、人数、選び方、測定時期、単位など。`,
  },
  // 数学と社会生活の章末確認
  "mb-society-check-mb-data-function-predict-6-v1": {
    kind: "paper", prompt: m`$x$ 分後の水量を $y$ L とします。$3$ 分後に $20$ L、$7$ 分後に $12$ L でした。二点を通る一次関数を求め、$4$ 分後の水量を予測しなさい。`,
    hint: m`一分当たりの変化を先に求めます。`,
    title: "観測した点で切片を決める", reason: m`傾きは $\dfrac{12-20}{7-3}=-2$。$20=-2\cdot3+b$ より $b=26$ なので、$y=-2x+26$。$x=4$ を代入すると $18$ L です。`,
    answer: m`$y=-2x+26$、$18$ L。`,
  },
  "mb-society-check-mb-residuals-limits-2-v1": {
    kind: "paper", prompt: m`気温 $10$〜$30$ ℃ の観測から、気温と来客数の関係を直線で表しました。気温 $20$ ℃ でも、予測より多く来店することはありますか。理由も答えなさい。`,
    hint: m`同じ気温の日がすべて同じ来客数になるでしょうか。`,
    title: "予測と実測の違いを見る", reason: m`曜日などによって同じ気温でも来客数は変わります。直線は全体の傾向を表すので、範囲内でも予測を上回ることがあります。`,
    answer: m`あります。範囲内でも、直線からのずれは生じます。`,
  },
  "mb-society-check-mb-residuals-limits-3-v1": {
    kind: "paper", prompt: m`散布図では、初めは急に増え、やがてほぼ横ばいになります。全体を一本の直線で表すと、どんな傾向を見落としますか。`,
    hint: m`直線の傾きは、途中で変わりますか。`,
    title: "増え方の変化を見る", reason: m`直線では増え方が一定です。次第に増え方が緩やかになる様子を見落とすので、曲がり方を表せる式も検討します。`,
    answer: m`次第に増え方が緩やかになり、横ばいになる傾向です。`,
  },
  "mb-society-check-mb-residuals-limits-6-v1": {
    kind: "paper", prompt: m`去年の記録を使って、去年の全試合の得点を誤差なく再現する式を作りました。これだけで今年もよく当たるといえますか。理由も答えなさい。`,
    hint: m`去年だけに起きたことにも式を合わせられます。`,
    title: "初めてのデータで試す", reason: m`去年だけの偶然も再現しているかもしれず、今年の精度は保証できません。式を作るのに使わなかった試合で確かめます。`,
    answer: m`保証できません。式を作るのに使わなかったデータで確かめます。`,
  },
  "mb-society-check-mb-residuals-limits-7-v1": {
    kind: "paper", prompt: m`二つの来客予測モデルを、どちらの作成にも使わなかった同じ $30$ 日間に、同じ指標で試す利点は何ですか。`,
    hint: m`一方だけに休日が多いと、比較に何が影響しますか。`,
    title: "予測する日をそろえる", reason: m`日によって予測の難しさが異なります。同じ日の誤差を同じ指標で比べれば、日や指標の違いに左右されずに精度を比較できます。`,
    answer: m`同じ対象を同じ指標で比べると、予測の難しさの違いを除けます。`,
  },
  "mb-society-check-mb-survey-simulation-design-2-v1": {
    kind: "paper", prompt: m`公平なさいころを独立に $2$ 回振る実験です。計算機で $1$〜$6$ の整数を等確率で一つ作り、その数を両方の出目に使えますか。理由と改善案も答えなさい。`,
    hint: m`違う目が出る場合を再現できますか。`,
    title: "二つの出目を独立に作る", reason: m`同じ数を使うと必ずぞろ目になり、独立な試行を再現できません。各回に独立に、$1$〜$6$ の整数を等確率で作ります。`,
    answer: m`使えません。各回に独立な乱数を用意します。`,
  },
  "mb-society-check-mb-survey-simulation-design-3-v1": {
    kind: "paper", prompt: m`「無駄な設備費を減らすことに賛成ですか」と尋ねた調査には、どんな問題がありますか。聞き方を直しなさい。`,
    hint: m`賛成と反対のどちらにも答えやすい聞き方を考えます。`,
    title: "問いの評価語を外す", reason: m`「無駄な」と決め付けると賛成に誘導しかねません。金額と用途を示し、「この設備費を減らす案についてどう考えますか」と中立的に尋ねます。`,
    answer: m`「無駄な」を除き、評価を含まない言葉で尋ねます。`,
  },
  "mb-society-check-mb-survey-simulation-design-6-v1": {
    kind: "paper", prompt: m`公平な硬貨を独立に $3$ 回投げて表がちょうど $1$ 回出る確率を推定します。独立に $300$ 回投げた順番の記録を、どう集計しますか。`,
    hint: m`知りたい事象は、何回投げると判定できますか。`,
    title: "事象を判定できる単位に区切る", reason: m`$3$ 回で一組なので、順に重ならない $100$ 組に分けます。表がちょうど $1$ 回の組数を $100$ で割れば、その相対度数が得られます。`,
    answer: m`$3$ 回ずつ $100$ 組に分け、表が $1$ 回の組数を $100$ で割ります。`,
  },
  "mb-society-check-mb-survey-simulation-design-7-v1": {
    kind: "paper", prompt: m`通学時間と家庭学習時間を散布図で報告します。図だけでは分からない調査条件を二つ挙げ、なぜ示すのか説明しなさい。`,
    hint: m`どの範囲の人や時期に当てはまる結果かを考えます。`,
    title: "調査条件も伝える", reason: m`例えば対象学年と調査時期です。試験前の一学年だけの結果なら、全校生徒の一年中の傾向とはいえないためです。`,
    answer: m`対象、人数、選び方、調査時期、単位と解釈の限界など。`,
  },
  // 数の分類と小数表示
  "m1-real-numbers-r-integer-v1": {
    kind: "paper", prompt: m`$-7$ を、分子と分母が整数である分数で表せますか。例を一つ書きなさい。`,
    hint: m`どんな整数も、ある数で割っても変わりません。`,
    title: "分母を1にする", reason: m`$-7$ を $1$ で割っても値は変わりません。$-7=\dfrac{-7}{1}$ と書けます。`,
    answer: m`表せます。例えば $-\frac71$ です。`,
  },
  // 項・係数・次数
  "m1-terms-degree-r-terms-v1": {
    kind: "paper", prompt: m`$-4x+7$ の項をすべて挙げなさい。`,
    hint: m`足し算でつながれた一つずつに分けます。`,
    title: "符号も項に含める", reason: m`$(-4x)+7$ と書けるので、項は $-4x$ と $7$ です。`,
    answer: m`$-4x$ と $7$`,
  },
  // 数と式の章末確認
  "m1-number-expression-check-practice-m1-terms-degree-degree-form-2-v1": {
    kind: "paper", prompt: m`$x$ の多項式として、定数 $-11$ の次数はいくつですか。`,
    hint: m`項に文字が何個掛けられているかに注目します。`,
    title: "文字がない項の次数", reason: m`$-11$ は $x$ を一つも掛けない、0でない定数です。次数は $0$ です。`,
    answer: m`$0$ 次。`,
  },
  "m1-square-roots-real-domain-1-v1": {
    kind: "paper", prompt: m`$\sqrt{7-7}$ は実数として定義されますか。値も答えなさい。`,
    hint: m`根号の中を先に計算します。`,
    title: "境界の値を確かめる", reason: m`$7-7=0$ です。$0$ は非負で、$0^2=0$ なので、$\sqrt{7-7}$ は実数として定義され、値は $0$ です。`,
    answer: m`定義され、値は $0$。`,
  },
  "m1-square-roots-real-domain-2-v1": {
    kind: "paper", prompt: m`$\sqrt{-16}$ は実数として定義されますか。理由も述べなさい。`,
    hint: m`実数を二乗して、根号の中の数を作れますか。`,
    title: "実数の二乗の符号を調べる", reason: m`どの実数 $r$ でも $r^2\ge0$ なので、$r^2=-16$ となる実数はありません。$\sqrt{-16}$ は実数として定義されません。`,
    answer: m`定義されません。実数の二乗は負にならないからです。`,
  },
  "m1-square-roots-real-domain-3-v1": {
    kind: "paper", prompt: m`$\sqrt{81}$ は実数として定義されますか。値も答えなさい。`,
    hint: m`二乗して根号の中の値になる数から、非負の方を選びます。`,
    title: "根号の値は非負", reason: m`$81$ は正なので実数として定義されます。$9^2=81$ で $9\ge0$ より、$\sqrt{81}=9$ です。`,
    answer: m`定義され、値は $9$。`,
  },
  "m1-number-expression-check-practice-m1-square-roots-real-domain-v1": {
    kind: "paper", prompt: m`$\sqrt{-25}$ は実数として定義されますか。理由も述べなさい。`,
    hint: m`負号が根号の内側にあります。二乗してこの値になる実数はありますか。`,
    title: "根号の中の符号を見る", reason: m`実数の二乗は必ず $0$ 以上です。$-25<0$ なので、$\sqrt{-25}$ は実数として定義されません。`,
    answer: m`定義されません。実数の二乗は負にならないからです。`,
  },
  "m1-number-expression-check-review-m1-square-roots-real-domain-v1": {
    kind: "paper", prompt: m`$\sqrt{121}$ は実数として定義されますか。値も答えなさい。`,
    hint: m`根号の中の符号と、根号が表す数の符号を区別します。`,
    title: "二乗して確かめる", reason: m`$121>0$ なので実数として定義されます。$11^2=121$ で $11$ は非負なので、$\sqrt{121}=11$ です。`,
    answer: m`定義され、値は $11$。`,
  },
  "m1-number-expression-check-practice-m1-square-roots-principal-v1": {
    kind: "paper", prompt: m`$b=-8$ のとき、$\sqrt{b^2}$ は $b$、$-b$ のどちらですか。理由も答えなさい。`,
    hint: m`根号が表す値の符号を確かめます。`,
    title: "平方根のうち正の方を選ぶ", reason: m`$\sqrt{b^2}=\sqrt{64}=8$。$b=-8$ なので、$8$ を表すのは $-b$ です。`,
    answer: m`$-b$。`,
  },
  "m1-number-expression-check-review-m1-square-roots-principal-v1": {
    kind: "paper", prompt: m`$\sqrt{11^2}$ を計算しなさい。`,
    hint: m`二乗すると根号の中の数になる、0以上の数を考えます。`,
    title: "根号の表す値を選ぶ", reason: m`$11^2=121$。二乗して $121$ になる数のうち0以上のものは $11$ なので、$\sqrt{11^2}=11$ です。`,
    answer: m`$11$`,
  },
  // 文字による説明と証明
  "m1-direct-proof-expand-square-1-v1": {
    kind: "paper", prompt: m`$(5m)^2$ を計算しなさい。`,
    hint: m`括弧の中全体が二乗の対象です。`,
    title: "二組の積を作る", reason: m`$(5m)^2=(5m)(5m)=5^2m^2=25m^2$ です。`,
    answer: m`$25m^2$`,
  },
  "m1-direct-proof-consecutive-3-v1": {
    kind: "paper", prompt: m`差が $6$ の二つの奇数の和は $4$ の倍数になることを証明しなさい。`,
    hint: m`小さい方の奇数を $2n+1$ とおくと、大きい方も同じ $n$ を使って表せます。`,
    title: "同じ文字で両方を表す", reason: m`小さい方を $2n+1$（$n$ は整数）とすると、大きい方は $2n+7$ です。和は $4n+8=4(n+2)$ となり、$n+2$ は整数なので $4$ の倍数です。`,
    answer: m`和は $4(n+2)$（$n$ は整数）なので $4$ の倍数です。`,
  },
  // 対偶による証明
  "m1-proof-contrapositive-compound-contra-6-v1": {
    kind: "paper", prompt: m`実数 $a,b$ について「$2a^2+b^2>0$ なら $a\ne0$ または $b\ne0$」を対偶で証明しなさい。`,
    hint: m`「または」の否定では、二つの条件がともに成り立たなくなります。`,
    title: "対偶の仮定を代入する", reason: m`対偶は「$a=0$ かつ $b=0$ なら $2a^2+b^2\le0$」。実際に代入すると左辺は $0$ です。対偶が正しいので元の命題も成り立ちます。`,
    answer: m`対偶では $a=0,\ b=0$ から $2a^2+b^2=0\le0$ となるので成り立ちます。`,
  },
  // 背理法による証明
  "m1-proof-contradiction-contradiction-4-v1": {
    kind: "paper", prompt: m`実数 $p,q$ が $pq>0$ を満たすなら、$p\ne0$ かつ $q\ne0$ です。背理法で証明しなさい。`,
    hint: m`「どちらも $0$ でない」の否定を作ります。`,
    title: "積が0になる場合を調べる", reason: m`結論を否定し、$p=0$ または $q=0$ と仮定します。どちらの場合も $pq=0$ となり、$pq>0$ と矛盾します。よってどちらも $0$ ではありません。`,
    answer: m`どちらかが $0$ なら積も $0$ になり、仮定に反します。`,
  },
  "m1-proof-contradiction-contradiction-6-v1": {
    kind: "paper", prompt: m`実数 $u,v$ について、$u+v>10$ なら少なくとも一方は $5$ より大きいことを、背理法で証明しなさい。`,
    hint: m`一方も $5$ を超えないとすると、二つの値にどんな上限がありますか。`,
    title: "否定した条件を足す", reason: m`両方とも $5$ 以下と仮定します。$u+v\le5+5=10$ となり、$u+v>10$ と矛盾します。したがって少なくとも一方は $5$ より大きいといえます。`,
    answer: m`両方が $5$ 以下なら、和は $10$ 以下になり矛盾します。`,
  },
  "m1-proof-contradiction-root-plan-new-2-v1": {
    kind: "paper", prompt: m`$\sqrt7=\dfrac ab$（$a,b$ は互いに素な正の整数）と仮定し、$a=7k$（$k$ は整数）と分かりました。代入して得る $b^2$ の式と、$b$ も $7$ の倍数なら何と矛盾するか答えなさい。`,
    hint: m`分母を払って二乗し、$a$ に代入します。`,
    title: "共通の約数を見つける", reason: m`$7b^2=a^2=(7k)^2=49k^2$ なので $b^2=7k^2$。$b$ も $7$ の倍数なら、$a,b$ に公約数 $7$ があり、互いに素という仮定と矛盾します。`,
    answer: m`$b^2=7k^2$。公約数 $7$ があるので、互いに素という仮定に反します。`,
  },
  // 集合と命題の章末確認
  "m1-sets-logic-check-m1-condition-negation-quantifier-1-v1": {
    kind: "paper", prompt: m`「すべての整数 $n$ について $n^2\ge4$」を否定し、その否定を満たす整数を一つ挙げなさい。`,
    hint: m`全員が満たすという主張を崩すには、いくつの例が必要ですか。`,
    title: "例を一つ探す", reason: m`一つでも条件に合わない整数があればよいので、否定は「ある整数 $n$ について $n^2<4$」。例えば $n=1$ なら $1^2<4$ です。`,
    answer: m`ある整数 $n$ で $n^2<4$。例えば $n=1$。`,
  },
  "m1-sets-logic-check-m1-direct-proof-choose-consecutive-1-v1": {
    kind: "paper", prompt: m`連続する二つの整数で、小さい方の平方から大きい方の平方を引くと奇数になることを証明しなさい。方法を選んだ理由も示しなさい。`,
    hint: m`小さい方を $n$ として、差を「整数の $2$ 倍に $1$ を足した形」にします。`,
    title: "奇数の形に直す", reason: m`差が $1$ の二数を一つの文字で扱えるので、整数 $n,n+1$ とおきます。$n^2-(n+1)^2=-2n-1=2(-n-1)+1$。$-n-1$ は整数なので奇数です。`,
    answer: m`$n^2-(n+1)^2=2(-n-1)+1$ なので奇数です。`,
  },
  "m1-sets-logic-check-m1-direct-proof-choose-consecutive-2-v1": {
    kind: "paper", prompt: m`連続する三つの整数の和は、中央の整数の $3$ 倍に等しいことを証明しなさい。方法を選んだ理由も示しなさい。`,
    hint: m`中央の数から左右の数がどれだけ離れているかを考えます。`,
    title: "中央からのずれを相殺する", reason: m`中央を $n$ とおくと、左右のずれ $-1,+1$ が打ち消し合います。したがって $(n-1)+n+(n+1)=3n$ で、中央の整数の $3$ 倍です。`,
    answer: m`中央が $n$ なら、両隣の和が $2n$ なので三つの和は $3n$ です。`,
  },
  "m1-sets-logic-check-m1-direct-proof-choose-consecutive-3-v1": {
    kind: "paper", prompt: m`連続する四つの奇数の和が $8$ の倍数になることを証明しなさい。文字の置き方を選んだ理由も示しなさい。`,
    hint: m`奇数は隣り合うものの差が $2$ です。`,
    title: "奇数の条件を残して足す", reason: m`奇数であることと差が $2$ であることを同時に表すため、最初を $2n+1$（$n$ は整数）とおきます。続く三つは $2n+3,2n+5,2n+7$。和は $8n+16=8(n+2)$ なので $8$ の倍数です。`,
    answer: m`和は $8(n+2)$（$n$ は整数）となるので $8$ の倍数です。`,
  },
  "m1-sets-logic-check-m1-proof-contrapositive-choose-compound-contra-1-v1": {
    kind: "paper", prompt: m`実数 $a,b$ について「$a+b>5$ なら $a>2$ または $b>3$」を証明しなさい。方法を選んだ理由も示しなさい。`,
    hint: m`結論が成り立たないときの $a,b$ の範囲を調べます。`,
    title: "二つの上限を足す", reason: m`「または」を否定すると二つの上限が同時に使えるので、対偶を示します。$a\le2$ かつ $b\le3$ なら、加えて $a+b\le5$。対偶が正しいので元の命題も成り立ちます。`,
    answer: m`対偶では $a\le2,\ b\le3$ より $a+b\le5$ となります。`,
  },
  "m1-sets-logic-check-m1-proof-contrapositive-choose-compound-contra-2-v1": {
    kind: "paper", prompt: m`実数 $x,y$ について「$x^2+3y^2>0$ なら $x\ne0$ または $y\ne0$」を証明しなさい。方法を選んだ理由も示しなさい。`,
    hint: m`結論が成り立たないとすると、二つの値はどうなりますか。`,
    title: "否定から値を決める", reason: m`結論を否定すれば両方の値が決まるので、対偶を示します。$x=0$ かつ $y=0$ なら $x^2+3y^2=0\le0$ です。対偶が正しいので元の命題も成り立ちます。`,
    answer: m`対偶では $x=0,\ y=0$ から $x^2+3y^2=0\le0$ となります。`,
  },
  "m1-sets-logic-check-m1-proof-contradiction-root-plan-1-v1": {
    kind: "paper", prompt: m`$\sqrt5=\dfrac ab$ と仮定する背理法で、$a,b$ に置く条件と二乗後の式を示し、両方が $5$ の倍数なら何と矛盾するか答えなさい。`,
    hint: m`有理数なら、約分しきった分数で表せます。`,
    title: "最初に置いた条件と比べる", reason: m`正の有理数なら $a,b$ を互いに素な正の整数に選べます。$b\sqrt5=a$ の二乗から $a^2=5b^2$。両方が $5$ の倍数なら公約数 $5$ があり、互いに素に反します。`,
    answer: m`互いに素な正の整数。$a^2=5b^2$。共通の約数 $5$ は互いに素に反します。`,
  },
  "m1-sets-logic-check-m1-proof-contradiction-root-plan-2-v1": {
    kind: "paper", prompt: m`$\sqrt5=\dfrac ab$（$a,b$ は互いに素な正の整数）と仮定し、$a=5k$（$k$ は整数）と分かりました。代入して得る $b^2$ の式と、$b$ も $5$ の倍数なら生じる矛盾を答えなさい。`,
    hint: m`$a^2$ を $k$ で表してから、$b^2$ を取り出します。`,
    title: "共通の約数に着目する", reason: m`$5b^2=a^2=(5k)^2=25k^2$ より $b^2=5k^2$。$b$ も $5$ の倍数なら、$a,b$ に公約数 $5$ があり、互いに素という仮定に反します。`,
    answer: m`$b^2=5k^2$。共通の約数 $5$ があると、互いに素に反します。`,
  },
  "m1-sets-logic-check-m1-proof-contradiction-choose-contradiction-1-v1": {
    kind: "paper", prompt: m`実数 $u,v$ で $uv<0$ なら、$u,v$ はどちらも0ではありません。証明し、その方法を選んだ理由も述べなさい。`,
    hint: m`結論を否定すると、積の値はどうなりますか。`,
    title: "否定すると積が決まる", reason: m`結論を否定すると積をすぐ計算できるので背理法を使います。$u=0$ または $v=0$ なら $uv=0$ となり $uv<0$ に反します。よって両方とも0ではありません。`,
    answer: m`一方でも0なら積は0です。よって積が負なら、どちらも0ではありません。`,
  },
  "m1-sets-logic-check-m1-proof-contradiction-choose-contradiction-2-v1": {
    kind: "paper", prompt: m`実数 $x,y$ が $x+y>8$ を満たすなら、$x>4$ または $y>4$ です。証明し、その方法を選んだ理由も述べなさい。`,
    hint: m`「または」で結ばれた結論を否定してみます。`,
    title: "二つの上限を使う", reason: m`結論の否定から和の上限が分かるので背理法を使います。$x\le4$ かつ $y\le4$ なら $x+y\le8$。仮定と矛盾するので少なくとも一方は $4$ を超えます。`,
    answer: m`両方が $4$ 以下なら和は $8$ 以下になるため、少なくとも一方は $4$ を超えます。`,
  },
  // 三角比から辺・角へ
  "m1-trig-sides-angles-trig-approximation-extra-1-v1": {
    kind: "paper", prompt: m`直角三角形で、$32^\circ$ の角の斜辺でない隣の辺が $12\,\mathrm{m}$ です。$\tan32^\circ\simeq0.6249$ を用い、向かいの辺の長さを小数第1位まで求めなさい。`,
    hint: m`正接では、どちらの辺の長さが分母ですか。`,
    title: "向かいの辺を求める", reason: m`向かいの辺の長さを $a\,\mathrm{m}$ とすると $\dfrac{a}{12}=\tan32^\circ$。$a\simeq12\cdot0.6249=7.4988$ なので、約 $7.5\,\mathrm{m}$ です。`,
    answer: m`$7.5\,\mathrm{m}$`,
  },
  "m1-trig-sides-angles-trig-approximation-extra-2-v1": {
    kind: "paper", prompt: m`直角三角形で、$40^\circ$ の角の向かいの辺が $5\,\mathrm{m}$ です。$\sin40^\circ\simeq0.6428$ を用い、斜辺の長さを小数第1位まで求めなさい。`,
    hint: m`正弦の分母を文字で表します。`,
    title: "斜辺を逆算する", reason: m`斜辺を $c\,\mathrm{m}$ とすると $\dfrac5c=\sin40^\circ$。$c\simeq5\div0.6428\simeq7.78$ なので、約 $7.8\,\mathrm{m}$ です。`,
    answer: m`$7.8\,\mathrm{m}$`,
  },
  // 座標で広げる三角比
  "m1-trig-coordinates-endpoint-ratios-2-v1": {
    kind: "paper", prompt: m`単位円で $180^\circ$ に対応する点の座標を答え、その点から $\sin180^\circ$ を求めなさい。`,
    hint: m`正の横軸から半回転するとどこですか。`,
    title: "縦の座標を読む", reason: m`半回転すると、単位円の左端 $(-1,0)$ に着きます。正弦は縦の座標なので、$\sin180^\circ=0$ です。`,
    answer: m`点 $(-1,0)$、$\sin180^\circ=0$。`,
  },
  // 図形と計量の章末確認
  "m1-trigonometry-check-m1-special-angles-derive-special-1-v1": {
    kind: "paper", prompt: m`一辺 $10$ の正三角形の高さを求め、それを使って $\cos30^\circ$ を導きなさい。`,
    hint: m`頂点から下ろした高さは、頂角と底辺をそれぞれ二等分します。`,
    title: "高さと斜辺の比をとる", reason: m`底辺の半分は $5$ なので、高さは $\sqrt{10^2-5^2}=5\sqrt3$。頂角の半分 $30^\circ$ の隣の辺がこの高さなので、$\cos30^\circ=\dfrac{5\sqrt3}{10}=\dfrac{\sqrt3}{2}$ です。`,
    answer: m`高さ $5\sqrt3$、$\cos30^\circ=\dfrac{\sqrt3}2$。`,
  },
  "m1-trigonometry-check-m1-special-angles-derive-special-2-v1": {
    kind: "paper", prompt: m`一辺 $7$ の正方形の対角線の長さから、$\sin45^\circ$ を導きなさい。`,
    hint: m`対角線でできる直角二等辺三角形に注目します。`,
    title: "対角線を斜辺にする", reason: m`対角線は $\sqrt{7^2+7^2}=7\sqrt2$。$45^\circ$ の向かいの辺は $7$ なので、$\sin45^\circ=\dfrac7{7\sqrt2}=\dfrac{\sqrt2}2$ です。`,
    answer: m`対角線 $7\sqrt2$、$\sin45^\circ=\dfrac{\sqrt2}2$。`,
  },
  "m1-trigonometry-check-m1-trig-sides-angles-trig-approximation-1-v1": {
    kind: "paper", prompt: m`直角三角形で $50^\circ$ の角の斜辺でない隣の辺が $8\,\mathrm{m}$ です。$\tan50^\circ\simeq1.1918$ を使い、向かいの辺の長さを小数第1位まで求めなさい。`,
    hint: m`分かっている辺と求める辺で正接を表します。`,
    title: "隣の辺に正接を掛ける", reason: m`向かいの辺を $a\,\mathrm{m}$ とすると $\dfrac a8=\tan50^\circ$。$a\simeq8\cdot1.1918=9.5344$ なので、約 $9.5\,\mathrm{m}$ です。`,
    answer: m`$9.5\,\mathrm{m}$`,
  },
  "m1-trigonometry-check-m1-trig-sides-angles-trig-approximation-2-v1": {
    kind: "paper", prompt: m`直角三角形で $35^\circ$ の角の向かいの辺が $7\,\mathrm{m}$ です。$\sin35^\circ\simeq0.5736$ を使い、斜辺の長さを小数第1位まで求めなさい。`,
    hint: m`分かっていないのは正弦の分子と分母のどちらですか。`,
    title: "正弦で割って斜辺を求める", reason: m`斜辺を $c\,\mathrm{m}$ とすると $\dfrac7c=\sin35^\circ$。$c\simeq7\div0.5736\simeq12.20$ なので、約 $12.2\,\mathrm{m}$ です。`,
    answer: m`$12.2\,\mathrm{m}$`,
  },
  "m1-trigonometry-check-m1-trig-coordinates-endpoint-ratios-2-v1": {
    kind: "paper", prompt: m`単位円で $0^\circ$ に対応する点の座標を答え、そこから $\cos0^\circ$ を求めなさい。`,
    hint: m`余弦はどちらの座標に対応しますか。`,
    title: "横の座標を読む", reason: m`正の横軸上で原点からの距離が $1$ なので、点は $(1,0)$。横の座標が $1$ だから $\cos0^\circ=1$ です。`,
    answer: m`点 $(1,0)$、$\cos0^\circ=1$。`,
  },
  // 相関係数
  "m1-correlation-coefficient-correlation-calculation-3-v1": {
    kind: "paper", prompt: m`三組 $(1,5),(2,3),(3,1)$ の相関係数を求めなさい。最後の組だけ $(3,7)$ に直すと、その組の偏差の積の符号はどう変わりますか。`,
    hint: m`変更後は平均も計算し直し、最後の組と平均を比べます。`,
    first: { title: "二つの偏差を比べる", text: m`平均は $x$ が $2$、$y$ が $3$ です。どの組も $y$ の偏差は $x$ の偏差の $-2$ 倍なので、完全な負の相関で $r=-1$ です。` },
    title: "新しい平均を基準にする", reason: m`変更前の最後の組では $(3-2)(1-3)=-2$。変更後の $y$ の平均は $5$ なので、$(3-2)(7-5)=2$ です。負から正に変わります。`,
    answer: m`$r=-1$。最後の組の偏差の積は負から正になります。`,
  },
  // データの分析の章末確認
  "m1-data-analysis-check-m1-standard-deviation-zero-spread-1-v1": {
    kind: "paper", prompt: m`データ $-5,-5,-5$ の標準偏差を求め、理由も述べなさい。`,
    hint: m`各値から平均値を引きます。`,
    title: "平均からのずれを比べる", reason: m`平均は $-5$ で、すべての偏差が $0$ です。偏差の二乗の平均も $0$ なので、標準偏差は $\sqrt0=0$ です。`,
    answer: m`$0$`,
  },
  "m1-data-analysis-check-m1-correlation-coefficient-correlation-calculation-2-v1": {
    kind: "paper", prompt: m`三組 $(2,1),(4,2),(6,3)$ の相関係数を求めなさい。最初の組を $(2,4)$ に訂正すると、その組の偏差の積の符号はどう変わりますか。`,
    hint: m`変更前と変更後で、それぞれの平均を求めます。`,
    first: { title: "三点の並びに注目する", text: m`三点は傾きが正の直線 $y=\dfrac{x}{2}$ 上にあり、$x$ にも $y$ にも散らばりがあります。完全な正の相関なので $r=1$ です。` },
    title: "訂正後の平均と比べる", reason: m`訂正前の最初の組では $(2-4)(1-2)=2$。訂正後の $y$ の平均は $3$ なので $(2-4)(4-3)=-2$ です。正から負に変わります。`,
    answer: m`$r=1$。最初の組の偏差の積は正から負になります。`,
  },
  "m1-data-analysis-check-m1-correlation-coefficient-correlation-domain-1-v1": {
    kind: "paper", prompt: m`三組のデータ $(2,1),(2,3),(2,6)$ の相関係数を $0$ としてよいですか。理由も答えなさい。`,
    hint: m`相関係数の分母にある二つの標準偏差に注目します。`,
    title: "一定の変量を見つける", reason: m`一つ目の変量はすべて $2$ で、標準偏差は $0$ です。相関係数の分母が $0$ になるため、値が $0$ なのではなく、定義できません。`,
    answer: m`相関係数は定義できません。`,
  },
} satisfies Record<string, ReviewAlternate>;
