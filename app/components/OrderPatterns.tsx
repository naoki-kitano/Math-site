"use client";
import {MovingFigure,FigureLabel as Label} from "./MovingFigure";
import {phase} from "../lib/chapter-geometry";
import {useSweep} from "../lib/use-figure-motion";

export type OrderTask={mode:"pair"|"left"|"ends"|"turn"|"numbered"};
const teal="#176c82",ink="#183452",gold="#936114";
const permutations=["BCD","BDC","CBD","DBC","CDB","DCB"];

function Shelf({mode,t}:{mode:OrderTask["mode"];t:number}){
  const pair=mode==="pair",left=mode==="left";
  const groups=left?permutations.map(v=>["A"+v]):pair?
    permutations.map(v=>[v.replace("B","AB")]):
    [["ACDB","ADCB"],["BCDA","BDCA"]];
  const h=mode==="ends"?83:48;
  const note=groups.map(group=>group.join(" と ")).join("、");
  return <svg role="img" aria-label={note} viewBox={`0 0 360 ${h*groups.length/2+6}`} data-time={t}>
    {groups.map((group,i)=>{
      const x=i%2?184:6,y=3+Math.floor(i/2)*h;
      return <g key={i} data-set={i}>
        <rect x={x} y={y} width="170" height={h-5} rx="6" fill="#f0f5f7"/>
        {group.map((seq,j)=>{
          const p=phase(t*groups.length-i,j*.42,j*.42+.38);
          const cy=y+((h-5)/group.length)*(j+.5);
          return <g key={seq} data-order={seq} opacity={p}>
            {pair&&<rect x={x+10+38*Math.min(seq.indexOf("A"),seq.indexOf("B"))} y={cy-16}
              width="74" height="32" rx="4" fill="#d2e6ea"/>}
            {[...seq].map((book,k)=>{
              const use=book==="A"||(!left&&book==="B"),cx=x+28+38*k;
              return <g key={book}>
                {use&&!pair&&<rect x={cx-17} y={cy-16} width="34" height="32" rx="4" fill="#d2e6ea"/>}
                <Label x={cx} y={cy} tex={book} color={use?teal:ink} width={34}/>
              </g>;
            })}
          </g>;
        })}
      </g>;
    })}
  </svg>;
}

function QuarterTurn({numbered,t}:{numbered:boolean;t:number}){
  const p=phase(t,.1,.82),turn=p*p*(3-2*p);
  const note=numbered?"時計回りに一つずらすと、Aが1番から2番に移るので別の並び。":
    "全員を時計回りに一つずらしても、Aから時計回りにB、C、Dの順は変わらない。";
  return <svg role="img" aria-label={note} viewBox="0 0 360 178" data-time={t}>
    {[88,272].map((x,j)=><g key={j}>
      <rect x={x-45} y="44" width="90" height="90" rx="5" fill="#f2f6f9" stroke="#b5c9d4" strokeWidth="2"/>
      {[..."ABCD"].map((name,i)=>{
        const angle=(i+j*turn)*Math.PI/2,co=Math.cos(angle),si=Math.sin(angle);
        const dx=i===0||i===3?-1:1,dy=i<2?-1:1;
        const cx=x+45*(si-co),cy=89-45*(co+si);
        return <g key={i}>
          {numbered&&<Label x={x+dx*20} y={89+dy*20} tex={String(i+1)} color={gold} width={30}/>}
          <circle data-person={name} cx={cx} cy={cy} r="19" strokeWidth="2"
            fill={i===0?"#d4edf0":"white"} stroke={i===0?teal:"#98b0bf"}/>
          <Label x={cx} y={cy} tex={name} color={i===0?teal:ink} width={34}/>
        </g>;
      })}
    </g>)}
    <g opacity={phase(t,.8,.99)}><Label x={180} y={89} color={numbered?gold:teal} tex={numbered?"\\ne":"="} width={36}/></g>
  </svg>;
}

function Patterns({mode,reduced}:{mode:OrderTask["mode"];reduced:boolean}){
  const t=useSweep(reduced,mode==="pair"?3200:2600);
  return mode==="turn"||mode==="numbered"?<QuarterTurn numbered={mode==="numbered"} t={t}/>:<Shelf mode={mode} t={t}/>;
}
export default function OrderPatterns({task}:{task:OrderTask}){
  return <MovingFigure className="order-patterns">{reduced=><Patterns mode={task.mode} reduced={reduced}/>}</MovingFigure>;
}
