/** Label positions in SVG units. Geometry is projected before placing text,
 * so the same rule works on a circle, an oblique solid or a coordinate plot. */
export type XY = readonly [number, number];
export type Stroke = readonly [XY, XY];
export type LabelBox = { center: XY; width: number; height: number };
export type DrawingLabel = {
  anchor: XY;
  offset: XY;
  width: number;
  height: number;
  // A measurement may slide along its own segment. A point name must
  // remain close to its point, even in a crowded construction.
  along?: Stroke;
  /** Search the gaps between multiple nearby arcs, in projected units. */
  searchRadius?: number;
};
type Drawing = {
  width: number;
  height: number;
  dots: XY[];
  lines: Stroke[];
  circles?: { center: XY; radius: number }[];
  reserved?: LabelBox[];
};

function crosses([a, b]: Stroke, x: number, y: number, w: number, h: number) {
  // Separating axes of the box and segment.
  if (Math.abs(a[0]+b[0]-2*x)>2*w+Math.abs(b[0]-a[0]) ||
      Math.abs(a[1]+b[1]-2*y)>2*h+Math.abs(b[1]-a[1])) return false;
  const dx=b[0]-a[0], dy=b[1]-a[1];
  return Math.abs((x-a[0])*dy-(y-a[1])*dx) <= w*Math.abs(dy)+h*Math.abs(dx);
}

function* candidates({anchor:[x,y],offset,width,height,along,searchRadius}: DrawingLabel): Generator<XY> {
  yield [x+offset[0],y+offset[1]];
  if (along) {
    const [a,b]=along, dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy)||1;
    const nx=-dy/length, ny=dx/length;
    const pad=(width*Math.abs(nx)+height*Math.abs(ny))/2+6;
    for (const side of [-1,1]) {
      for (const fraction of [0,.18,-.18,.24,-.24,.32,-.32,.48,-.48,.58,-.58,.66,-.66,.75,-.75]) {
        yield [x+dx*fraction+nx*pad*side,y+dy*fraction+ny*pad*side];
      }
    }
  }
  const u=width/2+10, v=height/2+10;
  for(const [a,b] of [[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]]) {
    for(const f of a*b===0?[1,1.25,1.6,2.1]:[.87,1.17]) yield [x+a*u*f,y+b*v*f];
  }
  if(searchRadius){
    for(let r=20;r<=searchRadius;r+=4)for(let j=0;j<24;j++){
      const theta=Math.PI*j/12;
      yield [x+r*Math.cos(theta),y+r*Math.sin(theta)];
    }
  }
  // A vertical chord and a circle can meet at a steep angle. Try a
  // position to one side of the extended chord, outside the circle.
  if(!along)for (const i of [-1,1])for(const j of [-1,1]){
    yield [x+u*i*.92,y+v*j*1.62];
    yield [x+u*i*1.62,y+v*j*.92];
  }
}

// A compass trace occupies only a small part of a circle. Its missing
// part must leave room for nearby point names. Work in projected units.
export function arcStrokes([cx,cy]:XY,r:number,start:number,end:number): Stroke[]{
  const count=Math.max(1,Math.ceil(Math.abs(end-start)*36/Math.PI));
  const at=(i:number):XY=>{
    const t=start+(end-start)*i/count;
    return [cx+r*Math.cos(t),cy-r*Math.sin(t)];
  };
  return Array.from({length:count},(_,i)=>[at(i),at(i+1)]);
}

export function placeLabels(drawing: Drawing, labels: DrawingLabel[]): XY[] {
  const placed: LabelBox[]=[...(drawing.reserved??[])];
  return labels.map(label=>{
    const {anchor,offset,along,width,height}=label, w=width/2+2, h=height/2+2;
    let best:XY=anchor, cost=Infinity;
    for(const [left,top] of candidates(label)){
      const x=Math.max(w,Math.min(drawing.width-w,left));
      const y=Math.max(h,Math.min(drawing.height-h,top));
      let score=Math.hypot(x-anchor[0]-offset[0],y-anchor[1]-offset[1]);
      const distance=Math.hypot(x-anchor[0],y-anchor[1]);
      for (const p of drawing.dots) {
        const dx=Math.abs(x-p[0]), dy=Math.abs(y-p[1]);
        if (dx<w+5&&dy<h+5) score+=2000;
        // Never associate a letter with a closer, unrelated point.
        if (!along && Math.hypot(dx,dy)<distance-1) score+=300;
      }
      for (const box of placed) {
        if(Math.abs(x-box.center[0])<w+box.width/2 && Math.abs(y-box.center[1])<h+box.height/2) score+=1500;
      }
      if (score>=cost) continue;
      for(const line of drawing.lines) {
        if(crosses(line,x,y,w,h)) score+=120;
      }
      for(const circle of drawing.circles??[]) {
        const dx=Math.abs(x-circle.center[0]), dy=Math.abs(y-circle.center[1]);
        if(Math.hypot(Math.max(0,dx-w),Math.max(0,dy-h))<=circle.radius &&
           Math.hypot(dx+w,dy+h)>=circle.radius) score+=120;
      }
      if(score<cost) {
        best=[Number(x.toFixed(3)),Number(y.toFixed(3))];
        cost=score;
        if(!score) break;
      }
    }
    placed.push({center:best,width,height});
    return best;
  });
}

// A point travels linearly from start to finish. Give its name one offset
// for the whole trip, without flipping sides as it passes other points.
// Relative motion is also linear, so the minimum separation is the distance
// from the origin to a segment. Checking only the two stops misses crossings.
function closest(a:Stroke,b:Stroke){
  const x=a[0][0]-b[0][0],y=a[0][1]-b[0][1];
  const dx=a[1][0]-b[1][0]-x,dy=a[1][1]-b[1][1]-y;
  const t=Math.max(0,Math.min(1,-(x*dx+y*dy)/(dx*dx+dy*dy||1)));
  return Math.hypot(x+dx*t,y+dy*t);
}
export function trackingOffsets(paths:Stroke[],endpoints:XY[],reserved:XY[]){
  const fixed=(p:XY):Stroke=>[p,p];
  const marks=paths.concat(endpoints.map(fixed));
  const labels=reserved.map(fixed);
  const options=paths.map(path=>{
    const choices:{track:Stroke;offset:XY;cost:number}[]=[];
    for(const radius of [22,26,32,39])for(let j=0;j<24;j++){
      const angle=j*Math.PI/12;
      const offset:XY=[radius*Math.cos(angle),radius*Math.sin(angle)];
      const move=([x,y]:XY):XY=>[x+offset[0],y+offset[1]];
      const track:Stroke=[move(path[0]),move(path[1])];
      // A fixed origin needs a quadrant, clear of both coordinate axes.
      if(path[0][0]===path[1][0]&&path[0][1]===path[1][1]&&offset.some(delta=>Math.abs(delta)<13))continue;
      if(track.some(([x,y])=>x<16||x>308||y<18||y>224))continue;
      if(marks.some(mark=>closest(track,mark)<21))continue;
      if(labels.some(label=>closest(track,label)<27))continue;
      // Prefer a normal to the trace, and the side away from parallel traces.
      const clearance=Math.min(...paths.map(p=>Math.min(...p.map(v=>closest(fixed(v),track)),
        ...track.map(v=>closest(fixed(v),p)))));
      choices.push({track,offset,cost:radius+3*Math.max(0,19-clearance)});
    }
    return choices.sort((a,b)=>a.cost-b.cost);
  });
  const result:XY[]=[];
  const visit=(index:number):boolean=>{
    if(index===options.length)return true;
    for(const {track,offset} of options[index]){
      if(labels.some(label=>closest(track,label)<27))continue;
      labels.push(track);
      result.push(offset);
      if(visit(index+1))return true;
      result.pop();labels.pop();
    }
    return false;
  };
  if(!visit(0))throw Error("Moving point names require a larger frame");
  return result;
}
