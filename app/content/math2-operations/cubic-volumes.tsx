import {memo} from "react";
import {Formula} from "../../components/MathText";
import type {LessonOperation} from "../../lib/lesson-operation";
import {
  corners,cubeVolumes,sumColumns,visibleSides,
  type Cut,type XY,
} from "../../lib/cube-volumes";

const ink="#173951",gold="#9a520b";
const palette=[
  {front:"#c9ece7",top:"#e2f5ef",side:"#7cc5ba",text:"#00685a"},
  {front:"#f4d09b",top:"#ffebc6",side:"#d9a566",text:gold},
  {front:"#bcd7f1",top:"#e3effe",side:"#84abd3",text:"#245a96"},
  {front:"#d8d2ed",top:"#eee8fc",side:"#b2a5d5",text:"#5e478a"},
];

const Label=memo(function Label({at:[x,y],tex,width=60,color=ink}:{
  at:XY;tex:string;width?:number;color?:string;
}){
  return <foreignObject x={x-width/2} y={y-16} width={width} height="32">
    <div className="volume-label" style={{color}}><Formula tex={tex}/></div>
  </foreignObject>;
});

function drawing(kind:Cut,position:number){
  const sum=kind==="expand";
  const {pieces,project}=cubeVolumes(kind,position);
  const offset=([x,y]:XY,u:number,v:number):XY=>[x+u,y+v];
  const midpoint=([x,y]:XY,[r,s]:XY):XY=>[(x+r)/2,(y+s)/2];
  const lengths=["a","b"];
  const terms=["a^3","3a^2b","3ab^2","b^3"];
  const bases=["a^2","ab","b^2"];
  const edge=[[0,1],[1,5],[5,7]];
  return <svg viewBox="0 0 360 240" role="img" data-cut={kind} aria-label={
    sum?"一辺を二つの長さに分けた立方体。縦・横・高さに使った長さで八つの部分を分類する。":
      "角から小さな立方体を外し、残った三つの直方体を、同じ長さの辺が縦になる向きにそろえる。"}>
    {pieces.map(piece=>{
      const {group,key,opacity}=piece;
      const pts=corners(piece).map(project);
      const colors=palette[group];
      const shared=!sum&&position>=2&&edge[group];
      return <g key={key} data-solid={key} data-group={group} opacity={opacity}>
        {visibleSides(piece).map(({ids,shade})=>
          <polygon key={ids[0]+"-"+ids[1]+"-"+ids[2]} points={ids.map(i=>pts[i].join(",")).join(" ")}
            fill={colors[shade]} stroke={ink} strokeWidth="1.5" strokeLinejoin="round"/>)}
        {shared&&<line data-height="" x1={pts[shared[0]][0]} y1={pts[shared[0]][1]}
          x2={pts[shared[1]][0]} y2={pts[shared[1]][1]} stroke={gold} strokeWidth="4" strokeLinecap="round"/>}
      </g>;
    })}
    {sum&&position===0&&lengths.map((tex,i)=>{
      const x=i===0?1:2.5;
      return <g key={tex}>
        <Label at={offset(project([x,0,0]),0,19)} tex={tex} width={32}/>
        <Label at={offset(project([0,0,x]),-17,0)} tex={tex} width={32}/>
        <Label at={offset(project([0,x,3]),-14,-11)} tex={tex} width={32}/>
      </g>;
    })}
    {sum&&position===1&&<>
      {terms.map((tex,i)=><g key={tex}>
        <Label at={[sumColumns[i],218]} tex={tex} width={74} color={palette[i].text}/>
        {i>0&&<Label at={[sumColumns[i]-45,218]} tex="+" width={32}/>}
      </g>)}
    </>}
    {!sum&&position===0&&<>
      <Label at={offset(project([3,3,1.5]),-19,0)} tex="a" width={32}/>
      <Label at={offset(project([.5,0,0]),0,19)} tex="b" width={32}/>
    </>}
    {!sum&&position===1&&<>
      <Label at={[147,218]} tex="a^3-b^3" width={126}/>
      <Label at={[299,109]} tex="b^3" color={palette[3].text}/>
    </>}
    {!sum&&position===2&&pieces.map(piece=>{
      const pts=corners(piece).map(project);
      const g=piece.group,[a,b]=edge[g];
      const move:XY[]=[[0,21],[-56,0],[-13,-24]];
      const at=offset(midpoint(pts[a],pts[b]),...move[g]);
      return <Label key={g} at={at} tex="a-b" color={gold}/>;
    })}
    {!sum&&position===3&&<>
      {pieces.map(({group,center:[x,y]})=>{
        const [u,v]=project([x,y,2]);
        return <g key={group}>
          <path d={`M${u} 51V${v}`} stroke={ink} strokeWidth="1.3" fill="none"/>
          <circle cx={u} cy={v} r="2.7" fill={ink}/>
          <Label at={[u,32]} tex={bases[group]} color={palette[group].text}/>
        </g>;
      })}
      <Label at={[30,project([0,0,1])[1]]} tex="a-b" color={gold}/>
      <Label at={[180,208]} tex="a^3-b^3=(a-b)(a^2+ab+b^2)" width={344}/>
    </>}
  </svg>;
}

export const cubeExpansion:LessonOperation={
  title:"三乗の式に 3 が現れる理由",
  frames:[
    "一辺が $a+b$ の立方体です。縦・横・高さをそれぞれ長さ $a,b$ に分けます。$a,b>0$ とします。",
    "縦・横・高さのうち一つを $b$ にする選び方は $3$ 通り。体積 $a^2b$ の直方体は $3$ 個、$ab^2$ も同じです。",
  ],
  duration:1850,
  draw:t=>drawing("expand",t),
};

export const cubeDifference:LessonOperation={
  title:"立方の差を積にする",
  frames:[
    "一辺 $a$ の立方体の角に、一辺 $b$ の立方体があります。ここでは $a>b>0$ とします。",
    "小さな立方体を外すと、残りの体積は $a^3-b^3$ です。",
    "残りを三つに分けます。どの直方体にも、元の辺から $b$ を引いた長さ $a-b$ の辺があります。",
    "長さ $a-b$ の辺を縦にそろえます。高さが同じなので、底面積の和に高さを掛けます。",
  ],
  duration:1420,
  draw:t=>drawing("factor",t),
};
