import {m,type Q} from "./junior-authoring";

export const signedPowerPrompt=(n:number)=>m`$(-${n})^2$ と $-${n}^2$ をそれぞれ計算しなさい。`;
export const radicalPrompt=(n:number)=>m`$\sqrt{${n*n}}$ の値を求めなさい。`;

// Each decision keeps its own skill and history. A worked example of either
// prerequisite with this particular number would supply one of the roots.
export const reserveRoots=(item:Q,n:number):Q=>({
 ...item,reserveDuringRepair:[signedPowerPrompt(n),radicalPrompt(n)],
});
