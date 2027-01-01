import {useId} from 'react';
import {Formula,MathText} from './MathText';

export type DataFigure={
 title:string;description:string;ariaLabel?:string;kind:'bars'|'points'|'box';
 xLabel:string;yLabel:string;xRange:[number,number];yMax:number;
 xTicks:number[];yTicks:number[];points?:[number,number][];
 bars?:{lo:number;hi:number;value:number;highlight?:boolean;callout?:[number,number]}[];five?:number[];
 pointGroups?:{label:string;x:[number,number];y:[number,number]}[];
 mean?:[number,number];projectFirst?:boolean;shadeFirstProduct?:boolean;selectedPoint?:number;showFiveLabels?:boolean;showCounts?:boolean;
};

/** A compact coordinate drawing; text remains HTML/KaTeX at the surrounding size. */
export default function Math1DataPlot({figure:f}:{figure:DataFigure}){
 const axesId=useId();
 const first=f.points?.[0];
 const left=f.yTicks.some(v=>String(v).length>=4)?56:40;
 const X=(x:number)=>left+(x-f.xRange[0])*(298-left)/(f.xRange[1]-f.xRange[0]);
 const Y=(y:number)=>194-y*168/f.yMax;
 const label=(x:number,y:number,tex:string,width=38)=><foreignObject x={x-width/2} y={y-15} width={width} height="31"><div className="m1-data-plot-label"><Formula tex={tex}/></div></foreignObject>;
 const ticks=f.xTicks.filter((_,i)=>f.xTicks.length<=7||i%2===0||i===f.xTicks.length-1);
 return <figure className="m1-data-plot">
  {f.title&&<h4>{f.title}</h4>}
  {f.description&&<p><MathText text={f.description}/></p>}
  <svg viewBox={f.kind==='box'?'0 68 320 187':'0 0 320 255'} role="img" aria-label={f.ariaLabel||f.title||'データの図'} aria-describedby={axesId}>
   <title>{f.ariaLabel||f.title||'データの図'}</title>
   <desc id={axesId}>{`横軸：${f.xLabel.replaceAll('$','')}。${f.yLabel?`縦軸：${f.yLabel.replaceAll('$','')}。`:''}`}</desc>
   {f.yLabel&&<foreignObject x={left} y="0" width={298-left} height="24" aria-hidden="true">
    <div className="m1-data-axis-name"><MathText text={f.yLabel}/></div>
   </foreignObject>}
   <foreignObject x={left} y="231" width={298-left} height="24" aria-hidden="true">
    <div className="m1-data-axis-name" style={{textAlign:'right'}}><MathText text={f.xLabel}/></div>
   </foreignObject>
   {f.kind!=='box'&&f.yTicks.map(v=><g key={v}><line x1={left} x2="298" y1={Y(v)} y2={Y(v)} stroke="#dce8e9"/>{label(left/2,Y(v),String(v),left-4)}</g>)}
   <line x1={left} x2="298" y1="194" y2="194" stroke="#284353" strokeWidth="1.5"/>
   {f.kind!=='box'&&<line x1={left} x2={left} y1="26" y2="194" stroke="#284353" strokeWidth="1.5"/>}
   {ticks.map(v=><g key={v}><line x1={X(v)} x2={X(v)} y1="194" y2="199" stroke="#284353"/>{label(X(v),216,String(v))}</g>)}
   {f.bars?.map((b,i)=><rect key={i} x={X(b.lo)} y={Y(b.value)} width={X(b.hi)-X(b.lo)} height={194-Y(b.value)} fill={b.highlight?'#176c82':'#bed6d1'} stroke="#fff" strokeWidth={Math.min(.8,(194-Y(b.value))/3)}/>)}
   {f.showCounts&&f.bars?.map((bar,i)=><g key={i}>
     {label(X((bar.lo+bar.hi)/2),(194+Y(bar.value))/2,String(bar.value))}
   </g>)}
   {f.bars?.map((bar,i)=>{
    if(!bar.callout)return null;
    const [tx,ty]=bar.callout;
    // Connect a short bar to its exact value without inflating its height.
    return <g key={i}>
     <path d={`M${tx} ${ty+14} L${X((bar.lo+bar.hi)/2)} ${Y(bar.value)-2}`} stroke="#176c82" strokeWidth="1.2"/>
     {label(tx,ty,String(bar.value),46)}
    </g>;
   })}
   {f.projectFirst&&first&&<path d={`M${left} ${Y(first[1])} H${X(first[0])} V194`}
    stroke="#176c82" fill="none" strokeDasharray="4 3" strokeWidth="1.8"/>}
   {f.shadeFirstProduct&&first&&f.mean&&<rect
    x={X(Math.min(first[0],f.mean[0]))} y={Y(Math.max(first[1],f.mean[1]))}
    width={Math.abs(X(first[0])-X(f.mean[0]))} height={Math.abs(Y(first[1])-Y(f.mean[1]))}
    fill="#d5eeec" stroke="#176c82" strokeWidth="1.8"/>}
   {f.mean&&<g stroke="#936114" strokeWidth="1.5" strokeDasharray="4 3"><line x1={X(f.mean[0])} x2={X(f.mean[0])} y1="26" y2="194"/><line x1={left} x2="298" y1={Y(f.mean[1])} y2={Y(f.mean[1])}/></g>}
   {f.pointGroups?.map((group,i)=><g key={group.label}>
     <rect x={X(group.x[0])-10} y={Y(group.y[1])-10}
       width={X(group.x[1])-X(group.x[0])+20} height={Y(group.y[0])-Y(group.y[1])+20}
       rx="8" fill="none" stroke={i===0?'#176c82':'#936114'} strokeDasharray="4 3"/>
     <text x={(X(group.x[0])+X(group.x[1]))/2} y={Y(group.y[1])-17}
       textAnchor="middle" fontSize="14" fill="#153048">{group.label}</text>
   </g>)}
   {f.points?.map(([x,y],i)=><circle key={i} cx={X(x)} cy={Y(y)} r={i===f.selectedPoint?6:4.5} fill={i===f.selectedPoint?'#936114':'#176c82'} stroke="#fff" strokeWidth="1.5"/>)}
   {f.five&&<g stroke="#176c82" strokeWidth="2.5"><line x1={X(f.five[0])} x2={X(f.five[4])} y1="113" y2="113"/>
    <rect x={X(f.five[1])} y="88" width={X(f.five[3])-X(f.five[1])} height="50" fill="#e4f0ed"/>
    {[0,2,4].map(i=><line key={i} x1={X(f.five![i])} x2={X(f.five![i])} y1={i===2?88:99} y2={i===2?138:127}/>)}
   </g>}
  </svg>
  {f.mean&&<p className="m1-data-plot-key"><MathText text={`破線は平均 $\\bar x=${f.mean[0]}$、$\\bar y=${f.mean[1]}$。`}/></p>}
  {f.five&&f.showFiveLabels!==false&&<dl className="m1-data-five">{f.five.map((v,i)=><div key={i}><dt>{i===0?'最小値':i===4?'最大値':<Formula tex={`Q_${i}`}/>}</dt><dd><Formula tex={String(v)}/></dd></div>)}</dl>}
 </figure>;
}
