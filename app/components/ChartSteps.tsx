"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {between,teal,ink,gold,grid,type Point} from "./BCOperationDrawing";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";
import {bubbleSize,ranked,type ChartTask,type DaysTask,type RequestTask,type SizeTask,type TableTask,type TripTask,type RoadTask,middleStops} from "../content/chart-constructions";
export type {ChartTask};

function Requests({task,t}:{task:RequestTask;t:number}){
  const {bars}=ranked(task),x=(i:number)=>78+83*i,percent=(r:number)=>192-1.5*r;
  const done=phase(t,.09,.85)*2;
  const points=bars.map((bar,i):Point=>[x(i),percent(bar.share)]);
  const index=Math.min(Math.floor(done),1),p=between(points[index],points[index+1],done-index);
  return <svg viewBox="0 0 356 236" role="img" data-time={t}
    aria-label={`棒は件数、折れ線は累積比率。${bars.map(d=>d.name+"が"+d.count+"件、ここまでで"+d.share+"パーセント").join("。")}。`}>
    <Label x={47} y={16} words="件数" width={80} color={teal}/>
    <Label x={279} y={16} words="累積比率" width={118} color={gold}/>
    <path d="M36 42V192H286V42" stroke={grid} strokeWidth="2" fill="none"/>
    {[0,5,10].map(n=><Label key={n} x={15} y={192-15*n} tex={String(n)} width={30} color={teal}/>)}
    {[0,100].map(n=><Label key={n} x={321} y={percent(n)} tex={`${n}\\%`} width={69} color={gold}/>)}
    {bars.map(({name,count},i)=><g key={name}>
      <rect data-bar={i} x={x(i)-32} y={192-15*count} width={64} height={15*count}
        fill={i<=1?"#d6eeeb":"#edf5f4"} stroke={teal} strokeWidth="1.8"/>
      <Label x={x(i)} y={169} tex={String(count)} color={teal}/>
      <Label x={x(i)} y={216} words={name} width={95} color={ink}/>
    </g>)}
    <polyline data-cumulative="" points={[...points.slice(0,index+1),p].join(" ")} stroke={gold} strokeWidth="3.2" fill="none"/>
    {points.map(([cx,cy],i)=><circle key={i} opacity={Number(i<=done)} cx={cx} cy={cy} r="4.5" fill={gold}/>)}
    <circle data-current="" cx={p[0]} cy={p[1]} r="4.5" fill={gold}/>
    <g opacity={phase(t,.48,.58)}>
      <line x1={x(1)} y1={points[1][1]} x2={286} y2={points[1][1]} stroke={gold} strokeDasharray="4 3" strokeWidth="1.7"/>
      <Label x={321} y={points[1][1]} tex={`${bars[1].share}\\%`} width={69} color={gold}/>
    </g>
  </svg>;
}

function Bubbles({task,t}:{task:SizeTask;t:number}){
  const {scale,next}=bubbleSize(task),r=35,cy=110;
  const outer=r*(1+(scale-1)*phase(t,.09,.74)),labels=phase(t,.75,.86);
  return <svg viewBox="0 0 356 222" role="img" data-time={t}
    aria-label={`半径 ${task.radius} の円を縦横 ${scale} 倍に拡大します。外側の正方形も円も、面積は ${scale**2} 倍です。`}>
    {([66,243] as const).map((cx,i)=>{
      const radius=i?outer:r;
      return <g key={cx}>
        <rect x={cx-radius} y={cy-radius} width={2*radius} height={2*radius} fill="none" stroke={grid} strokeWidth="2"/>
        <circle data-size={i} cx={cx} cy={cy} r={radius} stroke={teal} strokeWidth="2.5" fill="#e1f3f0"/>
        {i===1&&<path opacity={labels} d={`M${cx-radius} ${cy}h${2*radius}M${cx} ${cy-radius}v${2*radius}`}
          stroke="#819ba9" strokeWidth="1.6" strokeDasharray="5 3"/>}
        <line x1={cx} y1={cy} x2={cx+radius} y2={cy} stroke={gold} strokeWidth="3"/>
        <circle cx={cx} cy={cy} r="3.6" fill={gold}/>
        <g opacity={i?labels:1}>
          <Label x={cx} y={18} words={`${i?task.after:task.people}人`} width={114} color={ink}/>
          <Label x={cx+radius/2} y={cy-16} tex={String(i?next:task.radius)} color={gold}/>
          <Label x={cx} y={202} tex={`${(i?next:task.radius)**2}\\pi`} width={94} color={teal}/>
        </g>
      </g>;
    })}
  </svg>;
}

function Week({task,t}:{task:DaysTask;t:number}){
  const days=Array.from("月火水木金土日");
  const pos=(i:number):Point=>[57+i*44,192-task.visits[i]*3.75];
  const progress=phase(t,.05,.88)*6,index=Math.min(5,Math.floor(progress));
  const p=between(pos(index),pos(index+1),progress-index);
  return <svg viewBox="0 0 356 236" role="img" data-time={t}
    aria-label={`図書室の利用者数。${task.visits.map((v,i)=>days[i]+"曜"+v+"人").join("、")}。`}>
    <Label x={50} y={14} words="人数" width={80} color={ink}/>
    {[0,10,20,30,40].map(n=>{
      const y=192-n*3.75;
      return <g key={n}>
        <path d={`M41 ${y}H341`} stroke={grid} strokeWidth={n===0?2:1}/>
        <Label x={19} y={y} tex={String(n)} width={38} color={ink}/>
      </g>;
    })}
    {days.map((label,i)=><Label key={i} x={pos(i)[0]} y={216} words={label} width={38} color={ink}/>)}
    <polyline data-week="" points={[...days.slice(0,index+1).map((_,i)=>pos(i)),p].join(" ")} stroke={teal} strokeWidth="3" fill="none"/>
    {days.map((label,i)=><circle key={label} data-day={i} cx={pos(i)[0]} cy={pos(i)[1]} r="4.5" fill={teal}/>)}
    <circle data-current="" cx={p[0]} cy={p[1]} r="5.8" fill={gold}/>
  </svg>;
}

function Table({task,t}:{task:TableTask;t:number}){
  const {a,cell,whole,shops,breads}=task;
  const row=whole?1-Math.floor(cell/2):Math.floor(cell/2),col=cell%2;
  const x=(j:number)=>148+132*j,y=(i:number)=>76+50*i;
  return <svg viewBox="0 0 356 156" role="img" data-time={t}
    aria-label={whole?`${shops[row]}の行。${breads[0]}が${a[2*row]}個、${breads[1]}が${a[2*row+1]}個。`:
      `${shops[row]}の行と${breads[col]}の列が交わる数は${a[cell]}。`}>
    <rect data-row="" x="2" y={y(row)-23} width={344*phase(t,.05,whole ? .8 : .38)} height="46" rx="6" fill="#d3eeea"/>
    {!whole&&<>
      <rect data-column="" x={x(col)-61} y="3" width="122" height={147*phase(t,.39,.71)} rx="6" fill="#e8c273" opacity=".35"/>
      <rect data-choice="" x={x(col)-61} y={y(row)-23} width="122" height="46" rx="6"
        opacity={phase(t,.72,.84)} fill="#fdfaf0" stroke={teal} strokeWidth="2.5"/>
    </>}
    <path d="M82 1V152M4 51H345" stroke={grid} strokeWidth="2"/>
    {shops.map((shop,i)=><Label key={shop} words={shop} x={40} y={y(i)} color={i===row?teal:ink} width={72}/>)}
    {breads.map((bread,j)=><Label key={bread} words={bread} x={x(j)} y={26} color={!whole&&j===col?gold:ink} width={126}/>)}
    {a.map((n,i)=><Label key={i} x={x(i%2)} y={y(Math.floor(i/2))} tex={String(n)}
      color={(whole?Math.floor(i/2)===row:i===cell)?teal:ink}/>)}
  </svg>;
}

function Dimensions({t}:{t:number}){
  const colors=[teal,gold,"#575094"];
  const rows=["abc","def"],column="uvw",slots="st";
  const active=(i:number)=>i===0?1-phase(t,.44,.53):phase(t,.47,.56);
  return <svg viewBox="0 0 356 244" role="img" data-time={t}
    aria-label="左の各行の三つの数と右の一列の三つの数を順に掛けて足します。行ごとに一つずつ、縦に二つの成分ができます。">
    <Label x={77} y={16} tex="A" color={ink}/>
    <Label x={203} y={16} tex="B" color={ink}/>
    <Label x={305} y={16} tex="AB" color={ink} width={68}/>
    <path d="M20 54H11V138H20M134 54H143V138H134M190 36H181V156H190M216 36H225V156H216M294 54H283V138H294M316 54H327V138H316"
      stroke={ink} strokeWidth="2" fill="none"/>
    <Label x={254} y={96} tex="=" color={ink}/>
    {Array.from(column,(v,j)=><Label key={v} x={203} y={56+40*j} tex={v} color={colors[j]}/>)}
    {rows.map((row,i)=>{
      const y=76+i*40,base=i*.46;
      return <g key={row}>
        <rect data-active-row={i} x="15" y={y-17} width="124" height="34" rx="6" fill="#e0eef5" opacity={active(i)}/>
        <rect data-active-result={i} x="287" y={y-17} width="36" height="34" rx="6" fill="#e0eef5" opacity={active(i)}/>
        {Array.from(row,(v,j)=><Label key={v} x={37+j*40} y={y} tex={v} color={colors[j]}/>)}
        <g opacity={phase(t,base+.32,base+.4)} data-slot={i}>
          <Label x={305} y={y} tex={slots[i]} color={ink}/>
        </g>
        <g opacity={phase(t,base+.02,base+.09)}>
          <Label x={55} y={181+40*i} width={64} tex={slots[i]+"="} color={ink}/>
          {Array.from(row,(v,j)=><g key={v} data-pair={v} opacity={phase(t,base+.05+j*.1,base+.13+j*.1)}>
            {j>0&&<Label x={68+82*j} y={181+40*i} tex="+" color={ink}/>}
            <Label x={109+82*j} y={181+40*i} width={66} tex={v+"\\cdot "+column[j]} color={colors[j]}/>
          </g>)}
        </g>
      </g>;
    })}
  </svg>;
}

const stops:Record<string,Point>={A:[42,110],B:[178,39],C:[314,110],D:[178,181]};
function Trips({task,t}:{task:TripTask;t:number}){
  const {ab,bc,ac}=task;
  const a:Point=[42,151],b:Point=[178,39],c:Point=[314,151];
  const clock=phase(t,.08,.88)*Math.max(ab+bc,ac);
  const direct=between(a,c,Math.min(1,clock/ac));
  const via=clock<ab?between(a,b,clock/ab):between(b,c,Math.min(1,(clock-ab)/bc));
  return <svg viewBox="0 0 356 202" role="img" data-time={t}
    aria-label={`AからCまで。直通は${ac}分、B経由は${ab}分と${bc}分で${ab+bc}分。`}>
    <path d={`M${a}L${b}L${c}Z`} fill="none" stroke={grid} strokeWidth="3"/>
    <path d={`M${a}`+(clock>=ab?`L${b}`:"")+`L${via}`} fill="none" stroke={gold} strokeWidth="4"/>
    <line x1={a[0]} y1={a[1]} x2={direct[0]} y2={direct[1]} stroke={teal} strokeWidth="4"/>
    <circle data-via="" cx={via[0]} cy={via[1]} r="10" stroke={gold} strokeWidth="4" fill="white"/>
    <circle data-direct="" cx={direct[0]} cy={direct[1]} r="6" fill={teal}/>
    {[a,b,c].map(([cx,cy],i)=><g key={i}>
      <circle cx={cx} cy={cy} r="3.8" fill={ink}/>
      <Label x={cx+(i-1)*25} y={cy-(i===1?23:0)} tex={"ABC"[i]} width={32} color={ink}/>
    </g>)}
    <Label x={76} y={70} words={ab+"分"} width={80} color={gold}/>
    <Label x={280} y={70} words={bc+"分"} width={80} color={gold}/>
    <Label x={178} y={179} words={ac+"分"} width={80} color={teal}/>
  </svg>;
}

function Roads({task,t}:{task:RoadTask;t:number}){
  const {edges,minutes,mode}=task,{via,pairs}=middleStops(task);
  if(mode==="pairs")return <svg viewBox="0 0 356 181" role="img" data-time={t}
    aria-label={`各中継点へAから行けるか、そこからCへ行けるかを、1と0で表して掛けます。${via.join("、")}だけがどちらも1です。`}>
    <Label x={50} y={20} words="中継点" width={96} color={ink}/>
    <Label x={50} y={66} tex={"A\\text{ から}"} width={96} color={ink}/>
    <Label x={50} y={112} tex={"C\\text{ へ}"} width={96} color={ink}/>
    <Label x={50} y={158} words="積" width={96} color={ink}/>
    <path d="M98 2V177M6 43H348M6 135H348" stroke={grid} strokeWidth="1.7" fill="none"/>
    {pairs.map(({name,from,to},i)=>{
      const x=98+(i+.5)*250/pairs.length,show=phase(t,.08+i*.2,.21+i*.2);
      return <g key={name} data-stop={name}>
        <rect opacity={show} x={x-28} y="2" width="56" height="176" rx="6" fill={from*to?"#d3eeea":"#eef3f7"}/>
        {[name,from,to,from*to].map((value,j)=><g key={j} opacity={j===3?show:1}>
          <Label x={x} y={20+46*j} tex={String(value)} color={from*to?teal:ink}/>
        </g>)}
      </g>;
    })}
  </svg>;
  return <svg viewBox={pairs.length===3?"0 0 356 140":"0 0 356 220"} role="img" data-time={t}
    aria-label={`各辺${minutes}分。${edges.map(e=>e[0]+"から"+e[1]).join("、")}に進めます。中継できるのは${via.join("、")}です。`}>
    <Label x={67} y={23} words={"各辺"+minutes+"分"} width={124} color={ink}/>
    {edges.map(e=>{
      const [a,b]=stops[e[0]],[c,d]=stops[e[1]];
      const length=Math.hypot(c-a,d-b),u=(c-a)/length,v=(d-b)/length;
      // Opposite arrows occupy separate lines. Highlighting A to C must
      // never make the edge from C back to A look like part of the walk.
      const offset=edges.includes(e[1]+e[0])?6:0;
      const x=a+offset*v,y=b-offset*u,x2=c+offset*v,y2=d-offset*u;
      const tipX=x2-15*u,tipY=y2-15*v,bx=tipX-12*u,by=tipY-12*v;
      const first=e[0]==="A",usable=first?via.includes(e[1]):e[1]==="C"&&via.includes(e[0]);
      const fraction=first?phase(t,.04,.39):phase(t,.43,.83);
      const extent=first||usable?fraction:0,back=first&&!usable?phase(t,.41,.59):0;
      const visible=extent*(1-back);
      return <g key={e} data-road={e}>
        <line x1={x} y1={y} x2={bx} y2={by} stroke="#8398a6" strokeWidth="2.6"/>
        <path d={`M${tipX} ${tipY}L${bx-5*v} ${by+5*u}L${bx+5*v} ${by-5*u}Z`} fill="#728593"/>
        <g opacity={1-back}>
          <line x1={x} y1={y} x2={x+(bx-x)*extent} y2={y+(by-y)*extent} stroke={teal} strokeWidth="4"/>
          <path d={`M${tipX} ${tipY}L${bx-5*v} ${by+5*u}L${bx+5*v} ${by-5*u}Z`} fill={teal} opacity={visible}/>
        </g>
      </g>;
    })}
    {pairs.map(({name})=>{
      const [x,y]=stops[name];
      return <g key={name} data-vertex={name}>
        <circle cx={x} cy={y} r="6" fill={ink}/>
        <Label x={x+(name==="A"?-25:name==="C"?25:0)} y={y+(name==="B"?-23:name==="D"?23:0)} tex={name} color={ink} width={32}/>
      </g>;
    })}
  </svg>;
}

function Scene({task,reduced}:{task:ChartTask;reduced:boolean}){
  const t=useSweep(reduced,task.mode==="trips"?4500:3550);
  if(task.mode==="requests")return <Requests task={task} t={t}/>;
  if(task.mode==="bubble")return <Bubbles task={task} t={t}/>;
  if(task.mode==="table")return <Table task={task} t={t}/>;
  if(task.mode==="dimensions")return <Dimensions t={t}/>;
  if(task.mode==="trips")return <Trips task={task} t={t}/>;
  if(task.mode==="week")return <Week task={task} t={t}/>;
  return <Roads task={task} t={t}/>;
}
export default function ChartSteps({task}:{task:ChartTask}){
  return <MovingFigure className="chart-steps">{reduced=><Scene task={task} reduced={reduced}/>}</MovingFigure>;
}
