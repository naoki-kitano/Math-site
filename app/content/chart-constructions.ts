import type {Example} from "./lessons";
const m=String.raw;
type Worked=Pick<Example,"prompt"|"steps">;

export type RequestTask={mode:"requests";items:{name:string;count:number}[]};
export type SizeTask={mode:"bubble";people:number;radius:number;after:number};
export type DaysTask={mode:"week";visits:number[]};
export type TableTask={mode:"table";a:number[];cell:number;whole:boolean;shops:string[];breads:string[]};
export type ChartTask=RequestTask|SizeTask|DaysTask|TableTask|{mode:"dimensions"};

export function ranked({items}:RequestTask){
  const sorted=[...items].sort((a,b)=>b.count-a.count);
  const total=sorted.reduce((n,item)=>n+item.count,0);
  let sum=0;
  const bars=sorted.map(item=>{
    sum+=item.count;
    return {...item,sum,share:100*sum/total};
  });
  return {bars,total};
}

export function requestExample():Worked{
  const task:RequestTask={mode:"requests",items:[{name:"座席",count:6},{name:"蔵書",count:5},{name:"開室時間",count:9}]};
  const {bars,total}=ranked(task);
  const [a,b]=bars;
  return {
    prompt:m`図書室への要望は${task.items.map(d=>m`${d.name} $${d.count}$ 件`).join("、")}です。パレート図での順序と、上位二項目の累積比率を求めなさい。`,
    steps:[
      {title:"",text:m`棒は件数の多い順に、${bars.map(d=>d.name).join("、")}。折れ線は左から足した件数を全 $${total}$ 件で割った割合です。`,
       tex:m`\frac{${a.count}+${b.count}}{${total}}=${b.share}\%`,drawing:{kind:"chart-steps",task}}
    ]
  };
}

export function bubbleSize({people,radius,after}:SizeTask){
  const ratio=after/people;
  return {ratio,scale:Math.sqrt(ratio),next:radius*Math.sqrt(ratio)};
}
export function sizeExample():Worked{
  const task:SizeTask={mode:"bubble",people:30,radius:2,after:120};
  const {people,radius,after}=task,{ratio,scale,next}=bubbleSize(task);
  return {
    prompt:m`円の面積を人数に比例させます。$${people}$ 人を半径 $${radius}$ の円で表すとき、$${after}$ 人を表す円の半径とその理由を答えなさい。`,
    steps:[
      {title:"",text:m`面積は $${after}\div${people}=${ratio}$ 倍です。半径を $${scale}$ 倍にすると縦も横も $${scale}$ 倍で、面積が $${ratio}$ 倍になります。`,
       tex:m`\text{半径}\quad ${radius}\times\sqrt{${ratio}}=${next}`,drawing:{kind:"chart-steps",task}}
    ]
  };
}

export function daysExample():Worked{
  const task:DaysTask={mode:"week",visits:[20,35,25,15,30,40,25]};
  return {
    prompt:m`図書室の利用者は月曜から日曜まで順に $${task.visits.join(",")}$ 人でした。日ごとの変化を表すのに適したグラフと理由を答えなさい。`,
    steps:[
      {title:"",text:"折れ線グラフなら、曜日順に点を結ぶので、木曜から土曜にかけて増え続けたことが線の傾きで分かります。",
       drawing:{kind:"chart-steps",task}}
    ]
  };
}
