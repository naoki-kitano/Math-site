import { Dots, Label, between, gold, navy, paleGold, paleTeal, step, teal } from "./Drawing";

type Point = [number, number, number];
const origin:Point = [0,0,0];
const axes:Point[] = [[1,0,0],[0,1,0],[0,0,1]];
const add = (a:Point,b:Point):Point => [a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const scale = (v:Point,k:number):Point => [v[0]*k,v[1]*k,v[2]*k];
const diff = (a:Point,b:Point) => add(a,scale(b,-1));

// A 120° turn about the body diagonal cycles the three coordinate axes.
// Rotate the vertices and face normals in 3D, before projecting the drawing.
function rotate([x,y,z]:Point,angle:number):Point {
  const c=Math.cos(angle), s=Math.sin(angle)/Math.sqrt(3);
  const diagonal=(1-c)*(x+y+z)/3;
  return [c*x+s*(z-y)+diagonal,c*y+s*(x-z)+diagonal,c*z+s*(y-x)+diagonal];
}

const azimuth=37*Math.PI/180, elevation=27*Math.PI/180;
const ca=Math.cos(azimuth), sa=Math.sin(azimuth);
const ce=Math.cos(elevation), se=Math.sin(elevation);
const horizontal=([x,y]:Point) => ca*x-sa*y;
const vertical=([x,y,z]:Point) => se*(sa*x+ca*y)+ce*z;
const facing=([x,y,z]:Point) => -ce*(sa*x+ca*y)+se*z>1e-8;

const pieces=[
  {index:1,position:-1,stroke:navy,fill:"#d7e6f5",shade:"#a9c4e1"},
  {index:0,position:1,stroke:gold,fill:paleGold,shade:"#edc88c"},
  {index:2,position:0,stroke:teal,fill:paleTeal,shade:"#92d1c5"},
];

// Each piece has apex O and as its base one face of [0,1]^3 opposite O.
// Its points are those whose largest coordinate is the base face's axis.
// Thus the pieces cover the cube and only meet on their boundaries.
function Pyramid({piece,separation,turn,labels,apex,cut}:{
  piece:typeof pieces[number];separation:number;turn:number;labels:boolean;apex:boolean;cut?:number;
}){
  const {index,position,stroke,fill,shade}=piece;
  const angle=-position*turn*2*Math.PI/3;
  const side=between(76,51,separation);
  const ox=cut!==undefined?105+(index===0?cut:0):160-(ca-sa)*side/2+position*separation*103;
  const oy=cut!==undefined?38:between(25,38,separation);
  const project=(p:Point)=>[ox+side*horizontal(p),oy+side*vertical(p)];
  const e=rotate(axes[index],angle);
  const p=rotate(axes[(index+1)%3],angle);
  const q=rotate(axes[(index+2)%3],angle);
  const base=[e,add(e,p),add(add(e,p),q),add(e,q)];
  const normals=[scale(q,-1),diff(p,e),diff(q,e),scale(p,-1)];
  const face=(points:Point[])=>points.map(v=>project(v).join(",")).join(" ");
  const baseVisible=facing(e);
  const [hx,hy]=project(e);
  const tick=scale(e,-0.16),right=scale(p,0.16);
  return (
    <g data-pyramid={index} stroke={stroke} strokeWidth={1.55} strokeLinejoin="round">
      {baseVisible&&<polygon points={face(base)} fill={fill}/>}
      {normals.map((normal,i)=>{
        const next=base[(i+1)%4];
        if(facing(normal))return <polygon key={i} points={face([origin,base[i],next])} fill={horizontal(normal)<0?fill:shade}/>;
        if(!baseVisible&&separation>0.5)return (
          <polyline key={i} points={face([base[i],next])} opacity={2*separation-1} strokeDasharray="3 3" strokeWidth={1.2}/>
        );
        return null;
      })}
      <g stroke="none">
        {labels&&<>
          <polyline points={face([add(e,tick),add(add(e,tick),right),add(e,right)])} stroke={navy} strokeWidth={1.3}/>
          <Label x={hx+10} y={oy+(hy-oy)*0.61} tex="a" w={22}/>
          <Label x={hx+side*(ca-sa)/2} y={hy+side*se*(sa+ca)/2+3} tex="a^2" w={32}/>
        </>}
        <Dots x={ox} y={oy} color={navy} r={3.7}/>
        {apex&&(separation===1||index===2)&&<Label x={ox} y={oy-12} tex="O" w={24}/>}
      </g>
    </g>
  );
}

// Keep two pieces in place while the third slides out, without a change in scale.
export function CutPyramid({distance}:{distance:number}){
  return <>{pieces.map(piece=>(
    <Pyramid key={piece.index} piece={piece} separation={0} turn={0}
      labels={false} apex={false} cut={distance}/>
  ))}</>;
}

export function CubePyramids({time}:{time:number}){
  const separation=Math.min(step(time),step((3-time)*2));
  const turn=Math.min(step(time,1),step((2.5-time)*2));
  return <>{pieces.map(piece=>(
    <Pyramid key={piece.index} piece={piece} separation={separation} turn={turn}
      labels={piece.index===2&&time>=1} apex={time>=0}/>
  ))}</>;
}
