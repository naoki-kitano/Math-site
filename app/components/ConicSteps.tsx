"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,between,ink,teal,gold,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {circleCutModel,ellipseModel,hyperbolaModel,rootLineModel,stretchModel,type RestoreTask,type CircleCutTask,type RootTask,moveModel,parabolaModel,type MoveTask,type EllipseTask,type HyperbolaTask,type ParabolaTask,type ConicTask} from "../content/conic-constructions";
export type {ConicTask};

const guide="#7892ac",o:Point=[178,108];
const map=(scale:number)=>([x,y]:Point):Point=>[o[0]+scale*x,o[1]-scale*y];
function Axes({cx=178,cy=108,origin=[cx-19,cy+20],xName="x",opacity=1}:{cx?:number;cy?:number;origin?:Point;xName?:string;opacity?:number}){
  return <>
    <path d={`M16 ${cy}H312M${cx} ${Math.min(230,cy*2-14)}V30`} stroke={guide} strokeWidth="1.5" fill="none"/>
    <g opacity={opacity}><Label x={333} y={cy} tex={xName} color={ink}/></g>
    <Label x={cx} y={14} tex="y" color={ink}/>
    <Label x={origin[0]} y={origin[1]} tex="O" color={ink}/>
  </>;
}
function Parabola({task,t}:{task:ParabolaTask;t:number}){
  const {focus,foot,directrix,axis,at}=parabolaModel(task);
  // Keep a common scale on both axes, with 45 pixels from O to F.
  const scale=45/Math.abs(task.p),xy=map(scale),vertical=task.vertical;
  const extent=(vertical?125:94)/scale;
  const f=xy(focus),h=xy(foot),a=phase(t,.05,.43),b=phase(t,.43,.77);
  const points=Array.from({length:81},(_,i)=>xy(at((i/40-1)*extent)));
  const p=between(o,f,a),q=between(o,h,a);
  const half=b*(vertical?135:92)/scale;
  const start=xy(axis(-task.p,-half)),end=xy(axis(-task.p,half));
  const corner=10/scale,toward=corner*Math.sign(task.p);
  return <svg viewBox="0 0 356 220" role="img" data-time={t}
    aria-label={`頂点 O から軸に沿って同じ距離だけ反対方向に進むと、焦点 F（${focus}）と点 H（${foot}）。H で軸に垂直な直線 ${directrix} が準線です。`}>
    <Axes/>
    <polyline data-parabola="" points={points.join(" ")} stroke={ink} strokeWidth="2.6" fill="none"/>
    <line x1={o[0]} y1={o[1]} x2={p[0]} y2={p[1]} stroke={teal} strokeWidth="3"/>
    <line x1={o[0]} y1={o[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="3"/>
    <line data-directrix="" x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} stroke={gold} strokeWidth="2.6"/>
    <g opacity={phase(t,.43,.51)}>
      {[-1,1].map(k=>{
        const a=xy(axis(k*task.p/2,5/scale)),b=xy(axis(k*task.p/2,-5/scale));
        return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ink} strokeWidth="2"/>;
      })}
      <Label x={f[0]+(vertical?21:0)} y={f[1]-(vertical?0:21)} tex="F" color={teal}/>
      <Label x={h[0]+(vertical?21:-20)} y={h[1]-20} tex="H" color={gold}/>
    </g>
    <g opacity={phase(t,.77,.9)}>
      <path d={`M${xy(axis(-task.p+toward,0))}L${xy(axis(-task.p+toward,corner))}L${xy(axis(-task.p,corner))}`} fill="none" stroke={ink} strokeWidth="1.6"/>
      <Label x={70} y={vertical?42:56} tex={directrix} color={gold} width={96}/>
    </g>
    <circle data-focus="" cx={p[0]} cy={p[1]} r="5" fill={teal}/>
    <circle data-foot="" cx={q[0]} cy={q[1]} r="4.5" fill={gold}/>
    <circle cx={o[0]} cy={o[1]} r="3.5" fill={ink}/>
  </svg>;
}

function Ellipse({task,t}:{task:EllipseTask;t:number}){
  const {a,b,vertical}=task,{rx,ry,c,axis}=ellipseModel(task);
  const u=vertical?17:21,cy=122;
  const at=(s:number,r:number):Point=>{const [x,y]=axis(s,r);return [178+u*x,cy-u*y];};
  const p=at(0,b),angle=phase(t,.08,.64)*Math.acos(b/a);
  const f=at(c,0),end=phase(t,.65,.75),triangle=phase(t,.75,.91);
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={`短軸の端 P を中心に、長さ ${a} の線分を左右に振ります。長軸との交点が二つの焦点です。直角三角形の斜辺が ${a}、短い方の半径が ${b}、中心と焦点の距離が ${c} です。`}>
    <Axes cy={cy}/>
    <ellipse cx="178" cy={cy} rx={u*rx} ry={u*ry} stroke={ink} fill="none" strokeWidth="2.5"/>
    <path opacity={triangle} d={`M178 ${cy}L${p}L${f}Z`} stroke={teal} strokeWidth="2.2" fill="#e1f2ee"/>
    <path opacity={triangle} d="M178 111h11v11" stroke={ink} strokeWidth="1.6" fill="none"/>
    {[-1,1].map(sign=>{
      const q=at(sign*a*Math.sin(angle),b-a*Math.cos(angle));
      const sweep=Number(vertical===(sign===1));
      return <g key={sign}>
        <path opacity={1-triangle} d={`M${at(0,b-a)}A${a*u} ${a*u} 0 0 ${sweep} ${q}`}
          fill="none" stroke={gold} strokeWidth="2.2" strokeDasharray="4 3"/>
        <line opacity={sign===1?1:1-triangle} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="3"/>
        <circle data-focal-sweep={sign} cx={q[0]} cy={q[1]} r="4.6" fill={gold}/>
        <g opacity={end}>
          <Label tex={sign>0?"F_2":"F_1"} x={vertical?153:178+71*sign} y={vertical?cy-55*sign:cy+22} color={gold}/>
        </g>
      </g>;
    })}
    <circle cx={p[0]} cy={p[1]} r="4.5" fill={ink}/>
    <Label tex="P" x={vertical?269:147} y={vertical?104:22} color={ink}/>
    <g opacity={triangle}>
      <Label tex={String(a)} x={vertical?226:225} y={vertical?78:68} color={gold}/>
      <Label tex={String(b)} x={vertical?214:157} y={vertical?142:82} color={teal}/>
      <Label tex={String(c)} x={vertical?157:210} y={vertical?99:142} color={teal}/>
    </g>
  </svg>;
}

function Hyperbola({task,t}:{task:HyperbolaTask;t:number}){
  const {vertical,a,b}=task,{axis,at,c,run,rise}=hyperbolaModel(task);
  const focus=task.view==="focus",u=16.5,cy=122;
  const xy=([x,y]:Point):Point=>[178+u*x,cy-u*y];
  const corner=xy([run,rise]),left=xy([-run,rise]);
  const edge=focus?1:1+phase(t,.24,.86)*(102/(rise*u)-1);
  const k=phase(t,.18,.77),angle=Math.atan2(b,a)*(1-k);
  const arm=xy(axis(c*Math.cos(angle),c*Math.sin(angle)));
  const label=phase(t,.78,.9);
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={focus
      ?`原点から長方形の角までの長さは ${c}。線分を回し、${vertical?"縦":"横"}軸上の両側に焦点を取ります。`
      :`原点から右に ${run}、上下に ${rise} の角を通る直線を延ばすと、双曲線の二本の漸近線になります。`}>
    <Axes cy={cy} origin={focus?[159,cy+20]:vertical?[161,cy+37]:[141,cy+18]}/>
    <rect x={left[0]} y={left[1]} width={2*run*u} height={2*rise*u}
      fill="none" stroke={guide} strokeWidth="1.8"/>
    {[-1,1].map(sign=>{
      const points=Array.from({length:97},(_,j)=>xy(at(sign,(j/48-1)*(vertical?6.9:6.15))));
      return <polyline key={sign} data-branch={sign} points={points.join(" ")} fill="none" stroke={ink} strokeWidth="2.6"/>;
    })}
    <path d={`M178 ${cy}H${corner[0]}V${corner[1]}Z`} fill="#e1f2ee" stroke={teal} strokeWidth="2.3"/>
    <path d={`M${corner[0]-10} ${cy}v-10h10`} fill="none" stroke={ink} strokeWidth="1.6"/>
    <Label x={focus?178+u*run/2:vertical?229:213} y={cy+17} tex={String(run)} color={teal}/>
    <g opacity={focus?label:1}>
      <Label x={corner[0]-16} y={cy-(vertical?20:25)} tex={String(rise)} color={teal}/>
    </g>
    {focus?<g>
      <path d={`M${corner}A${c*u} ${c*u} 0 0 ${vertical?0:1} ${arm}`} fill="none" stroke={gold} strokeWidth="1.7" strokeDasharray="4 3"/>
      <line data-arm="" x1={178} y1={cy} x2={arm[0]} y2={arm[1]} stroke={gold} strokeWidth="3"/>
      <circle cx={arm[0]} cy={arm[1]} r="4.5" fill={gold}/>
      <g opacity={label}>
        <Label x={vertical?158:246} y={vertical?52:104} tex={String(c)} color={gold}/>
        {[-1,1].map(sign=>{
          const f=xy(axis(c*sign,0));
          return <g key={sign}>
            {sign<0&&<line x1={178} y1={cy} x2={f[0]} y2={f[1]} stroke={gold} strokeWidth="2.5"/>}
            <circle data-hyperbola-focus={sign} cx={f[0]} cy={f[1]} r="4.5" fill={gold}/>
            <Label x={vertical?(sign>0?209:202):178+103*sign} y={vertical?cy-(sign>0?97:88)*sign:cy+18} tex={sign<0?"F_1":"F_2"} color={gold}/>
          </g>;
        })}
      </g>
    </g>:<g>
      {[-1,1].map(sign=>{
        const p=xy([-run*edge,-sign*rise*edge]),q=xy([run*edge,sign*rise*edge]);
        return <line key={sign} data-asymptote={sign} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={teal} strokeWidth="2.4" strokeDasharray="7 4"/>;
      })}
    </g>}
    <circle cx={178} cy={cy} r="3.5" fill={ink}/>
  </svg>;
}

function Move({task,t}:{task:MoveTask;t:number}){
  const {shift}=moveModel(task),parabola=task.mode==="move-parabola";
  const k=phase(t,.09,parabola ? .78 : .47),u=parabola?24:22;
  const xy=([x,y]:Point):Point=>[196+u*x,118-u*y];
  const o=xy([0,0]),center=xy(shift(0,0,k));
  const common=<>
    <Axes cx={196} cy={118} origin={[217,135]}/>
    <line x1={o[0]} y1={o[1]} x2={center[0]} y2={center[1]} stroke={guide} strokeDasharray="4 3" strokeWidth="2"/>
    <circle cx={o[0]} cy={o[1]} r="3" fill={ink}/>
    <circle data-moving-center="" cx={center[0]} cy={center[1]} r="4.5" fill={teal}/>
  </>;
  if(parabola){
    const {p,h}=task;
    const curve=(a:number)=>Array.from({length:85},(_,j)=>{
      const y=(j/42-1)*3.42;
      return xy(shift(y*y/(4*p),y,a));
    });
    const f=xy(shift(p,0,k)),line=xy(shift(-p,0,k))[0],labels=phase(t,.79,.91);
    return <svg viewBox="0 0 356 244" role="img" data-time={t}
      aria-label={`放物線と一緒に、頂点と焦点と準線を左へ ${-h}、上へ ${task.k} 動かします。頂点から焦点と準線までの距離はともに ${p} のままです。`}>
      <polyline points={curve(0).join(" ")} fill="none" stroke={guide} strokeDasharray="5 4" strokeWidth="1.7"/>
      <line data-line="" x1={line} y1={36} x2={line} y2={215} stroke={gold} strokeWidth="2.6"/>
      <line x1={line} y1={f[1]} x2={f[0]} y2={f[1]} stroke={gold} strokeWidth="2.4"/>
      <polyline data-shift="" points={curve(k).join(" ")} fill="none" stroke={teal} strokeWidth="2.7"/>
      {common}
      <circle data-focus="" cx={f[0]} cy={f[1]} r="4.5" fill={gold}/>
      <g opacity={labels}>
        <Label x={124} y={46} tex="V" color={teal}/>
        <Label x={242} y={76} tex="F" color={gold}/>
        <Label x={line} y={16} tex={`x=${h-p}`} width={104} color={gold}/>
        {[1,-1].map(s=><Label key={s} x={center[0]+s*u*p/2} y={f[1]-20} tex={String(p)} color={gold}/>)}
      </g>
    </svg>;
  }
  const {rx,ry}=task,p=xy([0,-ry]),q=xy(shift(0,-ry,k)),back=phase(t,.56,.87);
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={`楕円の中心を原点から左へ ${-task.h}、上へ ${task.k} 移します。移動後の点 Q は、右へ ${-task.h}、下へ ${task.k} 戻すと移動前の点 P に重なります。`}>
    <ellipse cx={o[0]} cy={o[1]} rx={u*rx} ry={u*ry} fill="none" stroke={guide} strokeDasharray="5 4" strokeWidth="2"/>
    <ellipse data-moving-ellipse="" cx={center[0]} cy={center[1]} rx={u*rx} ry={u*ry} fill="none" stroke={teal} strokeWidth="2.6"/>
    {common}
    <g opacity={phase(t,.48,.54)}>
      <Label x={132} y={76} tex="C" color={teal}/>
      <Label x={128} y={155} tex="Q" color={teal}/>
    </g>
    <Arrow a={q} b={between(q,p,back)} color={gold}/>
    <circle data-p="" cx={p[0]} cy={p[1]} r="4" fill={gold}/>
    <circle data-q="" cx={q[0]} cy={q[1]} r="4.5" fill={teal}/>
    <Label x={218} y={177} tex="P" color={gold}/>
  </svg>;
}

function CircleCut({task,t}:{task:CircleCutTask;t:number}){
  const {radius}=task,{height,at,square}=circleCutModel(task);
  const u=21,cx=136,cy=122,h=at(t),x=cx+u*h,y=height(h),r=u*radius;
  const signs=y===null?[]:y===0?[0]:[-1,1],show=phase(t,.79,.89);
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={square>0
      ?`縦の直線 x=${task.x} と半径 ${radius} の円の交点は、横軸の上下に一つずつです。`
      :`直線を右に動かすと、二つの交点が x=${radius} で一つに重なり、x=${task.x} では交点がありません。`}>
    <Axes cx={cx} cy={cy}/>
    <circle data-rim="" cx={cx} cy={cy} r={r} stroke={ink} strokeWidth="2.6" fill="none"/>
    <line x1={cx} y1={cy} x2={cx+r} y2={cy} stroke={teal} strokeWidth="3"/>
    <g opacity={square>0?show:1}><Label x={cx+r/2} y={cy+21} tex={String(radius)} color={teal}/></g>
    <line data-cut="" x1={x} y1={25} x2={x} y2={219} stroke={gold} strokeWidth="2.6"/>
    <g opacity={Number.isInteger(h)&&h>=3?1:0}>
      <Label x={x+50} y={24} tex={`x=${Math.round(h)}`} color={gold} width={80}/>
    </g>
    {signs.map(sign=>{
      const py=cy-sign*u*(y??0);
      return <g key={sign}>
        {square>0&&<g opacity={show}>
          <line x1={cx} y1={py} x2={x} y2={py} stroke={teal} strokeWidth="1.9" strokeDasharray="4 3"/>
          <Label x={cx+u*task.x+53} y={cy-sign*u*Math.sqrt(square)} tex={`${sign<0?"-":""}\\sqrt{${square}}`} color={teal} width={70}/>
        </g>}
        <circle data-hit="" cx={x} cy={py} fill={teal} r="5.2"/>
      </g>;
    })}
  </svg>;
}

function RootLine({task,t}:{task:RootTask;t:number}){
  // Slow down on approach so the instant of contact remains visible.
  const q=phase(t,.08,.85),k=1-(1-q)**2;
  if(task.mode==="right-tangent"){
    const {a,b}=task,cx=145,cy=122,u=36,h=1+(a-1)*k;
    const x=cx+u*h,y=b*Math.sqrt(1-(h/a)**2);
    return <svg viewBox="0 0 356 244" role="img" data-time={t}
      aria-label={`縦線と楕円との二つの交点が、右端の点（${a}，0）で重なります。`}>
      <Axes cx={cx} cy={cy}/>
      <ellipse data-oval="" cx={cx} cy={cy} rx={a*u} ry={b*u} fill="none" stroke={ink} strokeWidth="2.6"/>
      <line data-cut="" x1={x} y1={25} x2={x} y2={220} stroke={gold} strokeWidth="2.6"/>
      {(y===0?[0]:[1,-1]).map(s=><circle data-hit="" key={s} cx={x} cy={cy-s*y*u} r="5.2" fill={teal}/>)}
      <g opacity={phase(t,.85,.91)}>
        <Label x={x+46} y={46} tex={`x=${a}`} color={gold} width={80}/>
        <Label x={x+49} y={148} tex={`(${a},0)`} color={teal} width={80}/>
      </g>
      <Label x={cx-22} y={cy-u*b-12} tex={String(b)} color={ink}/>
      <Label x={cx-17} y={cy+u*b+17} tex={`-${b}`} color={ink}/>
    </svg>;
  }
  const [a,b]=task.point,{slope,second,yAt}=rootLineModel(task);
  const cx=88,cy=165,u=17,m=slope(k),xy=([x,y]:Point):Point=>[cx+u*x,cy-u*y];
  const p=xy(task.point),s=xy(second(m)),l=xy([-1.7,yAt(-1.7,m)]),r=xy([13.6,yAt(13.6,m)]);
  const curve=Array.from({length:85},(_,i)=>{
    const y=-3.45+i*10.87/84;
    return xy([y*y/4,y]);
  });
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={`定点（${a}，${b}）を通る直線を回します。もう一つの交点の高さが ${b} に近づき、k が ${slope(1)} のとき定点と重なります。`}>
    <Axes cx={cx} cy={cy} origin={[65,187]}/>
    <polyline data-curve="" points={curve.join(" ")} stroke={ink} strokeWidth="2.6" fill="none"/>
    <path d={`M${cx} ${p[1]}H${p[0]}V${cy}`} fill="none" stroke={teal} strokeWidth="1.8" strokeDasharray="4 3"/>
    <line x1={cx} y1={s[1]} x2={s[0]} y2={s[1]} stroke={gold} strokeWidth="1.8" strokeDasharray="4 3"/>
    <line data-turning="" x1={l[0]} y1={l[1]} x2={r[0]} y2={r[1]} stroke={gold} strokeWidth="2.7"/>
    <circle data-fixed="" cx={p[0]} cy={p[1]} r="5" fill={teal}/>
    <circle data-second="" cx={s[0]} cy={s[1]} r="8" fill="none" stroke={gold} strokeWidth="3"/>
    <Label x={p[0]} y={cy+20} tex={String(a)} color={teal}/>
    <Label x={cx-20} y={p[1]} tex={String(b)} color={teal}/>
    <g opacity={phase(s[1],99,111)}>
      <Label x={43} y={Math.max(98,s[1])} tex="4k-6" color={gold} width={86}/>
    </g>
    <g opacity={phase(t,.85,.93)}>
      <Label x={274} y={101} tex={`k=${slope(1)}`} color={gold} width={80}/>
    </g>
  </svg>;
}

function StretchTangent({task,t}:{task:RestoreTask;t:number}){
  const {restore}=task,k=phase(t,.1,.83);
  const {rx,ry,tangent}=stretchModel(task,k),cx=158,cy=121,o:Point=[cx,cy];
  const point=(z:number):Point=>{const [x,y]=tangent(z);return [cx+x,cy-y];};
  const p=point(0),arm=between(o,p,restore?1:phase(t,.06,.43));
  const width=restore?1:phase(t,.44,.82),a=point(-1.73*width),b=point(.60*width);
  const square=restore?1-phase(t,0,.085):phase(t,.73,.84);
  const names=restore?1-phase(t,.04,.1)+phase(t,.83,.93):1;
  const original=restore&&k>.5;
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label={restore
      ?"半径5の円と接線の横幅だけを3倍にします。接点は円の Q（4，3）から楕円の P（12，3）に戻ります。"
      :"半径5の円の中心 O と点 Q（4，3）を結び、Q で半径に垂直な接線を引きます。"}>
    <Axes cx={cx} cy={cy} xName={original?"x":"u"} opacity={names}/>
    <ellipse data-scaled-oval="" cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={ink} strokeWidth="2.6"/>
    <line data-radius="" x1={cx} y1={cy} x2={arm[0]} y2={arm[1]} stroke={teal} strokeWidth="2.8"/>
    <line data-tangent="" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={gold} strokeWidth="3"/>
    <path d={`M${p[0]-9.6} ${p[1]+7.2}l7.2 9.6 9.6-7.2`} opacity={square} fill="none" stroke={ink} strokeWidth="1.7"/>
    <circle data-contact="" cx={p[0]} cy={p[1]} r="5.2" fill={teal}/>
    <g opacity={names}>
      <Label x={cx+rx+17} y={cy+22} tex={original?"15":"5"} color={ink}/>
      <Label x={cx-23} y={cy+ry+16} tex="-5" color={ink}/>
      <Label x={p[0]+17} y={p[1]-24} tex={original?"P":"Q"} color={teal}/>
    </g>
  </svg>;
}

function Scene({task,reduced}:{task:ConicTask;reduced:boolean}){
  const t=useSweep(reduced,3450);
  if(task.mode==="ellipse")return <Ellipse t={t} task={task}/>;
  if(task.mode==="hyperbola")return <Hyperbola t={t} task={task}/>;
  if(task.mode==="move-parabola"||task.mode==="return-point")return <Move t={t} task={task}/>;
  if(task.mode==="circle-cut")return <CircleCut t={t} task={task}/>;
  if(task.mode==="root-line"||task.mode==="right-tangent")return <RootLine t={t} task={task}/>;
  if(task.mode==="stretch-tangent")return <StretchTangent t={t} task={task}/>;
  return <Parabola t={t} task={task}/>;
}
export default function ConicSteps({task}:{task:ConicTask}){
  return <MovingFigure className="conic-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
