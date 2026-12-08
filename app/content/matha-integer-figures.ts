import type {GeoFigure} from "./matha-geometry-figures";
export function integerFigure(slug:string,index:number):GeoFigure|null{
 if(slug==="ma-euclidean-algorithm"&&index===0){
  return {labels:Object.fromEntries("ABCDEFGH".split("").map(k=>[k,""])),measures:[["A","D","30",-17,0],["D","F","30",0,-13],["F","H","30",0,-13],["H","C","24",0,-13],["A","B","84",0,17]],caption:"横 $84$ から $30$ を2回取ると、右端に幅 $24$ が残ります。次は縦 $30$、横 $24$ の長方形を調べます。",points:{A:[0,0],B:[84,0],C:[84,30],D:[0,30],E:[30,0],F:[30,30],G:[60,0],H:[60,30]},edges:[["A","B"],["B","C"],["C","D"],["D","A"],["E","F"],["G","H"]]};
 }
 if(slug==="ma-mathematics-activities"&&index===0){
  const points:GeoFigure["points"]={A:[0,0],B:[24,0],C:[24,18],D:[0,18]},edges=[["A","B"],["B","C"],["C","D"],["D","A"]];
  for(let x=6;x<24;x+=6){points["V_"+x]=[x,0];points["W_"+x]=[x,18];edges.push(["V_"+x,"W_"+x]);}
  for(let y=6;y<18;y+=6){points["L_"+y]=[0,y];points["R_"+y]=[24,y];edges.push(["L_"+y,"R_"+y]);}
  return {caption:"一辺 $6$ cm の正方形が縦に3枚、横に4枚入るので、全部で12枚です。",points,edges,measures:[["A","D","18\\,\\mathrm{cm}",-27,0],["A","B","24\\,\\mathrm{cm}",0,18],["D","W_6","6",0,-14]],labels:Object.fromEntries(Object.keys(points).map(k=>[k,""]))};
 }
 if(slug==="ma-coordinates-space"){
  return {caption:index===0?"矢印は三つの軸の正方向。$P=(3,0,-2)$ は $y=0$ なので $xz$ 平面上です。図は空間の見取図で、軸の一単位は共通です。":"$P=(2,0,0)$ は $y,z$ の成分が$0$なので $x$ 軸上です。",points:index===0?{O:[0,0],x:[4,0],y:[1.8,1.8],z:[0,3],P:[3,-2],X:[3,0],Z:[0,-2]}:{O:[0,0],x:[4,0],y:[1.8,1.8],z:[0,3],P:[2,0]},edges:index===0?[["O","x"],["O","y"],["O","z"],["O","Z"]]:[["O","x"],["O","y"],["O","z"]],dashed:index===0?[["X","P"],["Z","P"]]:[],labels:{O:"O",x:"x",y:"y",z:"z",P:"P",X:"3",Z:"-2"},arrows:[["O","x"],["O","y"],["O","z"]]};
 }
 return null;
}
