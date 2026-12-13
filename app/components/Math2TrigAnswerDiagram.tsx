import type {Exercise} from '../content/lessons';
import {SineShift} from './Math2TrigDiagram';
const shifts:Record<string,1|-1>={
 'trig-graphs-practice-shift-v1':1,
 'review-trig-graphs-practice-shift-v1':-1,
};
export const trigAnswerDiagramIds=Object.keys(shifts);
export default function Math2TrigAnswerDiagram({exercise}:{exercise:Exercise}){
 if(shifts[exercise.id])return <SineShift direction={shifts[exercise.id]}/>;
 return null;
}
