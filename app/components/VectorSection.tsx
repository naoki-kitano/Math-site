"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,gold,teal,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SectionTask={mode:"inside"|"outside"|"midpoint"|"centroid"|"similar"|"rhombus"};

function Divide({outside,t}:{outside:boolean;t:number}){
  const left=42,right=318;
  const size=(right-left)/(outside?3:4),p=left+3*size,b=left+(outside?2:4)*size;
  const q=phase(t,.45,.85),show=phase(t,.76,.98);
  return <svg role="img" viewBox="0 0 360 175" data-time={t} aria-label={outside?
    "A はマイナス 1、B は 7。三つ分の PA のうち、一つ分の PB が重なる。AB は二つ分なので、P は 11。":
    "A はマイナス 1、B は 7。三つ分の AP と一つ分の PB をつなぐと AB。P は 5。"}>
    <path d="M18 116H342" stroke={ink} strokeWidth="1.7"/>
    {[0,1,2].map(i=>{
      const x=left+i*size,k=phase(t,.03+.11*i,.27+.11*i);
      return <g key={i}>
        <rect data-part={i} x={x} y="15" width={size*k} height="41" rx="4" fill="#dcefed" stroke={teal} strokeWidth="1.8"/>
        <g opacity={k}><Label x={x+size/2} y={36} tex={outside?"4":"2"} color={teal}/></g>
      </g>;
    })}
    <g opacity={q}>
      <rect data-part="3" x={outside?p-q*size:p} y={outside?61:15} width={q*size} height="41" rx="4" fill="#f9edd7" stroke={gold} strokeWidth="1.8"/>
      <Label x={(b+p)/2} y={outside?82:36} tex={outside?"4":"2"} color={gold}/>
    </g>
    <path d={`M${left} 57V116M${b} ${outside?103:57}V116`} stroke={ink} strokeDasharray="4 4" strokeWidth="1.6"/>
    <g opacity={show}>
      <path d={`M${p} ${outside?103:57}V116`} stroke={teal} strokeDasharray="4 4" strokeWidth="1.6"/>
      <circle cx={p} cy={116} r="5" fill={teal} data-section="p"/>
      <Label tex={outside?"P(11)":"P(5)"} x={p} y={144} width={84} color={teal}/>
    </g>
    <circle cx={left} cy="116" r="4" fill={ink}/>
    <circle cx={b} cy="116" r="4" fill={ink} data-section="b"/>
    <Label tex="A(-1)" x={left} y={144} width={84} color={ink}/>
    <Label tex="B(7)" x={b} y={144} width={76} color={ink}/>
  </svg>;
}

const plane=(x:number,y:number):Point=>[116+x*19,184-y*19];
const at=(u:Point,v:Point,t:number):Point=>[u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])];
function Median({centroid,t}:{centroid:boolean;t:number}){
  const a=plane(-2,2),b=plane(8,2),c=plane(0,8),o=plane(0,0),m=at(b,c,.5);
  const p=phase(t,.04,.62),q=phase(t,.64,.97);
  const marker=centroid?at(m,a,p/3):at(b,m,p),other=at(c,m,p);
  return <svg role="img" aria-label={centroid?"重みが A に一つ、中点 M に二つ。M から A へ三分の一進むと重心 G。":"辺 BC の両端から同じだけ進み、中点 M で出会う。原点 O から M へ位置ベクトルを引く。"} viewBox="0 0 360 211" data-time={t}>
    <path d="M22 184H342 M116 10V198" stroke="#9eafbe" strokeWidth="1.4"/>
    <Label tex="x" x={337} y={197} width={33} color={ink}/>
    <Label tex="y" x={135} y={14} width={32} color={ink}/>
    <Label tex="O" x={98} y={197} width={34} color={ink}/>
    <polygon points={`${a} ${b} ${c}`} fill="#e9f1f5" fillOpacity=".5" stroke={ink} strokeWidth="2"/>
    <Label tex="A" x={54} y={146} color={ink}/>
    <Label tex="B" x={291} y={145} color={ink}/>
    <Label tex="C" x={93} y={29} color={ink}/>
    {centroid?<g>
      <line x1={a[0]} y1={a[1]} x2={m[0]} y2={m[1]} stroke={gold} strokeWidth="2"/>
      <circle cx={m[0]} cy={m[1]} r="4" fill={gold}/>
      <path d="M112 119l8 16" stroke={gold} strokeWidth="2"/>
    </g>:<>
      <line x1={b[0]} y1={b[1]} x2={marker[0]} y2={marker[1]} stroke={teal} strokeWidth="4"/>
      <line x1={c[0]} y1={c[1]} x2={other[0]} y2={other[1]} stroke={teal} strokeWidth="4"/>
      <circle cx={other[0]} cy={other[1]} r="4" fill={teal} data-mate=""/>
    </>}
    <g opacity={centroid?1:q}>
      <Label tex={centroid?"M":"M(4,5)"} x={centroid?216:246} y={centroid?72:66} width={centroid?44:106} color={centroid?gold:teal}/>
    </g>
    <g opacity={q} data-position="">
      <Arrow a={o} b={at(o,marker,q)} color={teal}/>
      {centroid&&<Label tex="G" x={149} y={81} color={teal}/>}
    </g>
    <circle cx={marker[0]} cy={marker[1]} r="4.5" fill={teal} data-moving=""/>
  </svg>;
}

function Similar({t}:{t:number}){
  const a:Point=[110,25],b:Point=[36,167],c:Point=[315,167];
  const ratio=2/3*phase(t,.06,.79),q=phase(t,.8,.96);
  const m=at(a,b,ratio),n=at(a,c,ratio);
  return <svg role="img" viewBox="0 0 360 209" data-time={t} aria-label="A から B と C に向かって、それぞれ三分の二進む。二点を結ぶ矢印は BC と同じ向きで、長さは 9 の三分の二の 6。">
    <path d="M36 167L110 25L315 167" fill="none" stroke={ink} strokeWidth="2"/>
    <Arrow a={b} b={c} color={gold}/>
    <Label tex="A" x={79} y={17} color={ink}/>
    <Label tex="B" x={27} y={188} color={ink}/>
    <Label tex="C" x={323} y={188} color={ink}/>
    <Label tex="9" x={175} y={190} color={gold}/>
    <g data-scaled=""><Arrow a={m} b={n} color={teal}/></g>
    <circle data-mid="m" cx={m[0]} cy={m[1]} r="3.7" fill={teal}/>
    <circle data-mid="n" cx={n[0]} cy={n[1]} r="3.7" fill={teal}/>
    <g opacity={q}>
      <Label tex="M" x={36} y={111} color={teal}/>
      <Label tex="N" x={272} y={111} color={teal}/>
      <Label tex="6" x={154} y={100} color={teal}/>
    </g>
  </svg>;
}

function Rhombus({t}:{t:number}){
  const k=.55+.45*phase(t,.12,.82);
  const o:Point=[46,165],a:Point=[201,165],c:Point=[46+93*k,165-124*k],b:Point=[c[0]+155,c[1]];
  return <svg role="img" viewBox="0 0 360 207" data-time={t} aria-label="隣り合う二辺 OA と OC。OC を OA と同じ長さまで伸ばすと、対角線 OB と AC が直角に交わる。">
    <polygon data-shape="" points={`${o} ${a} ${b} ${c}`} stroke={ink} strokeWidth="2" fill="#eff7f6"/>
    <g data-sum=""><Arrow a={o} b={b} color={teal}/></g>
    <g data-difference=""><Arrow a={a} b={c} color={gold}/></g>
    <Label tex="O" x={25} y={169} color={ink}/>
    <Label tex="A" x={222} y={166} color={ink}/>
    <Label tex="C" x={c[0]-12} y={c[1]-19} color={ink}/>
    <Label tex="B" x={b[0]+18} y={b[1]-5} color={ink}/>
    <Label tex={"\\vec a"} x={123} y={189} color={ink}/>
    <Label tex={"\\vec b"} x={(o[0]+c[0])/2-27} y={(o[1]+c[1])/2-10} color={ink}/>
    {k===1&&<g data-square="" opacity={phase(t,.82,.96)}>
      <path d="M123.5 158V172M86.9 98.8l11.2 8.4" fill="none" stroke={ink} strokeWidth="2.6"/>
      <path d="M182 97l-6 -12l-12 6" fill="none" stroke={ink} strokeWidth="2.2"/>
    </g>}
  </svg>;
}

function Scene({mode,reduced}:{mode:SectionTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,2900);
  if(mode==="similar")return <Similar t={t}/>;
  if(mode==="rhombus")return <Rhombus t={t}/>;
  return mode==="inside"||mode==="outside"?<Divide t={t} outside={mode==="outside"}/>:<Median t={t} centroid={mode==="centroid"}/>;
}
export default function VectorSection({task}:{task:SectionTask}){
  return <MovingFigure className="vector-section">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
