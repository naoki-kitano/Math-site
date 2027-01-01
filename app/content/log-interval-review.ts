import {logIntervals,type LogInterval} from "../lib/log-interval";
import type {ReviewAlternate} from "./review-alternates";

const e="logarithmic-equations-",c="chapter-five-check-";
export const logIntervalGroups:readonly Record<string,string[]>[]=[
  {
    "真数条件を満たす半直線":[e+"ready-log-inequality-1-v1"],
    "真数条件が左端を決める区間":[e+"practice-log-inequality-3-v1"],
    "二つの真数をともに正にして比較する":[e+"practice-log-inequality-5-v1"],
  },
  {
    "大小を逆にし下限を求める":[e+"guided-log-inequality-2-v1"],
    "大小を逆にし真数条件と重ねる":[e+"practice-log-inequality-4-v1",e+"review-log-inequality-6-v1"],
  },
  {
    "真数条件が左端を決める区間":[c+"log-increasing-inequality-basic-v1"],
    "二つの真数をともに正にして比較する":[c+"log-increasing-inequality-retry-v1"],
  },
];

const m=String.raw;
function retry(task:LogInterval,prompt:string,domain:string,comparison:string,why:string):ReviewAlternate{
  const {solution}=logIntervals(task);
  const hint="end" in task.right?"両方の真数が正になる範囲を先に求めます。":"真数を正にする条件を書き、底を $1$ と比べます。";
  return {kind:"paper",prompt,hint,steps:[
    {title:"真数条件",text:domain},
    {title:"真数を比べる",text:comparison},
    {title:"二つの条件を重ねる",text:why,tex:solution,drawing:{kind:"log-interval",task,workingTex:""}},
  ],answer:"$"+solution+"$。"};
}

export const logIntervalAlternates:Record<string,ReviewAlternate>={
  [e+"ready-log-inequality-1-v1"]:retry({base:3,left:0,right:{power:2},relation:">"},
    m`$\log_3 x>2$ を解きなさい。`,m`真数は $x$ なので、$x>0$ です。`,
    m`$2=\log_3 9$。底が $3>1$ なので、向きを保って $x>9$ です。`,
    m`$9$ より大きい数は必ず正です。`),
  [e+"guided-log-inequality-2-v1"]:retry({base:{reciprocalOf:3},left:0,right:{power:2},relation:"<="},
    m`$\log_{\frac13}x\le2$ を解きなさい。`,m`真数は $x$ なので、$x>0$ です。`,
    m`$(\frac13)^2=\frac19$。底が $0$ と $1$ の間なので、真数が大きいほど値は小さく、$x\ge\frac19$ です。`,
    m`$\frac19$ 以上なら正です。等号があるので $\frac19$ も含みます。`),
  [e+"practice-log-inequality-3-v1"]:retry({base:2,left:1,right:{power:2},relation:"<"},
    m`$\log_2(x-1)<2$ を解きなさい。`,m`$x-1>0$ より $x>1$ です。`,
    m`$2=\log_2 4$。底が $2>1$ なので $x-1<4$、つまり $x<5$ です。`,
    m`左端では真数が $0$、右端では両辺が等しくなるため、両端を除きます。`),
  [e+"practice-log-inequality-5-v1"]:retry({base:2,left:-2,right:{end:6},relation:"<="},
    m`$\log_2(x+2)\le\log_2(6-x)$ を解きなさい。`,m`$x+2>0$ と $6-x>0$ より $-2<x<6$ です。`,
    m`底が $2>1$ なので $x+2\le6-x$。$2x\le4$ より $x\le2$ です。`,
    m`$x=-2$ では左の真数が $0$ です。$x=2$ では両方の真数が $4$ で、等号が成り立ちます。`),
  [c+"log-increasing-inequality-basic-v1"]:retry({base:3,left:-2,right:{power:2},relation:"<"},
    m`$\log_3(x+2)<2$ を解きなさい。`,m`$x+2>0$ より $x>-2$ です。`,
    m`$2=\log_3 9$。底が $3>1$ なので $x+2<9$、つまり $x<7$ です。`,
    m`左端では真数が $0$、右端では両辺が等しくなるため、両端を除きます。`),
  [c+"log-increasing-inequality-retry-v1"]:retry({base:3,left:3,right:{end:11},relation:"<="},
    m`$\log_3(x-3)\le\log_3(11-x)$ を解きなさい。`,m`$x-3>0$ と $11-x>0$ より $3<x<11$ です。`,
    m`底が $3>1$ なので $x-3\le11-x$。$2x\le14$ より $x\le7$ です。`,
    m`$x=3$ では左の真数が $0$ です。$x=7$ では両方の真数が $4$ で、等号が成り立ちます。`),
};
