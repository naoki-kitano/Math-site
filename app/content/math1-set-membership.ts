export type SetOperation = "intersection" | "union" | "complement";

// In a complement the two rows are U and A. In the other cases they are A and B.
export function setMembers(op:SetOperation, first:number[], second:number[]) {
  const columns=[...new Set([...first,...second])].sort((x,y)=>x-y);
  const answer=columns.filter(n=>op==="complement" ? first.includes(n)&&!second.includes(n)
    : op==="intersection" ? first.includes(n)&&second.includes(n) : true);
  return {columns,answer};
}

export const setTex=(a:number[])=>a.length?`\\{${a.join(",")}\\}`:"\\varnothing";

export function setName(op:SetOperation) {
  return op==="complement"?"\\overline A":op==="intersection"?"A\\cap B":"A\\cup B";
}

// Use the same four elements throughout the introduction. The worked example
// and the first guided question deliberately use different sets.
const u=[1,2,3,4],a=[1,2],b=[2,3];
export const setIntro={u,a,b,common:setMembers("intersection",a,b).answer[0]};
