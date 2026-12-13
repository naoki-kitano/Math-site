import {FigureLabel as Label} from "./MovingFigure";
import type {Frame} from "../lib/cartesian-frame";
import type {Stroke} from "../lib/diagram-labels";

export function GraphAxes({frame:{ox,oy}}:{frame:Pick<Frame,"ox"|"oy">}){
  return <>
    <path d={`M9 ${oy}H310m-8-4l8 4-8 4M${ox} 227V28m-4 8 4-8 4 8`} stroke="#8397ae" strokeWidth="1.5" fill="none"/>
    <Label x={327} y={oy} tex="x" width={24}/>
    <Label x={ox} y={13} tex="y" width={24}/>
  </>;
}
export function lineEnds([[x1,y1],[x2,y2]]:Stroke){return {x1,y1,x2,y2};}
