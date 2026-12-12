type Box = {left:number;right:number;top:number;bottom:number};
type Label = {value:number;x:number;y:number;anchor:"middle"|"start"|"end"};
type Tick = {value:number;at:number};

function apart(a:Box,b:Box){
 return a.right+2<=b.left||b.right+2<=a.left||a.bottom+2<=b.top||b.bottom+2<=a.top;
}

export function tickLabelWidth(value:number,size:number){
 return [...String(Number(value.toFixed(2)))].reduce((width,c)=>width+size*(c==="."?.32:c==="-"?.42:.61),0);
}

// The grid links the numbers to the axes. Keep all numbers outside the
// rectangle in which curves, auxiliary lines and asymptotes are drawn.
// If a point or its name extends into the margin, use the opposite margin.
// The coordinate along the grid line never changes.
export function coordinateTicks({width,height,size,grid,horizontal,vertical,occupied}:{
 width:number;height:number;size:number;grid:Box;
 horizontal:Tick[];vertical:Tick[];occupied:Box[];
}){
 const keep:Box[]=[],labels:Label[]=[];
 const place=(label:Label,alternative?:Label)=>{
  const span=tickLabelWidth(label.value,size);
  const left=label.x-(label.anchor==="middle"?span/2:label.anchor==="end"?span:0);
  const bounds={left,right:left+span,top:label.y-size*.92,bottom:label.y+size*.2};
  if(!keep.every(box=>apart(bounds,box)))return;
  if(left<1||bounds.right>width-1||bounds.top<1||bounds.bottom>height-1||!occupied.every(box=>apart(bounds,box))){
   if(alternative)place(alternative);
   return;
  }
  labels.push(label);keep.push(bounds);
 };
 for(const {value,at:x} of horizontal){
  place({value,x,y:grid.bottom+size+3,anchor:"middle"},{value,x,y:grid.top-8,anchor:"middle"});
 }
 for(const {value,at} of vertical){
  const y=at+size*.32;
  place({value,x:grid.left-7,y,anchor:"end"},{value,x:grid.right+7,y,anchor:"start"});
 }
 return labels;
}
