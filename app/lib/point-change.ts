import {pointFromParts,specialPoint,type Acute,type Triple} from "./trig-point";
import type {Pair} from "./point-gap";
import {piRatio} from "./radians";

type Requested="sin"|"cos"|"tan"|"sin-cos"|"cos-tan";
export type NumericChange={kind:"value";via:"horizontal"|"vertical"|"half"|"cycle";source:number;ask:Requested};
export type RelatedAngles={kind:"pair";reference:Acute};
export type Exchange={kind:"complement"|"quarter";point:Triple;given:"cos"|"sin"};
export type Change=NumericChange|RelatedAngles|Exchange;
export type MapName=NumericChange["via"]|Exchange["kind"];

export function numericChange(task:NumericChange){
  const {via,source}=task;
  const degrees=via==="horizontal"?-source:via==="vertical"?180-source:
    via==="half"?180+source:360+source;
  const p=specialPoint(source),q=specialPoint(degrees);
  if(source<=0||source>=180||p.tan===null)throw Error("Expected a nonvertical starting direction in the upper half-plane");
  return {degrees,p,q,original:piRatio(source),target:piRatio(degrees)};
}
export function pointChange(task:Change){
  if(task.kind==="pair"){
    return {via:"horizontal" as const,p:specialPoint(task.reference),q:specialPoint(-task.reference)};
  }
  if(task.kind==="value")return {via:task.via,...numericChange(task)};
  const [x,y,d]=task.point;
  if(x<=0||y<=0||x===y)throw Error("Expected distinct, positive coordinates");
  return {via:task.kind,p:pointFromParts(task.point),q:pointFromParts([task.kind==="quarter"?-y:y,x,d])};
}
// Reflect in the chosen line by measuring its perpendicular on both sides.
// The intermediate trace is a segment, not a radius to a point on the circle.
export function changeAt(task:Change,t:number){
  const {via,p,q}=pointChange(task);
  const angle=via==="half"?Math.PI:via==="cycle"?2*Math.PI:via==="quarter"?Math.PI/2:0;
  const start=Math.atan2(p.y,p.x);
  const u=p.x+(q.x-p.x)*t,v=p.y+(q.y-p.y)*t;
  const end:Pair=angle?[Math.cos(start+t*angle),Math.sin(start+t*angle)]:[u,v];
  const foot:Pair=[(p.x+q.x)/2,(p.y+q.y)/2];
  return {via,p,q,start,angle,end,foot};
}
