type Box = {left:number;right:number;top:number;bottom:number};
type Label = {value:number;x:number;y:number;anchor:"middle"|"start"|"end"};
type Tick = {value:number;at:number};

function apart(a:Box,b:Box){
 return a.right+2<=b.left||b.right+2<=a.left||a.bottom+2<=b.top||b.bottom+2<=a.top;
}

// Positions are SVG units. Move a number across its own axis if a point,
// point name or another number is in the way. Never move the point or its
// grid line. If neither side is free, omit that number only.
export function coordinateTicks({width,height,size,axisX,axisY,horizontal,vertical,occupied}:{
 width:number;height:number;size:number;axisX:number;axisY:number;
 horizontal:Tick[];vertical:Tick[];occupied:Box[];
}){
 const keep=[...occupied],labels:Label[]=[];
 const leftNumbersFit=vertical.every(({value})=>axisX-8-textWidth(value,size)>=2);
 const place=(label:Label)=>{
  const span=textWidth(label.value,size);
  const left=label.x-(label.anchor==="middle"?span/2:label.anchor==="end"?span:0);
  const bounds={left,right:left+span,top:label.y-size*.92,bottom:label.y+size*.2};
  if(left<1||bounds.right>width-1||bounds.top<1||bounds.bottom>height-1||!keep.every(box=>apart(bounds,box)))return false;
  labels.push(label);keep.push(bounds);return true;
 };
 for(const {value,at:x} of horizontal){
  if(!place({value,x,y:axisY+size+3,anchor:"middle"}))place({value,x,y:axisY-8,anchor:"middle"});
 }
 for(const {value,at} of vertical){
  const y=at+size*.32;
  const left:Label={value,x:axisX-8,y,anchor:"end"};
  const right:Label={value,x:axisX+8,y,anchor:"start"};
  if(!place(leftNumbersFit?left:right))place(leftNumbersFit?right:left);
 }
 return labels;
}

function textWidth(value:number,size:number){
 return String(Number(value.toFixed(2))).length*size*.64;
}
