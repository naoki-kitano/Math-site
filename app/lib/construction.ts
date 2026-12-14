import {arcStrokes,placeLabels,type XY,type Stroke} from "./diagram-labels";

export type TangentTask={kind:"tangent-point"|"tangent-outside";angle:number;far:boolean};
export type ConstructionTask=TangentTask&{step:number};

type Tone="ink"|"guide"|"teal"|"gold"|"blue";
type Time=[start:number,end:number];
type Trace={id:string;tone:Tone;time:Time;fade?:number} & (
  |{kind:"segment";a:XY;b:XY}
  |{kind:"arc";center:XY;radius:number;from:number;to:number}
);
type Mark={id:string;at:XY;text:string;tone:Tone;start:number;side:number};
const given:Time=[-1,-1];
const radians=Math.PI/180;
const board={width:352,height:222};
export function towards(a:XY,b:XY,f:number):XY{
  return [a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])];
}
export function onCircle(a:XY,r:number,angle:number):XY{
  return [a[0]+r*Math.cos(angle*radians),a[1]-r*Math.sin(angle*radians)];
}
const distance=(a:XY,b:XY)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const angle=(a:XY,b:XY)=>Math.atan2(a[1]-b[1],b[0]-a[0])/radians;
const direction=(degrees:number)=>(along:number,above=0):XY=>
  onCircle(onCircle([0,0],along,degrees),above,degrees+90);

// One drawing for every stage. Keep the same positions for all labels,
// including those visible before an auxiliary arc has been drawn.
class Drawing {
  traces:Trace[]=[];
  marks:Mark[]=[];
  point(id:string,at:XY,side:number,start=-1,tone:Tone="ink",text=id){
    this.marks.push({id,at,side,start,tone,text});
  }
  line(id:string,a:XY,b:XY,tone:Tone="ink",time:Time=given,fade?:number){
    this.traces.push({kind:"segment",id,a,b,tone,time,fade});
  }
  arc(id:string,center:XY,radius:number,from:number,to:number,tone:Tone="guide",time:Time=given,fade?:number){
    this.traces.push({kind:"arc",id,center,radius,from,to,tone,time,fade});
  }
  circle(id:string,center:XY,radius:number,tone:Tone="ink",time:Time=given,fade?:number){
    this.arc(id,center,radius,0,360,tone,time,fade);
  }
  // Arcs with equal openings must pass through the very same intersections.
  cross(a:XY,b:XY,p:XY,q:XY,[start,end]:Time,fade?:number){
    const radius=distance(a,p),dt=(end-start)/4;
    for(const [i,center] of [a,b].entries())for(const [j,hit] of [p,q].entries()){
      const k=i*2+j,theta=angle(center,hit);
      this.arc("cross-"+k,center,radius,theta-15,theta+15,"guide",[start+k*dt,start+(k+1)*dt],fade);
    }
  }
  square(id:string,vertex:XY,a:XY,b:XY,start:number,size=9){
    const x=towards(vertex,a,size/distance(a,vertex)),y=towards(vertex,b,size/distance(b,vertex));
    const z:XY=[x[0]+y[0]-vertex[0],x[1]+y[1]-vertex[1]];
    this.line(id+"-1",x,z,"gold",[start,start+.09]);
    this.line(id+"-2",z,y,"gold",[start+.09,start+.18]);
  }
}

function tangents({angle:theta,kind,far}:TangentTask){
  const paper=new Drawing(),at=direction(theta);
  const O=at(0),r=kind==="tangent-point"?74:far?43:81,T=at(r);
  paper.circle("given",O,r);
  paper.point("O",O,theta+180);
  if(kind==="tangent-point"){
    const A=at(r-43),B=at(r+43),first=at(r,55),second=at(r,-55);
    paper.point("T",T,theta-50,-1,"teal");
    paper.line("radius",O,T,"teal",[0,.89]);
    paper.line("extend",T,at(r+48),"guide",[1,1.16]);
    paper.arc("equal",T,43,theta+166,theta+194,"guide",[1.12,1.27]);
    paper.arc("same-opening",T,43,theta-14,theta+14,"guide",[1.27,1.42]);
    paper.point("A",A,theta+90,1.42);
    paper.point("B",B,theta-90,1.42);
    paper.cross(A,B,first,second,[1.45,1.95]);
    paper.line("tangent",at(r,77),at(r,-77),"blue",[2,2.65]);
    paper.square("right",T,O,first,2.7);
  }else{
    const d=far?162:138,P=at(d),M=at(d/2),h=47;
    const first=at(d/2,h),second=at(d/2,-h);
    paper.point("P",P,theta);
    paper.line("diameter",O,P,"teal",[0,.24]);
    paper.cross(O,P,first,second,[.24,.7],1);
    paper.line("bisector",first,second,"guide",[.7,.94],1);
    paper.point("M",M,theta-117,.94,"teal");
    paper.circle("aux",M,d/2,"teal",[1,1.55],2);
    // OT is perpendicular to PT exactly at the intersection of the two
    // circles. Projecting T onto OP gives OH = OT² / OP.
    const foot=r*r/d,side=Math.sqrt(r*r-foot*foot);
    for(const [id,sign] of [["T",1],["U",-1]] as const){
      const contact=at(foot,sign*side);
      paper.point(id,contact,theta+sign*89,1.55,"blue");
      paper.line("tangent-"+id,P,towards(P,contact,1.12),"blue",[1.59,1.99]);
      paper.line("radius-"+id,O,contact,"gold",[2,2.5]);
      paper.square("right-"+id,contact,O,P,2.55);
    }
  }
  return paper;
}

function strokes(trace:Trace):Stroke[]{
  return trace.kind==="segment"?[[trace.a,trace.b]]:
    arcStrokes(trace.center,trace.radius,trace.from*radians,trace.to*radians);
}

function project({traces,marks}:Drawing,tall:boolean){
  const width=board.width,height=tall?276:board.height;
  const points=traces.flatMap(strokes).flat();
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x=Math.min(...xs),y=Math.min(...ys);
  const w=Math.max(...xs)-x,h=Math.max(...ys)-y;
  const scale=Math.min((width-66)/w,(height-(tall?56:49))/h);
  const at=([u,v]:XY):XY=>[width/2+(u-x-w/2)*scale,height/2+(v-y-h/2)*scale];
  const paths:Trace[]=traces.map(line=>line.kind==="segment"?
    {...line,a:at(line.a),b:at(line.b)}:{...line,center:at(line.center),radius:line.radius*scale});
  const dots=marks.map(p=>at(p.at));
  const positions=placeLabels({width,height,dots,lines:paths.flatMap(strokes)},marks.map(({side,text},i)=>({
    anchor:dots[i],offset:onCircle([0,0],22,side),
    width:text.length>1?33:text==="M"?25:19,height:19,searchRadius:33,
  })));
  return {width,height,paths,labels:marks.map((p,i)=>({...p,at:dots[i],position:positions[i]}))};
}

export function constructionPlan(task:ConstructionTask){
  return project(tangents(task),task.kind==="tangent-outside");
}
export type ConstructionPlan=ReturnType<typeof constructionPlan>;
