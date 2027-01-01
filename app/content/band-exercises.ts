import type {Exercise,Example,Step} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";
import {piRatio} from "../lib/radians";
import {doubleValue} from "../lib/trig-equation";
import {bandData,bandSpan,type Band} from "../lib/trig-band";

const m=String.raw;
type Question=Pick<Exercise,"id"|"lesson"|"stage"|"family"|"repair">&{band:Band};
type Sample=Pick<Example,"id"|"title"|"guidedIds">&{band:Band};
const label=(a:number)=>piRatio(a);
const list=(angles:number[])=>angles.map(label).join(",\\ ");

function solve(task:Band){
  const {fn,twice}=task;
  const {reference,roots,poles,value,rule,end,spans,singles,closed,wide,line,points}=bandData(task);
  const trig="\\"+fn+m`\theta`;
  const limit=label(end);
  const ask=(twice?"2":"")+trig+rule+(twice?doubleValue(value):value);
  const prompt=m`$0\le\theta<${limit}$ で $${ask}$ を解きなさい。`;
  const tan=fn==="tan",sin=fn==="sin";
  const name=tan?"正接":sin?"正弦":"余弦";
  const axis=sin?"縦":"横",k=value.replace(/^-/,"");
  const impossible=!spans.length&&!singles.length;
  const hint=twice?m`まず両辺を正の数 $2$ で割ります。不等号の向きは変わりますか。`:
    impossible?`単位円上の点の${axis}の座標は、どこまで動けますか。`:
    tan?"正接が定義されない角で区切ります。各区間で、角が大きくなると正接はどうなりますか。":
      `単位円のどちらの座標が${name}ですか。境界のどちら側を選びますか。`;
  const steps:Step[]=[];
  const drawing={kind:"band",task} as const;
  if(twice){
    steps.push({title:name+"だけを残す",text:"両辺を正の数 $2$ で割るので、不等号は同じ向きです。",
      tex:trig+rule+value});
  }
  if(impossible){
    const side=sin?wide?"上":"下":wide?"右":"左";
    const text=m`${name}は単位円の点の${axis}の座標です。単位円は直線 $${line}$ に接しますが、その${side}に点はありません。よって解はありません。`;
    steps.push({title:"単位円の端と比べる",text,drawing});
    return {prompt,hint,steps,answer:"解なし。"};
  }
  if(singles.length||!roots.length)throw Error("Expected nonempty angular intervals with boundaries");
  const equal=trig+"="+value;
  const equation=m`\theta=${list(roots)}`;
  const referenceValue="\\"+fn+" "+label(reference)+"="+k;
  const side=tan||sin?wide?"上":"下":wide?"右":"左";
  if(tan){
    steps.push({title:"正接が定義されない角",text:m`正接の分母は余弦です。余弦が $0$ になる角で区切り、この角は必ず除きます。`,
      tex:m`\theta=${list(poles)}`});
    const angle=roots[0];
    const reason=value==="0"?m`水平な直線の傾きは $0$。角 $0$ から半回転ごとに水平になります。`:
      m`$${referenceValue}$。${value.startsWith("-")?m`傾きが負なので、$\pi$ から $${label(reference)}$ 戻る`:"この"}角 $${label(angle)}$ で $${equal}$ です。`+
        (roots.length>1?m`半回転先も同じ傾きです。`:"");
    steps.push({title:"直線との交点",text:reason,tex:equation});
    const direction=wide?"大きい":"小さい";
    steps.push({title:"枝ごとに読む",text:m`正接は枝ごとに増加します。値が $${value}$ より${direction}部分は直線 $y=${value}$ の${side}です。`,drawing});
  }else{
    const reason=value==="0"?m`${name}は${axis}の座標です。$${line}$ となるのは単位円の${sin?"左右":"上下"}の端です。`:
      m`$${referenceValue}$。${name}は${axis}の座標なので、直線 $${line}$ と単位円が交わる二点の角を求めます。`;
    steps.push({title:"等号になる角",text:reason,tex:equation});
    const split=spans.length>1&&spans[0].lo===0&&spans.at(-1)?.hi===end;
    steps.push({title:split?"一つの弧、二つの区間":"弧を角の区間に直す",
      text:m`直線 $${line}$ より${side}の弧をたどります。`+
        (split?m`円の右端をまたぐので、角の範囲では初めと終わりに分かれます。`:
         m`円を反時計回りに進むと、角は大きくなります。`),drawing});
  }
  const intervals=spans.map(bandSpan);
  const statement=intervals.map(tex=>"$"+tex+"$").join(" または ")+"。";
  const edge=points[0].included&&!points[0].boundary;
  const text=(closed?m`等号があるので、$${equal}$ となる角を含めます。`:m`$${equal}$ となる角は含めません。`)+
    (edge?m`$${trig.replace("\\theta"," 0")}=${fn==="cos"?"1":"0"}$ なので $0$ を含みます。`:"")+
    (spans.at(-1)?.hi===end?m`$${limit}$ は指定範囲の外です。`:"");
  steps.push({title:"端を含むか",text:intervals.length===1?text:text+statement,
    ...(intervals.length===1?{tex:intervals[0]}:{})});
  return {prompt,hint,steps,answer:statement};
}
export function bandQuestion({band,...meta}:Question):Exercise{
  const {hint,...fields}=solve(band);
  return {...meta,...fields,kind:"paper",answerInSteps:true,hints:[hint]};
}
export function bandSample({band,...meta}:Sample):Example{
  const {prompt,steps}=solve(band);
  return {...meta,prompt,steps};
}
export function bandReview(task:Band):ReviewAlternate{
  return {...solve(task),kind:"paper"};
}
