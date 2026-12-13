import type {Step} from "./lessons";
import {divisionParts,type Cancellation} from "../lib/factor-division";

export function reduceFraction(task:Cancellation):Step{
  const {common,result,domain}=divisionParts(task);
  return {
    title:"共通因数で割る",
    text:"$"+common+"$ が $0$ でないとき、分子と分母をこの因数で割れます。",
    tex:result+"\\quad("+domain+")",
    drawing:{kind:"cancel",task,workingTex:""}
  };
}
