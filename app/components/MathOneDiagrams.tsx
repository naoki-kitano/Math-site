import MathOneDataDiagrams from "./MathOneDataDiagrams";
export default function MathOneDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}) {
  return <MathOneDataDiagrams slug={slug} index={index} step={step} complete={complete}/>;
}
