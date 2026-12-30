"use client";
import {usePictureStep} from "./PictureStatus";

export default function LearningStepControls({onPrevious,onNext,nextLabel="次へ",previousLabel="前へ",className=""}:{onPrevious?:()=>void;onNext?:()=>void;nextLabel?:string;previousLabel?:string;className?:string}){
 const {pending,retry}=usePictureStep();
 if(!onPrevious&&!onNext)return null;
 return <div className={`actions learning-step-controls ${className}`}>
  {onPrevious&&<button className="button secondary step-previous" onClick={onPrevious}>{previousLabel}</button>}
  {!onPrevious&&retry&&<button type="button" className="button secondary" data-picture-failure="" onClick={retry}>図を再読み込み</button>}
  {onNext&&<button className="button step-next" disabled={pending} onClick={onNext}>{nextLabel}</button>}
 </div>;
}
