import {arcStrokes,placeLabels,type XY,type Stroke} from "./diagram-labels";

export type TangentTask={kind:"tangent-point"|"tangent-outside";angle:number;far:boolean};
export type DivisionTask={angle:number;count:number;part:number}&(
  {kind:"divide"}|{kind:"ratio";goal:[number,number];compare:boolean}
);
export type BisectTask={kind:"bisect-segment";angle:number}|{kind:"bisect-angle";angle:number;opening:number};
export type StraightTask={kind:"perpendicular"|"parallel";angle:number;side:1|-1};
export type ConstructionSpec=TangentTask|DivisionTask|BisectTask|StraightTask;
export type ConstructionTask=ConstructionSpec&{step:number};

type Tone="ink"|"guide"|"teal"|"gold"|"blue";
type Time=[start:number,end:number];
type Trace={id:string;tone:Tone;time:Time;fade?:number} & (
  |{kind:"segment";a:XY;b:XY}
  |{kind:"parallel";origin:XY;a:XY;b:XY;scale:number}
  |{kind:"fold";a:XY;b:XY;p:XY;q:XY}
  |{kind:"arc";center:XY;radius:number;from:number;to:number;compass:boolean}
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
  arc(id:string,center:XY,radius:number,from:number,to:number,tone:Tone="guide",time:Time=given,fade?:number,compass=true){
    this.traces.push({kind:"arc",id,center,radius,from,to,tone,time,fade,compass});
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

function division({angle:theta,kind,count,part}:DivisionTask){
  const paper=new Drawing();
  const alpha=theta>0?theta-47:theta+47;
  const A:XY=[0,0],B=direction(theta)(224),C=direction(alpha)(197);
  const from=theta>0?-1:1;
  const D=towards(A,C,part/count),P=towards(A,B,part/count);
  const r=distance(A,C)/count;
  paper.line("base",A,B);
  paper.point("A",A,theta+180);
  paper.point("B",B,theta);
  paper.line("ray",A,towards(A,C,1.08),"guide",[0,.15]);
  const angleWidth=Math.atan(6/r)/radians;
  for(let i=1;i<=count;i++){
    const center=towards(A,C,(i-1)/count),point=towards(A,C,i/count);
    const end=.15+.8*i/count;
    paper.arc("tick-"+i,center,r,alpha-angleWidth,alpha+angleWidth,"teal",[end-.8/count,end]);
    if(i===count||i===part){
      paper.point(i===count?"C":"D",point,alpha+from*90,end,"teal");
    }else paper.point("tick-"+i,point,0,end,"teal","");
  }
  paper.line("join",C,B,"ink",[1,1.22]);
  const stop=kind==="divide"?1:part;
  // A parallel cross-section is the image of CB under a dilation with
  // center A. Both ends have exactly the same scale at every instant.
  paper.traces.push({kind:"parallel",id:"slide",origin:A,a:C,b:B,scale:stop/count,tone:"blue",time:[1.22,1.96]});
  for(let i=count-1;i>=stop;i--){
    if(kind==="ratio"&&i!==part)continue;
    const end=1.22+.74*(count-i)/(count-stop);
    const at=towards(A,B,i/count);
    paper.line("parallel-"+i,towards(A,C,i/count),at,i===part?"blue":"guide",[end,end]);
    if(i===part)paper.point("P",P,theta-from*90,end,"blue");
    else paper.point("part-"+i,at,0,end,"ink","");
  }
  paper.line("first-ray",A,D,"teal",[2,2.46]);
  paper.line("first-base",A,P,"teal",[2,2.46]);
  paper.line("last-ray",D,C,"gold",[2.46,2.95]);
  paper.line("last-base",P,B,"gold",[2.46,2.95]);
  return paper;
}

// Read the intervals from the same two strokes as the animation. The
// diagram of a wrong proposal must count the marks made, not the goal.
export function partitionCounts(plan:ConstructionPlan,task:DivisionTask&{step:number},now:number) {
  if(task.kind!=="ratio"||!task.compare||task.step!==2||now<2)return [];
  return (["first-base","last-base"] as const).flatMap((id,i)=>{
    const path=plan.paths.find(line=>line.id===id);
    if(!path||path.kind!=="segment")throw Error("Missing segment "+id);
    const [start,end]=path.time,units=i===0?task.part:task.count-task.part;
    if(now<start)return [];
    const done=Math.min(units,Math.floor(units*(now-start)/(end-start)+1e-8));
    const points=Array.from({length:Math.min(done,units-1)},(_,j)=>towards(path.a,path.b,(j+1)/units));
    const middle=towards(path.a,path.b,0.5);
    return [{id,tone:path.tone,points,middle,units,complete:done===units}];
  });
}

function bisect(task:BisectTask){
  const paper=new Drawing(),theta=task.angle,at=direction(theta);
  if(task.kind==="bisect-segment"){
    const A=at(-94),B=at(94),P=at(0,68),Q=at(0,-68),M=at(0);
    paper.line("base",A,B);
    paper.point("A",A,theta+180);
    paper.point("B",B,theta);
    paper.cross(A,B,P,Q,[0,.7],1);
    paper.point("P",P,theta+90,.525,"teal");
    paper.point("Q",Q,theta-90,.7,"gold");
    paper.line("axis",P,Q,"blue",[.7,.97]);
    paper.line("pa",P,A,"teal",[1,1.2]);
    paper.line("pb",P,B,"teal",[1,1.2]);
    paper.line("qa",Q,A,"gold",[1.2,1.4]);
    paper.line("qb",Q,B,"gold",[1.2,1.4]);
    paper.traces.push({kind:"fold",id:"fold",a:P,b:Q,p:A,q:B,tone:"blue",time:[1.4,1.95],fade:2});
    paper.point("M",M,theta-49,2.01);
    paper.line("ma",M,A,"blue",[2.05,2.46]);
    paper.line("mb",M,B,"blue",[2.05,2.46]);
    paper.square("right",M,P,B,2.62);
  }else{
    const half=task.opening/2,lo=theta-half,hi=theta+half;
    const O=at(0),r=94;
    const A=onCircle(O,158,lo),B=onCircle(O,158,hi);
    const P=onCircle(O,r,lo),Q=onCircle(O,r,hi);
    // Both circles already pass through O. The other intersection
    // completes the rhombus OPRQ, with vector OR = OP + OQ.
    const R=onCircle(P,r,hi);
    paper.line("first",O,A);
    paper.line("second",O,B);
    paper.point("O",O,theta+180);
    paper.point("A",A,lo);
    paper.point("B",B,hi);
    paper.arc("given",O,r,lo-5,hi+5,"teal",[0,.88],1);
    paper.point("P",P,lo-90,.88*5/(task.opening+10),"teal");
    paper.point("Q",Q,hi+90,.88*(task.opening+5)/(task.opening+10),"teal");
    paper.line("op",O,P,"teal",[.88,.98]);
    paper.line("oq",O,Q,"teal",[.88,.98]);
    paper.arc("p",P,r,hi-8,hi+8,"gold",[1,1.34],2);
    paper.arc("q",Q,r,lo-8,lo+8,"gold",[1.34,1.68],2);
    paper.point("R",R,theta+45,1.68,"gold");
    paper.line("axis",O,at(distance(O,R)+22),"blue",[1.68,1.98]);
    paper.line("pr",R,P,"gold",[2,2.21]);
    paper.line("qr",R,Q,"gold",[2,2.21]);
    paper.traces.push({kind:"fold",id:"fold",a:O,b:R,p:P,q:Q,tone:"blue",time:[2.25,2.88]});
    paper.arc("lower",O,27,lo,theta,"blue",[2.89,2.99],undefined,false);
    paper.arc("upper",O,32,theta,hi,"blue",[2.89,2.99],undefined,false);
  }
  return paper;
}

function perpendicular({angle:theta,kind,side}:StraightTask){
  const paper=new Drawing(),at=direction(theta),parallel=kind==="parallel";
  const above=theta+90*side,h=parallel?100:68;
  const M=at(0),A=at(-74),B=at(74),P=at(0,side*h),Q=at(0,-side*h);
  paper.line("base",at(-128),at(128));
  paper.point("P",P,parallel?theta+43*side:above,-1,"teal");
  const r=distance(P,A);
  // The first radius cuts AB twice. The same opening, now used at A
  // and B, passes through P and the opposite intersection Q.
  for(const [i,point] of [A,B].entries()){
    const id=i?"B":"A";
    const first=angle(P,point),second=angle(point,Q);
    const start=.32*i;
    paper.arc("base-"+id,P,r,first-11,first+11,"teal",[start,start+.32],1.87);
    paper.point(id,point,above+180,start+.32);
    paper.line("p"+id,P,point,"teal",[.64,.96],parallel?2:undefined);
    paper.arc("other-"+id,point,r,second-12,second+12,"gold",[1+start,1.32+start],parallel?2:undefined);
    if(!parallel)paper.line("q"+id,Q,point,"gold",[2,2.3]);
  }
  paper.point("Q",Q,above+180,1.64,"gold");
  paper.line("axis",P,Q,"blue",[1.64,1.97]);
  if(!parallel){
    paper.traces.push({kind:"fold",id:"fold",a:P,b:Q,p:A,q:B,tone:"blue",time:[2.3,2.76]});
    paper.square("right",M,P,B,2.78);
    return paper;
  }
  paper.square("right",M,P,B,1.8);
  const radius=46,T=at(0,(h+radius)*side),U=at(0,(h-radius)*side);
  const C=at(-86,h*side),D=at(86,h*side);
  paper.line("extend",P,at(0,(h+radius+12)*side),"blue",[2,2.15]);
  paper.arc("top",P,radius,above-15,above+15,"teal",[2.15,2.3]);
  paper.arc("bottom",P,radius,above+165,above+195,"teal",[2.3,2.45]);
  paper.point("T",T,theta+180,2.3,"teal");
  paper.point("U",U,theta+180,2.45,"teal");
  paper.cross(T,U,C,D,[2.45,2.97]);
  paper.point("C",C,theta+180,2.84,"blue");
  paper.point("D",D,theta,2.97,"blue");
  paper.line("parallel",C,D,"blue",[3,3.75]);
  paper.square("parallel-right",P,U,D,3.77);
  return paper;
}

function strokes(trace:Trace):Stroke[]{
  return trace.kind!=="arc"?[[trace.a,trace.b]]:
    arcStrokes(trace.center,trace.radius,trace.from*radians,trace.to*radians);
}

function project({traces,marks}:Drawing,kind:ConstructionSpec["kind"]){
  const outside=kind==="tangent-outside";
  const width=board.width,height=outside||kind==="parallel"?276:board.height;
  // Extra space below a divided segment keeps P directly under its own tick.
  const verticalMargin=outside?56:kind==="divide"||kind==="ratio"?66:49;
  const points=traces.flatMap(strokes).flat();
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x=Math.min(...xs),y=Math.min(...ys);
  const w=Math.max(...xs)-x,h=Math.max(...ys)-y;
  const scale=Math.min((width-66)/w,(height-verticalMargin)/h);
  const at=([u,v]:XY):XY=>[width/2+(u-x-w/2)*scale,height/2+(v-y-h/2)*scale];
  const paths:Trace[]=traces.map(line=>{
    if(line.kind==="arc")return {...line,center:at(line.center),radius:line.radius*scale};
    if(line.kind==="fold")return {...line,a:at(line.a),b:at(line.b),p:at(line.p),q:at(line.q)};
    if(line.kind==="parallel")return {...line,origin:at(line.origin),a:at(line.a),b:at(line.b)};
    return {...line,a:at(line.a),b:at(line.b)};
  });
  const dots=marks.map(p=>at(p.at));
  const named=marks.map((p,i)=>({...p,anchor:dots[i]})).filter(p=>p.text);
  const positions=placeLabels({width,height,dots,lines:paths.flatMap(strokes)},named.map(({side,text,anchor})=>({
    anchor,offset:onCircle([0,0],22,side),
    width:text.length>1?33:text==="M"?25:19,height:19,searchRadius:33,
  })));
  let index=0;
  return {width,height,paths,labels:marks.map((p,i)=>({...p,at:dots[i],position:p.text?positions[index++]:dots[i]}))};
}

export function constructionPlan(task:ConstructionTask){
  if(task.kind==="bisect-segment"||task.kind==="bisect-angle")return project(bisect(task),task.kind);
  if("side" in task)return project(perpendicular(task),task.kind);
  if("count" in task)return project(division(task),task.kind);
  return project(tangents(task),task.kind);
}
export type ConstructionPlan=ReturnType<typeof constructionPlan>;

// A compass arm can pass over an existing point name even if the arc
// never does. Keep the radius and dash phase fixed, cutting only the
// part directly under each visible label. Distances are in SVG units.
export function armDashes(a:XY,b:XY,labels:ConstructionPlan["labels"],now:number){
  const r=distance(a,b);
  const hidden:[number,number][]=[];
  for(const {text,position,start} of labels){
    if(!text||start>now)continue;
    let lo=0,hi=r;
    for(const axis of [0,1]){
      const offset=position[axis]-a[axis],half=axis===0&&text==="M"?15:12;
      const v=(b[axis]-a[axis])/r;
      if(Math.abs(v)<1e-10){
        if(Math.abs(offset)>half)hi=0;
        continue;
      }
      const t=(offset-half)/v,u=(offset+half)/v;
      lo=Math.max(lo,Math.min(t,u));
      hi=Math.min(hi,Math.max(t,u));
    }
    if(lo<hi)hidden.push([lo,hi]);
  }
  if(!hidden.length)return "5 3";
  hidden.sort((x,y)=>x[0]-y[0]);
  const pattern:number[]=[];
  let last=0;
  function show(start:number,end:number){
    if(end<=start)return;
    if(!pattern.length&&start>0)pattern.push(0);
    if(pattern.length)pattern.push(start-last);
    pattern.push(end-start);
    last=end;
  }
  for(let i=0;i<r;i+=8){
    const end=Math.min(i+5,r);
    let from=i;
    for(const [lo,hi] of hidden){
      if(hi<=from)continue;
      if(lo>=end)break;
      show(from,lo);
      from=hi;
    }
    show(from,end);
  }
  return pattern.length?[...pattern,r+1-last].join(" "):"0 "+(r+1);
}
