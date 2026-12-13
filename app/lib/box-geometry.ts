// Geometric data are authored at the point where the question is made.
// A statement drawing shows only the given vertices and lengths.
export type BoxTask=
 |{kind:"lines";first:string;second:string}
 |{kind:"line-plane";edge:string;face:string}
 |{kind:"planes";first:string;second:string}
 |{kind:"distance";base:number;height:number}
 |{kind:"projection";top:string;bottom:string;foot:string}
 |{kind:"section";side:number;parallel:boolean};

export type Point3=[number,number,number];
export type Point2=[number,number];
export const cubeVertices:Record<string,Point3>={
 A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],
 E:[0,0,1],F:[1,0,1],G:[1,1,1],H:[0,1,1],
};
export const edges=["AB","BC","CD","DA","EF","FG","GH","HE","AE","BF","CG","DH"];

export function movesBox(task:BoxTask){
 return task.kind==="projection"||task.kind==="distance"||task.kind==="section";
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
 const lengths:Point3=section?[task.side,task.side,task.side]
  :task.kind==="distance"?[task.base,task.height*.85,task.height]:[132,103,88];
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
 const triangle=task.kind==="projection"?task:task.kind==="distance"?{top:"E",bottom:"B",foot:"A"}:null;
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
 }else if(section){
  // The plane x+y+z=side/2 has the normal (1,1,1); the parallel cut has normal (0,0,1).
  goalYaw=corner?-45*radians:0;
  goalPitch=corner?-Math.asin(1/Math.sqrt(3)):Math.PI/2;
  goalScale=corner?128/(Math.sqrt(3/8)*w):128/w;
  if(corner)goalCenter=[w/6,w/6,w/6];
 }
 const travel=ease(time,.02,.46),focus=ease(time,.57,.92),context=1-ease(time,.47,.59);
 const yaw=mix(yaw0,goalYaw,focus),pitch=mix(pitch0,goalPitch,focus);
 const scale=mix(scale0,goalScale,focus);
 const [cx,cy,cz]=between(center0,goalCenter,focus);
 const x0=150,y0=104+(corner?128/6*focus:0);
 function project([x,y,z]:Point3):Point2{
  return [x0+scale*((x-cx)*Math.cos(yaw)+(y-cy)*Math.sin(yaw)),
   y0+scale*(Math.sin(pitch)*((x-cx)*Math.sin(yaw)-(y-cy)*Math.cos(yaw))-(z-cz)*Math.cos(pitch))];
 }
 const screen:Record<string,Point2>={};
 for(const key of Object.keys(points))screen[key]=project(points[key]);
 const hidden=corner?["FG","GH","CG"]:["CD","DA","DH"];
 return {points,screen,project,scale,yaw,pitch,triangle,direction,angle,hidden,cut,context,focus,travel};
}
export type BoxScene=ReturnType<typeof boxScene>;
