import type {Exercise,Example,Lesson} from "./lessons";
import {reader,spec} from "./topic-items";
import {angleQuestion,angleSample} from "./radian-exercises";
import {unitQuestion,unitSample} from "./unit-exercises";
import {changeQuestion,changeSample} from "./change-exercises";
import {signQuestion,signSample} from "./sign-exercises";
import {shiftQuestion,waveQuestion,waveSample} from "./wave-exercises";
import {polesQuestion,polesSample} from "./poles-exercises";
import {solutionsQuestion,solutionsSample} from "./solutions-exercises";
import {bandQuestion,bandSample} from "./band-exercises";
import {additionQuestion,additionSample} from "./addition-exercises";
import {scaledQuestion,scaledSample} from "./scaled-exercises";
import {harmonicQuestion,harmonicSample} from "./harmonic-exercises";
import data from "./chapter4.json";

const example=reader<Example>(["id","title","guidedIds"],[
  spec("unit",unitSample),
  spec("change",changeSample),
  spec("sign",signSample),
  spec("wave",waveSample),
  spec("poles",polesSample),
  spec("solutions",solutionsSample),
  spec("band",bandSample),
  spec("addition",additionSample),
  spec("scaled",scaledSample),
  spec("harmonic",harmonicSample),
  spec("angle",angleSample),
]);
const exercise=reader<Exercise>(["id","lesson","stage","family","repair"],[
  spec("unit",unitQuestion),
  spec("change",changeQuestion),
  spec("sign",signQuestion),
  spec("wave",waveQuestion),
  spec("shift",shiftQuestion),
  spec("poles",polesQuestion),
  spec("solutions",solutionsQuestion),
  spec("band",bandQuestion),
  spec("addition",additionQuestion),
  spec("scaled",scaledQuestion),
  spec("harmonic",harmonicQuestion),
  spec("angle",angleQuestion),
]);
export const chapterFour:{lessons:Lesson[];exercises:Exercise[]}={
  lessons:data.lessons.map(l=>({...l,examples:l.examples.map(example)})),
  exercises:data.exercises.map(exercise),
};
