import type {Exercise} from '../content/lessons';
import Math2TrigDiagram,{SineShift,TrigPlot,TrigTangentRegion} from './Math2TrigDiagram';
const m=String.raw,pi=Math.PI;
export const trigAnswerWaves:Record<string,{kind:'negative-sine'|'double-cosine'|'double-sine';amplitude:number}>={
 'trig-graphs-practice-negative-v1':{kind:'negative-sine',amplitude:1},
 'trig-graphs-practice-frequency-v1':{kind:'double-cosine',amplitude:1},
 'trig-synthesis-check-check-wave-v1':{kind:'double-sine',amplitude:2},
 'trig-synthesis-check-check-review-wave-v1':{kind:'double-cosine',amplitude:2},
};
const tangentAnswers:Record<string,{inclusive:boolean;negative:boolean;threshold:number;thresholdTex:string;limit?:number}>={
 'trig-inequalities-guided-tangent-v1':{inclusive:true,negative:false,threshold:1,thresholdTex:'1',limit:pi},
 'trig-inequalities-practice-tangent-negative-v1':{inclusive:false,negative:true,threshold:-1,thresholdTex:'-1'},
 'trig-inequalities-review-tangent-v1':{inclusive:true,negative:true,threshold:-Math.sqrt(3),thresholdTex:m`-\sqrt3`},
 'trig-synthesis-check-check-tangent-inequality-v1':{inclusive:true,negative:false,threshold:Math.sqrt(3),thresholdTex:m`\sqrt3`},
 'trig-synthesis-check-check-review-tangent-inequality-v1':{inclusive:true,negative:true,threshold:-1,thresholdTex:'-1'},
};
const tangentBranches:Record<string,number>={
 'trig-graphs-practice-tangent-branch-v1':0,
 'review-trig-graphs-practice-tangent-branch-v1':pi,
};
const shifts:Record<string,1|-1>={
 'trig-graphs-practice-shift-v1':1,
 'review-trig-graphs-practice-shift-v1':-1,
};
export const trigAnswerDiagramIds=[...Object.keys(trigAnswerWaves),...Object.keys(tangentBranches),...Object.keys(shifts),...Object.keys(tangentAnswers),'trig-inequalities-practice-cosine-positive-v1'];
export default function Math2TrigAnswerDiagram({exercise}:{exercise:Exercise}){
 const spec=trigAnswerWaves[exercise.id];
 if(spec){
  const negative=spec.kind==='negative-sine',end=negative?2*pi:pi;
  const value=(x:number)=>spec.kind==='negative-sine'?-Math.sin(x):spec.amplitude*(spec.kind==='double-sine'?Math.sin(2*x):Math.cos(2*x));
  const tex=negative?['0',m`\frac\pi2`,m`\pi`,m`\frac{3\pi}2`,m`2\pi`]:['0',m`\frac\pi4`,m`\frac\pi2`,m`\frac{3\pi}4`,m`\pi`];
  const ticks=tex.map((t,i)=>({x:end*i/4,tex:t}));
  return <TrigPlot xMin={0} xMax={end} yMin={-spec.amplitude*1.3} yMax={spec.amplitude*1.3} curves={[{value}]} ticks={ticks} points={ticks.map(t=>({x:t.x,y:value(t.x)}))} description="解答のグラフ。指定区間の五つの基準点を示し、三角関数の曲線で結んでいる。"/>;
 }
 const center=tangentBranches[exercise.id];
 if(center!==undefined){
  const left=center-pi/2,right=center+pi/2;
  const labels=center===0?[m`-\frac\pi2`,m`-\frac\pi4`,'0',m`\frac\pi4`,m`\frac\pi2`]:
    [m`\frac\pi2`,m`\frac{3\pi}4`,m`\pi`,m`\frac{5\pi}4`,m`\frac{3\pi}2`];
  return <TrigPlot xMin={left} xMax={right} yMin={-3} yMax={3}
    curves={[{value:Math.tan,from:left+.0001,to:right-.0001}]}
    ticks={labels.map((tex,i)=>({x:left+i*pi/4,tex}))}
    points={[-1,0,1].map(y=>({x:center+y*pi/4,y}))} asymptotes={[left,right]}
    description={`正接のグラフ。${center===0?"原点":"点 (π, 0)"}を通る増加曲線が左右の漸近線に近づく。`}/>;
 }
 if(shifts[exercise.id])return <SineShift direction={shifts[exercise.id]}/>;
 if(tangentAnswers[exercise.id])return <TrigTangentRegion {...tangentAnswers[exercise.id]}/>;
 if(exercise.id==='trig-inequalities-practice-cosine-positive-v1')return <Math2TrigDiagram kind="m2-trig-wrap" stage={1} reduce/>;
 return null;
}
