"use client";
import {useId} from 'react';
import {Formula,MathText} from './MathText';
import FormulaTransfer from './FormulaTransfer';
const m=String.raw;
const teal='#176c82',ochre='#936114';

export function LogInterval({stage=2}:{stage?:number}){
 const rows=[{label:m`1<x<5`,left:1,right:5,lo:false,ro:false,color:teal},...(stage>=1?[{label:m`x\le3`,left:0,right:3,lo:true,ro:true,color:ochre}]:[]),...(stage>=2?[{label:m`1<x\le3`,left:1,right:3,lo:false,ro:true,color:teal}]:[])];
 return <div className="m2-explog-interval" role="group" aria-label="真数条件と不等式を同じ目盛で重ねた数直線">
  {rows.map((row,i)=><div className="m2-explog-interval-row" key={row.label}><Formula tex={row.label}/><svg viewBox="0 0 280 70" role="img" aria-label={`${row.label}${i===2?' は二つの範囲の共通部分':''}`}>
   <line x1="12" y1="25" x2="268" y2="25" stroke="#a7b5bf" strokeWidth="1.5"/>
   {[1,3,5].map(n=><g key={n}><line x1={20+n*40} y1="20" x2={20+n*40} y2="30" stroke="#607382"/><foreignObject x={6+n*40} y="39" width="28" height="28"><div className="m2-explog-tick"><Formula tex={String(n)}/></div></foreignObject></g>)}
   <line x1={row.left===0?12:20+row.left*40} y1="25" x2={20+row.right*40} y2="25" stroke={row.color} strokeWidth="5"/>
   {row.left===0?<path d="M21 18 L12 25 L21 32" fill="none" stroke={row.color} strokeWidth="2"/>:<circle cx={20+row.left*40} cy="25" r="5" fill={row.lo?row.color:'#fff'} stroke={row.color} strokeWidth="2"/>}
   <circle cx={20+row.right*40} cy="25" r="5" fill={row.ro?row.color:'#fff'} stroke={row.color} strokeWidth="2"/>
  </svg></div>)}
 </div>;
}
const plotX=(value:number)=>42+42*value;
const plotY=(value:number)=>90-36*value;
const logCurve=Array.from({length:151},(_,i)=>{
 const input=2**(-3+i/150*6);
 return `${i===0?'M':'L'}${plotX(input).toFixed(2)} ${plotY(-Math.log2(input)).toFixed(2)}`;
}).join(' ');

function Shift({stage,reduce}:{stage:number;reduce:boolean}){
 const clipId=useId();
 const shifted=stage>=1;
 const label=(tex:string,x:number,y:number,width=28)=><foreignObject x={x-width/2} y={y} width={width} height="27"><div className="m2-explog-plot-label"><span style={{backgroundColor:"white",paddingInline:1}}><Formula tex={tex}/></span></div></foreignObject>;
 return <div className="m2-explog-shift">
  <Formula tex={shifted?m`y=\log_{\frac12}(x-2)`:m`y=\log_{\frac12}x`} display/>
  <svg viewBox="0 0 302 179" className={'geometry-structure'+(reduce?' reduce-motion':'')} role="img"
   aria-label={shifted?'元の曲線を右に2移すと、高さ0の点は横座標3、漸近線は横座標2に移る。':'底が2分の1の対数曲線。高さ0の点は横座標1、漸近線は横座標0。'}>
   <defs><clipPath id={clipId}><rect x="12" y="8" width="278" height="153"/></clipPath></defs>
   <path d="M12 90H289 M42 8V161" stroke="#8295a4" fill="none"/>
   {[1,2,3].map(x=><line key={x} x1={plotX(x)} x2={plotX(x)} y1="88" y2="94" stroke="#8295a4"/>)}
   <g clipPath={`url(#${clipId})`}>
    {shifted&&<g stroke="#758791"><path d={logCurve} fill="none" strokeDasharray="4 4" strokeWidth="1.6"/><circle cx={plotX(1)} cy={plotY(0)} r="3.6" fill="white"/></g>}
    <g className="geometry-moving" style={{transform:`translateX(${shifted?plotX(2)-plotX(0):0}px)`,transition:'transform 650ms ease-in-out'}}>
     <line x1={plotX(0)} x2={plotX(0)} y1="8" y2="161" stroke={ochre} strokeDasharray="4 4" strokeWidth={stage===2?2.5:1.5}/>
     <path d={logCurve} fill="none" stroke={teal} strokeWidth="2.6"/>
     <circle cx={plotX(1)} cy={plotY(0)} r="4" fill={teal}/>
    </g>
   </g>
   {[1,2,3].map(x=><g key={x}>{label(String(x),plotX(x),96)}</g>)}
   {label('0',29,93)}{label('x',286,93)}{label('y',25,7)}
  </svg>
 </div>;
}
function Digits({decimal}:{decimal:boolean}){
 const labels=decimal?['整数','第一位','第二位','第三位','第四位']:['百の位','十の位','一の位'];
 const values=decimal?['0.','0','0','0','1']:['1','0','0'];
 return <div className="m2-explog-digits" role="group" aria-label={decimal?'0.0001の1は小数第四位':'100は百の位から一の位まである三桁の最小値'}>
  <Formula tex={decimal?m`10^{-4}=0.0001`:m`10^2=100`} display/>
  <div className="m2-explog-places" style={{gridTemplateColumns:`repeat(${labels.length},minmax(0,1fr))`}}>{labels.map((label,i)=><div key={label} className={i===(decimal?4:0)?'m2-explog-active':''}><span>{label}</span><Formula tex={values[i]}/></div>)}</div>
  <Formula tex={decimal?m`0.0001\le q<0.001`:m`100\le N<1000`} display/>
 </div>;
}
const logPowerTransfer={source:m`{\color{#936114}{2}}\log_3 6`,target:m`=\log_3(6^{\color{#936114}{2}})`,parts:[{tex:"2",color:ochre}]};
export function LogPowerMatch(){
 return <div className="m2-explog-structure" role="group" aria-label="係数2が真数6全体の指数2に対応する">
  <FormulaTransfer motion={logPowerTransfer} reduce={false}/>
  <p><MathText text={m`係数 $2$ は、真数 $6$ 全体を二乗する指数になります。`}/></p>
 </div>;
}
export function LogFactorCancellation(){
 return <div className="m2-explog-structure" role="group" aria-label="分子と分母のlog2の3全体を共通因子として約分する">
  <Formula tex={m`\frac{\cancel{\color{#176c82}{\log_2 3}}\,\log_2 4}{\cancel{\color{#176c82}{\log_2 3}}}`} display/>
  <Formula tex={m`=\log_2 4=2`} display/>
  <p><MathText text={m`$\log_2 3\ne0$ なので、同じ因子で分子と分母を割れます。`}/></p>
 </div>;
}
export default function Math2ExplogDiagram({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 let content;
 switch(kind){
  case 'm2-explog-product':content=<><Formula tex={m`\underbrace{a\cdot a}_{a^2}\;\underbrace{a\cdot a\cdot a}_{a^3}`} display/><Formula tex={m`a^2a^3=a^{2+3}=a^5`} display/></>;break;
  case 'm2-explog-power':content=<><Formula tex={m`\underbrace{(a\cdot a)(a\cdot a)(a\cdot a)}_{a^2\text{ を三つ}}`} display/><Formula tex={m`(a^2)^3=a^{2+2+2}=a^6`} display/></>;break;
  case 'm2-explog-substitution':content=<><Formula tex={m`\begin{aligned}(\underbrace{2^x}_{t})^2-3(\underbrace{2^x}_{t})+2&=0\\t^2-3t+2&=0\end{aligned}`} display/><Formula tex="t>0"/></>;break;
  case 'm2-explog-interval':content=<LogInterval stage={stage}/>;break;
  case 'm2-explog-shift':content=<Shift stage={stage} reduce={reduce}/>;break;
  case 'm2-explog-digits':content=<Digits decimal={stage===1}/>;break;
  default:return null;
 }
 return <div className="m2-explog-structure" data-explog-structure={kind} data-stage={stage}>{content}</div>;
}
