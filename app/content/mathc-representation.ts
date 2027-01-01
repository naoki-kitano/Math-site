import {daysExample,requestExample,sizeExample,tripExample,roadExample,middleStops,type RoadTask} from "./chart-constructions";
import {matrixReading,matrixAddition,matrixSales,matrixOrder,shopWorked} from "./mathc-matrix";
import {C,S,m,q,f,nums,finish,calculationSkill,type Q} from "./mathc-authoring";
import {graphChoice,matrixDimensions} from "./mathc-representation-choices";
const chapter="数学的な表現の工夫",sec=["データの表し方","行列と関係"];
const requests:[seats:number,books:number,hours:number][]=[
 [6,15,9], [9,8,3], [10,2,8], [6,10,4],
 [15,20,25], [14,11,25], [33,27,15], [26,10,14],
];
function pareto([seats,books,hours]:[number,number,number]){
 const counts=[{item:"座席",count:seats},{item:"蔵書",count:books},{item:"開室時間",count:hours}];
 const [first,second,third]=counts.sort((a,b)=>b.count-a.count);
 const sum=first.count+second.count,total=sum+third.count;
 return q(m`図書室への要望が、座席 $${seats}$ 件、蔵書 $${books}$ 件、開室時間 $${hours}$ 件でした。パレート図の棒の順序と、初めの二項目までの累積比率を求めなさい。`,
  m`${first.item}、${second.item}、${third.item}の順。初めの二項目までで $${100*sum/total}\%$。`,
  "件数の多い順に並べ、上位からの合計を全体で割ります。",
  m`件数の多い順に${first.item}、${second.item}、${third.item}。全 $${total}$ 件のうち、初めの二項目は $${first.count}+${second.count}=${sum}$ 件。累積比率は $\frac{${sum}}{${total}}=${100*sum/total}\%$ です。`);
}
const circles:[before:number,radius:number,after:number][]=[
 [30,2,120], [10,2,90], [20,5,80], [40,4,10],
 [50,2,800], [60,6,240], [70,3,630], [80,6,20],
];
function bubble([before,radius,after]:[number,number,number]){
 const ratio=f(after,before),next=radius*Math.sqrt(after/before);
 if(!Number.isInteger(next))throw Error("Expected an integer radius");
 return q(m`人数を円の面積に比例させます。$${before}$ 人の円の半径が $${radius}$ のとき、$${after}$ 人の円の半径を求め、人数と同じ倍率にしない理由を答えなさい。`,
  m`半径は $${next}$。面積は半径の二乗に比例するためです。`,
  "人数の比と面積の比を等しくします。",
  m`人数の比から面積は $\frac{${after}}{${before}}=${ratio}$ 倍。面積は半径の二乗に比例するので、半径は $\sqrt{${ratio}}=${f(next,radius)}$ 倍です。求める半径は $${radius}\times${f(next,radius)}=${next}$。`);
}
function graph(n:number,twoStep=false):Q{
 if(twoStep){
  const two=[2,4,7].includes(n);
  const vertices=two?"ABCD":"ABC";
  const points=Array.from(vertices).join(",");
  const groups=two?[["AB","BC"],["AD","DC"],["AC","CA"]]:[["AB","BC","AC","CA"]];
  const task:RoadTask={mode:"roads",vertices,edges:groups.flat(),minutes:n};
  const edges=groups.map(group=>"$"+group.map(([a,b])=>a+"\\to "+b).join(",")+"$").join("、");
  const {pairs,via}=middleStops(task);
  const matrix=Array.from(vertices,a=>Array.from(vertices,b=>Number(task.edges.includes(a+b))).join("&")).join("\\\\");
  const routes=via.map(p=>m`$A\to ${p}\to C$`).join(" と ");
  const total=m`(M^2)_{AC}=${pairs.map(row=>row.from*row.to).join("+")}=${via.length}`;
  const paths=m`辺を二本たどる経路は ${routes} です。直接 $A\to C$ と進むと、二本目の $C\to C$ がありません。`;
  const count=m`$${via.length}$ 通りで、所要時間は $${n}\times2=${2*n}$ 分です。`;
  const combine=m`隣接行列 $M$ の $A$ 行と $C$ 列を中継点ごとに掛けると、両方の辺がある所だけ $1$ です。`;
  const item=q(m`頂点 $${points}$ の有向グラフで、辺は ${edges} のみです。各辺の移動時間は $${n}$ 分です。$A$ からちょうど二本の辺で $C$ へ行く方法の数と所要時間を答えなさい。`,
   m`$${via.length}$ 通り、$${2*n}$ 分。`,
   m`$A$ から行けて、そこから $C$ にも行ける中継点を探します。`,
   m`${paths}行と列を $${points}$ の順に取ると、$M=\begin{pmatrix}${matrix}\end{pmatrix}$。${combine}$${total}$。${count}`);
  return {...item,answerInSteps:true,answerInWorking:true,steps:[
   {title:"",text:paths,drawing:{kind:"chart-steps",task}},
   {title:"",text:combine+count,tex:total,drawing:{kind:"chart-steps",task:{...task,mode:"pairs"}}}
  ]};
 }
 const direct=n+([2,4,7].includes(n)?1:3),via=n+2;
 const answer=direct<via?m`$A\to C$、$${direct}$ 分。`:m`$A\to B\to C$、$${via}$ 分。`;
 const best=direct<via?m`直通の $A\to C$`:m`$B$ を通る $A\to B\to C$`;
 const text=m`どの道も時間がかかるので、同じ地点に戻る部分は省けます。直通は $${direct}$ 分、$B$ 経由は $${n}+2=${via}$ 分。${best} が $${Math.min(direct,via)}$ 分で最短です。`;
 const item=q(m`三地点 $A,B,C$ 間に双方向の道があり、所要時間は $AB=${n}$ 分、$BC=2$ 分、$AC=${direct}$ 分です。$A$ から $C$ への最短経路と時間を求めなさい。`,
  answer,"直接行く場合と、中継する場合の合計時間を比べます。",text);
 return {...item,answerInSteps:true,answerInWorking:true,steps:[
  {title:"",text,drawing:{kind:"chart-steps",task:{mode:"trips",ab:n,bc:2,ac:direct}}}
 ]};
}
export const representationBanks=[
 C(chapter,"data-representation","目的に合うグラフの表現","何を比べたいかを決めてから、図の形と目盛を選びます。",["時間変化なら折れ線、項目間の量なら棒、二つの数量の関係なら散布図が候補になります。棒の長さ・円の面積・目盛が、どの量に対応するかを明示します。","パレート図は項目を多い順に並べ、累積比率を重ねた図です。バブルチャートは二つの量を位置、三つ目の量を円の面積で表せます。"],m`項目の大小は同じ基準からの長さ、時間変化は横軸の順序、二つの量の関係は点の位置で読み取れます。`,[
  {...calculationSkill("pareto","多い項目から累積する","順位と全体に対する比率を分けます。",requests.map(pareto)),example:requestExample()},
  {...calculationSkill("bubble","面積を量に合わせる","半径でなく面積の比をそろえます。",circles.map(bubble)),example:sizeExample()},
  {...graphChoice,example:daysExample()}
 ],sec[0]),
 C(chapter,"matrix-table","行列で数量を表す","行と列の意味を決め、同じ種類の数をそろえます。",[m`数を長方形に並べたものを行列といいます。横の並びが行、縦が列です。第 $i$ 行第 $j$ 列の数を $(i,j)$ 成分と呼びます。`,"同じ形で行と列の意味も同じ行列なら、対応する成分を足して合計を表せます。意味が異なる表を、形だけ合わせて足してはいけません。"],m`成分は「どの行の、どの列か」で決まります。表を足すときは、対応する成分の対象と単位をそろえます。`,[
  {...matrixReading,example:shopWorked.read},
  {...matrixAddition,example:shopWorked.sum}
 ],sec[1]),
 C(chapter,"matrix-product","行列の積と合計","対応する量を掛けて足す計算を、まとめて表します。",[m`行列の積の $(i,j)$ 成分は、左の第 $i$ 行と右の第 $j$ 列を対応させた積の和です。左の列数と右の行数が等しいときに計算できます。`,"個数と単価、評価と重要度など、何を掛けて合計するのかを確かめます。順序を交換すると、計算できなかったり違う値になったりします。"],m`同じ商品の個数と単価を掛けると、その商品の金額です。一つの行と一つの列を対応させ、商品ごとの金額を合計します。`,[
  {...matrixSales,example:shopWorked.sales},matrixOrder,
  {...matrixDimensions,example:{steps:[
   {title:"",text:m`左の各行と右の列は、ともに $3$ 個の数を持つので掛けられます。左の $2$ 行から一つずつ成分ができ、積は $2$ 行 $1$ 列です。`,
    drawing:{kind:"chart-steps",task:{mode:"dimensions"}}}
  ]}}
 ],sec[1]),
 C(chapter,"discrete-graph","離散グラフと経路","場所を点、つながりを線で表して、移動を調べます。",["離散グラフは頂点と辺でつながりを表す図です。関数のグラフとは違い、紙の上での位置や線の長さが距離を意味するとは限りません。時間などは辺に数を付けて表します。",m`隣接行列は、行を出発点、列を到着点とし、直接の辺があれば $1$、なければ $0$ とします。その二乗の成分は、中継点ごとの積を足すため、ちょうど二本の辺をたどる方法の数になります。`],m`所要時間は通る辺の時間の和です。二本の辺を通る方法は、出発点・中継点・到着点の組で数えます。`,[
  {...S("shortest","時間の短い経路","候補の合計時間を比較します。",nums.map(n=>graph(n))),example:tripExample()},
  {...S("two-step","二本の辺をたどる","中継点を一つ選んで数えます。",nums.map(n=>graph(n,true))),example:roadExample()}
 ],sec[1])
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
