"use client";
import Math1TrigDiagram,{coordinateFigure,type TrigCoordinateKind,Math1TrigPlane,Math1TrigSpaceDiagram,type Math1TrigPlaneProps} from "./Math1TrigDiagram";
type Point={x:number;y:number;label:string;color?:string;labelOffset?:[number,number]};
type Edge={from:number;to:number;label?:string;dashed?:boolean;color?:string;labelOffset?:[number,number]};
export type TrigFigure={title:string;description:string;points:Point[];edges:Edge[];angles?:Math1TrigPlaneProps["angles"];angle?:Math1TrigPlaneProps["angle"];right?:[number,number,number][];circle?:{x:number;y:number;r:number}};
const m=String.raw;
const teal="#176c82",ochre="#936114";
type TriangleSide="BC"|"AC"|"AB";
const tri=(title:string,description:string,b:number,c:number,A:number,labels:[string,string,string],sides:[string,string,string],right?:[number,number,number][]):TrigFigure=>{
 const top={x:b*Math.cos(A*Math.PI/180),y:b*Math.sin(A*Math.PI/180)};
 const named=(x:number,y:number,label:string,dx:number):Point=>({
  x,y,label,labelOffset:[label.length>1?0:dx,43],
 });
 return {
  title,description,points:[named(0,0,labels[0],-30),named(c,0,labels[1],30),{...top,label:labels[2],labelOffset:[0,-42]}],
  edges:[
   {from:1,to:2,label:sides[0],labelOffset:[36,-22]},
   {from:2,to:0,label:sides[1],labelOffset:[-38,top.x<0?12:-19]},
   {from:0,to:1,label:sides[2],labelOffset:[0,40]},
  ],right,
 };
};
// A length appears in different roles from one example to the next. Pick
// edges by their endpoints, including when the source lists them backwards.
function emphasize(f:TrigFigure,first:TriangleSide,second?:TriangleSide){
 for(const edge of f.edges){
  const key=[edge.from,edge.to].sort().map(n=>"ABC"[n]).join("");
  edge.color=key===first?teal:key===second?ochre:undefined;
 }
}
const ratioTriangle=tri("着目する角から辺を読む",m`$\angle C=90^\circ$。$\angle A$ の向かいは $BC$、斜辺は $AB$、残る隣の辺は $AC$ です。`,4,5,Math.acos(4/5)*180/Math.PI,["A","B","C"],["3","4","5"],[[0,2,1]]);
// All lengths are Euclidean in the plane. Perspective drawings are explicitly identified.
export const mathOneTrigFigures:Record<string,(TrigFigure|undefined)[]>={
 "m1-right-triangle":[ratioTriangle,{...ratioTriangle,title:"斜辺と残る辺",description:m`$AB=5,BC=3$。$AC^2=AB^2-BC^2$ と、斜辺の二乗から引きます。`}],
 "m1-trig-meaning":[ratioTriangle,{...ratioTriangle,title:"相似で長さが変わっても比は同じ",description:m`この三角形を全体に $2$ 倍しても、$\sin A=\frac{BC}{AB}=\frac35$。向かいと斜辺の両方が同じ倍率で伸びます。`}],
 "m1-special-angles":[
  tri("正三角形の半分",m`$\angle A=30^\circ$。$\tan A=\frac1{\sqrt3}$。斜辺の長さ $2$ は正接には使いません。`,Math.sqrt(3),2,30,[m`A\ (30^\circ)`,"B","C"],["1",m`\sqrt3`,"2"],[[0,2,1]]),
  tri("直角二等辺三角形",m`$\angle A=45^\circ$。$\sin A=\frac2{2\sqrt2}=\frac{\sqrt2}{2}$。`,2,2*Math.sqrt(2),45,[m`A\ (45^\circ)`,"B","C"],["2","2",m`2\sqrt2`],[[0,2,1]]),
 ],
 "m1-trig-sides-angles":[
  tri("未知の斜辺は分母",m`$\sin30^\circ=\frac4x$ から $x=8$。`,4*Math.sqrt(3),8,30,[m`A\ (30^\circ)`,"B","C"],["4",m`4\sqrt3`,"x"],[[0,2,1]]),
  tri("隣と斜辺の比から角へ",m`$\theta=\angle A$。$\cos\theta=\frac12$ となる鋭角は $60^\circ$ です。`,1,2,60,["A","B","C"],[m`\sqrt3`,"1","2"],[[0,2,1]]),
 ],
 "m1-sine-law":[
  tri("辺は向かいの角と組にする",m`$a=BC$ は $A$ の向かい、$b=CA$ は $B$ の向かい、$c=AB$ は $C$ の向かいです。`,4,5,60,["A","B","C"],["a","b","c"]),
  tri("既知の組から別の辺へ",m`$a=2,A=30^\circ$ と $B=90^\circ$。$\frac b{\sin90^\circ}=\frac2{\sin30^\circ}$。`,4,2*Math.sqrt(3),30,[m`A\ (30^\circ)`,"B","C"],["2","b",m`2\sqrt3`],[[0,1,2]]),
 ],
 "m1-sine-circumcircle":[
  {title:"弦とその対角、外接円の半径",description:m`$BC=6$、$\angle BAC=30^\circ$。$\frac6{\sin30^\circ}=12=2R$ なので半径は $6$ です。`,points:[{x:0,y:6,label:m`A\ (30^\circ)`},{x:-3,y:-3*Math.sqrt(3),label:"B"},{x:3,y:-3*Math.sqrt(3),label:"C"},{x:0,y:0,label:"O",labelOffset:[0,33]}],edges:[{from:0,to:1},{from:0,to:2},{from:1,to:2,label:"6",color:teal},{from:3,to:0,label:"R",dashed:true,labelOffset:[-21,78]}],circle:{x:0,y:0,r:6}},
  {title:"半径から弦の長さへ",description:m`$R=3,\ A=60^\circ$ なら $BC=2\cdot3\sin60^\circ=3\sqrt3$。`,points:[{x:0,y:3,label:m`A\ (60^\circ)`},{x:-1.5*Math.sqrt(3),y:-1.5,label:"B"},{x:1.5*Math.sqrt(3),y:-1.5,label:"C"},{x:0,y:0,label:"O",labelOffset:[-42,0]}],edges:[{from:0,to:1},{from:0,to:2},{from:1,to:2,label:"a",color:teal},{from:3,to:0,label:"3",dashed:true,labelOffset:[26,20]}],circle:{x:0,y:0,r:3}},
 ],
 "m1-cosine-law-side":[
  tri("二辺にはさまれる角",m`$b=3,c=4$ の間の角は $A=60^\circ$。求める辺 $a$ はその向かいです。`,3,4,60,[m`A\ (60^\circ)`,"B","C"],["a","3","4"]),
  tri("鈍角でも同じ対応",m`$b=c=2,\ A=120^\circ$。$\cos120^\circ<0$ なので $a^2=4+4-8\left(-\frac12\right)=12$。`,2,2,120,[m`A\ (120^\circ)`,"B","C"],["a","2","2"]),
 ],
 "m1-cosine-law-angle":[
  tri("三辺から向かいの角へ",m`$a=4,b=c=3$。$A$ の余弦は $\frac{9+9-16}{18}=\frac19>0$ です。`,3,3,Math.acos(1/9)*180/Math.PI,["A","B","C"],["4","3","3"]),
  tri("負の余弦が表す鈍角",m`$a=\sqrt3,b=c=1$。$\cos A=-\frac12$ なので $A=120^\circ$。`,1,1,120,["A","B","C"],[m`\sqrt3`,"1","1"]),
 ],
 "m1-triangle-choice":[
  tri("既知の辺と対角を見つける",m`$A=30^\circ,B=60^\circ,a=2$。$a,A$ の組があるので正弦定理を使えます。`,2*Math.sqrt(3),4,30,[m`A\ (30^\circ)`,m`B\ (60^\circ)`,"C"],["2","b","4"]),
  {title:"同じ条件から二つの三角形",description:m`遠い $B_1$ では $45^\circ$、近い $B_2$ では $135^\circ$。どちらも $BC=1$ です。`,points:[{x:0,y:0,label:m`A\ (30^\circ)`,labelOffset:[-8,44]},{x:Math.sqrt(1.5),y:Math.sqrt(.5),label:"C"},{x:Math.sqrt(1.5)+Math.sqrt(.5),y:0,label:"B_1",labelOffset:[8,44]},{x:Math.sqrt(1.5)-Math.sqrt(.5),y:0,label:"B_2",labelOffset:[0,44]}],edges:[{from:0,to:1,label:m`\sqrt2`},{from:0,to:2},{from:1,to:2,label:"1",color:teal},{from:1,to:3,label:"1",dashed:true,color:teal}]},
 ],
 "m1-triangle-area":[
  tri("高さは辺と正弦の積",m`$AB=3,AC=4,A=60^\circ$。$C$ から直線 $AB$ への高さは $4\sin60^\circ$。`,4,3,60,[m`A\ (60^\circ)`,"B","C"],["","4","3"]),
  {title:"高さの足が延長上に出る場合",description:m`$AB=6,AC=4,A=150^\circ$。$H$ は直線 $AB$ 上にあり、$CH=4\sin150^\circ=2$ です。`,points:[{x:0,y:0,label:m`A\ (150^\circ)`,labelOffset:[0,44]},{x:6,y:0,label:"B"},{x:-2*Math.sqrt(3),y:2,label:"C"},{x:-2*Math.sqrt(3),y:0,label:"H"}],edges:[{from:0,to:1,label:"6",labelOffset:[0,40]},{from:0,to:2,label:"4",labelOffset:[-38,14]},{from:1,to:2},{from:0,to:3,dashed:true},{from:3,to:2,label:"h",color:teal}],right:[[0,3,2]]},
 ],
 "m1-measurement":[
  {title:"目の水平線から上の高さ",description:m`塔の高さは $QT$ に $FQ$ を足した長さです。`,angle:{a:1,vertex:0,b:2,tex:m`45^\circ`},points:[{x:0,y:1.5,label:"P",labelOffset:[-32,-6]},{x:10,y:1.5,label:"Q",labelOffset:[26,-8]},{x:10,y:11.5,label:"T"},{x:0,y:0,label:"E",labelOffset:[-24,25]},{x:10,y:0,label:"F",labelOffset:[25,26]}],edges:[{from:0,to:1,label:"10",labelOffset:[52,-31],dashed:true},{from:0,to:2},{from:1,to:2,label:"h",color:teal},{from:0,to:3,label:"1.5",labelOffset:[-65,8]},{from:3,to:4},{from:4,to:1}],right:[[0,1,2]]},
  tri("基線の対角を先に求める",m`$AB=8\,\mathrm{m},A=B=45^\circ$。既知の辺 $AB$ の対角は $C=90^\circ$ です。`,4*Math.sqrt(2),8,45,[m`A\ (45^\circ)`,m`B\ (45^\circ)`,"C"],["","AC","8"],[[0,2,1]]),
  {title:"同じ底辺の二つの三角形",description:m`凸四角形を対角線 $AC=8$ で分けます。垂直距離 $3,4$ をそれぞれ高さにして、二つの面積を足します。`,points:[{x:0,y:0,label:"A"},{x:3,y:3,label:"B"},{x:8,y:0,label:"C"},{x:4,y:-4,label:"D"},{x:3,y:0,label:"H",labelOffset:[-9,35]},{x:4,y:0,label:"K",labelOffset:[21,-36]}],edges:[{from:0,to:1},{from:1,to:2},{from:2,to:3},{from:3,to:0},{from:0,to:2,label:"8",color:teal,labelOffset:[70,30]},{from:1,to:4,label:"3",dashed:true,labelOffset:[-28,11]},{from:3,to:5,label:"4",dashed:true,labelOffset:[28,0]}],right:[[0,4,1],[2,5,3]]},
 ],
 "m1-space-triangles":[
  {title:"直方体から三角形を取り出す",description:m`これは立体の見取図で、画面上の角度や縮尺は実際と異なります。$AB=3,BC=4,CG=12$。底面の $AC$ を求めたら、三角形 $ACG$ を別の平面図として考えます。$CG$ は底面に垂直です。`,points:[{x:0,y:0,label:"A"},{x:4,y:0,label:"B"},{x:6,y:1.5,label:"C"},{x:2,y:1.5,label:"D"},{x:0,y:5,label:"E"},{x:4,y:5,label:"F"},{x:6,y:6.5,label:"G"},{x:2,y:6.5,label:"H"}],edges:[{from:0,to:1,label:"3",labelOffset:[0,24]},{from:1,to:2,label:"4",labelOffset:[28,14]},{from:2,to:3,dashed:true},{from:3,to:0,dashed:true},{from:0,to:4},{from:1,to:5},{from:2,to:6,label:"12",color:teal},{from:3,to:7,dashed:true},{from:4,to:5},{from:5,to:6},{from:6,to:7},{from:7,to:4},{from:0,to:2,dashed:true,color:teal},{from:0,to:6,color:teal}]},
  tri("側面の高さを含む断面",m`一辺 $6$、高さ $4$ の四角錐から三角形 $VOM$ を取り出しました。$OM=3$ なので $VM=5$。側辺 $VA$ なら $OM$ でなく $OA=3\sqrt2$ を使います。`,4,5,Math.acos(4/5)*180/Math.PI,["V","M","O"],["3","4","VM"],[[0,2,1]]),
 ],
};
// Both the explanation and the worked example use the same actual axes,
// coordinates, angle markers and projections. Only the reveal stage changes.
type CoordinateView=[kind:TrigCoordinateKind,initial:number,complete:number];
export const mathOneTrigCoordinateFigures:Record<string,(CoordinateView|undefined)[]>={
 "m1-trig-coordinates":[["example-point",0,0],["peak",0,0]],
 "m1-trig-relations":[["sign",0,1],undefined,["reflection",0,1]],
 "m1-equal-sines":[["equal",0,1],["equal",4,2]],
};
const startingNotes:Record<string,string[]>={
 "m1-right-triangle":[m`直角は $C$。まずその向かいの辺を探します。`,m`$AB=5,BC=3$。求める長さは $AC=x$ です。`],
 "m1-trig-meaning":[m`$A$ を基準に、向かい・隣・斜辺を読みます。`,m`左の三辺をすべて $2$ 倍したものが右です。`],
 "m1-special-angles":[m`$30^\circ$ の向かいと、斜辺でない隣の辺を使います。`,m`$45^\circ$ の向かいと斜辺を使います。`],
 "m1-trig-sides-angles":[m`$\theta=\angle A$。向かいは $BC=4$、斜辺は $AB=x$ です。`,m`$\theta=\angle A$。余弦が $\frac12$ なので、$AC:AB=1:2$ とします。`],
 "m1-sine-law":[m`$a$ と $A$、$b$ と $B$ が向かい合う組です。`,m`$a=2,A=30^\circ,B=90^\circ$。求める辺は $b$ です。`],
 "m1-sine-circumcircle":[m`$BC=6$、$\angle BAC=30^\circ$。求めるのは半径 $R$ です。`,m`半径は $3$、$\angle BAC=60^\circ$。求めるのは弦 $BC=a$ です。`],
 "m1-cosine-law-side":[m`$3,4$ の二辺にはさまれる角が $60^\circ$ です。`,m`$2,2$ の二辺にはさまれる角が $120^\circ$ です。`],
 "m1-cosine-law-angle":[m`$A$ の向かいが $4$、$A$ をはさむ二辺が $3,3$ です。`,m`$A$ の向かいが $\sqrt3$、$A$ をはさむ二辺が $1,1$ です。`],
 "m1-triangle-choice":[m`$a=2$ と対角 $A=30^\circ$ の組を、$b$ と $B=60^\circ$ へ結びます。`,m`$CB_1=CB_2=1$。どちらも辺の条件を満たします。`],
 "m1-triangle-area":[m`底辺 $AB$ に垂直な $CH$ が高さ $h$ です。`,m`$AB=6,AC=4,A=150^\circ$。高さは辺の延長上へ下ろした $CH=h$ です。`],
 "m1-measurement":[m`目の水平線より上が $QT=h$、下が $FQ=1.5$ です（単位は $\mathrm{m}$）。`,m`$AB=8\,\mathrm{m},A=B=45^\circ$。求める長さは $AC$ です。`,m`対角線 $AC=8$ に対する二つの高さは $3,4$ です。`],
};
/** Pure stage selection: keep given geometry, then reveal only the derived labels. */
export function mathOneTrigFigureAt(slug:string,index:number,step?:number,complete?:boolean):TrigFigure|undefined{
 const source=mathOneTrigFigures[slug]?.[index];if(!source)return;
 const f:TrigFigure={...source,points:source.points.map(p=>({...p})),edges:source.edges.map(e=>({...e}))};
 const full=complete??step===undefined;
 if(!full)f.description=startingNotes[slug]?.[index]??f.description;
 if(slug==='m1-right-triangle'){
  if(index===0){f.edges.forEach(e=>{e.label=undefined;});f.description=full?m`直角 $C$ の向かいが斜辺です。$A$ の向かいは $BC$、残る隣は $AC$ です。`:startingNotes[slug][index];}
  else f.edges[1].label=full?'4':'x';
 }
 if(slug==='m1-trig-sides-angles'){
  f.edges[index===0?1:0].label=undefined;
  emphasize(f,index===0?"BC":"AC","AB");
  f.angle={vertex:0,a:1,b:2,radius:22,color:teal,
   ...(index===1?{tex:full?m`60^\circ`:m`\theta`,distance:48}:{})};
 }
 if(slug==='m1-right-triangle'){
  emphasize(f,index===0?"BC":"AC","AB");
  if(index===0)f.angle={vertex:0,a:1,b:2,radius:22,color:teal};
 }
 if(slug==='m1-trig-meaning')f.angle={vertex:0,a:1,b:2,radius:22,color:teal};
 if(slug==='m1-special-angles'){
  emphasize(f,"BC",index===0?"AC":"AB");
  f.angle={vertex:0,a:1,b:2,radius:22,color:teal};
 }
 if(slug==='m1-cosine-law-angle'||slug==='m1-cosine-law-side'){
  emphasize(f,"BC");
  f.angle={vertex:0,a:1,b:2,radius:22,color:teal};
 }
 if(slug==='m1-sine-law'||(slug==='m1-triangle-choice'&&index===0)){
  emphasize(f,"BC","AC");
  f.angles=[{vertex:0,a:1,b:2,radius:23,color:teal}];
  if(!f.right?.some(([,j])=>j===1))f.angles.push({vertex:1,a:0,b:2,radius:19,color:ochre});
 }
 if(slug==='m1-triangle-choice'&&index===1){
  f.angles=[{vertex:2,a:0,b:1,radius:23,color:teal},{vertex:3,a:0,b:1,radius:19,color:ochre}];
  f.points[2].color=teal;f.points[3].color=ochre;
  f.edges[3].color=ochre;f.edges[3].labelOffset=[29,25];
 }
 if(slug==='m1-triangle-area')f.angle={vertex:0,a:1,b:2,radius:21,color:ochre};
 if(slug==='m1-measurement'&&index===1)emphasize(f,"AC","AB");
 if(slug==='m1-sine-law'&&index===1)f.edges[2].label=undefined;
 if(slug==='m1-triangle-choice'&&index===0)f.edges[2].label=undefined;
 if(slug==='m1-special-angles'&&index===0)f.description=full?m`$\tan30^\circ=\frac{\text{向かい}}{\text{隣}}=\frac1{\sqrt3}$。`:startingNotes[slug][index];
 if(slug==='m1-triangle-area'&&index===0){
  const C=f.points[2];f.points.push({x:C.x,y:0,label:'H',labelOffset:[0,22]});f.edges.push({from:3,to:2,label:'h',color:teal,labelOffset:[25,0]});f.right=[[1,3,2]];
 }
 if(slug==='m1-measurement'&&index===1&&!full)f.points[2].label='C';
 return f;
}
export default function MathOneTrigDiagrams({slug,index,step,complete}:{slug:string;index:number;step?:number;complete?:boolean}){
 if(slug==='m1-trigonometry-check'){slug=index===0?'m1-triangle-choice':'m1-space-triangles';index=0;}
 const full=complete??step===undefined;
 if(slug==='m1-space-triangles')return index===0?<Math1TrigSpaceDiagram stage={full?2:(step??0)} height={12}/>:<Math1TrigDiagram kind="m1-trig-pyramid" stage={full?2:(step??0)} reduce/>;
 if(slug==='m1-trig-meaning'&&index===1)return <Math1TrigDiagram kind="m1-trig-similarity" stage={0} reduce/>;
 if(slug==='m1-trig-relations'&&index===1)return <Math1TrigDiagram kind="m1-trig-complement" stage={full?1:0} reduce/>;
 const view=mathOneTrigCoordinateFigures[slug]?.[index];
 if(view)return <Math1TrigPlane {...coordinateFigure(view[0],view[full?2:1])}/>;
 const f=mathOneTrigFigureAt(slug,index,step,complete);if(!f)return null;
 const props:Math1TrigPlaneProps={title:f.title,points:f.points.map(p=>({...p,dx:p.labelOffset?.[0]===undefined?undefined:p.labelOffset[0]/2,dy:p.labelOffset?.[1]===undefined?undefined:p.labelOffset[1]/2})),edges:f.edges.map(e=>({a:e.from,b:e.to,label:e.label,dash:e.dashed,color:e.color,dx:e.labelOffset?.[0]===undefined?undefined:e.labelOffset[0]/2,dy:e.labelOffset?.[1]===undefined?undefined:e.labelOffset[1]/2})),angle:f.angle,angles:f.angles,right:f.right,circle:f.circle};
 // The prompt and worked steps are already on screen. Keep a caption
 // when it names a new construction or connects the problem's notation.
 const bridge=!full&&(
  (slug==="m1-sine-law"&&index===0)||slug==="m1-trig-sides-angles"||
  slug==="m1-triangle-area"||(slug==="m1-measurement"&&index===0)||
  (slug==="m1-triangle-choice"&&index===1));
 return <Math1TrigPlane {...props} note={f.description} noteForReader={!bridge}/>;
}
