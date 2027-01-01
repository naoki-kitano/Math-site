"use client";
import {memo,useContext,type ReactNode} from "react";
import {useFigureMotion} from "../lib/use-figure-motion";
import {Formula} from "./MathText";
import {StillIllustrations} from "./DiagramLayout";

// Mathematical labels stay in the same place as the moving layer is redrawn.
// WebKit needs the coordinates on the foreignObject, outside any transform.
export const FigureLabel=memo(function FigureLabel({x,y,tex,words,width=44,height=28,color}:{
  x:number;y:number;tex?:string;words?:string;width?:number;height?:number;color?:string;
}){
  return <foreignObject x={x-width/2} y={y-height/2} width={width} height={height}>
    <div className="moving-label" style={{color}}>{tex?<Formula tex={tex}/>:words}</div>
  </foreignObject>;
});

export function MovingFigure({children,className,...attributes}:{
 className:string;
 children:(reduced:boolean)=>ReactNode;
 "data-integral"?:string;
 "data-probability"?:string;
 "data-box-task"?:string;
 "data-passage"?:string;
}){
 const {reduced,system,setManual}=useFigureMotion();
 const still=useContext(StillIllustrations);
 return <figure {...attributes} className={`moving-figure ${className}`}>
  {children(reduced||still)}
  {!system&&!still&&<label className="formula-reduced"><input type="checkbox" checked={reduced}
    onChange={e=>setManual(e.target.checked)}/>動きを減らす</label>}
 </figure>;
}
