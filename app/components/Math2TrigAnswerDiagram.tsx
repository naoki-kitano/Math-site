import type {Exercise} from '../content/lessons';
import Math2TrigDiagram,{SineShift,TrigTangentRegion} from './Math2TrigDiagram';
const m=String.raw,pi=Math.PI;
const tangentAnswers:Record<string,{inclusive:boolean;negative:boolean;threshold:number;thresholdTex:string;limit?:number}>={
 'trig-inequalities-guided-tangent-v1':{inclusive:true,negative:false,threshold:1,thresholdTex:'1',limit:pi},
 'trig-inequalities-practice-tangent-negative-v1':{inclusive:false,negative:true,threshold:-1,thresholdTex:'-1'},
 'trig-inequalities-review-tangent-v1':{inclusive:true,negative:true,threshold:-Math.sqrt(3),thresholdTex:m`-\sqrt3`},
 'trig-synthesis-check-check-tangent-inequality-v1':{inclusive:true,negative:false,threshold:Math.sqrt(3),thresholdTex:m`\sqrt3`},
 'trig-synthesis-check-check-review-tangent-inequality-v1':{inclusive:true,negative:true,threshold:-1,thresholdTex:'-1'},
};
const shifts:Record<string,1|-1>={
 'trig-graphs-practice-shift-v1':1,
 'review-trig-graphs-practice-shift-v1':-1,
};
export const trigAnswerDiagramIds=[...Object.keys(shifts),...Object.keys(tangentAnswers),'trig-inequalities-practice-cosine-positive-v1'];
export default function Math2TrigAnswerDiagram({exercise}:{exercise:Exercise}){
 if(shifts[exercise.id])return <SineShift direction={shifts[exercise.id]}/>;
 if(tangentAnswers[exercise.id])return <TrigTangentRegion {...tangentAnswers[exercise.id]}/>;
 if(exercise.id==='trig-inequalities-practice-cosine-positive-v1')return <Math2TrigDiagram kind="m2-trig-wrap" stage={1} reduce/>;
 return null;
}
