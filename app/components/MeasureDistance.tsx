"use client";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

export type DistanceTask={mode:"gap"|"points"|"inside";center:number;distance:3};

const ink="#153553",measure="#936114",answer="#176c82";
const progress=(n:number)=>Math.min(1,Math.max(0,n));

function Distance({task,reduced}:{task:DistanceTask;reduced:boolean}){
  const t=useSweep(reduced,4100);
  const {mode,center,distance}=task;
  const gap=mode==="gap";
  const unit=gap?76:40;
  const left=gap?center:center-distance,right=center+distance;
  const x=(value:number)=>170+(value-(left+right)/2)*unit;
  const reach=progress((t-.06)/.47),show=progress((t-.58)/.22);
  const label=gap?`${center} から ${right} を引くと ${-distance}。二点間の距離は ${distance}。`:
    `${center} から左右に ${distance} ずつ進むと ${left} と ${right}。`+
      (mode==="inside"?"両端を除いた間では距離がそれより小さい。":"この二点だけが指定された距離にある。");
  return <svg role="img" aria-label={label} data-time={t} viewBox={gap?"0 0 340 158":"0 0 340 114"}>
    <path d="M12 70H328" stroke={ink} strokeWidth="1.4"/>
    {Array.from({length:right-left+1},(_,j)=>{
      const v=left+j;
      const major=v===left||v===center||v===right;
      return <g key={v}>
        <path d={`M${x(v)} 65v10`} stroke={ink} strokeWidth={major?2:1} opacity={major?1:.55}/>
        {major&&<Label x={x(v)} y={94} tex={String(v)} color={ink}/>}
      </g>;
    })}
    {(gap?[left]:[left,right]).map(v=>{
      const a=x(gap?right:center),b=x(v),at=a+reach*(b-a),sign=Math.sign(b-a);
      return <g key={v}>
        <line data-measure="" x1={a} y1={38} x2={at} y2={38} stroke={measure} strokeWidth="2.5"/>
        <path d={`M${a} 38V64 M${at} 38V64`} fill="none" stroke={measure} strokeDasharray="3 3"/>
        <path d={`M${at-8*sign} 33l${8*sign} 5l${-8*sign} 5`} fill="none" stroke={measure} strokeWidth="2.5" opacity={progress(reach*8)}/>
        <g opacity={progress((reach-.83)*6)}>
          <Label x={(a+b)/2} y={16} tex={String(gap?-distance:distance)} color={measure}/>
        </g>
      </g>;
    })}
    <g data-answer="" opacity={show}>
      {gap?<><path d={`M${x(left)} 112v8H${x(right)}v-8`} fill="none" stroke={answer} strokeWidth="2.5"/>
        <Label x={170} y={141} tex={String(distance)} color={answer}/></>:<>
        {mode==="inside"&&<line data-inside="" x1={x(left)} x2={x(right)} y1={70} y2={70} stroke={answer} strokeWidth="6"/>}
        {[left,right].map(v=><circle key={v} cx={x(v)} cy={70} r="7" stroke={answer} strokeWidth="3" fill={mode==="points"?answer:"#fff"}/>)}
      </>}
    </g>
  </svg>;
}
export default function MeasureDistance({task}:{task:DistanceTask}){
  return <MovingFigure className="measure-distance" data-passage="measure-distance">
    {reduced=><Distance task={task} reduced={reduced}/>}
  </MovingFigure>;
}
