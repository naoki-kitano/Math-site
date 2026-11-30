import {Formula} from './MathText';

function Label({x,y,tex}:{x:number;y:number;tex:string}){
  return <foreignObject x={x-25} y={y-15} width="50" height="30">
    <div className="m1-area-label"><Formula tex={tex}/></div>
  </foreignObject>;
}

export default function Math1SquareArea({reduce}:{reduce:boolean}){
  return <svg className="m1-area-diagram" data-animate={!reduce} viewBox="18 12 232 186" role="img"
    aria-label="面積6xの帯を3xずつに分け、一方を正方形の右へ移すと、右下に縦3、横3の正方形が空きます。">
    <rect className="m1-area-square" x="48" y="22" width="96" height="96"/>
    <Label x={34} y={70} tex="x"/>
    <Label x={96} y={70} tex="x^2"/>
    <rect className="m1-area-strip" x="48" y="118" width="96" height="32"/>
    <Label x={96} y={134} tex="3x"/>
    <g className="m1-area-move">
      <g className="m1-area-turn"><rect className="m1-area-strip" x="-48" y="-16" width="96" height="32"/></g>
      <Label x={0} y={0} tex="3x"/>
    </g>
    <g className="m1-area-corner">
      <rect x="144" y="118" width="32" height="32" fill="#fbedd4" stroke="#936114" strokeDasharray="3 2"/>
      <Label x={160} y={165} tex="3"/>
      <Label x={190} y={134} tex="3"/>
      <Label x={160} y={134} tex={String.raw`\color{#936114}{9}`}/>
    </g>
  </svg>;
}
