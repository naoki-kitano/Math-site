import type {Example} from "./lessons";

// Endpoints are hundredths, kept as integers until they are printed.
// The worked pair uses the same two bounds and opposite multipliers.
export type DecadeTask={power:21|-21};
export function logBounds({power}:DecadeTask){
  if(power!==21&&power!==-21)throw Error("Expected the given power or its reciprocal");
  const endpoints=[30,31].map(n=>n*power);
  const low=Math.min(...endpoints),high=Math.max(...endpoints);
  const floor=Math.floor(low/100);
  if(low<=100*floor||high>=100*(floor+1))throw Error("Need an interval strictly between two integers");
  const places=power>0?floor+1:-floor;
  return {endpoints,low,high,floor,places};
}
export const hundredths=(n:number)=>(n/100).toFixed(2);

const m=String.raw;
type Item=Pick<Example,"title"|"id"|"guidedIds">&{decade:DecadeTask};

export function decadeExample({decade,...meta}:Item):Example{
  const {power}=decade;
  const {low,high,floor,places}=logBounds(decade);
  const value=m`2^{${power}}`,log=m`\log(${value})`;
  const ask=power>0?"は何桁ですか。":"で、最初に $0$ 以外の数字が現れるのは小数第何位ですか。";
  const prompt=m`$${value}$ ${ask}$0.30<\log 2<0.31$ を使いなさい。底は $10$ です。`;
  const lead=power>0?"桁数は、どの二つの $10$ の累乗に挟まれるかで決まります。":
    "小数の位を調べるため、$10$ の負の累乗と比べます。";
  const scale=power>0?m`両端を $${power}$ 倍しても、左右の順序は同じです。`:
    m`負の数 $${power}$ を掛けると、もとの右端 $0.31$ が左端になります。`;
  const where=power>0?
    m`対数は $${floor}$ と $${floor+1}$ の間です。$10^{${floor}}$ は $1$ の後に $0$ が $${floor}$ 個並ぶので、$${value}$ も $${places}$ 桁です。`:
    m`対数は $${floor}$ と $${floor+1}$ の間です。$10^{${floor}}=0.${"0".repeat(places-1)}1$ なので、小数第 $${places-1}$ 位までは $0$、最初の $0$ 以外の数字は第 $${places}$ 位です。`;
  return {...meta,prompt,steps:[
    {title:"",text:lead+"指数を対数の前に出します。",tex:m`${log}=${power}\log 2`},
    {title:"",text:scale,tex:m`${hundredths(low)}<${log}<${hundredths(high)}`,
      drawing:{kind:"decade",task:decade}},
    {title:"",text:where,tex:m`10^{${floor}}<${value}<10^{${floor+1}}`}
  ]};
}
