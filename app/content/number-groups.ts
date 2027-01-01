import type {Example} from "./lessons";
const m=String.raw;
type Worked=Pick<Example,"prompt"|"steps">;
export type Shares={mode:"shares";total:number;first:number;second:number};
export type Discount={mode:"discount";price:number;percent:number};
export type Factors={mode:"factors";leaves:[number,number,number,number]};
export type Common={mode:"common";shared:[number,number,number];other:[number,number]};
export type NumberGroupTask=Shares|Discount|Factors|Common;

export function shareExample():Worked{
  const task:Shares={mode:"shares",total:32,first:3,second:5};
  const {first,second,total}=task,n=first+second,value=total/n;
  return {
    prompt:m`$${total}$ 個を $${first}:${second}$ に分けます。二つの個数を求めなさい。`,
    steps:[{title:"",text:m`合わせて $${first}+${second}=${n}$ 組。$1$ 組は $${total}\div${n}=${value}$ 個です。`,
      tex:m`${value}\times${first}=${value*first},\quad ${value}\times${second}=${value*second}`,
      drawing:{kind:"number-groups",task,workingTex:""}}]
  };
}

export function discountExample():Worked{
  const task:Discount={mode:"discount",price:300,percent:20};
  const {price,percent}=task,parts=100/percent;
  return {
    prompt:m`$${price}$ 円の品物を $${percent}\%$ 引きで買います。支払う金額を求めなさい。`,
    steps:[{title:"",text:m`$${percent}\%$ は元の値段の $\dfrac1{${parts}}$。支払うのは残りの $\dfrac{${parts-1}}{${parts}}$ です。`,
      tex:m`${price}\times\dfrac{${parts-1}}{${parts}}=${price*(parts-1)/parts}\ \text{円}`,
      drawing:{kind:"number-groups",task}}]
  };
}

export function factorExample():Worked{
  const task:Factors={mode:"factors",leaves:[2,3,2,5]};
  const [a,b,c,d]=task.leaves,x=a*b,y=c*d;
  return {
    prompt:m`$${x*y}$ を素因数分解しなさい。`,
    steps:[{title:"",text:m`$${x*y}=${x}\times${y}$ と分けます。$${x}$ と $${y}$ をさらに分け、素数だけになったら終わりです。`,
      tex:m`${x*y}=${a}\times${b}\times${c}\times${d}=${a}^2\times${b}\times${d}`,
      drawing:{kind:"number-groups",task}}]
  };
}

export function commonExample():Worked{
  const task:Common={mode:"common",shared:[2,2,3],other:[2,3]};
  const {shared,other:[u,v]}=task;
  const g=shared.reduce((a,b)=>a*b);
  return {
    prompt:m`$${g*u}$ と $${g*v}$ の最大公約数を求め、何を表す数か答えなさい。`,
    steps:[{title:"",text:m`両方にある素因数を一つずつ組にして取り出します。残りの $${u}$ と $${v}$ の公約数は $1$ だけなので、$${g}$ が両方を割り切る最大の正の整数です。`,
      tex:m`${shared.join("\\times")}=${g}`,drawing:{kind:"number-groups",task}}]
  };
}
