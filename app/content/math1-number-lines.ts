import type {Worked} from "./math1-topic";

// Numeric givens are shared with the drawing. Do not infer endpoints from
// rendered TeX, or keep a second list of solved coordinates for each ID.
export const distanceInputs = [[1,2],[-2,3],[3,1],[2,0],[-1,2],[4,2],[0,3]] as const;
export const zeroDistanceInputs = [[-1,0],[4,0]] as const;
export const intervalInputs = [[1,2,true],[-3,5,false],[3,2,true],[-1,1,false],[2,1,true]] as const;
export const chapterInterval = [-4,2,false] as const;

const m=String.raw;
const t=(s:string)=>`$${s}$`;
export function interval(a:number,r:number,closed:boolean):Worked {
  const rel=closed?"\\le":"<";
  const offset=a<0?`+${-a}`:`-${a}`;
  const origin=a<0?`${t(`|x${offset}|=|x-(${a})|`)} なので、`:"";
  return [
    t(`|x${offset}|${rel}${r}`)+" を満たす範囲を求めなさい。",
    t(`${a-r}${rel} x${rel}${a+r}`)+"。",
    `中心 ${t(String(a))} から距離 ${t(String(r))} ${closed?"以下":"未満"}の点を数直線で考えます。`,
    `${origin}中心は ${t(String(a))} です。左右の境界は ${t(`${a}-${r}=${a-r}`)} と ${t(`${a}+${r}=${a+r}`)}。距離がちょうど ${t(String(r))} の両端は${closed?"含みます":"含みません"}。`,
  ];
}

export const overlapInputs = [[0,3,true],[-2,1,false],[2,5,true],[-3,-1,false],[1,2,true],[-1,4,false],[0,2,true]] as const;
export const emptyInputs = [[2,1],[1,1],[0,-2],[-1,-1],[4,2]] as const;
export const systemInputs = [[0,3],[-1,2],[2,5],[-3,0],[1,3],[-2,4],[0,2]] as const;
export type Condition = readonly [sign:">"|"<"|"\\ge"|"\\le",value:number];
export type TwoConditions = readonly [Condition,Condition];
// A chapter task first requires solving 2x >= 4 and x + 1 <= 3.
// Its simplified conditions are independent of the practice pair.
export const chapterSingleton = [["\\ge",2],["\\le",2]] as const satisfies TwoConditions;
export const singletonInputs = [[["\\ge",4],["\\le",4]],[["\\le",-1],["\\ge",-1]]] as const;
export const sameDirectionInputs = [[[">",1],["\\ge",3]],[["\\le",2],["<",2]]] as const;
export function conditionText([sign,n]:Condition){return m`$x${sign}${n}$`;}
export function askBoth(pair:TwoConditions){
  return pair.map(conditionText).join(" と ")+" を同時に満たす範囲を求めなさい。";
}
