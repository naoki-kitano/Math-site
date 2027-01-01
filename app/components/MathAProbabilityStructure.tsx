import type {CSSProperties,ReactNode} from "react";
import {redInk as red,blueInk as ballBlue,blueFill} from "../lib/posterior";
import {bagBalls,contentsAfterRed,drawFraction,drawPaths,firstTree,initialBag} from "../lib/draw-bag";
import {usePosition} from "../lib/use-position";
import {Formula,MathText} from "./MathText";

const m=String.raw;
const blue="#176c82",gold="#936114",ink="#263c53";
const grid=(columns:number):CSSProperties=>({display:"grid",gridTemplateColumns:`repeat(${columns},minmax(0,1fr))`,gap:6,margin:"12px 0"});
const cell=(active=false,color=blue):CSSProperties=>({padding:"7px 3px",textAlign:"center",border:`1.5px solid ${active?color:"#d5dfe8"}`,borderRadius:7,background:active?`${color}0c`:"transparent",minWidth:0});
const frame:CSSProperties={margin:0};
function Caption({children}:{children:ReactNode}){return <figcaption style={{fontSize:16,margin:"6px 0"}}>{children}</figcaption>;}
function Math({text}:{text:string}){return <span><MathText text={text}/></span>;}
function DieCards({kind,stage}:{kind:string;stage:number}){
 const union=kind==="union",independent=kind==="exclusive",n=union?12:6;
 const second=independent&&stage>=2;
 const inA=(v:number)=>union?v%2===0:independent?v%2===0:v>=3;
 const inB=(v:number)=>union?v%3===0:independent?(second?v%3===0:v%2===1):v%2===0;
 return <figure style={frame}>
  {(union||independent)&&<Caption><Math text={union?m`$A$：$2$ の倍数、$B$：$3$ の倍数`:second?m`$A$：偶数、$B$：$3$ の倍数`:m`$A$：偶数、$B$：奇数`}/></Caption>}
  <div style={grid(union?6:3)}>{Array.from({length:n},(_,i)=>i+1).map(v=>{
   const a=inA(v),b=inB(v),selected=union?(stage===0?a:stage===1?b:a||b):independent?a||b:stage>0&&a;
   const color=kind==='conditional'?(stage>=2&&b?blue:ink):a&&b?ink:a?blue:gold;
   return <div key={v} style={{...cell(selected,color),opacity:!union&&!independent&&stage>0&&!a ? .3 : 1}}>
    <Math text={`$${v}$`}/>
    {(union||independent)&&<div style={{fontSize:14,minHeight:23}}><Math text={a&&b?"$A,B$":a?"$A$":b?"$B$":""}/></div>}
    {!union&&!independent&&stage>=2&&a&&b&&<div style={{fontSize:14,color:blue}}>偶数</div>}
   </div>;
  })}</div>
  {union&&stage===1&&<Caption><Math text={m`$6,12$ は $A$ と $B$ の両方に含まれます。`}/></Caption>}
 </figure>;
}
function CoinRows({stage,complement=false,repeated=false}:{stage:number;complement?:boolean;repeated?:boolean}){
 const rows=repeated?["表表裏","表裏表","裏表表"]:["表表","表裏","裏表","裏裏"];
 const shown=repeated&&stage===0?rows.slice(0,1):rows;
 return <figure style={frame}><Caption>{repeated?(stage===0?"一つの並び：表・表・裏":"表が出る位置を変えた三つの列"):"硬貨を二回投げた結果"}</Caption>
  <div style={grid(repeated?1:2)}>{shown.map((row,i)=>{
   const select=repeated?stage>0||i===0:complement?stage>0&&row!=="裏裏":stage>0&&[...row].filter(x=>x==="表").length===1;
   return <div key={row} style={{...cell(select),display:"flex",alignItems:"center",justifyContent:"center",gap:8,opacity:complement&&stage>0&&row==="裏裏" ? .35 : 1}}>
    {[...row].map((value,j)=><span key={j} style={{color:value==="表"?blue:ink,fontSize:16}}>{value}</span>)}
    {repeated&&stage>=2&&<span style={{marginLeft:10}}><Math text={m`$\frac18$`}/></span>}
   </div>;
  })}</div>
  {complement&&stage>0&&<Caption>除いた列：裏裏</Caption>}
  {!complement&&!repeated&&stage>0&&<Caption><Math text={m`「表がちょうど一回」$=\{\text{表裏},\text{裏表}\}$`}/></Caption>}
 </figure>;
}
function BagLabel({x,y,text,color=ink,width=106}:{x:number;y:number;text:string;color?:string;width?:number}){
 return <foreignObject x={x-width/2} y={y-18} width={width} height="36">
  <div className="ma-bag-label" style={{color}}><MathText text={text}/></div>
 </foreignObject>;
}
function Balls({stage,replace=false,reduce=true}:{stage:number;replace?:boolean;reduce?:boolean}){
 const position=usePosition(replace?stage:0,reduce,1050);
 const s=reduce&&replace?stage:position;
 const settled=!replace||s===stage;
 const out=s<=1?s:2-s;
 const pitch=280/bagBalls.length;
 const start=38+pitch*out,divider=36+initialBag.red*pitch;
 const {red:reds,blue:blues,total}=contentsAfterRed(replace?stage:0);
 const label=`袋の中は赤玉${reds}個、青玉${blues}個、全部で${total}個${replace&&stage===1?"。最初に引いた赤玉は袋の外":""}`;
 return <figure className="ma-bag" data-position={s} data-changing={!settled||undefined}>
  <svg viewBox="0 0 320 162" role="img" aria-label={settled?label:stage===1?"赤玉を取り出しています。":"赤玉を袋に戻しています。"}>
   {(replace||stage>0)&&<>
    <path d={`M${start} 52V43H${divider-2}V52`} stroke={red} strokeWidth="2.5" fill="none"/>
    {settled&&<BagLabel x={(start+divider-2)/2} y={20} text={`赤玉 $${reds}$ 個`} color={red}/>}
    {!replace&&<>
     <path d={`M${divider+2} 52V43H314V52`} stroke={ballBlue} strokeWidth="2.5" fill="none"/>
     <BagLabel x={(divider+2+314)/2} y={20} text={`青玉 $${blues}$ 個`} color={ballBlue}/>
    </>}
   </>}
   {bagBalls.map((name,i)=>{
    const x=36+pitch*(i+.5)-(i===0?(10+pitch/2)*out:0),isRed=name.startsWith("R");
    return <g key={name}>
     <circle cx={x} cy="82" r="21" fill={isRed?red:blueFill} stroke={isRed?red:ballBlue} strokeWidth="2.5"/>
     <BagLabel x={x} y={81} text={`$${name}$`} width={47} color={isRed?"#fff":ink}/>
    </g>;
   })}
   <path d={`M${start} 112V121H314V112`} stroke={ink} strokeWidth="2.5" fill="none"/>
   {settled&&<BagLabel x={(start+314)/2} y={142} text={`全部 $${total}$ 個`}/>}
   {settled&&s===1&&<BagLabel x={34} y={142} text="袋の外" width={68}/>}
  </svg>
 </figure>;
}
function PairCards({stage}:{stage:number}){
 const names=bagBalls,pairs=names.flatMap((a,i)=>names.slice(i+1).map(b=>[a,b]));
 return <figure style={frame}><Caption><Math text={m`$R$ は赤玉、$B$ は青玉（全 $${pairs.length}$ 組）`}/></Caption><div style={grid(2)}>
  {pairs.map(([a,b])=><div key={a+b} style={{...cell(stage>0&&a.startsWith("R")&&b.startsWith("R"),red),padding:"3px 1px",fontSize:16}}><Formula tex={m`\{{\color{${a.startsWith("R")?red:ballBlue}}{${a}}},{\color{${b.startsWith("R")?red:ballBlue}}{${b}}}\}`}/></div>)}
 </div></figure>;
}
// The first pass and the worked example have different bags. The second
// draw uses the same probabilities because the first ball is returned.
function ProbabilityPaths({stage}:{stage:number}){
 const {total,branches,denominator}=drawPaths(firstTree);
 const {red:reds,blue:blues}=firstTree;
 const options=branches.map(({first})=>({
   color:first==="red"?"赤":"青",tint:first==="red"?red:ballBlue,prob:drawFraction(firstTree[first],total,"frac"),
 }));
 const leaves=branches.flatMap((branch,i)=>branch.leaves.map(({selected,ways},j)=>({
   ...options[j],name:options[i].color+"・"+options[j].color,selected,
   result:drawFraction(ways,denominator,"frac"),
 })));
 const active=(index:number)=>leaves[index].selected&&(index<2||stage>=2);
 return <figure style={frame}>
  <Caption><Math text={m`赤玉 $${reds}$ 個・青玉 $${blues}$ 個`}/></Caption>
  <div style={{position:"relative",height:stage===0?176:226,fontSize:16}} role="group" aria-label="上から一回目、二回目へ進む樹形図。枠の経路をたどる。">
   <svg viewBox={`0 0 100 ${stage===0?176:218}`} preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%"}} aria-hidden="true">
    {[25,75].map((x,i)=><path key={x} d={`M50 8 L${x} 57`} stroke={stage>=2||i===0?blue:"#bdcbd6"} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke"/>)}
    {[12.5,37.5,62.5,87.5].map((x,i)=><path key={x} d={`M${i<2?25:75} 85 L${x} 138`} stroke={active(i)?blue:"#bdcbd6"} fill="none" strokeWidth={active(i)?2.5:1.5} vectorEffect="non-scaling-stroke"/>)}
   </svg>
   {options.map((r,i)=><div key={r.color} style={{position:"absolute",left:`${25+50*i}%`,top:43,transform:"translateX(-50%)",background:"var(--panel,#fff)",padding:"4px 6px",border:`1.5px solid ${stage>=2||i===0?blue:"#d5dfe8"}`,borderRadius:7,display:"flex",alignItems:"center",gap:5}}><span style={{color:r.tint}}>{r.color}</span><Math text={`$${r.prob}$`}/></div>)}
   {leaves.map((leaf,i)=><div key={leaf.name} style={{position:"absolute",left:`${i*25}%`,top:132,width:"25%",textAlign:"center"}}>
    <div style={{display:"inline-flex",alignItems:"center",gap:3,background:"var(--panel,#fff)",padding:"4px 1px",border:`1.5px solid ${active(i)?blue:"#d5dfe8"}`,borderRadius:7}}><span style={{color:leaf.tint}}>{leaf.color}</span><Math text={`$${leaf.prob}$`}/></div>
    {stage>=1&&active(i)&&<div style={{fontSize:14,marginTop:5}}>{leaf.name}<div><Math text={`$${leaf.result}$`}/></div></div>}
   </div>)}
  </div>
  {stage===1&&<Caption><Math text={m`赤・青：$${options[0].prob}\times${options[1].prob}=${leaves[1].result}$`}/></Caption>}
 </figure>;
}
function DiceRectangle({stage}:{stage:number}){
 const faces=[1,2,3,4,5,6];
 return <figure style={frame}>
  <div style={{display:"grid",gridTemplateColumns:"auto 1.5rem repeat(6,minmax(0,1fr))",gap:3,alignItems:"center",fontSize:14,textAlign:"center"}}>
   <span style={{gridColumn:"3 / span 6"}}>二回目</span>
   <span style={{gridColumn:1,gridRow:"3 / span 6",writingMode:"vertical-rl",textOrientation:"upright"}}>一回目</span>
   <span style={{gridColumn:"1 / span 2",gridRow:2}}/>{faces.map(n=><Math key={"h"+n} text={`$${n}$`}/>)}
   {faces.map(a=><div key={a} style={{display:"contents"}}>
    <Math text={`$${a}$`}/>
    {faces.map(b=>{
     const row=a>=4,col=stage>0&&b%3===0;
     const fill=row&&col?blue:row?"#d3e9ea":col?"#f7e6c7":"transparent";
     return <span key={b} style={{...cell(row||col,row?blue:gold),background:fill,minHeight:23,padding:1}}/>;
    })}
   </div>)}
  </div>
 </figure>;
}
function BallMark({isRed}:{isRed:boolean}){
 return <circle r="8" fill={isRed?red:blueFill} stroke={isRed?red:ballBlue} strokeWidth="2"/>;
}
function PosteriorPaths({stage,reduce}:{stage:number;reduce:boolean}){
 const boxes=[{name:"A",redCount:3,weight:1},{name:"B",redCount:2,weight:2}];
 const weighted=stage>=1,gathered=stage>=2;
 const descriptions=[
  "箱Aに赤玉3個と青玉2個、箱Bに赤玉2個と青玉3個。",
  "箱Bの玉は一つを丸二つで表す。Aは赤3・青2個分、Bは赤4・青6個分。",
  "残った赤は箱Aから3個分、箱Bから4個分。",
  "赤7個分のうち、箱Aから来た3個分を枠で囲んでいる。",
 ];
 return <figure style={frame}>
  <div className="ma-grouping-scene" data-reduce={reduce} role="img" aria-label={descriptions[stage]}>
   <svg viewBox="0 0 288 100" style={{display:"block",width:"100%"}} aria-hidden="true">
    {boxes.map((box,row)=><g key={box.name} data-box={box.name}>
     {Array.from({length:5},(_,ball)=>Array.from({length:box.weight},(_,copy)=>{
      const isRed=ball<box.redCount,unit=ball*box.weight+copy;
      const inGroup=gathered&&isRed;
      const shift=weighted&&box.weight===2?(copy===0?-9.5:9.5):0;
      const x=inGroup?(row===0?62:154)+24*unit:62+46*ball+shift;
      const y=inGroup?42:28+44*row;
      const visible=(weighted||copy===0)&&(!gathered||isRed);
      return <g key={unit} className="ma-grouping-moving" style={{transform:`translate(${x}px,${y}px)`,opacity:visible?1:0}}>
       <BallMark isRed={isRed}/>
      </g>;
     }))}
    </g>)}
    {stage===3&&<rect x="48" y="28" width="76" height="28" rx="10" fill="none" stroke="currentColor" strokeWidth="2"/>}
   </svg>
   {boxes.map((box,row)=><span key={box.name} className="ma-posterior-label" aria-hidden="true" style={
    gathered?{left:`${(row===0?86:190)/288*100}%`,top:"75%",transform:"translate(-50%,-50%)"}:{left:0,top:`${28+44*row}%`,transform:"translateY(-50%)"}
   }><MathText text={`箱 $${box.name}$`}/></span>)}
  </div>
  {stage===0&&<Caption><span className="ma-ball-key">
   {[true,false].map(isRed=><span key={String(isRed)}><svg viewBox="-10 -10 20 20" width="15" height="15" aria-hidden="true"><BallMark isRed={isRed}/></svg>{isRed?"赤玉":"青玉"}</span>)}
  </span></Caption>}
  {stage===1&&<Caption><Math text={m`丸一つ分の確率は $\frac1{15}$ です。`}/></Caption>}
 </figure>;
}
function ExpectedOutcomes({stage,profit=false}:{stage:number;profit?:boolean}){
 const values=profit?(stage===0?[600,0,0,0]:[500,-100,-100,-100]):[0,0,0,2,2,5];
 return <figure style={frame}><Caption><Math text={profit?m`各結果の確率は $\frac14$。${stage===0?"受取額":"利益"}（円）`:m`各結果の確率は $\frac16$。同じ得点も別の結果です。`}/></Caption>
  <div style={grid(profit?4:3)}>{values.map((v,i)=><div key={i} style={{...cell(true,profit?(i===0?blue:ink):v===2?blue:v===5?gold:ink),fontSize:16}}><Math text={`$${v}$`}/></div>)}</div>
  {!profit&&stage>=1&&<div style={grid(3)}>{[[0,m`\frac36`],[2,m`\frac26`],[5,m`\frac16`]].map(([v,p])=><div key={v} style={cell(true,v===2?blue:v===5?gold:ink)}><Math text={`$${v}$ 点`}/><div><Math text={`$${p}$`}/></div></div>)}</div>}
  {profit&&stage>=1&&<Caption><Math text={m`どの結果からも参加費 $100$ 円を引きます。`}/></Caption>}
 </figure>;
}
export default function MathAProbabilityStructure({kind,stage,reduce}:{kind:string;stage:number;reduce:boolean}){
 if(kind==="ma-probability-events")return <CoinRows stage={stage}/>;
 if(kind==="ma-probability-equal")return <Balls stage={stage}/>;
 if(kind==="ma-probability-pairs")return <PairCards stage={stage}/>;
 if(kind==="ma-probability-complement")return <CoinRows stage={stage} complement/>;
 if(kind==="ma-probability-union")return <DieCards kind="union" stage={stage}/>;
 if(kind==="ma-probability-tree")return <ProbabilityPaths stage={stage}/>;
 if(kind==="ma-probability-replacement")return <Balls stage={stage} replace reduce={reduce}/>;
 if(kind==="ma-probability-independent")return <DiceRectangle stage={stage}/>;
 if(kind==="ma-probability-repeated")return <CoinRows stage={stage} repeated/>;
 if(kind==="ma-probability-conditional")return <DieCards kind="conditional" stage={stage}/>;
 if(kind==="ma-probability-exclusive")return <DieCards kind="exclusive" stage={stage}/>;
 if(kind==="ma-probability-posterior")return <PosteriorPaths stage={stage} reduce={reduce}/>;
 if(kind==="ma-probability-mean")return <ExpectedOutcomes stage={stage}/>;
 if(kind==="ma-probability-profit")return <ExpectedOutcomes stage={stage} profit/>;
 return null;
}
