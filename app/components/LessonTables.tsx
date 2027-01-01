import MathTable, {type MathTableData} from "./MathTable";
export default function LessonTables({tables,folded=false}:{tables?:MathTableData[];folded?:boolean}){
 if(!tables?.length)return null;
 const content=<>{tables.map(t=><MathTable key={t.caption} {...t}/>)}</>;
 return folded?<details className="supplement"><summary>表で確かめる</summary>{content}</details>:content;
}
