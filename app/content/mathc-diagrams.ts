export type Point=[number,number];
export type Plot={caption:string;axis?:[string,string];xTicksAbove?:boolean;xTickShifts?:Record<number,number>;xTicks?:number[];yTicks?:number[];yTicksRight?:boolean;limit:number;points:{at:Point;label:string;offset?:Point}[];labels?:{at:Point;text:string}[];paths:{points:Point[];arrow?:boolean;dashed?:boolean;color?:string}[]};
const m=String.raw;
const sample=(f:(t:number)=>Point,a:number,b:number,n=100)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n));
export const mathCPlots:Record<string,Plot>={
 "mc-polar-equation":{xTickShifts:{6:12},xTicks:[3,6],limit:7,caption:m`$r=6\cos\theta$ は中心 $(3,0)$、半径 $3$ の円。原点も曲線に含まれます。`,points:[{at:[3,0],label:"$C$"}],paths:[{points:sample(t=>[3+3*Math.cos(t),3*Math.sin(t)],0,2*Math.PI)}]}
};
