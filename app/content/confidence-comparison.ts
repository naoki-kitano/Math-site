import type {ConfidenceComparison} from "../lib/confidence";
import type {Q} from "./matha-authoring";

// The equal-tail construction is the same in the lesson and its chapter
// copies. The two levels and their order belong to the particular question.
export function confidenceQuestion(item:Q,task:ConfidenceComparison):Q{
  if(task.from===task.to)throw Error("Use two different confidence levels");
  return {...item,answerInSteps:true,steps:[
    {
      title:"中心をそろえて比べる",
      text:"標準正規分布で、中央の面積が信頼係数になる範囲を $-k$ から $k$ とします。同じ標本なら、変わるのは $k$ です。",
      tex:String.raw`\overline x\pm k\times\text{標準誤差}`,
      drawing:{kind:"confidence",task},
    },
    {title:"",text:item.answer},
  ]};
}
