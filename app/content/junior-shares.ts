import {compareShares,type CompareShares,type CountedGroup} from "../lib/count-shares";
import {explained,f,m,type Q} from "./matha-authoring";

export function fractionCalculation(a:number,b:number){
  const raw=m`\frac{${a}}{${b}}`,reduced=f(a,b);
  return raw===reduced?raw:m`${raw}=${reduced}`;
}

function shown(task:CompareShares,prompt:string,hint:string,reason:string):Q{
  const question=explained(prompt,hint,reason);
  return {...question,steps:[{title:"",text:reason,drawing:{kind:"count-shares",task}}]};
}

function measured({part,total}:CompareShares["groups"][number]){
  const raw=m`\frac{${part}}{${total}}`,thousandths=1000*part/total;
  return Number.isInteger(thousandths)?m`${raw}=${thousandths/1000}`:fractionCalculation(part,total);
}

export function compareFrequency(a:number,totalA:number,b:number,totalB:number,kind:"commute"|"class"|"reading"){
  const task:CompareShares={mode:"compare",unit:"students",groups:[{part:a,total:totalA},{part:b,total:totalB}]};
  const larger=compareShares(task);
  const condition=kind==="commute"?m`通学に $30$ 分以上かかる人は`:
    kind==="reading"?m`読書時間が $1$ 時間以上の人は`:"同じ階級に入る人は";
  const prompt=condition+m`、$A$ 組では $${totalA}$ 人中 $${a}$ 人、$B$ 組では $${totalB}$ 人中 $${b}$ 人です。`+
    (kind==="commute"&&larger!=="equal"?"相対度数が大きいのはどちらですか。理由も答えなさい。":"両組の相対度数を求めて比べなさい。");
  const [left,right]=task.groups.map(measured);
  const conclusion=larger==="equal"?"両組の相対度数は同じです。":
    a===b?m`同じ $${a}$ 人でも、全体が少ない $${larger}$ 組の方が相対度数は大きくなります。`:
    m`各組の全体を $1$ として割合で比べると、$${larger}$ 組の方が大きくなります。`;
  return shown(task,prompt,"それぞれの組で、分母にする人数は何人ですか。",
    m`$A$ 組は $${left}$、$B$ 組は $${right}$。`+conclusion);
}

export function chooseBag(a:number,whiteA:number,b:number,whiteB:number){
  const task:CompareShares={mode:"compare",unit:"balls",groups:[{part:a,total:a+whiteA},{part:b,total:b+whiteB}]};
  const larger=compareShares(task);
  const [left,right]=task.groups.map(({part,total})=>fractionCalculation(part,total));
  const prompt=m`袋 $A$ に赤玉 $${a}$ 個と白玉 $${whiteA}$ 個、袋 $B$ に赤玉 $${b}$ 個と白玉 $${whiteB}$ 個。選んだ袋から、どの玉も同じ確率で一つ引きます。`+
    (larger==="equal"?"赤玉が出る確率を比べなさい。":"赤玉が出やすいのはどちらですか。理由も答えなさい。");
  const answer=larger==="equal"?"どちらの袋も同じ確率です。":m`袋 $${larger}$ の方が赤玉が出やすいです。`;
  return shown(task,prompt,"一つの袋で、同じ確率で選ばれる玉は全部で何個ですか。",
    m`どの玉も同じ確率なので、赤玉の割合で比べます。$A$ は $${left}$、$B$ は $${right}$。`+answer);
}

export function classExample(part:number,total:number){
  const groups=total/part;
  if(![part,total,groups].every(Number.isSafeInteger)||part<1||part>8||groups<2||groups>5)
    throw Error("The rows must show two to five equal groups of up to eight people");
  const task:CountedGroup={mode:"class",part,total};
  return {
    prompt:m`走り幅跳びの記録 $${total}$ 人分のうち、$3\,\mathrm{m}$ 以上 $4\,\mathrm{m}$ 未満は $${part}$ 人です。この階級の相対度数を求めなさい。`,
    steps:[{title:"",text:m`$${part}$ 人ずつに分けると、この階級は全 $${groups}$ 組のうちの $1$ 組です。`,
      tex:fractionCalculation(part,total).replaceAll("\\frac","\\dfrac")+(Number.isInteger(1000/groups)?"="+(1/groups):""),
      drawing:{kind:"count-shares" as const,task}}],
  };
}
export function redExample(part:number,white:number){
  const total=part+white;
  if(![part,white].every(Number.isSafeInteger)||part<1||white<1||total>8)
    throw Error("Use red and white balls within the eight places of the row");
  const task:CountedGroup={mode:"red",part,total};
  return {
    title:"赤玉を引く確率",prompt:m`赤玉 $${part}$ 個と白玉 $${white}$ 個が入った袋から、どの玉も同じ確率で一つ引きます。赤玉を引く確率を求めなさい。`,
    steps:[{title:"",text:m`同じ確率で選ばれるのは一つ一つの玉です。$${total}$ 個のうち $${part}$ 個が赤玉です。`,
      tex:m`\dfrac{${part}}{${part}+${white}}=${fractionCalculation(part,total).replaceAll("\\frac","\\dfrac")}`,
      drawing:{kind:"count-shares" as const,task}}],
  };
}
