export type Point=[number,number];
export type Plot={caption:string;axis?:[string,string];xTicksAbove?:boolean;xTickShifts?:Record<number,number>;xTicks?:number[];yTicks?:number[];yTicksRight?:boolean;limit:number;points:{at:Point;label:string;offset?:Point}[];labels?:{at:Point;text:string}[];paths:{points:Point[];arrow?:boolean;dashed?:boolean;color?:string}[]};
const m=String.raw;
const sample=(f:(t:number)=>Point,a:number,b:number,n=100)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n));
export const mathCPlots:Record<string,Plot>={
 "mc-ellipse":{xTickShifts:{"-5":-15,5:13},xTicks:[-5,5],limit:6,caption:m`$\frac{x^2}{25}+\frac{y^2}9=1$。長半径は $5$、短半径は $3$、焦点は $(\pm4,0)$。`,points:[{at:[4,0],label:"$F_2$"},{at:[-4,0],label:"$F_1$"},{at:[0,3],label:"$(0,3)$",offset:[30,-23]}],paths:[{points:sample(t=>[5*Math.cos(t),3*Math.sin(t)],0,2*Math.PI)}]},
 "mc-hyperbola":{xTickShifts:{"-3":17,3:-12},xTicks:[-5,-3,3,5],limit:6,caption:m`$\frac{x^2}9-\frac{y^2}{16}=1$。頂点は $(\pm3,0)$、焦点は $(\pm5,0)$、点線は漸近線です。`,points:[{at:[5,0],label:"$F_2$"},{at:[-5,0],label:"$F_1$"}],paths:[{points:sample(t=>[3*Math.cosh(t),4*Math.sinh(t)],-1.1,1.1)},{points:sample(t=>[-3*Math.cosh(t),4*Math.sinh(t)],-1.1,1.1)},{points:[[-4.5,-6],[4.5,6]],dashed:true},{points:[[-4.5,6],[4.5,-6]],dashed:true}]},
 "mc-parametric-elimination":{limit:6,caption:m`$x=t^2,y=t+3$、$t\geqq0$。実線が軌跡、点線は同じ方程式でも範囲外の部分です。`,points:[{at:[0,3],label:"$(0,3)$",offset:[-32,-22]}],paths:[{points:sample(t=>[t*t,t+3],0,Math.sqrt(5.5))},{points:sample(t=>[t*t,t+3],-Math.sqrt(5.5),0),dashed:true}]},
 "mc-parametric-ellipse":{limit:4,caption:m`$x=3\cos t,y=2\sin t$。$t=0$ から $t=\frac\pi2$ へ、右端から上へ進みます。`,points:[{at:[3,0],label:"$t=0$",offset:[0,10]},{at:[0,2],label:m`$t=\frac\pi2$`,offset:[0,-36]}],paths:[{points:sample(t=>[3*Math.cos(t),2*Math.sin(t)],0,2*Math.PI)},{points:sample(t=>[3*Math.cos(t),2*Math.sin(t)],.1,.7),arrow:true}]},
 "mc-polar-equation":{xTickShifts:{6:12},xTicks:[3,6],limit:7,caption:m`$r=6\cos\theta$ は中心 $(3,0)$、半径 $3$ の円。原点も曲線に含まれます。`,points:[{at:[3,0],label:"$C$"}],paths:[{points:sample(t=>[3+3*Math.cos(t),3*Math.sin(t)],0,2*Math.PI)}]}
};
