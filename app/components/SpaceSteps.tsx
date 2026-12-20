"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {Arrow,ink,gold,teal,between,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type SpaceTask={mode:"project"|"distance"|"difference"|"dot"|"angle"|"divide"|"median"|"line"|"plane"|"member"|"normal"|"sphere"};

function Projection({t}:{t:number}){
  // Parallel projection. Vary y alone so that the foot lies in the xz plane.
  const at=(y:number):Point=>[111+37*2-23*y,175-15*y-33*3];
  const p=at(-4),h=at(0),q=at(-4*(1-phase(t,.1,.78)));
  return <svg viewBox="0 0 360 208" data-time={t} role="img" aria-label="P から y 軸に平行に 4 進み、xz 平面上の H に着く。x は 2、z は 3 のまま。">
    <path d="M111 175H261V39H111Z" fill="#e1f2ee"/>
    <path d="M111 29V175H296 M111 175L19 115" stroke={ink} strokeWidth="2" fill="none"/>
    <Label tex="x" x={318} y={175} color={ink}/>
    <Label tex="y" x={25} y={96} color={ink}/>
    <Label tex="z" x={111} y={15} color={ink}/>
    <Label tex="O" x={94} y={191} color={ink}/>
    <path d="M111 76H185V175" fill="none" stroke="#66849b" strokeDasharray="5 4" strokeWidth="1.8"/>
    <Label tex="2" x={185} y={191} color={ink}/>
    <Label tex="3" x={91} y={75} color={ink}/>
    <line data-normal="" x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={gold} strokeWidth="4"/>
    <circle cx={p[0]} cy={p[1]} r="4" fill={gold}/>
    <Label tex="P" x={298} y={132} color={gold}/>
    <circle data-foot="" cx={q[0]} cy={q[1]} r="5" fill={teal}/>
    <g opacity={phase(t,.78,.96)}>
      <Label tex="H" x={181} y={56} color={teal}/>
      <Label tex="4" x={219} y={126} color={gold}/>
    </g>
  </svg>;
}

function Distance({t}:{t:number}){
  // Displacements on x, y, z project to (33,9), (33,-10), (0,-16) per unit.
  const a:Point=[45,156],c:Point=[144,183],h:Point=[276,143],b:Point=[276,31];
  const base=between(a,h,phase(t,.07,.35)),up=between(h,b,phase(t,.42,.68)),end=between(a,b,phase(t,.74,.95));
  return <svg viewBox="0 0 360 211" data-time={t} role="img" aria-label="A から横に 3、奥に 4 進んだ点が H。長さ 5 の AH と、高さ 7 の HB は垂直で、斜辺が AB。">
    <polygon points={`${a} ${c} ${h}`} fill="#e6f3f2"/>
    <polyline points={`${a} ${c} ${h}`} stroke={ink} strokeWidth="2" fill="none"/>
    <Label tex="A" x={23} y={150} color={ink}/>
    <Label tex="H" x={298} y={150} color={teal}/>
    <Label tex="3" x={84} y={191} color={ink}/>
    <Label tex="4" x={220} y={185} color={ink}/>
    <polygon points={`${a} ${h} ${up}`} fill="#fbf3df" opacity={phase(t,.4,.68)}/>
    <line data-base="" x1={a[0]} y1={a[1]} x2={base[0]} y2={base[1]} stroke={teal} strokeWidth="4"/>
    <line data-up="" x1={h[0]} y1={h[1]} x2={up[0]} y2={up[1]} stroke={gold} strokeWidth="4"/>
    <line data-diagonal="" x1={a[0]} y1={a[1]} x2={end[0]} y2={end[1]} stroke={ink} strokeWidth="3"/>
    <g opacity={phase(t,.31,.42)}><Label tex="5" x={166} y={128} color={teal}/></g>
    <g opacity={phase(t,.65,.74)}>
      <path d="M259 144v-13l17 -1" stroke={ink} strokeWidth="1.7" fill="none"/>
      <Label tex="B" x={298} y={25} color={ink}/>
      <Label tex="7" x={299} y={89} color={gold}/>
    </g>
  </svg>;
}

function Pairs({t,dot}:{t:number;dot:boolean}){
  const pairs=dot?[[3,2],[1,-3],[-2,3]]:[[6,1],[2,-1],[-4,3]];
  const k=phase(t,.1,.74),show=phase(t,.74,.92);
  return <svg viewBox="0 0 414 177" data-time={t} role="img"
    aria-label={dot?"同じ列で積を作る。三つの積は順に 6、負の 3、負の 6 で、一つの数に足し合わせる。":"同じ列で 2a の成分から b の成分を引く。差は順に 5、3、負の 7。"}>
    <Label tex={dot?"\\vec a":"2\\vec a"} x={24} y={31} width={52} color={ink}/>
    <Label tex={"\\vec b"} x={24} y={79} color={ink}/>
    {pairs.map((pair,i)=>{
      const x=[106,226,358][i],color=[teal,gold,ink][i];
      return <g key={i} data-column={i}>
        <rect x={[54,164,304][i]} y={7} width={[102,132,108][i]} height={96+65*k} rx="12" fill={["#e4f4f2","#fbf1de","#e8eff6"][i]}/>
        {pair.map((number,j)=>{
          const y=j?79:31,side=j?1:-1;
          const end=(i===1?(j?38:45):i===2&&!j?37:29)*side;
          const negative=j>0&&number<0&&k>.62;
          return <g key={j}>
            {k===1&&<g opacity={show}><Label tex={String(number)} x={x} y={y} color={color}/></g>}
            <g data-entry={j}>
              <Label tex={negative?`(${number})`:String(number)} color={color} width={negative?64:51}
                x={x+end*k+side*13*Math.sin(Math.PI*k)} y={y+(146-y)*k}/>
            </g>
          </g>;
        })}
        {k===1&&<g opacity={show}>
          <Label tex={dot?"\\times":"-"} x={i===1?x-15:x} y={146} width={23} color={color}/>
        </g>}
      </g>;
    })}
  </svg>;
}

function Angle({t}:{t:number}){
  // Look straight at the plane spanned by the two vectors. A unit is 60 px.
  const theta=3*Math.PI/4*phase(t,.13,.83),o:Point=[135,138];
  const x=135+41*Math.cos(theta),y=138-41*Math.sin(theta);
  return <svg viewBox="0 0 360 180" data-time={t} role="img" aria-label="二本を含む平面を正面から見ると、a と b のなす角は直角より大きい 135 度。">
    <path d="M38 138H135V20" fill="none" stroke="#8b9cac" strokeWidth="1.8" strokeDasharray="5 4"/>
    <g data-side="a"><Arrow a={o} b={[315,138]} color={teal}/></g>
    <g data-side="b"><Arrow a={o} b={[75,78]} color={gold}/></g>
    <path d={`M135 138H176A41 41 0 0 0 ${x} ${y}Z`} fill="#176c8211"/>
    <path data-angle="" d={`M176 138A41 41 0 0 0 ${x} ${y}`} fill="none" stroke={ink} strokeWidth="2.8"/>
    <Label x={315} y={109} tex={"\\vec a"} color={teal}/>
    <Label x={58} y={56} tex={"\\vec b"} color={gold}/>
    <Label x={116} y={156} tex="O" color={ink}/>
    <Label x={206} y={157} tex="3" color={teal}/>
    <Label x={55} y={105} tex={"\\sqrt2"} color={gold} width={56}/>
    <g opacity={phase(t,.83,.98)}><Label x={188} y={72} tex={"135^\\circ"} width={80} color={ink}/></g>
  </svg>;
}

function Divide({t}:{t:number}){
  const k=phase(t,.06,.83)*2/3;
  return <svg viewBox="0 0 360 222" data-time={t} role="img" aria-label="A から B に向かって差の三分の二進む。x は負の 1 から 3 へ、y は 2 から 4 へ、z は 4 から 2 へ動く。">
    {[[-1,5],[2,5],[4,1]].map(([a,b],i)=>{
      const y=38+73*i,left=129+36*a,right=129+36*b;
      const mid=left+(right-left)*k;
      const color=i===2?gold:teal;
      return <g key={i} data-axis={i}>
        <Label tex={"xyz"[i]} x={22} y={y} color={ink}/>
        <line x1={left} y1={y} x2={right} y2={y} stroke="#8ca4b8" strokeWidth="2.4"/>
        {[1,2].map(n=><path key={n} d={`M${left+(right-left)*n/3} ${y-6}v12`} stroke={ink} strokeWidth="1.6"/>)}
        <circle cx={left} cy={y} r="4" fill={ink}/>
        <circle cx={right} cy={y} r="4" fill={ink}/>
        <Label tex={String(a)} x={left} y={y+21} color={ink}/>
        <Label tex={String(b)} x={right} y={y+21} color={ink}/>
        <Arrow a={[left,y]} b={[mid,y]} color={color}/>
        <g opacity={phase(t,.82,.99)}>
          <Label tex={String((a+2*b)/3)} x={(left+2*right)/3} y={y-21} color={color}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Median({t}:{t:number}){
  // (x,y,z) -> (170+21x-8y, 166+2x-7y-18z). Affine projection preserves the section ratios.
  const a:Point=[146,37],b:Point=[296,178],c:Point=[83,139];
  const m=between(b,c,.5),g=between(a,m,2/3);
  const end=between(a,g,phase(t,.29,.86));
  return <svg viewBox="0 0 360 208" data-time={t} role="img" aria-label="BC の中点 M に向かって、A から中線の三分の二進むと重心 G に着く。">
    <polygon points={`${a} ${b} ${c}`} fill="#f1f6fa" stroke={ink} strokeWidth="2"/>
    <Label tex="A" x={128} y={20} color={ink}/>
    <Label tex="B" x={316} y={180} color={ink}/>
    <Label tex="C" x={60} y={144} color={ink}/>
    {[b,c].map(([x,y])=><path d={`M${(x+m[0])/2+1.35} ${(y+m[1])/2-7}l-2.7 14`} key={x} stroke={ink} strokeWidth="2"/>)}
    <circle data-midpoint="" cx={m[0]} cy={m[1]} r="4" fill={gold}/>
    <Label x={185} y={181} tex="M" color={gold}/>
    <line x1={a[0]} y1={a[1]} x2={m[0]} y2={m[1]} stroke={gold} strokeWidth="3" opacity={phase(t,.05,.28)}/>
    <line x1={a[0]} y1={a[1]} x2={end[0]} y2={end[1]} stroke={teal} strokeWidth="4"/>
    <circle data-centroid="" cx={end[0]} cy={end[1]} r="4" fill={teal}/>
    <g opacity={phase(t,.86,.99)}>
      <Label tex="G" x={150} y={116} color={teal}/>
      <Label tex="2" x={184} y={90} color={teal}/>
      <Label tex="1" x={206} y={132} color={gold}/>
    </g>
  </svg>;
}

// A=(0,0,1), AB=(1,0,1), AC=(0,1,1), viewed by the same parallel projection in all three examples.
function locate(s:number,t:number):Point{
  return [136+72*s-42*t,157-25*s-44*t];
}

function Directions({t,mode}:{t:number;mode:"line"|"plane"|"member"}){
  const a=locate(0,0),b=locate(1,0),c=locate(0,1);
  const line=mode==="line",member=mode==="member";
  const k=mode==="plane"?phase(t,.31,.91):1;
  const sheet=[locate(-.54,-.32*k),locate(2.38,-.32*k),locate(2.38,1.4*k),locate(-.54,1.4*k)];
  const s=line?-1+phase(t,.03,.26)+phase(t,.34,.58)+phase(t,.66,.92):2*phase(t,.05,.44);
  const u=member?phase(t,.56,.92):0,p=locate(s,u);
  return <svg viewBox={line?"0 55 360 158":"0 0 360 222"} role="img" data-time={t}
    aria-label={line?"A から AB の向きに動く。t が 0 なら A、1 なら B で、負の値も取れる。":
      member?"A から s を 2、t を 1 まで動かすと点 P に届く。":"A を通り AB の向きに延びる直線を AC の向きにも動かすと、平面が広がる。"}>
    {!line&&<polygon data-sheet="" points={sheet.join(" ")} fill="#e2f1f3"/>}
    {mode==="plane"&&<g>
      <line x1={sheet[2][0]} y1={sheet[2][1]} x2={sheet[3][0]} y2={sheet[3][1]} stroke={gold} strokeWidth="2"/>
      <line x1={sheet[0][0]} y1={sheet[0][1]} x2={sheet[1][0]} y2={sheet[1][1]} stroke={gold} strokeWidth="1.5"/>
      <g opacity={phase(t,.17,.31)}><Arrow a={a} b={c} color={gold}/></g>
      <Label tex="C" x={70} y={126} color={gold}/>
    </g>}
    {!member&&<>
      <line x1={28} y1={194.5} x2={334} y2={88.25} stroke="#7891a6" strokeDasharray={line?undefined:"6 4"} strokeWidth="2"/>
      <Arrow a={a} b={b} color={teal}/>
      <Label tex="B" x={line?196:216} y={line?104:173} color={teal}/>
    </>}
    {line&&<>
      <Label tex="t=0" x={148} y={193} width={84} color={ink}/>
      <Label tex="t=1" x={239} y={168} width={84} color={teal}/>
      <g opacity={phase(t,.91,.98)}><Label tex="P" x={288} y={78} color={gold}/></g>
    </>}
    {member&&<>
      <Arrow a={a} b={locate(s,0)} color={teal}/>
      {u>0&&<Arrow a={locate(2,0)} b={p} color={gold}/>}
      <g opacity={phase(t,.44,.53)}><Label tex="s=2" x={232} y={159} width={85} color={teal}/></g>
      <g opacity={phase(t,.91,.99)}>
        <Label tex="t=1" x={304} y={61} width={80} color={gold}/>
        <Label tex="P" x={221} y={28} color={ink}/>
      </g>
    </>}
    <circle cx={a[0]} cy={a[1]} r="4" fill={ink}/>
    <Label tex="A" x={line?121:144} y={line?130:195} color={ink}/>
    {mode!=="plane"&&<circle data-location="" cx={p[0]} cy={p[1]} r="5" fill={line?gold:ink}/>}
  </svg>;
}

function Normal({t}:{t:number}){
  // Plane coordinates use the orthonormal pair (2,-1,0)/√5 and
  // (-2,-4,-5)/(3√5), both perpendicular to n=(1,2,-2).
  const k=phase(t,.06,.9),u=2.1+1.6*k,v=3.5-7*k;
  const len=Math.hypot(u,v),scale=32,depth=.45,up=Math.sqrt(1-depth**2);
  const a:Point=[133,130],n:Point=[133,130-scale*3*up];
  const p:Point=[133+scale*u,130+depth*scale*v];
  const dx=16*u/len,dy=16*depth*v/len;
  return <svg viewBox="0 0 360 207" data-time={t} role="img"
    aria-label="平面上で AP の向きや長さが変わっても、AP と法線ベクトルは直角を保つ。">
    <path d="M29 69H324V191H29Z" fill="#e3f2f1"/>
    <g data-normal-vector=""><Arrow a={a} b={n} color={gold}/></g>
    <g data-plane-vector=""><Arrow a={a} b={p} color={teal}/></g>
    <path data-right="" d={`M133 ${130-16*up}l${dx} ${dy}v${16*up}`} stroke={ink} fill="none" strokeWidth="1.6"/>
    <circle cx={a[0]} cy={a[1]} r="4" fill={ink}/>
    <Label tex="A" x={107} y={131} color={ink}/>
    <Label tex={"\\vec n"} x={161} y={30} color={gold}/>
    <Label tex="P" x={p[0]+25} y={p[1]} color={teal}/>
  </svg>;
}

function Sphere({t}:{t:number}){
  // A great circle parallel to the image plane keeps the radius to scale.
  const k=phase(t,.05,.9),angle=Math.PI*(.88-.76*k);
  const c=Math.cos(angle),s=Math.sin(angle);
  const x=180+83*c,y=130-83*s;
  return <svg viewBox="0 0 360 222" data-time={t} role="img"
    aria-label="球面を中心で切った円に沿って P を動かす。方向を変えても CP の長さは常に 4。">
    <circle data-surface="" cx="180" cy="130" r="83" stroke={ink} strokeWidth="2" fill="#f2f8fa"/>
    <path d="M97 130A83 39 0 0 1 263 130" stroke="#8ba3b3" strokeWidth="1.7" strokeDasharray="5 4" fill="none"/>
    <path d="M97 130A83 39 0 0 0 263 130" stroke="#8ba3b3" strokeWidth="1.7" fill="none"/>
    <line data-radius="" x1={180} y1={130} x2={x} y2={y} stroke={gold} strokeWidth="4"/>
    <circle cx={180} cy={130} r="4" fill={ink}/>
    <circle cx={x} cy={y} r="5" fill={gold}/>
    <Label tex="C" x={155} y={146} color={ink}/>
    <Label tex="P" x={180+111*c} y={130-111*s} color={gold}/>
    <g opacity={phase(t,.91,.99)}><Label tex="4" x={180+50*c-39*s} y={130-50*s-39*c} color={gold}/></g>
  </svg>;
}

function Scene({mode,reduced}:{mode:SpaceTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,3100);
  if(mode==="difference"||mode==="dot")return <Pairs t={t} dot={mode==="dot"}/>;
  if(mode==="normal")return <Normal t={t}/>;
  if(mode==="sphere")return <Sphere t={t}/>;
  if(mode==="line"||mode==="plane"||mode==="member")return <Directions mode={mode} t={t}/>;
  if(mode==="divide")return <Divide t={t}/>;
  if(mode==="median")return <Median t={t}/>;
  if(mode==="angle")return <Angle t={t}/>;
  return mode==="project"?<Projection t={t}/>:<Distance t={t}/>;
}
export default function SpaceSteps({task}:{task:SpaceTask}){
  return <MovingFigure className="space-steps">{reduced=><Scene mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
