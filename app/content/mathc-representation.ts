import {C,S,calculationSkill,m,q,nums,finish} from "./mathc-authoring";
import {graphChoice,matrixDimensions} from "./mathc-representation-choices";
const chapter="数学的な表現の工夫",sec=["データの表し方","行列と関係"];
function pareto(n:number){
 const [seats,books,hours]=([2,4,7].includes(n)?[5,1,4]:[5,8].includes(n)?[3,4,5]:[2,5,3]).map(k=>n*k);
 const counts=[{item:"座席",count:seats},{item:"蔵書",count:books},{item:"開室時間",count:hours}];
 const [first,second,third]=counts.sort((a,b)=>b.count-a.count);
 const sum=first.count+second.count,total=sum+third.count;
 return q(m`図書室への要望が、座席 $${seats}$ 件、蔵書 $${books}$ 件、開室時間 $${hours}$ 件でした。パレート図の棒の順序と、初めの二項目までの累積比率を求めなさい。`,
  m`${first.item}、${second.item}、${third.item}の順。初めの二項目までで $${100*sum/total}\%$。`,
  "件数の多い順に並べ、上位からの合計を全体で割ります。",
  m`全体は $${total}$ 件。上位二項目は ${first.item}と${second.item}で $${first.count}+${second.count}=${sum}$ 件です。$\frac{${sum}}{${total}}=${sum/total}$ です。`);
}
function bubble(n:number){
 const scale=[2,4,7].includes(n)?3:[5,8].includes(n)?4:2;
 const ratio=scale**2;
 return q(m`人数を円の面積に比例させます。$${10*n}$ 人の円の半径が $2$ のとき、$${10*n*ratio}$ 人の円の半径を求め、人数と同じ倍率にしない理由を答えなさい。`,
  m`半径は $${2*scale}$。面積は半径の二乗に比例するためです。`,
  "人数の比と面積の比を等しくします。",
  m`面積は $\frac{${10*n*ratio}}{${10*n}}=${ratio}$ 倍です。半径を $${ratio}$ 倍すると面積は $${ratio**2}$ 倍になります。半径は $\sqrt{${ratio}}=${scale}$ 倍にします。`);
}
function matrix(n:number,sum=false){
 const a=m`\begin{pmatrix}${n}&2\\3&4\end{pmatrix}`,b=m`\begin{pmatrix}1&0\\2&1\end{pmatrix}`;
 return sum?q(m`二店舗のパンの販売数を、行を店舗、列を食パン・菓子パンの順として表します。午前の行列が $${a}$、午後が $${b}$ のとき、一日の販売数の行列を求めなさい。`,m`$\begin{pmatrix}${n+1}&2\\5&5\end{pmatrix}$。`,"同じ店舗・同じ商品の数を足します。",m`行・列の意味が同じなので、対応する成分を足して $\begin{pmatrix}${n}+1&2+0\\3+2&4+1\end{pmatrix}=\begin{pmatrix}${n+1}&2\\5&5\end{pmatrix}$。`):
 q(m`行列 $${a}$ の行は店舗一・店舗二、列は食パン・菓子パンの販売個数です。第 $2$ 行第 $1$ 列の数の意味と、店舗一の合計を答えなさい。`,m`店舗二の食パンが $3$ 個。店舗一の合計は $${n+2}$ 個。`,"行で店舗、列で商品を選びます。",m`第 $2$ 行第 $1$ 列は左下の $3$。店舗一は第 $1$ 行なので $${n}+2=${n+2}$ 個です。`);
}
function product(n:number,order=false){
 return order?q(m`$A=\begin{pmatrix}1&${n}\\0&1\end{pmatrix},B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$ の $AB,BA$ を求め、積の順序を交換できるか答えなさい。`,m`$AB=\begin{pmatrix}${n+1}&${n}\\1&1\end{pmatrix}$、$BA=\begin{pmatrix}1&${n}\\1&${n+1}\end{pmatrix}$。この二つは異なり、交換できません。`,"左の行と右の列の積の和を、順序ごとに計算します。",m`$AB$ の左上は $1\cdot1+${n}\cdot1=${n+1}$。$BA$ の左上は $1\cdot1+0\cdot0=1$。残りも同じ規則で計算します。`):
 q(m`二店舗の販売個数が $A=\begin{pmatrix}${n}&2\\3&4\end{pmatrix}$、商品の単価が $p=\begin{pmatrix}200\\100\end{pmatrix}$ 円です。$A$ の行は店舗、列は食パン・菓子パンの順です。$p$ も同じ商品順です。各店舗の売上を行列の積で求めなさい。`,m`$Ap=\begin{pmatrix}${200*n+200}\\1000\end{pmatrix}$ 円。`,"店舗ごとに、個数と対応する単価を掛けて足します。",m`$Ap=\begin{pmatrix}${n}\cdot200+2\cdot100\\3\cdot200+4\cdot100\end{pmatrix}=\begin{pmatrix}${200*n+200}\\1000\end{pmatrix}$。左の列数と右の行数がともに $2$ で、商品が対応しています。`);
}
function graph(n:number,twoStep=false){
 if(twoStep){
  const two=[2,4,7].includes(n);
  const points=two?"A,B,C,D":"A,B,C";
  const edges=two?m`$A\to B,B\to C$、$A\to D,D\to C$、$A\to C,C\to A$`:m`$A\to B,B\to C,A\to C,C\to A$`;
  const routes=two?m`$A\to B\to C$ と $A\to D\to C$ の二つです。`:m`$A\to B\to C$ の一つです。`;
  const matrix=two?m`\begin{pmatrix}0&1&1&1\\0&0&1&0\\1&0&0&0\\0&0&1&0\end{pmatrix}`:m`\begin{pmatrix}0&1&1\\0&0&1\\1&0&0\end{pmatrix}`;
  const count=two?2:1;
  return q(m`頂点 $${points}$ の有向グラフで、辺は ${edges} のみです。各辺の移動時間は $${n}$ 分です。$A$ からちょうど二本の辺で $C$ へ行く方法の数と所要時間を答えなさい。`,
   m`$${count}$ 通り、$${2*n}$ 分。`,
   m`$A$ から行けて、そこから $C$ にも行ける中継点を探します。`,
   m`${routes}$A\to C$ は一本なので数えません。行と列を $${points}$ の順に取ると、隣接行列は $M=${matrix}$。$(M^2)_{AC}=0\cdot1+1\cdot1+1\cdot0${two?m`+1\cdot1`:""}=${count}$。時間は $${n}\times2=${2*n}$ 分です。`);
 }
 const direct=n+([2,4,7].includes(n)?1:3),via=n+2;
 return q(m`三地点 $A,B,C$ 間に双方向の道があり、所要時間は $AB=${n}$ 分、$BC=2$ 分、$AC=${direct}$ 分です。$A$ から $C$ への最短経路と時間を求めなさい。`,
  direct<via?m`$A\to C$、$${direct}$ 分。`:m`$A\to B\to C$、$${via}$ 分。`,
  "直接行く場合と、中継する場合の合計時間を比べます。",
  m`直接は $${direct}$ 分、$B$ 経由は $${n}+2=${via}$ 分。どの道も時間が正なので、同じ点へ戻る遠回りを加えても短くなりません。`);
}
export const representationBanks=[
 C(chapter,"data-representation","目的に合うグラフの表現","何を比べたいかを決めてから、図の形と目盛を選びます。",["時間変化なら折れ線、項目間の量なら棒、二つの数量の関係なら散布図が候補になります。棒の長さ・円の面積・目盛が、どの量に対応するかを明示します。","パレート図は項目を多い順に並べ、累積比率を重ねた図です。バブルチャートは二つの量を位置、三つ目の量を円の面積で表せます。"],m`項目の大小は同じ基準からの長さ、時間変化は横軸の順序、二つの量の関係は点の位置で読み取れます。`,[S("pareto","多い項目から累積する","順位と全体に対する比率を分けます。",nums.map(pareto)),S("bubble","面積を量に合わせる","半径でなく面積の比をそろえます。",nums.map(bubble)),graphChoice],sec[0]),
 C(chapter,"matrix-table","行列で数量を表す","行と列の意味を決め、同じ種類の数をそろえます。",[m`数を長方形に並べたものを行列といいます。横の並びが行、縦が列です。第 $i$ 行第 $j$ 列の数を $(i,j)$ 成分と呼びます。`,"同じ形で行と列の意味も同じ行列なら、対応する成分を足して合計を表せます。意味が異なる表を、形だけ合わせて足してはいけません。"],m`成分は「どの行の、どの列か」で決まります。表を足すときは、対応する成分の対象と単位をそろえます。`,[S("read","成分の意味を読む","行と列の順に対象を選びます。",nums.map(n=>matrix(n))),calculationSkill("sum","同じ数量を合わせる","対応する成分ごとに足します。",nums.map(n=>matrix(n,true)))],sec[1]),
 C(chapter,"matrix-product","行列の積と合計","対応する量を掛けて足す計算を、まとめて表します。",[m`行列の積の $(i,j)$ 成分は、左の第 $i$ 行と右の第 $j$ 列を対応させた積の和です。左の列数と右の行数が等しいときに計算できます。`,"個数と単価、評価と重要度など、何を掛けて合計するのかを確かめます。順序を交換すると、計算できなかったり違う値になったりします。"],m`同じ商品の個数と単価を掛けると、その商品の金額です。一つの行と一つの列を対応させ、商品ごとの金額を合計します。`,[S("sales","売上をまとめる","各商品の個数と単価を掛けます。",nums.map(n=>product(n))),S("order","順序を確かめる","二つの積を実際に比較します。",nums.map(n=>product(n,true))),matrixDimensions],sec[1]),
 C(chapter,"discrete-graph","離散グラフと経路","場所を点、つながりを線で表して、移動を調べます。",["離散グラフは頂点と辺でつながりを表す図です。関数のグラフとは違い、紙の上での位置や線の長さが距離を意味するとは限りません。時間などは辺に数を付けて表します。",m`隣接行列は、行を出発点、列を到着点とし、直接の辺があれば $1$、なければ $0$ とします。その二乗の成分は、中継点ごとの積を足すため、ちょうど二本の辺をたどる方法の数になります。`],m`所要時間は通る辺の時間の和です。二本の辺を通る方法は、出発点・中継点・到着点の組で数えます。`,[S("shortest","時間の短い経路","候補の合計時間を比較します。",nums.map(n=>graph(n))),S("two-step","二本の辺をたどる","中継点を一つ選んで数えます。",nums.map(n=>graph(n,true)))],sec[1])
];
export const representationChapter=finish(chapter,"representation",representationBanks,sec,{
 family:"pareto",
 otherSections:{
  "mc-matrix-table-read":[
   q(m`販売個数を行列 $\begin{pmatrix}5&2\\4&6\end{pmatrix}$ で表します。行は本店、支店の順で、列は菓子パン、食パンの順です。食パンを多く売ったのはどちらで、何個多いですか。`,
    m`支店が $4$ 個多く売りました。`,
    m`食パンの列を選び、同じ列の中で店舗を比べます。`,
    m`食パンは第 $2$ 列。本店 $2$ 個、支店 $6$ 個なので、差は $6-2=4$ 個です。`),
   q(m`販売個数を行列 $\begin{pmatrix}5&2\\4&6\end{pmatrix}$ で表します。行は本店、支店の順で、列は食パン、菓子パンの順です。食パンを多く売ったのはどちらで、何個多いですか。`,
    m`本店が $1$ 個多く売りました。`,
    m`食パンの列を確かめてから、上下の数を比べます。`,
    m`食パンは第 $1$ 列。本店 $5$ 個、支店 $4$ 個なので、差は $5-4=1$ 個です。`)
  ]
 },
 review:q(m`図書室への要望は開室時間 $6$ 件、座席 $10$ 件、蔵書 $3$ 件、照明 $1$ 件です。件数の多い順に選び、全体の $80\%$ 以上にするには、どの項目まで必要ですか。`,
  m`座席と開室時間の二項目です。累積比率はちょうど $80\%$ です。`,
  m`合計件数を出し、「以上」に境目の値を含むかに注意します。`,
  m`全体は $20$ 件。座席だけなら $10$ 件で半分です。開室時間を加えると $16$ 件で、$\frac{16}{20}=0.8$ です。`),
 practice:q(m`図書室への要望は座席 $5$ 件、蔵書 $8$ 件、開室時間 $4$ 件、照明 $3$ 件です。件数の多い順に選び、全体の $80\%$ 以上にするには、どの項目まで必要ですか。`,
  m`蔵書、座席、開室時間の三項目です。累積比率は $85\%$ です。`,
  m`全体の $80\%$ が何件か求め、多い順に足して初めて届くところを探します。`,
  m`全体は $20$ 件で、$80\%$ は $16$ 件。蔵書と座席で $8+5=13$ 件、開室時間を加えると $17$ 件。$\frac{17}{20}=0.85$ です。`)
});
