import {J,S,m,q,solved,f,ns,finish,explained,questionSet} from "./junior-authoring";
const chapter="データと確率の基礎",sec=["データを読む","確率と調査"];
const fractionCalculation=(a:number,b:number)=>{
 const raw=m`\frac{${a}}{${b}}`,reduced=f(a,b);
 return raw===reduced?raw:m`${raw}=${reduced}`;
};
const center=(n:number,median=false)=>q(m`データ $${n+5},${n},${n+2},${n+1}$ の${median?"中央値":"平均値"}を求めなさい。`,m`$${median?f(2*n+3,2):n+2}$。`,median?"小さい順に並べます。偶数個なら中央二つの平均です。":"合計をデータの個数で割ります。",median?m`並べると $${n},${n+1},${n+2},${n+5}$。中央二つより $\frac{${n+1}+${n+2}}2=${f(2*n+3,2)}$。`:m`$\frac{${n+5}+${n}+${n+2}+${n+1}}4=\frac{${4*n+8}}4=${n+2}$。`);
function replaceMaximum(n:number,increase:number){
 const before=n+4;
 return explained(
  m`$${n},${n+1},${n+2},${n+3},${before}$ の最大値だけを $${before+increase}$ に替えます。平均値と中央値はそれぞれどう変わりますか。`,
  "五つの値の合計と、並べたときの中央の値に注目します。",
  m`合計が $${increase}$ 増えるので、平均値は $${increase}\div5=${increase/5}$ 増えます。中央の三番目は変わらず、中央値は $${n+2}$ のままです。`,
 );
}
function frequency(count:number,total:number){
 return explained(
  m`全 $${total}$ 個のデータのうち、ある階級に $${count}$ 個あります。その階級の相対度数を求めなさい。`,
  "その階級の個数を全体の個数で割ります。",
  m`全体は $${total}$ 個なので、相対度数は $${fractionCalculation(count,total)}$ です。`,
 );
}
function sameFrequency(count:number,a:number,b:number){
 const higher=a<b?"A":"B";
 return explained(
  m`同じ階級に、$A$ 組は $${a}$ 人中 $${count}$ 人、$B$ 組は $${b}$ 人中 $${count}$ 人います。両組の相対度数を求めて比べなさい。`,
  "それぞれの組で、全体は何人でしょう。",
  m`$A$ 組は $${fractionCalculation(count,a)}$、$B$ 組は $${fractionCalculation(count,b)}$。度数が同じなら、全体の人数が少ない $${higher}$ 組の方が相対度数は大きくなります。`,
 );
}
const frequencies=[
 frequency(9,30),frequency(3,10),frequency(6,20),frequency(12,40),
 sameFrequency(7,20,40),frequency(18,45),sameFrequency(8,40,25),frequency(11,50),
];
function quartile(data:number[]){
 const x=[...data].sort((a,b)=>a-b);
 const explanation=x.length===8
  ?m`下の四つの中央から第一四分位数は $\frac{${x[1]}+${x[2]}}2=${(x[1]+x[2])/2}$。上の四つの中央から第三四分位数は $\frac{${x[5]}+${x[6]}}2=${(x[5]+x[6])/2}$ です。`
  :m`中央の $${x[3]}$ を除きます。下の三つの中央が第一四分位数 $${x[1]}$、上の三つの中央が第三四分位数 $${x[5]}$ です。`;
 return explained(
  m`データ $${data.join(",")}$ の第一・第三四分位数を求めなさい。`,
  "小さい順に並べ、下半分と上半分に分けます。",
  (x.join()===data.join()?"":m`小さい順に $${x.join(",")}$。`)+explanation,
 );
}
const oddQuartile=(n:number)=>quartile([n,n+1,n+2,n+3,n+4,n+5,n+6]);
const quartiles=questionSet(
 quartile([9,1,7,4,6,2,8,3]),oddQuartile(1),
 [oddQuartile(2),oddQuartile(4),quartile([10,2,8,5,4,9,3,7]),oddQuartile(6)],
 [quartile([6,2,9,3,7,5,8,1]),oddQuartile(8)],
);
function colorProbability(red:number,white:number){
 const total=red+white;
 return explained(
  m`袋に赤玉 $${red}$ 個と白玉 $${white}$ 個があります。どの玉も同じ確率で一つ引きます。「二色だから赤の確率は $\frac12$」という考えは正しいですか。理由も答えなさい。`,
  "同じ確率で選ばれるものを一つずつ数えます。",
  m`${red===white?"値は合っていますが、理由は不十分です。":""}同じ確率で選ばれるのは玉一つずつです。$${total}$ 個のうち赤は $${red}$ 個なので、赤の確率は $${fractionCalculation(red,total)}$ です。${red===white?"二色の個数が等しいときに限り、半分になります。":"二色でも個数が違うので、半分にはなりません。"}`,
 );
}
const chance=(n:number,complement=false)=>solved(complement?m`$1$ から $${n+2}$ までの番号を一つずつ書いた $${n+2}$ 枚のカードから、どのカードも同じ確率で一枚選びます。$1$ でない確率を求めなさい。`:m`袋に赤玉 $${n}$ 個、白玉 $2$ 個があり、どの玉も同じ確率で一つ引きます。赤玉を引く確率を求めなさい。`,m`$${complement?f(n+1,n+2):f(n,n+2)}$。`,complement?m`「$1$ が出る」と「$1$ でない数が出る」に分け、全体の $1$ から「$1$ が出る確率」を引きます。`:"色ではなく、一個一個の玉を同じ確率の結果として数えます。",complement?m`$1$ のカードは $${n+2}$ 枚中一枚なので、その確率は $\frac1{${n+2}}$。求める確率は $1-\frac1{${n+2}}=${f(n+1,n+2)}$ です。`:m`全体は $${n+2}$ 通り、赤は $${n}$ 通りなので $${fractionCalculation(n,n+2)}$。色が二種類でも確率が半分とは限りません。`);
const sample=(n:number)=>solved(
 m`全体で $2000$ 個ある球から無作為に $100$ 個取り出すと、赤が $${n*5}$ 個でした。全体の赤い球の個数を推定しなさい。`,
 m`約 $${n*100}$ 個。`,
 "標本の赤の割合を全体に当てはめます。",
 m`標本の赤の割合は $\frac{${5*n}}{100}$。全体でも同じ割合と見積もると $2000\cdot\frac{${5*n}}{100}=${100*n}$ 個です。別の標本では推定値が変わることがあります。`);
const selectionCases=[
 ["全校の通学時間を知るため、朝早く来た生徒だけに聞きました。","適切とはいえません。","早く来る生徒に偏り、全校を代表するとは限りません。"],
 ["全校の通学時間を知るため、全校名簿に番号を付け、各生徒が同じ確率で選ばれるよう乱数で選んだ生徒に聞きました。","無作為な抽出として適切です。","全校生徒を対象に、各生徒が同じ確率で選ばれるよう乱数で選んでいるためです。ただし、標本の結果が全体と必ず一致するわけではありません。"],
 ["市民の交通手段を知るため、自動車で来た人だけが使う駐車場で聞きました。","適切とはいえません。","自動車を使う人に偏り、他の交通手段を使う人を含めにくいためです。"],
 ["学校全体の図書館利用を知るため、図書館にいる生徒だけに聞きました。","適切とはいえません。","図書館を利用しない生徒の状況を捉えられません。"],
 ["袋の玉をよく混ぜ、色を見ずに、各玉が同じ確率で選ばれる方法で取り出しました。色の割合の調査です。","無作為な抽出として適切です。","各玉を同じ確率で選んでいるためです。ただし、標本に含まれる色の割合は、標本によって変わることがあります。"],
 ["市民全体の買い物の傾向を知るため、一つの店の常連客だけに聞きました。","適切とはいえません。","その店を利用する人に偏るためです。人数を増やしても、この偏りはなくなりません。"],
 ["製品全体の不良品率を知るため、全製品に番号を付け、各製品が同じ確率で選ばれるよう乱数で選びました。","無作為な抽出として適切です。","全製品を対象に、各製品が同じ確率で選ばれるよう乱数で選んでいるためです。ただし、標本の不良品率が全体と必ず一致するわけではありません。"],
 ["全学年の睡眠時間を知るため、一年生の一クラスだけを調べました。","適切とはいえません。","学年やクラスが偏り、全校の状況と異なる可能性があります。"]
].map(([prompt,answer,why])=>explained(prompt+" 標本の選び方は適切ですか。理由も答えなさい。","知りたい集団のうち、最初から選ばれない人や物がないか考えます。",answer+why));
const medians=questionSet(
 center(3,true),center(1,true),[center(2,true),center(4,true),replaceMaximum(2,15),center(6,true)],
 [replaceMaximum(4,10),center(8,true)],
);
const colorQuestions=questionSet(
 chance(5),chance(1),[chance(2),chance(4),colorProbability(2,5),chance(6)],
 [colorProbability(4,4),chance(8)],
);
export const dataBanks=[
 J(chapter,"averages","平均値と中央値","平均値は値の合計で、中央値は小さい順に並べたときの位置で決まります。",["平均値は合計を個数で割った値。中央値は小さい順に並べたときの中央の値です。個数が偶数なら中央二つの平均にします。","極端に大きい値があると平均値は影響を受けやすくなります。代表値一つだけでなく、元のデータの値や散らばりも確かめます。"],"中央値を求める前には、必ず並べ替えます。",[
  {...S("mean","平均値","合計と個数を求めます。",ns.map(n=>center(n))),
   example:{prompt:m`$8,3,5,4$ の平均値を求めなさい。`,steps:[
     {title:"",text:m`合計を変えずに、四つの列の高さをそろえます。`,tex:m`\dfrac{8+3+5+4}4=5`,drawing:{kind:"center-values",task:{mode:"four"}}},
   ]}},
  {...S("median","中央値","中央の位置を数えます。",medians),
   example:{prompt:m`$8,3,5,4$ の中央値を求めなさい。`,steps:[
     {title:"",text:m`小さい順に並べると中央は $4$ と $5$ です。この二つの平均を取ります。`,tex:m`\dfrac{4+5}2=4.5`,drawing:{kind:"ordered-centers",task:{mode:"median"},workingTex:""}},
   ]}}
 ],sec[0]),
 J(chapter,"frequency-quartiles","度数と四分位数","相対度数は全体に占める割合、四分位数は並べた値を区切る位置から求めます。",["度数は階級に入る個数、相対度数は全体に占める割合です。階級の端を含むかは、表の指定に従います。","データを小さい順に並べ、個数で下半分と上半分に分けます。全体が奇数個なら中央の一つを除いて分けます。下半分の中央値が第一四分位数、全体の中央値が第二四分位数、上半分の中央値が第三四分位数です。"],"相対度数は、その階級の個数を全体の個数で割ります。四分位数は、データを小さい順に並べて求めます。",[
  {...S("relative","相対度数","基準は全体の個数です。",frequencies),
   example:{prompt:m`走り幅跳びの記録 $32$ 人分のうち、$3\,\mathrm{m}$ 以上 $4\,\mathrm{m}$ 未満は $8$ 人です。この階級の相対度数を求めなさい。`,steps:[
     {title:"",text:m`全体を $8$ 人ずつに分けると、この階級は四組のうちの一組です。`,tex:m`\dfrac{8}{32}=\dfrac14=0.25`,drawing:{kind:"count-shares",task:{mode:"class"}}},
   ]}},
  {...S("quartile","上下半分の中央値","小さい順に並べたデータが奇数個なら、中央の一つを除いて同じ個数の上下二群に分けます。下半分の中央値が第一四分位数、上半分の中央値が第三四分位数です。",quartiles),
   example:{prompt:m`データ $2,1,5,4,8,7,11,10$ の第一・第三四分位数を求めなさい。`,steps:[
     {title:"",text:m`小さい順に並べて四つずつに分けます。下半分と上半分で、それぞれ中央の二つを平均します。`,tex:m`\dfrac{2+4}2=3,\quad \dfrac{8+10}2=9`,drawing:{kind:"ordered-centers",task:{mode:"quartiles"},workingTex:""}},
   ]}}
 ],sec[0]),
 J(chapter,"probability","確率と同様に確からしい結果","確率を個数の比で求めるには、各結果の起こりやすさが同じかを確かめます。",[m`各結果が同様に確からしいとき、確率は $\frac{\text{条件に合う結果の数}}{\text{すべての結果の数}}$。数える対象によって起こりやすさが違うなら、この比をそのまま使えません。`,m`確率は $0$ から $1$ の間です。あることが「起こる」と「起こらない」に分けると、両方の確率の和は $1$ です。だから、起こらない確率は $1$ から起こる確率を引いて求められます。`],"玉を一個ずつ等確率で選ぶなら、色の種類ではなく玉の個数を数えます。",[
  {...S("count","同じ確率の結果を数える","玉一個ずつが結果です。",colorQuestions),
   example:{title:"赤玉を引く確率",prompt:m`赤玉 $5$ 個と白玉 $2$ 個が入った袋から、どの玉も同じ確率で一つ引きます。赤玉を引く確率を求めなさい。`,steps:[
     {title:"",text:m`同じ確率で選ばれるのは一つ一つの玉です。$7$ 個のうち $5$ 個が赤玉です。`,tex:m`\dfrac{5}{5+2}=\dfrac57`,drawing:{kind:"count-shares",task:{mode:"red"}}},
   ]}},
  {...S("complement","反対の場合の確率を使う",m`「$1$ でない」確率を、全体の $1$ から「$1$ が出る」確率を引いて求めます。`,ns.map(n=>chance(n,true))),
   example:{title:"残りを数える",prompt:m`$1$ から $5$ までの番号を一つずつ書いたカードから、同じ確率で一枚選びます。$1$ でない確率を求めなさい。`,steps:[
     {title:"",text:m`「$1$」と「$1$ 以外」で全部です。全体の確率 $1$ から、$1$ のカードを引く確率を引きます。`,tex:m`1-\dfrac15=\dfrac45`,drawing:{kind:"count-shares",task:{mode:"complement"}}},
   ]}}
 ],sec[1]),
 J(chapter,"sampling","標本調査と推定","標本の割合を全体に当てはめる前に、初めから選ばれない人や物がないかを見ます。",["知りたい集団全体を母集団、調べるために取り出した一部を標本といいます。偏りを避けるため、無作為に選ぶことが重要です。","標本の割合から全体の個数を推定できますが、真の値が確定するわけではありません。標本が変わると、推定結果も変わることがあります。"],"計算の前に、標本の取り方を確かめます。",[
  {...S("estimate","割合から推定する","標本の比率を全体に当てはめます。",ns.map(n=>sample(n))),
   example:{prompt:m`$2000$ 個の玉から無作為に $100$ 個取り出すと、赤玉が $15$ 個ありました。全体の赤玉の個数を推定しなさい。`,steps:[
     {title:"",text:m`全体は標本の $20$ 倍です。赤玉の割合も同じと見積もると、赤玉の数も $20$ 倍です。`,tex:m`15\times20=300\quad(\text{約 }300\text{ 個})`,drawing:{kind:"count-shares",task:{mode:"estimate"},workingTex:""}},
   ]}},
  {...S("bias","抽出の偏り","都合のよい一部だけになっていないか調べます。",selectionCases),
   example:{steps:[
     {title:"",text:m`適切とはいえません。遅く来る生徒は選ばれず、到着時刻によって通学時間に違いがあると、結果が偏るからです。`},
   ]}}
 ],sec[1])
];
function compareFrequency(a:number,totalA:number,b:number,totalB:number){
 const larger=a*totalB>b*totalA?"A":"B";
 return explained(
  m`通学に $30$ 分以上かかる人は、$A$ 組では $${totalA}$ 人中 $${a}$ 人、$B$ 組では $${totalB}$ 人中 $${b}$ 人です。相対度数が大きいのはどちらですか。理由も答えなさい。`,
  "二つの組で人数の基準は同じでしょうか。",
  m`$A$ 組は $${fractionCalculation(a,totalA)}$、$B$ 組は $${fractionCalculation(b,totalB)}$。全体の人数が違うので、割合で比べると $${larger}$ 組の方が大きくなります。`,
 );
}
function chooseBag(a:number,whiteA:number,b:number,whiteB:number){
 const higher=a*(b+whiteB)>b*(a+whiteA)?"A":"B";
 return explained(
  m`袋 $A$ に赤玉 $${a}$ 個と白玉 $${whiteA}$ 個、袋 $B$ に赤玉 $${b}$ 個と白玉 $${whiteB}$ 個があります。自分で袋を選び、その中からどの玉も同じ確率で一つ引きます。赤玉が出やすいのはどちらですか。理由も答えなさい。`,
  "どの袋でも、玉の総数に対する赤玉の割合を求めます。",
  m`赤玉の確率は $A$ で $${fractionCalculation(a,a+whiteA)}$、$B$ で $${fractionCalculation(b,b+whiteB)}$。赤玉の割合が大きいのは $${higher}$ です。`,
 );
}
export const dataChapter=finish(chapter,"data",dataBanks,sec,[
 {lesson:"frequency-quartiles",skill:"relative",practice:compareFrequency(8,20,9,30),review:compareFrequency(12,40,10,25)},
 {lesson:"probability",skill:"count",practice:chooseBag(3,2,4,4),review:chooseBag(5,5,4,2)},
]);
