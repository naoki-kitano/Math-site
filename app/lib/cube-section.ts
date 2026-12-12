type Point = [number,number];
const sum=([x,y]:Point,[u,v]:Point):Point=>[x+u,y+v];
const midpoint=(a:Point,b:Point):Point=>{const [x,y]=sum(a,b);return [x/2,y/2];};

// Look towards A so the three faces meeting at A are in view. A view
// from above the opposite corner makes Q lie almost on the line PR.
// Project the vertices once, then bisect the projected edges (affine).
export function cubeSection(parallel=false) {
  const A:Point=[0,0],B:Point=[5,0],D:Point=[-3,parallel?-1.25:-1.9],E:Point=[0,5];
  const C=sum(B,D),F=sum(B,E),G=sum(C,E),H=sum(D,E);
  const points:Record<string,Point>={A,B,C,D,E,F,G,H};
  const offsets:Record<string,Point>={
    A:[18,-14],B:[18,0],C:[5,19],D:[-15,15],E:[-5,-19],F:[12,-17],G:[-19,-16],H:[-18,-9],
  };
  if(parallel){
    Object.assign(points,{P:midpoint(A,E),Q:midpoint(B,F),R:midpoint(C,G),S:midpoint(D,H)});
    Object.assign(offsets,{P:[16,-15],Q:[18,-6],R:[18,16],S:[-18,5]});
  }else{
    Object.assign(points,{P:midpoint(A,B),Q:midpoint(A,D),R:midpoint(A,E)});
    Object.assign(offsets,{P:[15,15],Q:[-19,-7],R:[-20,1]});
  }
  const visible=[["A","B"],["B","C"],["C","D"],["D","A"],["A","E"],["E","F"],["F","B"],["E","H"],["H","D"]];
  const hidden=[["F","G"],["G","H"],["G","C"]];
  const cut=parallel?["P","Q","R","S"]:["P","Q","R"];
  return {points,visible,hidden,offsets,cut,edges:cut.map((p,i)=>[p,cut[(i+1)%cut.length]])};
}
