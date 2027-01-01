"use client";
import {divisionFrame,divisionParts,type CommonQuotient} from "../lib/factor-division";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#153553",teal="#006c60",amber="#9a520a";
const tint=(color:string,value:number)=>"\\textcolor{"+color+"}{"+value+"}";

function Quotient({task,reduced}:{task:CommonQuotient;reduced:boolean}){
  const time=useSweep(reduced,4300);
  const f=divisionFrame(task,time);
  const {common,upper,lower,domain}=divisionParts(task);
  const trig="trig" in task;
  const condition=trig?domain:"x\\ne"+tint(teal,task.shared)+(task.bottom===undefined?"":","+tint(amber,task.bottom));
  const note=trig&&lower?"正弦と余弦はどちらも0ではない。共通因数の商は1で、残るのは正弦を余弦で割った値。":
    trig?(task.trig==="sin"?"正弦":"余弦")+"が0ではないので、同じ因数で割った部分は1。もう一方の因数が残る。":
    "元の分母が0になる "+[task.shared,task.bottom].filter(x=>x!==undefined).join(" と ")+
    " を除くと、"+common+" をそれ自身で割った商は1。残る式は "+(lower?"("+upper+") ÷ ("+lower+")":upper)+"。";
  return <svg role="img" aria-label={note} viewBox="0 0 350 164" data-time={time}>
    <g data-common="">
      <Label x={f.common} y={24} tex={trig?common:"("+common+")"} color={teal} width={82}/>
      <Label x={f.denominator} y={72} tex={lower&&!trig?"("+common+")":common} color={teal} width={82}/>
      <line x1={f.common-40} x2={f.right} y1="47" y2="47" stroke={ink} strokeWidth="1.6"/>
    </g>
    {f.times>0&&<g opacity={f.times}><Label x={105} y={47} tex="\times" color={ink} width={26}/></g>}
    <g data-rest="">
      <Label x={f.remaining} y={f.y} tex={trig?upper:"("+upper+")"} color={ink} width={82}/>
      {lower&&<Label x={f.remaining} y={72} tex={trig?lower:"("+lower+")"} color={amber} width={82}/>}
      {(lower||f.tail>0)&&<line x1={lower?f.left:f.right} x2={lower?f.remaining+40:f.right+f.tail} y1="47" y2="47" stroke={ink} strokeWidth="1.6"/>}
    </g>
    {f.unit>0&&<g data-unit="" opacity={f.unit}>
      <path d="M10 90 Q10 96 17 96 H40 Q48 96 48 102 Q48 96 56 96 H79 Q86 96 86 90" fill="none" stroke={teal} strokeWidth="1.8"/>
      <Label x={48} y={116} tex="1" color={teal}/>
    </g>}
    {f.done>0&&<g data-result="" opacity={f.done}>
      <Label x={227} y={47} tex="=" color={ink} width={32}/>
      <Label x={288} y={lower?24:47} tex={upper} color={ink} width={82}/>
      {lower&&<>
        <line x1="248" x2="328" y1="47" y2="47" stroke={ink} strokeWidth="1.6"/>
        <Label x={288} y={72} tex={lower} color={amber} width={82}/>
      </>}
    </g>}
    <Label x={175} y={143} tex={condition} color={ink} width={250}/>
  </svg>;
}

export default function CancellationPicture({task}:{task:CommonQuotient}){
  return <MovingFigure className="cancel-picture" data-passage="cancel">
    {reduced=><Quotient task={task} reduced={reduced}/>}
  </MovingFigure>;
}
