import type {Exercise} from "./lessons";
import type {ReviewAlternate} from "./review-alternates";

const m=String.raw;
const signed=(n:number)=>n<0?String(n):"+"+n;
type Explanation=Pick<Exercise,"prompt"|"hints"|"steps"|"answer">;

export function explainSquare(half:number,constant:number):Explanation{
  if(!Number.isInteger(half)||half===0||!Number.isInteger(constant)||constant<=0)
    throw Error("Choose a nonzero integer half-coefficient and a positive constant");
  const square=half**2,tail=constant-square;
  const linear="x^2"+signed(2*half)+"x",initial=linear+signed(constant);
  const binomial="(x"+signed(half)+")^2";
  const reason=m`$${binomial}=${linear}+${square}$。そのまま $${constant}$ を足すと、元の式より $${square}$ 大きくなります。`;
  const result=m`$${square}$ を引いて $${initial}=${binomial}${tail?signed(tail):""}$ です。`;
  return {
    prompt:m`$${initial}$ を平方完成しなさい。$${binomial}${signed(constant)}$ ではいけない理由も示しなさい。`,
    hints:["二乗を展開したときの定数を元の式と比べます。"],
    steps:[
      {title:"",text:reason,drawing:{kind:"complete",task:{half,constant}}},
      {title:"元の定数に戻す",text:result},
    ],
    answer:reason+"\n"+result,
  };
}

export function asReview({prompt,hints,steps,answer}:Explanation):ReviewAlternate{
  return {kind:"paper",prompt,hint:hints[0],steps,answer};
}
