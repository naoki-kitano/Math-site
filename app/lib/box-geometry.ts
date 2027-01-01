// Geometric data are authored at the point where the question is made.
// A statement drawing shows only the given vertices and lengths.
export type BoxTask=
 |{kind:"lines";first:string;second:string}
 |{kind:"line-plane";edge:string;face:string}
 |{kind:"planes";first:string;second:string}
 |{kind:"distance";base:number;height:number}
 |{kind:"projection";top:string;bottom:string;foot:string}
 |{kind:"section";side:number;parallel:boolean};

// The same two lengths determine the labelled side face, the hypotenuse
// and the difference between the two distances. These examples all have
// exact whole-number answers, including the copies used in reviews.
export function sideDistances(base:number,height:number){
 const diagonal=Math.sqrt(base**2+height**2);
 if(![base,height,diagonal].every(n=>Number.isSafeInteger(n)&&n>0))throw Error("Expected a positive Pythagorean triple");
 return {
  task:{kind:"distance" as const,base,height},diagonal,extra:diagonal-height,
  given:`AB=${base},AE=${height}`,
  calculation:String.raw`EB=\sqrt{${base}^2+${height}^2}=${diagonal}`,
 };
}
export const firstDistances=sideDistances(3,4);

export type Point3=[number,number,number];
export type Point2=[number,number];
export const cubeVertices:Record<string,Point3>={
 A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],
 E:[0,0,1],F:[1,0,1],G:[1,1,1],H:[0,1,1],
};
export const edges=["AB","BC","CD","DA","EF","FG","GH","HE","AE","BF","CG","DH"];

// Only use an auxiliary line when its endpoints have a geometric meaning.
// It is a translated copy, so a crossing in the base never changes the
// incidence of the two original lines in space.
export function boxGuide(task:BoxTask){
 if(task.kind==="lines"&&/^[A-D]{2}$/.test(task.first)&&/^[E-H]{2}$/.test(task.second)){
  const target=[...task.second].map(k=>"ABCD"["EFGH".indexOf(k)]).join("");
  return {mode:"drop" as const,edge:task.second,target};
 }
 if(task.kind==="line-plane"&&task.face==="ABCD"&&["AE","BF","CG","DH"].includes(task.edge)){
  const origin=task.edge[0],i=task.face.indexOf(origin);
  return {mode:"normal" as const,origin,axis:task.edge[1],a:task.face[(i+1)%4],b:task.face[(i+3)%4]};
 }
 if(task.kind==="planes"){
  const shared=[...task.first].filter(k=>task.second.includes(k));
  if(shared.length!==2)return null;
  const [origin,axis]=shared;
  function adjacent(face:string){
   const i=face.indexOf(origin);
   return face[(i+1)%4]===axis?face[(i+3)%4]:face[(i+1)%4];
  }
  const a=adjacent(task.first),b=adjacent(task.second);
  const along=cubeVertices[axis].findIndex((v,i)=>v!==cubeVertices[origin][i]);
  return {mode:"slice" as const,origin,axis,a,b,along};
 }
 return null;
}

// A projection keeps the lower endpoint fixed. Only the upper one
// determines the foot. A vertical edge has no nonzero projected segment.
function projectedEdge(top:string,bottom:string){
 const foot="ABCD"["EFGH".indexOf(top)];
 if(top.length!==1||bottom.length!==1||!"ABCD".includes(bottom)||!foot||bottom===foot)return null;
 return {kind:"projection" as const,top,bottom,foot};
}
export function baseProjection(top:string,bottom:string){
 const task=projectedEdge(top,bottom);
 if(!task)throw Error("Expected a non-vertical edge from the upper face to the base");
 return {
  task,segment:bottom+top,shadow:bottom+task.foot,
  angle:top+bottom+task.foot,reversed:task.foot+bottom+top,
 };
}
export const firstProjection=baseProjection("G","A");

export function diagonalProjection(task:BoxTask) {
 if(task.kind!=="line-plane"||task.face!=="ABCD")return null;
 const [bottom,top]=task.edge;
 return projectedEdge(top,bottom);
}

export function movesBox(task:BoxTask){
 return task.kind==="projection"||task.kind==="distance"||task.kind==="section"||!!boxGuide(task)||!!diagonalProjection(task);
}

const ix="ABCDEFGH";
export const names=ix.split("");
const radians=Math.PI/180;
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export const between=(a:Point3,b:Point3,t:number):Point3=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
function ease(time:number,start:number,end:number){
 const s=Math.min(1,Math.max(0,(time-start)/(end-start)));
 return s*s*(3-2*s);
}

// A rigid box, projected orthographically. Change only the camera and zoom
// when turning the triangle or section towards the reader. In the last view
// both axes of its plane use the same scale, so angles and ratios are true.
export function boxScene(task:BoxTask,time:number){
 const section=task.kind==="section",corner=section&&!task.parallel;
 const guide=boxGuide(task);
 // The unspecified depth must not put the hidden corner D on the
 // diagonal EB in the initial view, particularly for a 3:4 side face.
 const lengths:Point3=section?[task.side,task.side,task.side]
  :task.kind==="distance"?[task.base,Math.min(task.base*.9,task.height*.58),task.height]:[132,103,88];
 const [w,d,h]=lengths;
 const points:Record<string,Point3>={};
 for(const key of names){
  const [x,y,z]=cubeVertices[key];
  points[key]=[x*w,y*d,z*h];
 }
 const cut:string[]=[];
 if(section){
  const pairs=corner?["AB","AD","AE"]:["AE","BF","CG","DH"];
  pairs.forEach(([a,b],i)=>{
   const label="PQRS"[i];
   points[label]=between(points[a],points[b],.5);
   cut.push(label);
  });
 }
 const yaw0=(corner?-33:28)*radians, pitch0=(corner?-28:22)*radians;
 const width=w*Math.cos(yaw0)+d*Math.abs(Math.sin(yaw0));
 const height=h*Math.cos(pitch0)+Math.abs(Math.sin(pitch0))*(w*Math.abs(Math.sin(yaw0))+d*Math.cos(yaw0));
 const scale0=Math.min(232/width,148/height);
 const center0:Point3=[w/2,d/2,h/2];
 let goalYaw=yaw0,goalPitch=pitch0,goalScale=scale0,goalCenter=center0;
 let direction=1,angle=0;
 const triangle=task.kind==="projection"?task:task.kind==="distance"?{top:"E",bottom:"B",foot:"A"}:diagonalProjection(task);
 if(triangle){
  const a=points[triangle.bottom],b=points[triangle.foot];
  const x=b[0]-a[0],y=b[1]-a[1],base=Math.hypot(x,y);
  // Keep the same endpoint on the left while rotating by at most 90 degrees.
  direction=Math.sign(x*Math.cos(yaw0)+y*Math.sin(yaw0));
  const toFace=Math.atan2(y*direction,x*direction)-yaw0;
  goalYaw=yaw0+Math.atan2(Math.sin(toFace),Math.cos(toFace));
  goalPitch=0;
  goalScale=Math.min(204/base,132/h);
  goalCenter=between(a,points[triangle.top],.5);
  angle=Math.atan2(h,base);
 }else if(guide?.mode==="slice"){
  // Look straight along the common edge. The two edges normal to it
  // now project at their true angle and with the same length scale.
  goalYaw=guide.along===0?Math.PI/2:0;
  goalPitch=guide.along===2?Math.PI/2:0;
  goalScale=Math.min(194/(guide.along===0?d:w),124/(guide.along===2?d:h));
 }else if(section){
  // The plane x+y+z=side/2 has the normal (1,1,1); the parallel cut has normal (0,0,1).
  goalYaw=corner?-45*radians:0;
  goalPitch=corner?-Math.asin(1/Math.sqrt(3)):Math.PI/2;
  goalScale=corner?128/(Math.sqrt(3/8)*w):128/w;
  if(corner)goalCenter=[w/6,w/6,w/6];
 }
 const turns=!!triangle||section||guide?.mode==="slice";
 const travel=ease(time,.02,.46),focus=turns?ease(time,.57,.92):0,context=turns?1-ease(time,.47,.59):1;
 const yaw=mix(yaw0,goalYaw,focus),pitch=mix(pitch0,goalPitch,focus);
 // During a turn the diagonal can project higher than either end view.
 // Keep the same scale on both axes, including at intermediate angles.
 const natural=mix(scale0,goalScale,focus);
 const scale=guide?.mode==="slice"?Math.min(natural,
  240/(w*Math.cos(yaw)+d*Math.sin(yaw)),
  152/(Math.sin(pitch)*(w*Math.sin(yaw)+d*Math.cos(yaw))+h*Math.cos(pitch))
 ):natural;
 const [cx,cy,cz]=between(center0,goalCenter,focus);
 const x0=150,y0=104+(corner?128/6*focus:0);
 function project([x,y,z]:Point3):Point2{
  return [x0+scale*((x-cx)*Math.cos(yaw)+(y-cy)*Math.sin(yaw)),
   y0+scale*(Math.sin(pitch)*((x-cx)*Math.sin(yaw)-(y-cy)*Math.cos(yaw))-(z-cz)*Math.cos(pitch))];
 }
 const screen:Record<string,Point2>={};
 for(const key of Object.keys(points))screen[key]=project(points[key]);
 const hidden=corner?["FG","GH","CG"]:["CD","DA","DH"];
 return {points,screen,project,scale,yaw,pitch,guide,triangle,direction,angle,hidden,cut,context,focus,travel};
}
export type BoxScene=ReturnType<typeof boxScene>;
