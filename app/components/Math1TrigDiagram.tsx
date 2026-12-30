'use client';
import {useSweep} from "../lib/use-figure-motion";
import {phase} from "../lib/chapter-geometry";
import {sineHeight} from "../lib/sine-height";
import {DoubleTriangle} from './RightTrianglePicture';
import CuboidPlanes from './CuboidPlanes';
import {Formula,MathText} from './MathText';
const m=String.raw;
const teal='#176c82',ochre='#936114',ink='#526d89';
type P={x:number;y:number;mark?:boolean;label?:string;dx?:number;dy?:number;color?:string};
type E={a:number;b:number;label?:string;color?:string;dash?:boolean;dx?:number;dy?:number};
type Angle={a:number;vertex:number;b:number;tex?:string;radius?:number;distance?:number;labelAt?:number;color?:string};
export type Math1TrigPlaneProps={title:string;points:P[];edges:E[];angle?:Angle;angles?:Angle[];shade?:[number,number,number];right?:[number,number,number][];circle?:{x:number;y:number;r:number;half?:boolean};note?:string;noteForReader?:boolean;largeLabels?:boolean};
const round=(v:number)=>Number(v.toFixed(4));
export function Math1TrigPlane({title,points,edges,angle,angles=[],shade,right=[],circle,note,noteForReader,largeLabels}:Math1TrigPlaneProps){
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
 if(circle){xs.push(circle.x-circle.r,circle.x+circle.r);ys.push(circle.y+(circle.half?0:-circle.r),circle.y+circle.r)}
 const xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys),scale=Math.min(222/(xmax-xmin||1),154/(ymax-ymin||1)),cx=(xmin+xmax)/2,cy=(ymin+ymax)/2;
 const xy=(p:{x:number;y:number})=>({x:round(160+(p.x-cx)*scale),y:round(118-(p.y-cy)*scale)}),ps=points.map(xy);
 const label=(x:number,y:number,tex:string,color=ink)=>{
  // The numerator and denominator must be legible on short screens too.
  const height=tex.includes("\\dfrac")?50:36;
  return <foreignObject x={round(x-45)} y={round(y-height/2)} width="90" height={height}>
   <div className="math1-trig-label" style={{color,height,fontSize:largeLabels?19:undefined}}><Formula tex={tex}/></div>
  </foreignObject>;
 };
 // Leave room for labels on both sides of the figure. Shallow triangles
 // can use their natural height without shrinking the text.
 const halfHeight=circle?120:Math.min(120,Math.ceil((ymax-ymin)*scale/2)+46);
 return <figure className="math1-trig-figure"><svg viewBox={`0 ${120-halfHeight} 320 ${halfHeight*2}`} role="img" aria-label={title}><title>{title}</title>
 {circle&&(circle.half?<path d={`M ${xy({x:circle.x-circle.r,y:circle.y}).x} ${xy(circle).y} A ${round(circle.r*scale)} ${round(circle.r*scale)} 0 0 1 ${xy({x:circle.x+circle.r,y:circle.y}).x} ${xy(circle).y}`} fill="none" stroke="#a2b6c7" strokeWidth="1.7"/>:<circle cx={xy(circle).x} cy={xy(circle).y} r={round(circle.r*scale)} fill="none" stroke="#a2b6c7" strokeWidth="1.7"/>)}
 {shade&&<polygon points={shade.map(i=>`${ps[i].x},${ps[i].y}`).join(' ')} fill="#e6f3f4"/>}
 {edges.map((e,i)=>{const a=ps[e.a],b=ps[e.b],dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy)||1;return <g key={i}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={e.color||ink} strokeWidth={e.color?2.8:1.8} strokeDasharray={e.dash?'5 4':undefined}/>{e.label&&label((a.x+b.x)/2+(e.dx??dy/n*17),(a.y+b.y)/2+(e.dy??-dx/n*17),e.label,e.color)}</g>})}
 {[...(angle?[angle]:[]),...angles].map(({a:fromId,b:toId,vertex,tex,radius=26,distance=52,labelAt=.5,color=ochre},i)=>{
   const v=ps[vertex],a=ps[fromId],b=ps[toId];
   const from=Math.atan2(a.y-v.y,a.x-v.x),to=Math.atan2(b.y-v.y,b.x-v.x);
   const sweep=Math.atan2(Math.sin(to-from),Math.cos(to-from)),mid=from+sweep*labelAt;
   const ray=(t:number)=>`${round(v.x+radius*Math.cos(t))} ${round(v.y+radius*Math.sin(t))}`;
   return <g key={i}>
    <path d={`M${ray(from)}A${radius} ${radius} 0 0 ${sweep>0?1:0} ${ray(to)}`} stroke={color} fill="none" strokeWidth="2"/>
    {tex&&label(v.x+distance*Math.cos(mid),v.y+distance*Math.sin(mid),tex,color)}
   </g>;
 })}
 {right.map(([i,j,k],n)=>{const a=ps[i],o=ps[j],b=ps[k],l=Math.hypot(a.x-o.x,a.y-o.y),r=Math.hypot(b.x-o.x,b.y-o.y),u={x:(a.x-o.x)/l*8,y:(a.y-o.y)/l*8},v={x:(b.x-o.x)/r*8,y:(b.y-o.y)/r*8};return <polyline key={n} points={`${round(o.x+u.x)},${round(o.y+u.y)} ${round(o.x+u.x+v.x)},${round(o.y+u.y+v.y)} ${round(o.x+v.x)},${round(o.y+v.y)}`} fill="none" stroke={ink} strokeWidth="1.2"/>})}
 {ps.map((p,i)=>{const source=points[i],dx=p.x-160,dy=p.y-118,n=Math.hypot(dx,dy)||1;return <g key={i}>{source.label&&<>{source.mark!==false&&<circle cx={p.x} cy={p.y} r="2.6" fill={source.color||ink}/>}{label(p.x+(source.dx??dx/n*21),p.y+(source.dy??dy/n*21),source.label,source.color)}</>}</g>})}
 </svg>{note&&<figcaption className={noteForReader?"sr-only":undefined}><MathText text={note}/></figcaption>}</figure>
}
function triangle(mode:string,stage:number):Math1TrigPlaneProps{
 const numerical=mode==='ratios'||mode==='unknown'||stage===3, focus=mode==='roles'&&stage===2?'B':'A';
 const points:P[]=[{x:0,y:0,label:mode==='unknown'?m`A=30^\circ`:'A',dx:mode==='unknown'?12:-16,dy:22},{x:5,y:0,label:'B',dx:16,dy:18},{x:mode==='unknown'?3.75:3.2,y:mode==='unknown'?Math.sqrt(3)*1.25:2.4,label:'C',dy:-22}];
 let colors=[ink,ink,ochre];
 if(mode==='roles')colors=stage===0?[ink,ink,ochre]:focus==='A'?[teal,ink,ochre]:[ink,teal,ochre];
 if(mode==='ratios')colors=stage===0?[teal,ink,ochre]:stage===1?[ink,teal,ochre]:[teal,ochre,ink];
 if(mode==='unknown')colors=[teal,ink,ochre];
 const labels=mode==='unknown'?['7','',stage>=2?'14':'x']:numerical?['3',mode==='roles'?'AC':'4','5']:['BC','AC','AB'];
 return {title:mode==='roles'?`角 ${focus} と三辺の対応`:'直角三角形の辺と比',points,edges:[{a:1,b:2,label:labels[0],color:colors[0],dx:22,dy:-10},{a:2,b:0,label:labels[1],color:colors[1],dx:-17,dy:-14},{a:0,b:1,label:labels[2],color:colors[2],dy:19}],
  angle:mode==='roles'&&(stage===0||stage===3)?undefined:focus==='A'?{a:1,vertex:0,b:2,radius:25,color:teal}:{a:0,vertex:1,b:2,radius:25,color:teal},
  right:[[0,2,1]],largeLabels:mode!=='unknown',noteForReader:true,note:mode==='roles'&&(stage===1||stage===2)?(focus==='A'?m`$A$ の向かい：$BC$、隣：$AC$、斜辺：$AB$`:m`$B$ の向かい：$AC$、隣：$BC$、斜辺：$AB$`):undefined};
}
export function circleFigure(stage:number):Math1TrigPlaneProps{
 // B, C and the antipode D remain fixed. Moving A to the other arc
 // replaces a 60° inscribed angle by its supplement.
 const across=stage===3,h=1.5,w=h*Math.sqrt(3);
 const points:P[]=[
  across?{x:0,y:-3,label:'A',dx:0,dy:21}:{x:-h,y:w,label:'A',dx:-10,dy:-20},
  {x:-w,y:-h,label:'B',dx:-17,dy:14},{x:w,y:-h,label:'C',dx:17,dy:14},
  {x:0,y:0,label:'O',dx:-19,dy:-10},
 ];
 const edges:E[]=[{a:0,b:1},{a:0,b:2},{a:1,b:2,label:'a',color:teal,dx:0,dy:across?13:18}];
 const angles:Angle[]=[{a:1,vertex:0,b:2,radius:across?15:23,color:teal}];
 if(stage){
  points.push({x:w,y:h,label:'D',dx:21,dy:-5});
  edges.push({a:1,b:4,label:'2R',color:ochre,dx:-2,dy:20},{a:4,b:2});
  if(stage>1)angles.push({a:1,vertex:4,b:2,radius:23,color:teal});
 }
 return {title:across?'弦 BC の反対側から見る二角 BAC、BDC の和は 180 度':
  stage>1?'同じ弦 BC を見る等しい二角 BAC、BDC':stage?'弦 BC と直径 BD':'角 BAC が見込む弦 BC',
  points,edges,angles,right:stage?[[1,2,4]]:[],circle:{x:0,y:0,r:3}};
}
function heightFigure(mode:string,stage:number):Math1TrigPlaneProps{
 const sine=mode==='sine',cosine=mode==='cosine',obtuse=stage===3&&!sine;
 const b=4,c=5,A=obtuse?120:60,x=b*Math.cos(A*Math.PI/180),y=b*Math.sin(A*Math.PI/180);
 const left=sine&&stage===1,right=sine&&stage===2;
 const points:P[]=[
  {x:0,y:0,label:'A',dx:obtuse?0:-18,dy:20},{x:c,y:0,label:'B',dx:17,dy:18},
  {x,y,label:'C',dx:0,dy:-21},{x,y:0,label:'H',dx:0,dy:20},
 ];
 const edges:E[]=[
  {a:0,b:1,label:'c',dy:cosine?obtuse?35:39:obtuse?21:35,dx:0},
  {a:0,b:2,label:'b',color:left?ochre:ink,dx:obtuse?17:-15,dy:-9},
  {a:1,b:2,label:'a',color:right?ochre:ink,dx:11,dy:-16},
  {a:3,b:2,label:cosine?m`b\sin A`:'h',color:teal,dx:obtuse?(cosine?-25:-16):cosine?25:16,dy:0},
 ];
 if(obtuse||cosine)edges.push({
  a:0,b:3,dash:obtuse,label:cosine?(obtuse?m`-b\cos A`:m`b\cos A`):undefined,
  color:cosine?ochre:undefined,dy:obtuse?35:19,
 });
 const angles:Angle[]=[];
 if(!sine||left||stage===3)angles.push({a:1,vertex:0,b:2,radius:21});
 if(right||sine&&stage===3)angles.push({a:0,vertex:1,b:2,radius:21});
 if(obtuse&&!cosine)angles.push({a:2,vertex:0,b:3,radius:14,color:teal});
 return {title:cosine?'辺の横と縦の成分':sine?'二つの直角三角形に共通の高さ':'底辺 AB と高さ CH',
  points,edges,angles,shade:left?[0,2,3]:right?[1,2,3]:undefined,right:[[1,3,2]]};
}
export type TrigCoordinateKind="coordinates"|"example-point"|"identity"|"equal"|"peak"|"reflection"|"sign";
export function coordinateFigure(kind:TrigCoordinateKind,stage:number,t=1):Math1TrigPlaneProps{
 let x=-4,y=3,r=5;
 if(kind==='example-point'){x=-3;y=4;}
 if(kind==='identity'){r=1;x=sineHeight.left;y=sineHeight.y;}
 if(kind==='equal'){r=1;x=(stage===2||stage===4)?-.5:Math.sqrt(3)/2;y=(stage===2||stage===4)?Math.sqrt(3)/2:.5;}
 if(kind==='sign'){r=1;x=-.8;y=.6;}
 if(kind==='reflection'||kind==='peak')r=1;
 const equal=kind==='equal',endpoints=equal&&stage===3;
 const points:P[]=[{x:-1.15*r,y:0},{x:1.15*r,y:0,label:'x',dx:12,dy:0,mark:false},{x:0,y:-.08*r},{x:0,y:1.14*r,label:'y',dx:0,dy:-15,mark:false},{x:0,y:0,label:'O',dx:-12,dy:17}];
 const edges:E[]=[{a:0,b:1},{a:2,b:3}];
 if(kind==='identity'&&stage>=2){
  const height=sineHeight.sine.replace("\\frac","\\dfrac");
  const magnitude=sineHeight.magnitude.replace("\\frac","\\dfrac");
  const pair=stage===2;
  // First reach both intersections at the given height. Only then
  // drop the perpendiculars to read their opposite horizontal values.
  const reach=pair?phase(t,0,.4):1,drop=pair?phase(t,.43,.91):1;
  const X=x*reach,foot=y*(1-drop);
  points.push({x:X,y,label:reach===1?'P':undefined,dx:-18,dy:-16},
   {x:X,y:foot,label:drop===1?'-'+magnitude:undefined,dx:0,dy:29,color:teal},
   {x:0,y,label:height,dx:22,dy:28,color:ochre});
  edges.push({a:7,b:5,color:ochre},{a:5,b:6,color:teal,dash:true});
  if(pair){
   points.push({x:-X,y,label:reach===1?'Q':undefined,dx:18,dy:-16},
    {x:-X,y:foot,label:drop===1?magnitude:undefined,dx:0,dy:29,color:teal});
   edges.push({a:7,b:8,color:ochre},{a:8,b:9,color:teal,dash:true});
  }else edges.push({a:4,b:5,color:ink,label:'1',dx:-16,dy:8});
  return {title:pair?'同じ高さの二点。左の P と右の Q の横座標は符号が反対。':'鈍角に対応する点 P は縦軸の左側。横座標は負。',
   points,edges,largeLabels:true,circle:{x:0,y:0,r,half:true},
   angle:pair?undefined:{vertex:4,a:1,b:5,radius:22,tex:m`\theta`,color:ink,distance:49,labelAt:.28}};
 }
 if(kind==='peak'){
  points.push({x:0,y:1,label:m`(0,1)`,dx:38,dy:-20,color:teal});
  edges.push({a:4,b:5,color:teal});
  return {title:'単位半円の上端の座標',points,edges,
   angle:{a:1,vertex:4,b:5,tex:m`90^\circ`,radius:20,distance:51},
   circle:{x:0,y:0,r,half:true}};
 }
 if(kind==='reflection'){
  const root=Math.sqrt(3)/2;
  points.push(
   {x:root,y:.5,label:m`30^\circ`,dx:22,dy:-16},
   {x:-root,y:.5,label:m`150^\circ`,dx:-23,dy:-16},
   {x:root,y:0,label:stage?m`\tfrac{\sqrt3}2`:'x',dx:0,dy:23,color:teal},
   {x:-root,y:0,label:stage?m`-\tfrac{\sqrt3}2`:'-x',dx:0,dy:23,color:ochre});
  edges.push({a:5,b:6,dash:true},{a:4,b:5},{a:4,b:6},
   {a:5,b:7,color:teal,dash:true},{a:6,b:8,color:ochre,dash:true},
   {a:4,b:7,color:teal},{a:4,b:8,color:ochre});
  return {title:'30 度と 150 度の点は縦軸について対称で、横座標は反対符号',
   points,edges,circle:{x:0,y:0,r,half:true}};
 }
 if(endpoints){points.push({x:-1,y:0,label:m`180^\circ`,dx:2,dy:25},{x:1,y:0,label:m`0^\circ`,dx:0,dy:25},{x:0,y:1,label:m`90^\circ`,dx:36,dy:-14});return{title:'単位円の端点と上端',points,edges,circle:{x:0,y:0,r:1,half:true}};}
 if(equal){
  const vertical=stage===2||stage===4;
  if(vertical){
   points.push({x,y,label:stage===2?m`120^\circ`:'P',dx:-21,dy:-15},
    {x,y:0,label:m`-\tfrac12`,dx:0,dy:22,color:teal},{x,y:1.07});
   edges.push({a:5,b:4,color:ochre},{a:6,b:7,color:teal,dash:true});
  }else{
   points.push({x,y,label:stage===0?'P':m`30^\circ`,dx:22,dy:-16},
    {x:-x,y,label:stage===0?'Q':m`150^\circ`,dx:-23,dy:-16},
    {x:0,y,label:m`\tfrac12`,dx:16,dy:-24,color:teal});
   edges.push({a:6,b:5,color:teal,dash:true},{a:4,b:5,color:ochre},{a:4,b:6,color:ochre});
  }
  return{title:vertical?'指定した横座標をもつ上半円上の点':'同じ高さにある上半円上の二点',
   points,edges,circle:{x:0,y:0,r,half:true}};
 }
 const numeric=kind==='coordinates'||kind==='example-point',sign=kind==='sign';
 const xColor=!numeric||stage===2?teal:stage===3?ochre:ink;
 const yColor=!numeric?ochre:stage===2?ink:teal;
 points.push({x,y,label:'P',dx:-18,dy:-15},
  {x,y:0,label:sign?(stage?m`-\tfrac45`:'x<0'):numeric?String(x):'x',dx:0,dy:21,color:xColor},
  {x:0,y,label:sign?m`\tfrac35`:numeric?String(y):'y',dx:16,dy:3,color:yColor});
 edges.push(
  {a:4,b:5,label:sign?'1':numeric?'5':'r',color:numeric&&stage!==3?ochre:ink,dx:-16,dy:9},
  {a:5,b:6,color:xColor,dash:true},{a:5,b:7,color:yColor,dash:true});
 return{title:sign?'単位半円の左側にある点 P。高さは 5 分の 3':numeric?`半径 5 の円上の点 P(${x},${y})`:'半径 r と横・縦の座標',
  points,edges,largeLabels:kind==="identity",circle:{x:0,y:0,r,half:true},
  angle:{vertex:4,a:1,b:5,radius:22,tex:m`\theta`,color:ink,distance:47,labelAt:.31}};
}
function spaceFigure(stage:number,height=12):Math1TrigPlaneProps{
 if(stage===1)return{title:'底面の直角三角形 ABC',points:[{x:0,y:0,label:'A'},{x:3,y:0,label:'B'},{x:3,y:4,label:'C'}],edges:[{a:0,b:1,label:'3'},{a:1,b:2,label:'4'},{a:0,b:2,label:'AC=5',color:teal,dx:-32,dy:-10}],right:[[0,1,2]]};
 if(stage>=2)return{title:'共通の辺 AC を含む断面 ACG',points:[{x:0,y:0,label:'A',dx:-22,dy:14},{x:5,y:0,label:'C'},{x:5,y:height,label:'G'}],edges:[{a:0,b:1,label:'AC=5',color:teal,dy:34},{a:1,b:2,label:String(height)},{a:0,b:2,label:'AG',dx:-23,dy:-2}],right:[[0,1,2]],angle:stage===3?{a:1,vertex:0,b:2,tex:m`\theta`}:undefined};
 return{title:'直方体の見取図',points:[{x:0,y:0,label:'A'},{x:4,y:0,label:'B'},{x:6,y:1.5,label:'C',dx:17,dy:8},{x:2,y:1.5,label:'D',dx:-16,dy:-10},{x:0,y:5,label:'E'},{x:4,y:5,label:'F',dx:-4,dy:-17},{x:6,y:6.5,label:'G'},{x:2,y:6.5,label:'H'}],edges:[{a:0,b:1,label:'3',dy:17},{a:1,b:2,label:'4',dx:17,dy:12},{a:2,b:3,dash:true},{a:3,b:0,dash:true},{a:0,b:4},{a:1,b:5},{a:2,b:6,label:String(height)},{a:3,b:7,dash:true},{a:4,b:5},{a:5,b:6},{a:6,b:7},{a:7,b:4},{a:0,b:2,color:teal,dash:true},{a:0,b:6,dash:true}],note:'立体の見取図です。画面上の角度・縮尺は実際と異なります。'};
}
export function Math1TrigSpaceDiagram({stage,height=12}:{stage:number;height?:number}){return <Math1TrigPlane {...spaceFigure(stage,height)}/>}
function SineIntersections({reduce}:{reduce:boolean}){
 const t=useSweep(reduce,1850);
 return <Math1TrigPlane {...coordinateFigure('identity',2,t)}/>;
}
export default function Math1TrigDiagram({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 const name=kind.replace('m1-trig-','');
 if(['roles','ratios','unknown'].includes(name))return <Math1TrigPlane {...triangle(name,stage)}/>;
 if(name==='identity'&&stage===2)return <SineIntersections reduce={reduce}/>;
 if(name==='coordinates'||name==='identity'||name==='equal')return <Math1TrigPlane {...coordinateFigure(name,stage)}/>;
 if(['sine','area','cosine'].includes(name))return <Math1TrigPlane {...heightFigure(name,stage)}/>;
 if(name==='circle')return <Math1TrigPlane {...circleFigure(stage)}/>;
 if(name==='space')return <CuboidPlanes stage={stage} reduce={reduce}/>;
 if(name==='similarity')return <DoubleTriangle reduce={reduce}/>;
 if(name==='special')return <Math1TrigPlane title="一辺 2 の正三角形を高さで二等分" points={[{x:0,y:Math.sqrt(3),label:'A',dx:0,dy:-22},{x:-1,y:0,label:'B',dx:-4,dy:24},{x:1,y:0,label:'C',dx:17,dy:17},{x:0,y:0,label:'H',dx:0,dy:22}]} edges={[{a:0,b:1,label:'2',color:ochre,dx:-16,dy:-10},{a:0,b:2,label:stage===0?'2':undefined},{a:1,b:3,label:'1',color:stage===2?teal:ink,dy:19},{a:3,b:2,label:stage===0?'1':undefined,dy:19},{a:0,b:3,label:stage>=1?m`\sqrt3`:'h',color:stage===3?teal:ink,dx:23,dy:0}]} right={[[0,3,1]]}
  angle={stage===3?{a:0,vertex:1,b:3,tex:m`60^\circ`,radius:18,distance:48,color:teal}:
   {a:1,vertex:0,b:3,tex:m`30^\circ`,radius:29,distance:73}}/>;
 if(name==='cosangle')return <Math1TrigPlane title="角 A の向かいと、角 A をはさむ二辺"
  angle={{a:1,vertex:0,b:2,color:teal}}
  points={[{x:0,y:0,label:'A'},{x:5,y:0,label:'B'},{x:2,y:2*Math.sqrt(3),label:'C'}]}
  edges={[{a:1,b:2,label:'a',color:teal,dx:16,dy:-10},{a:0,b:2,label:'b',color:ochre,dx:-16,dy:-9},{a:0,b:1,label:'c',color:ochre,dy:21}]}/>;
 if(name==='ssa')return <Math1TrigPlane title="二辺と対角が同じ二つの三角形"
  angles={stage?[{a:0,vertex:2,b:1,color:teal,radius:25},{a:0,vertex:3,b:1,radius:19}]:[{a:1,vertex:0,b:2,radius:24}]} points={[{x:0,y:0,label:m`A=30^\circ`,dx:0,dy:27},{x:Math.sqrt(1.5),y:Math.sqrt(.5),label:'C',dx:0,dy:-23},{x:Math.sqrt(1.5)+Math.sqrt(.5),y:0,label:'B_1',dx:18,dy:18,color:teal},...(stage>0?[{x:Math.sqrt(1.5)-Math.sqrt(.5),y:0,label:'B_2',dx:0,dy:22,color:ochre}]:[])]} edges={[{a:0,b:1,label:m`\sqrt2`},{a:0,b:2},{a:1,b:2,label:'1',color:teal},...(stage>0?[{a:1,b:3,label:'1',color:ochre,dash:true,dx:14,dy:12}]:[])]}/>;
 if(name==='complement')return <Math1TrigPlane title="同じ辺 AC が角によって隣と向かいになる" points={[{x:0,y:0,label:m`A\ (30^\circ)`,dx:0,dy:24},{x:2,y:0,label:m`B\ (60^\circ)`,dx:0,dy:24},{x:1.5,y:Math.sqrt(3)/2,label:'C',dy:-23}]} edges={[{a:0,b:1,label:'2',color:ochre,dy:40},{a:1,b:2,label:'1'},{a:0,b:2,label:m`\sqrt3`,color:teal}]} right={[[0,2,1]]} note={stage===0?m`$30^\circ$ の隣は $AC$。$\cos30^\circ=\frac{AC}{AB}$。`:m`$60^\circ$ の向かいも同じ $AC$。$\sin60^\circ=\frac{AC}{AB}=\cos30^\circ$。`}/>;
 return null;
}
