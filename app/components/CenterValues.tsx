"use client";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";
import {useSweep} from "../lib/use-figure-motion";
import {phase} from "../lib/chapter-geometry";

export type CenterTask={mode:"mean"|"four"|"pool"|"median"|"mode"};
const teal="#176c82",gold="#936114",ink="#183452";

// Record each unit once, including the ones in flight. Draw a moving unit
// last so it can leave the top of one column and land on another.
function Equalize({pool,four,t}:{pool:boolean;four:boolean;t:number}){
  const values=four?[8,3,5,4]:pool?[4,4,8,8,8,8,8,8]:[2,3,4,7];
  const goal=four?5:pool?7:4,spacing=320/values.length,height=18,bottom=203;
  const x=(i:number)=>24+(i+.5)*spacing;
  const raised=bottom-height*(pool?10:9);
  const moves=four?[[0,1],[0,3],[0,1]]:pool?[2,3,4,5,6,7].map((i,j)=>[i,j%2]):[[3,0],[3,1],[3,0]];
  const totals=values.slice(),still=values.slice();
  const block=(i:number,j:number,cx:number,y:number,moving=false)=><rect
    key={`${i}-${j}`} data-unit={i} x={cx-spacing*.4} y={y+1}
    width={spacing*.8} height={height-2} rx="2.5" fill={values[i]>goal?gold:teal}
    fillOpacity={moving?1:.79}/>;
  const sent=moves.map(([from,to],i)=>{
    const first=.09+i*.82/moves.length,p=phase(t,first,first+.81/moves.length);
    const start=bottom-height*still[from];
    still[from]--;still[to]++;
    const end=bottom-height*still[to];
    const lift=phase(p,0,.25),slide=phase(p,.25,.7),drop=phase(p,.7,1);
    if(p===1){totals[from]--;totals[to]++;}
    return block(from,values[from]+i,x(from)+(x(to)-x(from))*slide,
      start+(raised-start)*lift+(end-raised)*drop,p>0&&p<1);
  });
  return <svg role="img" data-time={t} viewBox="0 0 368 247"
    aria-label={four?"8 の列から 3 の列へ二つ、4 の列へ一つ移すと、合計は20のまま全て5になります。":pool?"二人分を四段ずつ、六人分を八段ずつにしてから、合計 56 段を八人で均等に分けると一人七段。":
      "2、3、4、7 の四列。7 から一つずつ移す。合計の 16 を変えずに全て四段にそろう。"}>
    <line x1="17" x2="351" y1={bottom+1} y2={bottom+1} stroke={ink} strokeWidth="2"/>
    {values.flatMap((_,i)=>Array.from({length:Math.min(values[i],goal)},(_,j)=>block(i,j,x(i),bottom-height*(j+1))))}
    {sent}
    {totals.map((n,i)=><Label key={i} x={x(i)} y={bottom+23} tex={String(n)} color={ink}/>)}
    {t>=.91&&<line data-level="" x1="17" x2="351" y1={bottom-goal*height-2} y2={bottom-goal*height-2}
      stroke={ink} strokeWidth="2" strokeDasharray="6 4"/>}
  </svg>;
}

function Median({t}:{t:number}){
  const values=[2,1,7,3,9,8],turn=phase(t,.08,.42),place=phase(t,.52,.83);
  const x=(i:number)=>35+58*i;
  const at=(value:number)=>35+(value-1)*36.25;
  const bracket=phase(t,.83,.96);
  return <svg role="img" data-time={t} viewBox="0 0 360 170"
    aria-label="小さい順に並べて 1、2、3、7、8、9。真ん中の二つの値は 3 と 7。数直線ではその中点が 5。">
    {turn===1&&<path d="M18 99H342" stroke={ink} strokeWidth="2.2"/>}
    {values.map((value,i)=>{
      const sign=i%2===0?1:-1;
      const slot=i+sign;
      const px=x(i)+sign*29*(1-Math.cos(Math.PI*turn));
      const y=73+sign*42*Math.sin(Math.PI*turn);
      const cx=px+(at(value)-px)*place,mid=slot===2||slot===3;
      return <g key={i} data-value={value}>
        {place===1&&<line x1={cx} y1="92" x2={cx} y2="106" stroke={ink} strokeWidth="2"/>}
        <Label x={cx} y={y} tex={String(value)} color={mid&&turn===1?teal:ink}/>
      </g>;
    })}
    {bracket>0&&<>
      <path d={`M${at(3)} 117h${72.5*bracket}M${at(7)} 117h${-72.5*bracket}`}
        stroke={teal} strokeWidth="3.4"/>
      {bracket===1&&<>
        <path d="M180 118V94" stroke={gold} strokeWidth="3.5"/>
        <Label x={180} y={139} tex="5" color={gold}/>
      </>}
    </>}
  </svg>;
}

function Mode({t}:{t:number}){
  const values=[1,4,4,4,9,9],lift=phase(t,.06,.4),move=phase(t,.4,.85);
  return <svg role="img" viewBox="0 0 360 169" data-time={t}
    aria-label="1 は一つ、4 は三つ、9 は二つ。いちばん多く積み上がるのは 4。">
    <line x1={18} x2={342} y1={149} y2={149} stroke={ink} strokeWidth="2.3"/>
    {values.map((v,i)=>{
      const to=v===1?59:v===4?180:301,from=35+58*i;
      const x=from+(to-from)*move,y=127-43*(i-values.indexOf(v))*lift;
      const chosen=move===1&&v===4;
      return <g key={i} data-value={v}>
        <rect x={x-20} y={y-19} rx="5" width="40" height="38" fill={chosen?"#dbf2f1":"#e9eff6"}/>
        <Label x={x} y={y} tex={String(v)} color={chosen?teal:ink}/>
      </g>;
    })}
  </svg>;
}
function Scene({mode,reduced}:CenterTask&{reduced:boolean}){
  const t=useSweep(reduced,mode==="pool"?5800:mode==="mode"?2400:3600);
  if(mode==="median")return <Median t={t}/>;
  if(mode==="mode")return <Mode t={t}/>;
  return <Equalize pool={mode==="pool"} four={mode==="four"} t={t}/>;
}
export default function CenterValues({task}:{task:CenterTask}){
  return <MovingFigure className="center-values">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
