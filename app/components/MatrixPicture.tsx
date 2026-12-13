"use client";
import {Formula} from "./MathText";
import {matrixTex,sumMatrix,pairings,type MatrixTask,type MatrixSum,type Order,type Sales} from "../lib/matrix-task";
import {useSweep} from "../lib/use-figure-motion";
import {FigureLabel as Label,MovingFigure} from "./MovingFigure";

const ink="#183452",teal="#146a7c",amber="#995908";
const smooth=(t:number,lo:number,hi:number)=>{
  const u=Math.min(1,Math.max(0,(t-lo)/(hi-lo)));
  return u*u*(3-2*u);
};
function Brackets({left,right,top,bottom}:{left:number;right:number;top:number;bottom:number}){
  const half=(top+bottom)/2;
  return <path d={`M${left} ${top} Q${left-18} ${half} ${left} ${bottom} M${right} ${top} Q${right+18} ${half} ${right} ${bottom}`}
    fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round"/>;
}
function Add({task,t}:{task:MatrixSum;t:number}){
  const u=smooth(t,.16,.82),rise=23*Math.sin(Math.PI*u);
  const mark=smooth(t,.76,.96);
  return <><svg viewBox="0 0 320 174" data-time={t} role="img"
    aria-label="午前と午後で同じ位置にある数を一組にします。各行で同じ店の同じ商品の数が並びます。">
    <Label words="午前" color={teal} x={78} y={16} width={72}/>
    <g opacity={smooth(t,.26,.44)}><Label tex="+" x={160} y={16}/></g>
    <Label words="午後" color={amber} x={242} y={16} width={72}/>
    {t<.26&&<g opacity={1-smooth(t,.1,.26)}>
      <Brackets left={31} right={125} top={37} bottom={164}/>
      <Brackets left={195} right={289} top={37} bottom={164}/>
      <Label tex="+" x={160} y={100}/>
    </g>}
    {mark>0&&<g opacity={mark}>
      <Brackets left={30} right={290} top={37} bottom={164}/>
      {[0,1,2,3].map(i=><Label key={i} x={i%2?234:86} y={i<2?62:138} tex="+" width={29}/>)}
    </g>}
    {[task.a,task.b].map((grid,g)=><g key={g} data-source={g}>
      {grid.map((v,i)=>{
        const column=i%2,home=52+164*g+52*column;
        const end=58+56*g+148*column;
        // The two inside columns exchange places in each row. Route one
        // above the other so the source of each addend stays unambiguous.
        const y=(i<2?62:138)+(g-column)*rise;
        return <g key={i} data-entry={i}>
          <Label x={home+(end-home)*u} y={y} tex={String(v)} width={34} color={g?amber:teal}/>
        </g>;
      })}
    </g>)}
  </svg>
    <figcaption style={{opacity:smooth(t,.9,1)}}>
      一日の販売個数<Formula tex={matrixTex(sumMatrix(task))}/>
    </figcaption></>;
}

// The two cursors always cover the same term of a scalar product.
// For BA the right-hand grid supplies the row and the left supplies the column.
function Products({task,t}:{task:Order|Sales;t:number}){
  const sales=task.op==="sales";
  const pairs=pairings(task);
  const active=t<.5?0:1;
  const phase=t*2-active;
  const move=smooth(phase,.19,.56);
  const pass=pairs[active];
  const focus=active?smooth(phase,0,.09):1-smooth(phase,.9,1);
  const tint=move<.5?teal:amber;
  return <svg viewBox="0 0 320 199" data-time={t} data-active={active} role="img"
    aria-label={sales?"二つの店の行を順に選び、食パンの個数と単価、菓子パンの個数と単価をそれぞれ掛けて足します。":
      "積の順を入れ替えると、行を選ぶ行列と列を選ぶ行列が入れ替わります。"}>
    {[task.a,task.b].map((grid,g)=>{
      const center=g?237:83,first=grid.length===2?center:center-23;
      const isRow=pass.reverse?g===1:g===0;
      const x=isRow?first+46*move:first+46*pass.col;
      const y=isRow?47+42*pass.row:47+42*move;
      return <g key={g} data-source={g}>
        <Label tex={g?(sales?"p":"B"):"A"} x={center} y={14}/>
        <Brackets left={center-(grid.length===2?34:51)} right={center+(grid.length===2?34:51)} top={27} bottom={109}/>
        <g opacity={focus}>
          <rect data-pick={isRow?"row":"column"} x={isRow?first-22:x-(sales?29:19)} y={isRow?y-17:30}
            width={isRow?90:sales?58:38} height={isRow?34:76} fill="#e6eff5" rx="8"/>
          <circle data-cursor="" cx={x} cy={y} r={sales&&!isRow?20:15} fill="white" stroke={tint} strokeWidth="2"/>
        </g>
        {grid.map((v,i)=>{
          const col=grid.length===2?0:i%2,row=grid.length===2?i:Math.floor(i/2);
          const selected=isRow?row===pass.row:col===pass.col;
          const color=selected?(isRow?col:row)?amber:teal:ink;
          return <g key={i} data-entry={i}><Label x={first+46*col} y={47+row*42} width={grid.length===2?60:36}
            tex={String(v)} color={color}/></g>;
        })}
      </g>;
    })}
    {pairs.map(({u,v,p,q,total,row,col,reverse},i)=>{
      const name=sales?"":`(${reverse?"BA":"AB"})_{${row+1}${col+1}}=`;
      const tex=String.raw`${name}\textcolor{${teal}}{${u}\cdot${p}}+\textcolor{${amber}}{${v}\cdot${q}}=${total}`;
      return <g key={i} data-dot-product={i} opacity={smooth(t*2-i,.55,.72)}>
        <Label tex={tex} x={160} y={137+40*i} width={310}/>
      </g>;
    })}
  </svg>;
}

function Calculation({task,reduced}:{task:MatrixTask;reduced:boolean}){
  const t=useSweep(reduced,task.op==="sum"?3400:5200);
  return task.op==="sum"?<Add task={task} t={t}/>:<Products task={task} t={t}/>;
}
export default function MatrixPicture({task}:{task:MatrixTask}){
  return <MovingFigure className="matrix-picture">
    {reduced=><Calculation task={task} reduced={reduced}/>}
  </MovingFigure>;
}
