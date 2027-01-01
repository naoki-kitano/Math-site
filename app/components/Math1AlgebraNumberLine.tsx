import {useContext} from 'react';
import {StillIllustrations} from './DiagramLayout';
import {useFigureMotion,useSweep} from '../lib/use-figure-motion';
import {Formula,MathText} from './MathText';
export type AlgebraRange={from:number|null;to:number|null;openFrom?:boolean;openTo?:boolean};
export type AlgebraLineRow={label:string;ranges?:AlgebraRange[];points?:number[];radius?:number};

// Draw two *lengths* above the axis. Only points and ranges on the axis
// denote solutions, so the two-point answer never looks like an interval.
function Distances({radius,span}:{radius:number;span:number}){
 const {reduced}=useFigureMotion();
 const still=useContext(StillIllustrations);
 const t=useSweep(reduced||still,1200);
 const extent=t*t*(3-2*t);
 return <div aria-hidden="true" className="m1alg-distances" style={{width:`${168*radius/span}%`}}>
  {['left','right'].map(direction=><span key={direction} className={direction}>
   <span className="m1alg-length" style={{opacity:Math.max(0,(extent-.6)/.4)}}><Formula tex={String(radius)}/></span>
   <span className="m1alg-arrow" style={{width:`${100*extent}%`,opacity:Math.min(1,extent*7)}}/>
  </span>)}
 </div>;
}
export default function Math1AlgebraNumberLine({min,max,marks,rows}:{min:number;max:number;marks:number[];rows:AlgebraLineRow[]}){
 const pos=(n:number)=>`${8+84*(n-min)/(max-min)}%`;
 return <div className="m1alg-number-lines">{rows.map((row,i)=><div className="m1alg-line-row" key={i}>
  <p className="m1alg-line-label"><MathText text={row.label}/></p>
  {!!row.radius&&<Distances radius={row.radius} span={max-min}/>}
  <div className="m1alg-axis" aria-hidden="true">
   <span className="m1alg-axis-track"/>
   {(row.ranges??[]).map((range,j)=>{const left=range.from??min,right=range.to??max;return <span key={j} className="m1alg-range" style={{left:pos(left),width:`${84*(right-left)/(max-min)}%`}}>
    {range.from===null?<span className="m1alg-ray left"/>:<span className={'m1alg-end left'+(range.openFrom?' open':'')}/>}
    {range.to===null?<span className="m1alg-ray right"/>:<span className={'m1alg-end right'+(range.openTo?' open':'')}/>}
   </span>;})}
   {(row.points??[]).map(v=><span className="m1alg-point" key={v} style={{left:pos(v)}}/>)}
   {marks.map(v=><span className="m1alg-mark" key={v} style={{left:pos(v)}}><span/><Formula tex={String(v)}/></span>)}
  </div>
 </div>)}</div>;
}
