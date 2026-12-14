import type {AlgebraLineRow} from "../components/Math1AlgebraNumberLine";
import {math1CheckSelection} from "./math1-check-selection";
import {
  chapterInterval,chapterSingleton,conditionText,distanceInputs,emptyInputs,intervalInputs,overlapInputs,
  sameDirectionInputs,singletonInputs,systemInputs,zeroDistanceInputs,
  type Condition,type TwoConditions,
} from "./math1-number-lines";

type Relation = "="|"<"|"\\le";
type Description =
  | {kind:"absolute";center:number;radius:number;relation:Relation}
  | {kind:"intersection";conditions:TwoConditions};
export type AlgebraAnswerCase = {
  title:string;min:number;max:number;marks:number[];rows:AlgebraLineRow[];
  verification:Description;
};

function distance(center:number,radius:number,closed?:boolean):AlgebraAnswerCase {
  const left=center-radius,right=center+radius;
  const relation=closed===undefined?"=":closed?"\\le":"<";
  const marks=radius===0?[center]:[left,center,right];
  const row=relation==="="
    ? {label:`$x=${radius===0?center:`${left},\\ ${right}`}$。`,points:radius===0?[center]:[left,right]}
    : {label:`$${left}${relation} x${relation}${right}$。`,
       ranges:[{from:left,to:right,openFrom:!closed,openTo:!closed}]};
  return {
    title:radius===0?`$${center}$ から距離 $0$`:`$${center}$ から左右に $${radius}$`,
    min:left-1,max:right+1,marks,rows:[{...row,radius}],
    verification:{kind:"absolute",center,radius,relation},
  };
}

const lower=([sign]:Condition)=>sign===">"||sign==="\\ge";
const strict=([sign]:Condition)=>sign===">"||sign==="<";
function ray(condition:Condition){
  const x=condition[1],right=lower(condition),open=strict(condition);
  return {label:conditionText(condition),ranges:[{
    from:right?x:null,to:right?null:x,openFrom:right&&open,openTo:!right&&open,
  }]};
}

// Both bounds must admit an endpoint. Equality with one strict condition
// leaves nothing, even if the other ray contains that endpoint.
function common(conditions:TwoConditions):AlgebraLineRow {
  const [a,b]=conditions;
  if(lower(a)===lower(b)){
    const keepFirst=a[1]===b[1]?strict(a):(a[1]>b[1])===lower(a);
    const row=ray(keepFirst?a:b);
    return {...row,label:`共通部分 ${row.label}`};
  }
  const [left,right]=lower(a)?[a,b]:[b,a];
  const from=left[1],to=right[1],openFrom=strict(left),openTo=strict(right);
  if(from>to||(from===to&&(openFrom||openTo)))return {label:"共通部分なし",points:[]};
  if(from===to)return {label:`共通部分 $x=${from}$`,points:[from]};
  return {label:`共通部分 $${from}${openFrom?"<":"\\le"} x${right[0]}${to}$`,
    ranges:[{from,to,openFrom,openTo}]};
}
function intersection(conditions:TwoConditions):AlgebraAnswerCase {
  const marks=[...new Set(conditions.map(c=>c[1]))].sort((a,b)=>a-b);
  return {
    title:"両方の条件に入る範囲",min:marks[0]-1,max:marks[marks.length-1]+1,marks,
    rows:[...conditions.map(ray),common(conditions)],
    verification:{kind:"intersection",conditions},
  };
}

export const math1AlgebraAnswerCases:Record<string,AlgebraAnswerCase>={};
function register(lesson:string,group:string,rows:AlgebraAnswerCase[]){
  rows.forEach((row,i)=>{math1AlgebraAnswerCases[`${lesson}-${group}-${i+1}-v1`]=row;});
}
const absolute="m1-absolute-distance",systems="m1-simultaneous-inequalities";
register(absolute,"distance",distanceInputs.map(([a,r])=>distance(a,r)));
register(absolute,"interval",intervalInputs.map(([a,r,closed])=>distance(a,r,closed)));
register(absolute,"zero-distance-extra",zeroDistanceInputs.map(([a,r])=>distance(a,r)));
register(systems,"overlap",overlapInputs.map(([a,b,closed])=>intersection([[closed?"\\ge":">",a],["\\le",b]])));
register(systems,"empty",emptyInputs.map(([a,b])=>intersection([[">",a],["\\le",b]])));
register(systems,"solve-system",systemInputs.map(([a,b])=>intersection([[">",a],["\\le",b]])));
register(systems,"singleton-extra",singletonInputs.map(intersection));
register(systems,"same-direction-extra",sameDirectionInputs.map(intersection));

// Follow the same selected source and variant as math1-chapter-check.
// Two chapter decisions have their own conditions, including after simplification.
for(const lesson of [absolute,systems]){
  for(const [family,sources] of Object.entries(math1CheckSelection[lesson])){
    sources.forEach((key,i)=>{
      const original=math1AlgebraAnswerCases[`${lesson}-${key}-v1`];
      if(!original)return;
      const stage=i===1?"review":"practice",form=i>1?`-form-${i}`:"";
      const id=`m1-number-expression-check-${stage}-${lesson}-${family}${form}-v1`;
      let diagram=original;
      if(i===0&&lesson===absolute&&family==="interval")diagram=distance(...chapterInterval);
      if(i===0&&lesson===systems&&family==="singleton")diagram=intersection(chapterSingleton);
      math1AlgebraAnswerCases[id]=diagram;
    });
  }
}
export const math1AlgebraAnswerCaseIds=Object.keys(math1AlgebraAnswerCases);
