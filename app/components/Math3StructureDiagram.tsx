import Math3DerivativeStructures from './Math3DerivativeStructures';
import Math3GeometryStructures from './Math3GeometryStructures';
import Math3SquareSections from './Math3SquareSections';
import Math3LimitStructure from './Math3LimitStructure';
import Math3SequenceStructures from './Math3SequenceStructures';
import Math3LengthStructure from './Math3LengthStructure';
import Math3RiemannStructure from './Math3RiemannStructure';
import {CrossingCurves, IntegralIncrement, OneSidedLimits, PrimitiveFamily, RotatingDisk, SignedArea} from './Math3AccumulationDiagrams';
export default function Math3StructureDiagram({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 if(kind==='square-sections')return <Math3SquareSections stage={stage} reduce={reduce}/>;
 if (kind === 'primitive-family') return <PrimitiveFamily stage={stage} reduce={reduce}/>;
 if (kind === 'one-sided-jump') return <OneSidedLimits stage={stage} reduce={reduce}/>;
 if (kind === 'signed-triangles') return <SignedArea stage={stage} reduce={reduce}/>;
 if (kind === 'crossing-curves') return <CrossingCurves stage={stage} reduce={reduce}/>;
 if (kind === 'integral-increment') return <IntegralIncrement stage={stage} reduce={reduce}/>;
 if (kind === 'rotating-disk') return <RotatingDisk stage={stage} reduce={reduce}/>;
 if(kind.startsWith('limit-'))return <Math3LimitStructure kind={kind} stage={stage} reduce={reduce}/>;
 return <div className="math3-structure-diagram">
  {kind.startsWith('derivative-')?<Math3DerivativeStructures kind={kind} stage={stage} reduce={reduce}/>:['fence','washer'].includes(kind)?<Math3GeometryStructures kind={kind} stage={stage} reduce={reduce}/>:kind.startsWith('sequence-')?<Math3SequenceStructures kind={kind} stage={stage} reduce={reduce}/>:kind==='riemann'?<Math3RiemannStructure stage={stage} reduce={reduce}/>:<Math3LengthStructure kind={kind} stage={stage} reduce={reduce}/>}
 </div>;
}
