import {reader,spec} from "./topic-items";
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
import {directionExample,directionQuestion} from "./direction-exercises";
import {lineExample,lineQuestion} from "./line-exercises";
import {sectionExample,sectionQuestion} from "./segment-exercises";
import {distanceExample,distanceQuestion} from "./point-distance";
import data from "./chapter3.json";

export const readGeometryExample=reader<Example>(["id","title","guidedIds"],[
  spec("distance",distanceExample),
  spec("section",sectionExample),
  spec("line",lineExample),
  spec("direction",directionExample),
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
