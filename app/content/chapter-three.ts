import type {Example,Exercise,Lesson} from "./lessons";
import {regionQuestion,regionSample} from "./region-exercises";
import {locusQuestion,locusSample} from "./locus-exercises";
import {chordQuestion,chordSample} from "./chord-exercises";
import {pairQuestion,pairSample} from "./two-circle-exercises";
import {pivotQuestion,pivotSample} from "./pivot-exercises";
import {contactQuestion,contactSample} from "./contact-exercises";
import {intersectionQuestion,intersectionSample} from "./intersection-exercises";
import {circleQuestion,circleExample} from "./circle-exercises";
import {lineGapQuestion} from "./line-gap-exercises";
import {directionQuestion} from "./direction-exercises";
import {lineQuestion} from "./line-exercises";
import {sectionQuestion} from "./segment-exercises";
import {distanceQuestion} from "./point-distance";
import data from "./chapter3.json";

// Each definition in the file is either complete or gives the inputs to
// exactly one construction. Never choose between two sources of the answer
// by the order of a chain of "in" checks.
function spec<Row extends object,Result>(key:keyof Row & string,read:(row:Row)=>Result){
  return [key,(row:object)=>read(row as Row)] as const;
}
function reader<Result extends Exercise|Example>(
  meta:(keyof Result & string)[],
  builders:readonly (readonly [string,(row:object)=>Result])[],
){
  const byKey=new Map(builders);
  if(byKey.size!==builders.length)throw Error("Duplicate diagram model");
  const reserved=new Set<string>(meta);
  return (row:Record<string,unknown>):Result=>{
    const keys=Object.keys(row).filter(key=>!reserved.has(key));
    const id="id" in row?row.id:"title" in row?row.title:"?";
    if("prompt" in row){
      if(!keys.some(key=>byKey.has(key))&&typeof row.prompt==="string"&&
         "steps" in row&&Array.isArray(row.steps)&&row.steps.length)return row as Result;
    }else if(keys.length===1){
      const build=byKey.get(keys[0]);
      const value=row[keys[0]];
      if(build&&value&&typeof value==="object"&&!Array.isArray(value))return build(row);
    }
    throw Error("Expected one model or a complete item for "+id+" ("+keys.join(", ")+")");
  };
}
export const readGeometryExample=reader<Example>(["id","title","guidedIds"],[
  spec("circle",circleExample),
  spec("intersection",intersectionSample),
  spec("contact",contactSample),
  spec("pivot",pivotSample),
  spec("pair",pairSample),
  spec("chord",chordSample),
  spec("locus",locusSample),
  spec("region",regionSample),
]);
export const readGeometryExercise=reader<Exercise>(["id","lesson","stage","family","repair"],[
  spec("distance",distanceQuestion),
  spec("section",sectionQuestion),
  spec("line",lineQuestion),
  spec("direction",directionQuestion),
  spec("gap",lineGapQuestion),
  spec("circle",circleQuestion),
  spec("intersection",intersectionQuestion),
  spec("contact",contactQuestion),
  spec("pivot",pivotQuestion),
  spec("pair",pairQuestion),
  spec("chord",chordQuestion),
  spec("locus",locusQuestion),
  spec("region",regionQuestion),
]);

export const chapterThree:{
  lessons:Lesson[];
  exercises:Exercise[];
}={
  lessons:data.lessons.map(l=>({...l,examples:l.examples.map(readGeometryExample)})),
  exercises:data.exercises.map(readGeometryExercise),
};
