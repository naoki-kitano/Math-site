import Math1TrigDiagram,{Math1TrigSpaceDiagram} from "./Math1TrigDiagram";
export default function MathOneTrigDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}){
 if(slug!=="m1-space-triangles")return null;
 const full=complete??step===undefined;
 return index===0?<Math1TrigSpaceDiagram stage={full?2:(step??0)} height={12}/>:<Math1TrigDiagram kind="m1-trig-pyramid" stage={full?2:(step??0)} reduce/>;
}
