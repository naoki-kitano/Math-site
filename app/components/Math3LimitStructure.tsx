import {Formula} from './MathText';

const teal = '#176c82', ochre = '#936114', axis = '#73859a';
const m = String.raw;

function Label({x, y, tex, width = 22}: {x: number; y: number; tex: string; width?: number}) {
  return <foreignObject x={x - width / 2} y={y - 11} width={width} height="23"><div className="m3-plot-label"><Formula tex={tex}/></div></foreignObject>;
}

function Nearby({stage}: {stage: number}) {
  const x = (value: number) => 83 + 51 * value;
  const y = (value: number) => 133 - 21 * value;
  const target = stage === 0 ? 1.2 : .15;
  return <>
    <svg viewBox="0 0 272 157" role="img" aria-label={stage === 2 ? '左右の点は白丸の高さ2へ近づき、入力1での値だけが高さ5にある' : '直線上の左右の点と、高さ2の白丸'}>
      <path d={`M13 ${y(0)}H253 M${x(0)} 142V10`} stroke={axis} fill="none"/>
      <Label x={260} y={y(0)} tex="x"/><Label x={x(0)-14} y={12} tex="y"/>
      <path d={`M${x(-1.25)} ${y(-.25)}L${x(3.15)} ${y(4.15)}`} stroke={teal} strokeWidth="2.2" fill="none"/>
      <path d={`M${x(0)} ${y(2)}H${x(1)}V${y(0)}`} stroke={axis} fill="none" strokeDasharray="3 3"/>
      <Label x={x(0)-12} y={y(2)} tex="2"/><Label x={x(1)} y={y(0)+13} tex="1"/>
      <circle cx={x(1)} cy={y(2)} r="4.5" fill="white" stroke={teal} strokeWidth="2"/>
      {[-1, 1].map(side => {
        const input = 1 + side * target;
        return <circle key={side} r="3.5" fill={teal} className="m3-moving-probe" style={{transform: `translate(${x(input)}px, ${y(input+1)}px)`}}/>;
      })}
      <g className="m3-defined-point" style={{opacity: stage === 2 ? 1 : 0}}>
        <path d={`M${x(0)} ${y(5)}H${x(1)}V${y(2)-7}`} stroke={ochre} fill="none" strokeDasharray="3 3"/>
        <circle cx={x(1)} cy={y(5)} r="4" fill={ochre}/><Label x={x(0)-12} y={y(5)} tex="5"/>
      </g>
    </svg>
    <Formula tex={stage === 0 ? m`g(x)=x+1\quad(x\ne1)` : stage === 1 ? m`\lim_{x\to1}g(x)=2` : m`\lim_{x\to1}g(x)=2,\quad g(1)=5`} display/>
  </>;
}

function Squeeze({stage}: {stage: number}) {
  const cutoff = stage === 0 ? 2 : 5;
  const x = (n: number) => 23 + 20 * n;
  const y = (value: number) => 73 - 66 * value;
  return <>
    <svg viewBox="0 0 286 149" role="img" aria-label={`第${cutoff}項以降はすべて上下の境界の中にある。最初の12項を表示`}>
      <rect className="m3-squeeze-band" x={x(cutoff)} y={y(1/cutoff)} width={x(12.55)-x(cutoff)} height={132/cutoff} fill="#d7eeec" stroke={teal} strokeWidth="1.4"/>
      <path d={`M${x(0)} 10V137 M${x(0)} ${y(0)}H${x(12.55)}`} stroke={axis} fill="none"/>
      <Label x={12} y={12} tex="a_n"/><Label x={12} y={y(0)} tex="0"/><Label x={279} y={y(0)} tex="n"/>
      {Array.from({length: 12}, (_, i) => i+1).map(n => <circle key={n} cx={x(n)} cy={y(Math.sin(n)/n)} r="3.2" fill={n >= cutoff ? teal : axis}/>)}
      <path className="m3-cutoff-guide" d="M0 0V47" stroke={teal} strokeDasharray="3 3" style={{transform:`translate(${x(cutoff)}px, ${y(0)}px)`}}/>
      <g className="m3-cutoff-guide" style={{transform:`translate(${x(cutoff)}px, 0px)`}}><Label x={0} y={134} tex={String(cutoff)}/></g>
    </svg>
    <Formula tex={m`-\dfrac1{${cutoff}}\le a_n\le\dfrac1{${cutoff}}\quad(n\ge${cutoff})`} display/>
  </>;
}

function SectorAreas() {
  const angle = Math.PI / 4, radius = 109;
  const ox = 69, oy = 129, ax = ox + radius;
  const bx = ox + radius * Math.cos(angle), by = oy - radius * Math.sin(angle);
  const cy = oy - radius * Math.tan(angle);
  return <svg viewBox="0 0 255 154" role="img" aria-label="三角形OABの高さは sin u、三角形OACの高さは tan u。どちらも底辺OAの長さは1で、二つの三角形の間に中心角uの扇形OABが収まる">
    <path d={`M${ox} ${oy}H${ax}V${cy}Z`} fill="#f6e9ce" stroke={ochre} strokeWidth="1.8"/>
    <path d={`M${ox} ${oy}H${ax}A${radius} ${radius} 0 0 0 ${bx} ${by}Z`} fill="#cbe6dd" stroke={teal} strokeWidth="1.8"/>
    <path d={`M${ox} ${oy}H${ax}L${bx} ${by}Z`} fill="#a7c4da" stroke="#3e6586" strokeWidth="1.8"/>
    <path d={`M${bx} ${by}V${oy}`} fill="none" stroke="#3e6586" strokeDasharray="3 3"/>
    <path d={`M${bx-5} ${oy}v-5h5 M${ax-5} ${oy}v-5h5`} fill="none" stroke={axis}/>
    <path d={`M${ox+25} ${oy}A25 25 0 0 0 ${ox+25*Math.cos(angle)} ${oy-25*Math.sin(angle)}`} fill="none" stroke={axis}/>
    <Label x={bx-22} y={oy-28} width={41} tex={m`\sin u`}/><Label x={ax+29} y={(oy+cy)/2} width={47} tex={m`\tan u`}/>
    <Label x={ox+31} y={oy-12} tex="u"/><Label x={ox-10} y={oy+8} tex="O"/><Label x={ax+9} y={oy+7} tex="A"/>
    <Label x={bx-9} y={by-8} tex="B"/><Label x={ax+11} y={cy-5} tex="C"/><Label x={(ox+ax)/2} y={oy+13} tex="1"/>
  </svg>;
}

export default function Math3LimitStructure({kind, stage, reduce}: {kind: string; stage: number; reduce: boolean}) {
  return <div className="m3-limit-structure" data-reduce={reduce}>
    {kind === 'limit-nearby' ? <Nearby stage={stage}/> : kind === 'limit-squeeze' ? <Squeeze stage={stage}/> : <SectorAreas/>}
  </div>;
}
