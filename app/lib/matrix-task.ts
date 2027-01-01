export type SquareArray=[number,number,number,number];
export type MatrixSum={op:"sum";a:SquareArray;b:SquareArray};
export type Sales={op:"sales";a:SquareArray;b:[number,number]};
export type Order={op:"order";a:SquareArray;b:SquareArray};
export type MatrixTask=MatrixSum|Sales|Order;

export const matrixTex=([a,b,c,d]:SquareArray)=>String.raw`\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}`;
export const columnTex=([a,b]:[number,number])=>String.raw`\begin{pmatrix}${a}\\${b}\end{pmatrix}`;
export function sumMatrix({a,b}:MatrixSum):SquareArray{
  return [a[0]+b[0],a[1]+b[1],a[2]+b[2],a[3]+b[3]];
}
const entry=(a:SquareArray,b:SquareArray,row:number,col:number)=>
  a[2*row]*b[col]+a[2*row+1]*b[col+2];

export function orderedProducts({a,b}:Order){
  const multiply=(l:SquareArray,r:SquareArray):SquareArray=>
    [entry(l,r,0,0),entry(l,r,0,1),entry(l,r,1,0),entry(l,r,1,1)];
  const ab=multiply(a,b),ba=multiply(b,a);
  // One difference is a proof of inequality. A match is not a proof of equality.
  const different=ab.findIndex((v,i)=>v!==ba[i]);
  const place=different<0?1:different;
  return {ab,ba,equal:different<0,row:Math.floor(place/2),col:place%2};
}
export function pairings(task:Sales|Order){
  const {a,b}=task;
  const {row,col}=task.op==="order"?orderedProducts(task):{row:0,col:0};
  return [0,1].map(i=>{
    const reverse=task.op==="order"&&i===1;
    const selected=task.op==="sales"?i:row;
    const left=reverse?b:a;
    const right=reverse?a:b;
    const [u,v]=[left[2*selected],left[2*selected+1]];
    const [p,q]=[right[col],right[task.op==="sales"?1:col+2]];
    return {reverse,row:selected,col,u,v,p,q,total:u*p+v*q};
  });
}
