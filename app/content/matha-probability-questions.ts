import {afterDraw,drawPaths,drawFraction,type DrawTask,type Bag} from "../lib/draw-bag";
import type {Step} from "./lessons";
import {m,q,solved,f,gcd,comb,range,skill} from "./matha-authoring";
import {redPaths} from "../lib/posterior";
import type {Q} from "./matha-authoring";
export const probabilityAudit:{q:Q;kind:string;args:number[]}[]=[];
const checked=(x:Q,kind:string,args:number[],steps?:Q["steps"])=>{const item=steps?{...x,steps,answerInSteps:true}:x;probabilityAudit.push({q:item,kind,args});return item;};
const reducedFraction=(a:number,b:number)=>{const original=m`\frac{${a}}{${b}}`,simplified=f(a,b);return original===simplified?original:m`${original}=${simplified}`;};
export const fraction=(a:number,b:number)=>solved(m`分数 $\frac{${a}}{${b}}$ を約分しなさい。`,m`$${f(a,b)}$。`,m`$${a}$ と $${b}$ をどちらも割り切る数を探します。`,m`分子と分母を同じ数で割ると、分数の値は変わりません。$${gcd(a,b)}$ で割ると $${f(a,b)}$ です。`);
export const prep=[
 skill("fraction","分数を約分する","割合を表す分数も、分子と分母を同じ数で割れます。",fraction(2,6),[fraction(4,10),fraction(6,8),fraction(9,12)]),
 skill("fraction-complement","全体から一部分を引く","全体の $1$ を同じ分母の分数で表します。",q(m`$1-\frac38$ を計算しなさい。`,m`$\frac58$。`,m`$1=\frac88$ と書くと、八等分したうちの何個分を引くか分かります。`,m`$\frac88-\frac38=\frac58$。`),[2,3,4].map(a=>q(m`$1-\frac{${a}}{${a+3}}$ を計算しなさい。`,m`$${f(3,a+3)}$。`,m`分母は $${a+3}$。全体を $\frac{${a+3}}{${a+3}}$ と書いてみましょう。`,m`$\frac{${a+3}}{${a+3}}-\frac{${a}}{${a+3}}=${f(3,a+3)}$。`)))
];
export function event(k:number,less=false):Q{
 const vals=range(6,1).filter(x=>less?x<k:x>=k);
 return q(m`さいころを $1$ 回投げます。「目が $${k}$ ${less?"未満":"以上"}」という事象に含まれる目を、すべて書きなさい。`,vals.length?m`$\{${vals.join(",")}\}$。`:m`$\varnothing$（該当なし）。`,
 less?"未満では境界の数を含めません。":"以上では境界の数を含めます。",
 m`起こり得る目は $\{1,2,3,4,5,6\}$。`+(vals.length?m`条件に合う目だけを残すと $\{${vals.join(",")}\}$。`:"条件に合う目はありません。"));
}
export function coinEvent(n:number,k:number,atLeast=false):Q{
 const all=range(2**n).map(v=>range(n).map(i=>(v>>(n-1-i))&1?"表":"裏").join(""));
 const selected=all.filter(s=>atLeast?s.split("表").length-1>=k:s.split("表").length-1===k);
 return q(m`硬貨を $${n}$ 回投げます。順番を区別し、「表が${atLeast?"少なくとも":"ちょうど"} $${k}$ 回」という事象の結果をすべて書きなさい。`,selected.join("、")+"。",
 "最初の結果を固定し、次の表・裏へ枝を分けます。条件に合う列を残します。",
 atLeast&&k===0?m`表の回数は $${range(n+1).join(",")}$ 回のどれでも $0$ 以上です。したがって全 $${all.length}$ 列が当てはまります。`:
 k===0?"表が一度も出ないので、すべて裏です。":
 n===2&&k===1&&!atLeast?"初めが裏なら次は表、初めが表なら次は裏です。":
 m`表の回数は $${atLeast?range(n-k+1,k).join(","):k}$ 回です。表を置く位置が違えば、別の結果です。`);
}
export function checkCoinList(atLeast:boolean):Q {
 return q(m`硬貨を $2$ 回投げます。表が${atLeast?"少なくとも":"ちょうど"} $1$ 回出る結果を「表裏、裏表」と書きました。これで全部ですか。理由も答えなさい。`,
  atLeast?"表表が抜けています。表が $2$ 回でも $1$ 回以上です。":"この二つです。表が $2$ 回の表表は含みません。",
  "表表と裏裏は、それぞれ表が何回出た列ですか。",
  m`表裏と裏表では表が $1$ 回、裏裏では $0$ 回です。表表の $2$ 回が「${atLeast?"少なくとも":"ちょうど"} $1$ 回」に含まれるかを比べます。`);
}
export function color(r:number,b:number,judgment=false):Q{
 const p=r/(r+b);
 return checked(q(m`赤玉 $${r}$ 個、青玉 $${b}$ 個の袋から、どの玉も同じ確率で選ばれるように $1$ 個取り出します。${judgment?"「二色だから赤が出る確率は半分」といえますか。理由と正しい確率を書きなさい。":"赤が出る確率を求めなさい。"}`,
 m`$${f(r,r+b)}$。`+(judgment?(r===b?"確率は半分ですが、二色というだけでは理由になりません。赤と青が同数で、各玉が等確率で選ばれるからです。":"いえません。色ではなく、各玉が等確率で選ばれるからです。"):""),
 "同じ色でも玉一個ずつに番号を付け、全体と赤の個数を数えます。",
 m`等確率の結果は $${r+b}$ 個の玉です。そのうち赤は $${r}$ 個なので $${reducedFraction(r,r+b)}$。色の種類数だけを分母にはできません。`,p),"color",[r,b],[
 {title:"等確率な結果",text:m`等確率で選ばれるのは、色ではなく一個ずつの玉です。全体は $${r+b}$ 個、そのうち赤は $${r}$ 個。`},
 {title:"赤の割合",text:judgment?(r===b?"半分になる理由は二色だからではなく、赤と青が同数だからです。":"赤と青の個数が違うため、二色の確率は同じではありません。"):"赤の個数を、全体の個数で割ります。",tex:reducedFraction(r,r+b)}
 ]);
}
export function diceSum(target:number):Q{
 const pairs=range(6,1).flatMap(a=>range(6,1).filter(b=>a+b===target).map(b=>`(${a},${b})`));
 const equal=m`赤の $6$ 通りは等確率で、赤がどの目でも白の $6$ 通りは等確率です。したがって $6\times6=36$ 組は等確率です。`;
 return checked(q(m`公平な赤と白のさいころを $1$ 回ずつ投げます。赤の目は白の出方に影響しません。和が $${target}$ になる確率を求め、「和の種類は等確率」としてよいかも説明しなさい。`,
 m`$${f(pairs.length,36)}$。和の種類は等確率ではありません。和ごとに出目の組の数が違います。`,
 "赤の目を一つずつ固定し、求める和になる白の目を探します。",
 equal+m`条件に合う組は ${pairs.map(pair=>`$${pair}$`).join("、")} の $${pairs.length}$ 組なので $${reducedFraction(pairs.length,36)}$。和が $2$ の組は一つ、和が $7$ の組は六つで、和そのものは等確率ではありません。`,pairs.length/36),"sum",[target],[
 {title:"等確率の全体",text:equal},
 {title:"求める和の組",text:m`条件に合うのは ${pairs.map(pair=>`$${pair}$`).join("、")} の $${pairs.length}$ 組です。`},
 {title:"割合を求める",text:m`和が $2$ になるのは一組、和が $7$ になるのは六組。同じ確率で起こるのは和ではなく出目の組です。`,tex:reducedFraction(pairs.length,36)}
 ]);
}
export function drawPair(r:number,b:number):Q{
 const a=comb(r,2),d=comb(r+b,2);
 return checked(q(m`赤玉 $${r}$ 個、青玉 $${b}$ 個から、どの二個の組も同じ確率になるように同時に $2$ 個選びます。両方赤である確率を求めなさい。`,m`$${f(a,d)}$。`,
 "全体も赤だけの場合も、順序を付けない二個の組で数えます。",
 m`全体は $ {}_{${r+b}}C_2=${d}$ 組、赤だけは $ {}_{${r}}C_2=${a}$ 組。したがって $${reducedFraction(a,d)}$。分母と分子で数える単位をそろえます。`,a/d),"pair",[r,b],[
 {title:"全体の組",text:m`順序を付けず、$${r+b}$ 個から二個を選びます。`,tex:m`{}_{${r+b}}C_2=${d}`},
 {title:"赤だけの組",text:m`同じ数え方で、赤 $${r}$ 個から二個を選びます。`,tex:m`{}_{${r}}C_2=${a}`},
 {title:"同じ単位で割る",text:"どの二個の組も等確率なので、赤だけの組数を全体の組数で割ります。",tex:reducedFraction(a,d)}
 ]);
}
export function card(n:number,k:number):Q{
 const a=Math.floor(n/k);
 return checked(q(m`番号 $1$ から $${n}$ のカードから、各カードを等確率で $1$ 枚選びます。番号が $${k}$ の倍数である確率を求めなさい。`,m`$${f(a,n)}$。`,
 "範囲内にある倍数を書き出します。",
 m`該当する番号は $${range(a,1).map(x=>x*k).join(",")}$ の $${a}$ 枚。全 $${n}$ 枚なので $${reducedFraction(a,n)}$。`,a/n),"card",[n,k],[
 {title:"条件に合うカード",text:m`番号は ${range(a,1).map(x=>`$${x*k}$`).join("、")} の $${a}$ 枚です。`},
 {title:"全体に占める割合",text:m`全 $${n}$ 枚から等確率で選ぶので、該当する枚数を全枚数で割ります。`,tex:reducedFraction(a,n)}
 ]);
}
export function noHeads(n:number):Q{
 const opposite=n===2?m`表表、表裏、裏表、裏裏の $4$ 列のうち、表が一度も出ないのは裏裏だけです。`:
  m`各回に表と裏があるので全 $2^{${n}}=${2**n}$ 列。そのうち表が一度も出ないのは全部裏の $1$ 列です。`;
 return checked(q(m`公平な硬貨を $${n}$ 回投げます。前の結果は次の出方に影響しません。少なくとも $1$ 回表が出る確率を求めなさい。`,m`$${f(2**n-1,2**n)}$。`,
 "求める事象の反対は、表が一度も出ないことです。",
 opposite+m`どの列も等確率なので、$1-\frac1{${2**n}}=${f(2**n-1,2**n)}$。`,1-1/2**n),"heads",[n],[
 {title:"反対の事象",text:opposite},
 {title:"全体から引く",text:m`各列は等確率なので、全部裏の確率 $\frac{1}{${2**n}}$ だけを $1$ から引きます。`,tex:m`1-\frac1{${2**n}}=${f(2**n-1,2**n)}`}
 ]);
}
export function dieBound(k:number,op:"以上"|"以下"|"未満"|"より大きい"):Q{
 const values=range(6,1).filter(v=>op==="以上"?v>=k:op==="以下"?v<=k:op==="未満"?v<k:v>k);
 const reason=values.length===0?m`条件に合う目はありません。`:
  values.length===6?m`どの目も条件を満たします。`:m`条件に合うのは $${values.join(",")}$ だけです。`;
 const decision=m`出る目は $1$ から $6$。${reason}確率は $${reducedFraction(values.length,6)}$ です。`;
 return solved(m`公平なさいころを $1$ 回投げます。「目が $${k}$ ${op}」の確率と理由を答えなさい。`,
  decision,
  op==="以上"||op==="以下"?m`「${op}」には $${k}$ も含みます。`:m`「${op}」には $${k}$ を含みません。`,
  decision);
}
export function union(n:number,a:number,b:number):Q{
 const aa=range(n,1).filter(x=>x%a===0),bb=range(n,1).filter(x=>x%b===0),both=aa.filter(x=>bb.includes(x)),u=aa.length+bb.length-both.length;
 return checked(q(m`番号 $1$ から $${n}$ のカードを等確率で $1$ 枚選びます。$${a}$ の倍数または $${b}$ の倍数である確率を求めなさい。`,
 m`$${f(u,n)}$。`,"両方の倍数を二度数えていないか調べます。",
 m`二つの枚数は $${aa.length}$ 枚と $${bb.length}$ 枚。共通する番号は ${both.length?`$${both.join(",")}$`:"なく"}、$${both.length}$ 枚です。$\frac{${aa.length}+${bb.length}-${both.length}}{${n}}=${f(u,n)}$。`,u/n),"union",[n,a,b],[
 {title:"二つの枚数",text:m`$${a}$ の倍数は $${aa.length}$ 枚、$${b}$ の倍数は $${bb.length}$ 枚です。`},
 {title:"共通部分",text:both.length?m`共通する ${both.map(x=>`$${x}$`).join("、")} の $${both.length}$ 枚は、両方の枚数に含まれています。一度引けば、各カードを一度ずつ数えられます。`:"共通する番号はありません。そのまま足すと、各カードを一度ずつ数えられます。"},
 {title:"全体に占める割合",text:m`全 $${n}$ 枚を等確率で選ぶので、重複を除いた枚数を全枚数で割ります。`,tex:m`\frac{${aa.length}+${bb.length}-${both.length}}{${n}}=${f(u,n)}`}
 ]);
}
export function disjoint(n:number,a:number,b:number):Q{
 const least=a*b/gcd(a,b),both=range(n,1).filter(x=>x%least===0);
 const decision=both.length?m`$${both.join(",")}$ が両方に含まれるので、排反ではありません。`:
  m`最小公倍数は $${least}$。$${n}$ 以下に共通の倍数がないので、排反です。`;
 return solved(m`番号 $1$ から $${n}$ のカードを等確率で $1$ 枚選びます。$A$ を「$${a}$ の倍数」、$B$ を「$${b}$ の倍数」とします。二つの事象は排反ですか。理由も答えなさい。`,
  decision,"二つの条件を同時に満たす番号があるか探します。",decision);
}
const fractionTex=(part:number,total:number)=>m`\frac{${part}}{${total}}`;
const drawCaption={red:"赤から赤へ",mixed:"色が異なる二つの経路","mixed-out":"最初の玉を戻さないとき",return:"赤玉を戻す","keep-out":"赤玉を戻さない"};
export function drawExample(bag:Bag,mode:DrawTask["mode"]){
 const task={...bag,mode};
 const {replace,mixed,total,numerator,denominator,branches,selected}=drawPaths(task);
 const {red:r,blue:b}=task,afterRed=branches[0].remaining,afterBlue=branches[1].remaining;
 const first=m`赤玉 $${r}$ 個、青玉 $${b}$ 個の袋から、毎回どの玉も等確率で $1$ 個ずつ $2$ 回引きます。`;
 const prompt=first+(replace?"最初の玉を戻して混ぜるとき、":"最初の玉を戻さないとき、")+(mixed?"色が異なる確率は？":"二つとも赤の確率は？");
 const text=mixed?m`赤・青は $${fractionTex(r,total)}\times${fractionTex(afterRed.blue,afterRed.total)}$、青・赤は $${fractionTex(b,total)}\times${fractionTex(afterBlue.red,afterBlue.total)}$。二つの経路は重ならないので足します。`:
  (replace?"赤玉を戻すと、再び":"赤玉を取り出すと、残りは")+m`$${afterRed.total}$ 個のうち $${afterRed.red}$ 個が赤です。`;
 const tex=mixed?selected.map(path=>drawFraction(path.ways,denominator)).join("+"):
  m`${drawFraction(r,total)}\times${drawFraction(afterRed.red,afterRed.total)}`;
 const steps:Step[]=[{title:"",text,tex:m`${tex}=${f(numerator,denominator)}`,drawing:{kind:"draw-tree",task}}];
 return {title:drawCaption[mode],prompt,steps};
}

export function successive(r:number,b:number,mode:DrawTask["mode"]):Q{
 const task={red:r,blue:b,mode};
 const {total:n,replace,mixed:different,branches,numerator:num,denominator:den,selected}=drawPaths(task);
 const afterRed=branches[0].remaining,afterBlue=branches[1].remaining;
 const prompt=(r:number,b:number)=>m`赤玉 $${r}$ 個、青玉 $${b}$ 個から $1$ 個ずつ $2$ 回引きます。毎回、残っている各玉を等確率で選びます。最初の玉は${replace?"戻してよく混ぜます":"戻しません"}。${different?"二個の色が異なる":"二個とも赤になる"}確率を求めなさい。`;
 const redFirst=fractionTex(r,n),blueFirst=fractionTex(b,n);
 const redBlue=m`${redFirst}\times${fractionTex(afterRed.blue,afterRed.total)}`;
 const blueRed=m`${blueFirst}\times${fractionTex(afterBlue.red,afterBlue.total)}`;
 const redRed=m`${redFirst}\times${fractionTex(afterRed.red,afterRed.total)}`;
 const remaining=m`最初が赤の確率は $${redFirst}$。赤を引${replace?"いて戻した":"いた"}後、赤は $${afterRed.red}$ 個、全体は $${afterRed.total}$ 個です。`;
 const drawing={kind:"draw-tree" as const,task};
 const item=checked(q(prompt(r,b),m`$${f(num,den)}$。`,
 different?"赤の後に青、青の後に赤という二経路を別々に求めて足します。":replace?"戻すので、二回目の全体も赤の数も元に戻ります。":"一回目が赤の枝では、全体も赤も一個ずつ減ります。",
 different?m`赤青は $${redBlue}$、青赤は $${blueRed}$。この二経路は重ならないので足し、$${f(num,den)}$。`:
 remaining+m`経路に沿って掛け、$${redRed}=${f(num,den)}$。`,num/den),"successive",[r,b,+replace,+different],different?[
  {title:replace?"赤を戻してから青":"赤を戻さずに青",text:m`二回目に引く前、青は $${afterRed.blue}$ 個、全体は $${afterRed.total}$ 個です。`,tex:m`${redBlue}=${fractionTex(selected[0].ways,den)}`},
  {title:replace?"青を戻してから赤":"青を戻さずに赤",text:m`二回目に引く前、赤は $${afterBlue.red}$ 個、全体は $${afterBlue.total}$ 個です。`,tex:m`${blueRed}=${fractionTex(selected[1].ways,den)}`},
  {title:replace?"玉を戻す場合":"玉を戻さない場合",text:"赤・青と青・赤は同時に起きないので、確率を足します。",tex:m`${fractionTex(selected[0].ways,den)}+${fractionTex(selected[1].ways,den)}=${f(num,den)}`,drawing},
 ]:[
  {title:"最初に赤を引いた後",text:remaining,...(mode==="red"?{}:{drawing})},
  {title:replace?"赤を戻す場合":"赤を戻さない場合",text:"最初が赤の確率に、その後も赤を引く確率を掛けます。",tex:m`${redRed}=${f(num,den)}`,...(mode==="red"?{drawing}:{})}
 ]);
 // Interchanging the two colors changes neither the event nor the two
 // products for "different colors". A red-red event is asymmetric.
 if(different&&r<b)item.sameCalculation=prompt(b,r);
 if(different&&r>b)item.reserveDuringRepair=[prompt(b,r)];
 return item;
}
export function independent(k:number,j:number):Q{
 const a=range(6,1).filter(x=>x>=k).length,b=range(6,1).filter(x=>x%j===0).length;
 return checked(q(m`独立な公平な二つのさいころを投げます。第一の目が $${k}$ 以上で、第二の目が $${j}$ の倍数になる確率を求めなさい。`,
 m`$${f(a*b,36)}$。`,"独立なので、一方の結果を知っても他方の確率は変わりません。",
 m`第一の確率は $\frac{${a}}6$、第二は $\frac{${b}}6$。独立だから掛けて $\frac{${a}}6\times\frac{${b}}6=${f(a*b,36)}$。`,a*b/36),"independent",[k,j],[
 {title:"第一の条件",text:m`$${k}$ 以上の目は $${a}$ 個なので、第一の条件の確率は $\frac{${a}}6$ です。`},
 {title:"第二の条件",text:m`$${j}$ の倍数の目は $${b}$ 個なので、第二の条件の確率は $\frac{${b}}6$ です。`},
 {title:"独立な二条件",text:"二つの試行は独立と与えられているので、確率を掛けます。",tex:m`\frac{${a}}6\times\frac{${b}}6=${f(a*b,36)}`}
 ]);
}
function afterFirst(r:number,b:number,replace:boolean,text:string):Step[]{
 return [{title:"",text,drawing:{kind:"trial-cases",task:{mode:replace?"return":"keep-out",red:r,blue:b}}}];
}
const drawCondition=(r:number,b:number,replace:boolean)=>
 m`赤玉 $${r}$ 個、青玉 $${b}$ 個から、等確率で一個ずつ二回引きます。最初の玉は${replace?"戻してよく混ぜます":"戻しません"}。`;
function compareChances(r:number,b:number,replace:boolean){
 const afterRed=afterDraw({red:r,blue:b},"red",replace);
 const afterBlue=afterDraw({red:r,blue:b},"blue",replace);
 const redChance=reducedFraction(afterRed.red,afterRed.total);
 const blueChance=reducedFraction(afterBlue.red,afterBlue.total);
 return replace?m`元の $${afterRed.total}$ 個に戻るので、どちらの後も次が赤の確率は $${redChance}$。最初の色に左右されず、独立です。`:
  m`残りは $${afterRed.total}$ 個。次が赤の確率は、赤の後で $${redChance}$、青の後で $${blueChance}$。最初の色で変わるので、独立ではありません。`;
}
export function dependence(r:number,b:number,replace:boolean):Q{
 const decision=compareChances(r,b,replace);
 const item=solved(drawCondition(r,b,replace)+"二回の色は独立ですか。赤の後と青の後で比べなさい。",
  decision,"一回目の色ごとに、次の袋の中身を書きます。",decision);
 return {...item,steps:afterFirst(r,b,replace,decision),answerInSteps:true};
}
export function independenceExample({red:r,blue:b}:Bag){
 const {prompt,working}=dependence(r,b,true);
 return {title:"最初の色で確率は変わるか",prompt,steps:afterFirst(r,b,true,working)};
}
export function repetitionExample({red:r,blue:b}:Bag){
 if(r+b<3)throw Error("Three draws require at least three balls");
 return {title:"反復試行の公式を使えるか",
  prompt:m`赤玉 $${r}$ 個、青玉 $${b}$ 個から、戻さずに $1$ 個ずつ等確率で引きます。$3$ 回のうち赤が $2$ 回出る確率に、反復試行の公式を使えますか。`,
  steps:afterFirst(r,b,false,compareChances(r,b,false)+"反復試行の公式は使えません。")};
}
export function repeated(n:number,k:number,d:number):Q{
 const a=comb(n,k)*(d-1)**(n-k),b=d**n;
 return checked(q(m`各回の成功確率が $\frac1{${d}}$ である試行を、独立に $${n}$ 回行います。成功がちょうど $${k}$ 回となる確率を求めなさい。`,
 m`$${f(a,b)}$。`,"成功する位置の選び方と、一つの並びの確率を分けます。",
 m`成功位置は $ {}_{${n}}C_{${k}}=${comb(n,k)}$ 通り。一列の確率は $\left(\frac1{${d}}\right)^{${k}}\left(\frac{${d-1}}{${d}}\right)^{${n-k}}$。独立で各回同じ成功確率なので、積に組数を掛けて $${f(a,b)}$。`+(k===0||k===n?"成功する位置の選び方は一通りです。":""),a/b),"repeated",[n,k,d],[
 {title:"成功する位置",text:k===0?"成功する位置を一つも選ばない方法は一通りです。":k===n?"全ての位置を成功にする方法は一通りです。":m`$${n}$ 回のうち、成功する $${k}$ 個の位置を選びます。`,tex:m`{}_{${n}}C_{${k}}=${comb(n,k)}`},
 {title:"一列の確率",text:m`どの列も成功が $${k}$ 回、失敗が $${n-k}$ 回。各回は独立で成功確率が同じなので、枝の確率を掛けます。`,tex:m`\left(\frac1{${d}}\right)^{${k}}\left(\frac{${d-1}}{${d}}\right)^{${n-k}}`},
 {title:"同じ確率の列を集める",text:m`一列の確率 $${f((d-1)**(n-k),b)}$ に、列の数を掛けます。`,tex:m`${comb(n,k)}\times${f((d-1)**(n-k),b)}=${f(a,b)}`}
 ]);
}
const formulaQuestion="赤がちょうど一回出る確率に、反復試行の公式を使えますか。理由も答えなさい。";
const formulaHint="二回の試行は独立か、赤の確率は同じかを確かめます。";
export function repeatAllowed(r:number,b:number,replace:boolean):Q{
 const decision=compareChances(r,b,replace)+
  (replace?"毎回同じ確率なので公式を使えます。":"独立性が必要なこの公式は使えません。");
 const item=solved(drawCondition(r,b,replace)+formulaQuestion,
  decision,formulaHint,decision);
 return {...item,steps:afterFirst(r,b,replace,decision),answerInSteps:true};
}
export function twoBags(r:number,b:number,s:number,c:number):Q{
 const same=r*c===s*b;
 const decision=m`赤を引く確率は $A$ で $${reducedFraction(r,r+b)}$、$B$ で $${reducedFraction(s,s+c)}$。`+
  (same?"独立で、赤の確率も同じなので使えます。":"独立でも、赤の確率が違うので使えません。");
 return solved(m`袋 $A$ には赤玉 $${r}$ 個と青玉 $${b}$ 個、袋 $B$ には赤玉 $${s}$ 個と青玉 $${c}$ 個があります。各袋から独立に、どの玉も等確率で一個ずつ引きます。`+formulaQuestion,
  decision,formulaHint,decision);
}
export function conditional(n:number,k:number,lower=true):Q{
 const remaining=range(n,1).filter(x=>lower?x>=k:x<=k),good=remaining.filter(x=>x%2===0);
 return checked(q(m`番号 $1$ から $${n}$ のカードを等確率で一枚選びました。番号が $${k}$ ${lower?"以上":"以下"}と分かったとき、偶数である確率を求めなさい。`,
 m`$${f(good.length,remaining.length)}$。`,"知らせてもらった条件に合わない番号を、全体から除きます。",
 m`条件後の全体は $\{${remaining.join(",")}\}$ の $${remaining.length}$ 枚。その中の偶数は $${good.length}$ 枚なので $${reducedFraction(good.length,remaining.length)}$。`,good.length/remaining.length),"conditional",[n,k,+lower],[
 {title:"条件後の全体",text:m`残る番号は ${remaining.map(x=>`$${x}$`).join("、")} の $${remaining.length}$ 枚です。条件に合うこのカードだけを、新しい全体にします。`},
 {title:"その中の偶数",text:m`条件後の全体のうち、偶数は ${good.map(x=>`$${x}$`).join("、")} の $${good.length}$ 枚です。`},
 {title:"条件後の割合",text:"残ったカードも一枚ずつ等確率なので、その中での割合を求めます。",tex:reducedFraction(good.length,remaining.length)}
 ]);
}
export function conditionCard(n:number,k:number):Q{
 const exists=1<=k&&k<=n,even=k%2===0;
 const decision=exists?
  m`条件に合うのは $${k}$ の一枚です。${even?"この一枚は偶数です":"これは奇数で、偶数は一枚もありません"}。残した一枚を分母にすると、確率は $\frac{${even?1:0}}{1}=${even?1:0}$ です。`:
  m`$${k}$ のカードはありません。条件の確率が $0$ で、分母が $0$ になるため定義できません。`;
 return solved(m`番号 $1$ から $${n}$ のカードが一枚ずつあります。等確率で一枚選びます。番号が $${k}$ という条件の下で、偶数の確率を求めなさい。定義できない場合は理由を答えなさい。`,
  decision,"まず条件に合うカードを残し、その中に偶数が何枚あるかを調べます。",decision);
}
export function multiplication(a:number,b:number,c:number,d:number):Q{
 return checked(q(m`$P(A)=${f(a,b)}$、$P_A(B)=${f(c,d)}$ です。$A$ と $B$ がともに起こる確率を求めなさい。`,
 m`$${f(a*c,b*d)}$。`,"二つ目は、$A$ が起きたという条件の下での $B$ の確率です。",
 m`$P(A)>0$ のとき、$P_A(B)=\frac{P(A\cap B)}{P(A)}$ の両辺に $P(A)$ を掛け、$P(A\cap B)=P(A)P_A(B)=${f(a,b)}\times${f(c,d)}=${f(a*c,b*d)}$。独立を仮定する必要はありません。`,a*c/(b*d)),"multiply",[a,b,c,d],[
 {title:"二つ目の確率の意味",text:m`$P_A(B)$ は、$A$ が起きたと分かったときの $B$ の確率です。$P(A)>0$ なので乗法定理が使えます。`,tex:m`P(A\cap B)=P(A)P_A(B)`},
 {title:"対応する値を掛ける",text:"与えられた二つの確率を入れます。独立という仮定は使っていません。",tex:m`${f(a,b)}\times${f(c,d)}=${f(a*c,b*d)}`}
 ]);
}
export function independenceEvents(a:number,b:number,opposite=false):Q{
 const aa=range(6,1).filter(x=>x%a===0),bb=range(6,1).filter(x=>opposite?x%a!==0:x%b===0),both=aa.filter(x=>bb.includes(x));
 const ind=both.length*6===aa.length*bb.length;
 return q(m`公平なさいころで、$A=\{${aa.join(",")}\}$、$B=\{${bb.join(",")}\}$ とします。排反かどうかと、独立かどうかを、それぞれ理由とともに答えなさい。`,
 `${both.length?m`排反ではありません。$${both.join(",")}$ が両方に含まれます。`:"排反です。共通する目がありません。"}${ind?"独立です":"独立ではありません"}。`+m`$P(A\cap B)=${f(both.length,6)}$ と $P(A)P(B)=${f(aa.length*bb.length,36)}$ が${ind?"等しい":"異なる"}からです。`,
 "共通部分が空かを調べた後、共通部分の確率と二つの確率の積を比べます。",
 m`$P(A)=${f(aa.length,6)},P(B)=${f(bb.length,6)}$。共通する目は $${both.length}$ 個なので $P(A\cap B)=${f(both.length,6)}$。排反は共通部分が空という条件、独立は $P(A\cap B)=P(A)P(B)$ という条件で、別々に調べます。`);
}
export function posterior(r:number,b:number,w:number,total:number):Q{
 const task={redA:r,redB:b,weightA:w,weightB:total-w};
 const {fromA:a,fromB:bb,red:den,all}=redPaths(task);
 // Count in units of 1/all until conditioning. Reducing the two
 // fractions early hides the connection between the dots and the sum.
 const portion=(count:number,of=all)=>m`\frac{${count}}{${of}}`;
 const steps:NonNullable<Q["steps"]>=[
  {title:"",text:m`箱 $A$ を選ぶ確率に、その箱で赤を引く確率を掛けます。`,
    tex:m`${f(w,total)}\times${portion(r,r+b)}=${portion(a)}`},
  {title:"",text:m`箱 $B$ を選び、赤を引く確率も求めます。`,
    tex:m`${f(total-w,total)}\times${portion(b,r+b)}=${portion(bb)}`},
  {title:"",text:"赤を引く二つの経路は重ならないので、確率を足します。",
    tex:m`${portion(a)}+${portion(bb)}=${portion(den)}`},
  {title:"",text:m`丸一つが確率 $${portion(1)}$ です。赤だけを残し、箱 $A$ の分を数えます。`,
    tex:m`\dfrac{${a}}{${a}+${bb}}=${reducedFraction(a,den)}`,
    drawing:{kind:"posterior",task}},
 ];
 const prompt=m`箱 $A$ には赤 $${r}$ 個・青 $${b}$ 個、箱 $B$ には赤 $${b}$ 個・青 $${r}$ 個があります。箱 $A$ を選ぶ確率は $${f(w,total)}$、箱 $B$ は $${f(total-w,total)}$ です。選んだ箱から各玉を等確率で一個引き、赤でした。箱 $A$ を選んだ確率を求めなさい。`;
 const working=steps.map(step=>{
   const text=step.drawing?m`確率 $${portion(1)}$ を一つ分とすると、赤の $${den}$ 個分のうち $${a}$ 個分が箱 $A$ からです。`:step.text;
   return m`${text} $${step.tex}$。`;
 }).join("\n");
 return checked(q(prompt,m`$${f(a,den)}$。`,"「赤だった」と分かると、どの経路を分母に残せますか。",working,a/den),"posterior",[r,b,w,total],steps);
}
export function expectation(prize:number,a:number,b:number,cost=0):Q{
 const val=prize*a/b-cost;
 const prompt=cost
  ?m`参加費 $${cost}$ 円のくじは、確率 $${f(a,b)}$ で $${prize}$ 円が当たり、外れは $0$ 円です。利益（受取額から参加費を引いた額）の期待値と、損をする確率を求めなさい。利益は毎回、期待値と同じですか。`
  :m`仮想のくじで、$${f(a,b)}$ の確率で $${prize}$ 円、それ以外は$0$円を受け取ります。受取額の期待値を求めなさい。`;
 return checked(q(prompt,
 m`$${f(prize*a-cost*b,b)}$ 円。`+(cost?m`損をする確率は $${f(b-a,b)}$。この期待利益を毎回必ず得るわけではありません。`:""),
 cost?"受取額の平均から費用を引きます。当たらないときの利益も考えます。":"受け取る額に、それが起こる確率を掛けて足します。",
 m`受取額の期待値は $${prize}\times${f(a,b)}+0\times${f(b-a,b)}=${f(prize*a,b)}$ 円。`+(cost?m`費用を引いて $${f(prize*a,b)}-${cost}=${f(prize*a-cost*b,b)}$ 円。外れると $${cost}$ 円の損です。期待値は一回の結果の保証ではありません。`:""),val),"expectation",[prize,a,b,cost],cost?[
 {title:"受取額の期待値",text:"受取額にその確率を掛けて足します。",tex:m`${prize}\times${f(a,b)}+0\times${f(b-a,b)}=${f(prize*a,b)}`},
 {title:"費用を引く",text:m`必ず払う参加費 $${cost}$ 円は、受取額の期待値から引きます。`,tex:m`${f(prize*a,b)}-${cost}=${f(prize*a-cost*b,b)}`},
 {title:"一回の利益と比べる",text:m`利益は当たりで $${prize-cost}$ 円、外れで $-${cost}$ 円。どちらも期待値の $${f(prize*a-cost*b,b)}$ 円とは違います。損は外れだけで、確率は $${f(b-a,b)}$ です。`}
 ]:[
 {title:"値と確率を合わせる",text:m`受取額 $${prize}$ 円の確率は $${f(a,b)}$、$0$ 円の確率は $${f(b-a,b)}$ です。`},
 {title:"期待値",text:"対応する額と確率を掛けて足します。単位は円です。",tex:m`${prize}\times${f(a,b)}+0\times${f(b-a,b)}=${f(prize*a,b)}`}
 ]);
}
export function threeValues(a:number,b:number):Q{
 const num=2*a+b;
 return checked(q(m`得点 $0,${a},${b}$ が、それぞれ確率 $\frac12,\frac13,\frac16$ で出ます。得点の期待値を求めなさい。`,
 m`$${f(num,6)}$ 点。`,"値と、その値が出る確率を対応させます。",
 m`確率は $\frac12+\frac13+\frac16=1$。期待値は $0\times\frac12+${a}\times\frac13+${b}\times\frac16=${f(num,6)}$ 点。`,num/6),"three",[a,b],[
 {title:"値と確率を合わせる",text:m`$0$ 点に $\frac12$、$${a}$ 点に $\frac13$、$${b}$ 点に $\frac16$ を対応させます。確率の和は $1$ です。`},
 {title:"期待値",text:"対応する得点と確率を掛けて足します。単位は点です。",tex:m`0\times\frac12+${a}\times\frac13+${b}\times\frac16=${f(num,6)}`}
 ]);
}
export function compare(fixed:number,high:number,fixedFirst:boolean):Q{
 const [sure,lottery]=fixedFirst?["A","B"]:["B","A"];
 const guaranteed=m`必ず $${fixed}$ 円を受け取ります`,variable=m`$0$ 円か $${high}$ 円を半々の確率で受け取ります`;
 const relation=fixed===high/2?"期待値は同じ":m`期待値は $${fixed>high/2?sure:lottery}$ の方が大きく`;
 const conclusion=m`実際の額がいつも期待値と一致するのは $${sure}$ だけです。`;
 const decision=m`$${sure}$ の期待値は $${fixed}$ 円。$${lottery}$ は $0\times\frac12+${high}\times\frac12=${high/2}$ 円です。`+
  (fixed===high/2?relation+"です。":relation+"、")+conclusion;
 return solved(m`くじ $A$ は${fixedFirst?guaranteed:variable}。くじ $B$ は${fixedFirst?variable:guaranteed}。二つの期待値を比べ、期待値どおりの額を必ず受け取れるくじを答えなさい。`,
  decision,"期待値を計算し、実際に受け取れる額と比べます。",decision);
}
