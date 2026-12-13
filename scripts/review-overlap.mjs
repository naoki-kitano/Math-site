// Editorial audit only. These signatures cover a small, explicit grammar.
// A match may be legitimate (e.g. assessing a *proposed* transformation).
// Keep the two formulas for inspection. Never remove an exercise or change a
// learner's record on the basis of these comparisons.
function gcd(a,b){
 while(b)[a,b]=[b,a%b];
 return Math.abs(a);
}
const flip={"=":"=","<":">",">":"<","<=":">=",">=":"<="};

// Bring a single-variable polynomial relation to one side, reduce integer
// coefficients by their gcd and choose a positive leading coefficient.
// Reject unsupported notation instead of erasing parentheses or denominators.
export function polynomialRelation(formula){
 const t=formula.replace(/\^\{([1-4])\}/g,"^$1")
   .replace(/\\le(?:qq?)?(?![a-z])/g,"<=").replace(/\\ge(?:qq?)?(?![a-z])/g,">=").replace(/\s/g,"");
 // Include the unexpanded vertex form a(x-h)^2+k. Distribute the
 // leading sign over the whole square before normalizing the relation.
 const vertex=t.match(/^([+-]?)(\d{0,3})\(([xyz])([+-]\d{1,3})\)\^2([+-]\d{1,6})?(<=|>=|<|>|=)([+-]?\d{1,6})$/);
 if(vertex){
   const [,sign,number,x,translation,constant,operator,right]=vertex;
   const a=(sign==="-"?-1:1)*Number(number||1),b=Number(translation);
   const coefficient=n=>n<0?String(n):"+"+n;
   const term=a*b*b+Number(constant??0)-Number(right);
   if(!a||Math.abs(term)>999999)return;
   return polynomialRelation(a+x+"^2"+coefficient(2*a*b)+x+coefficient(term)+operator+"0");
 }
 const relation=t.match(/^([+\-\dxyz^]+)(<=|>=|<|>|=)([+\-\dxyz^]+)$/);
 if(!relation)return;
 const [,left,operator,right]=relation;
 const coefficients=[0,0,0,0,0];
 let variable;
 for(const [side,sign] of [[left,1],[right,-1]]){
   if(/[-+]{2}|[-+]$/.test(side))return;
   for(const term of side.match(/[+-]?[^+-]+/g)){
     const found=term.match(/^([+-]?)(\d{0,6})(?:([xyz])(?:\^([1-4]))?)?$/);
     if(!found)return;
     const [,prefix,integer,letter,power]=found;
     if(!integer&&!letter)return;
     if(letter){
       if(variable&&letter!==variable)return;
       variable=letter;
     }
     coefficients[letter?Number(power??1):0]+=sign*(prefix==="-"?-1:1)*Number(integer||1);
   }
 }
 while(coefficients.length&&!coefficients.at(-1))coefficients.pop();
 if(coefficients.length<2)return;
 const direction=coefficients.at(-1)>0?1:-1;
 const factor=direction*coefficients.reduce(gcd,0);
 return variable+(direction>0?operator:flip[operator])+":"+coefficients.map(x=>x/factor).join(",");
}

// When the requested quantities are angles or trigonometric ratios,
// uniformly scaling the sides preserves the answer. Compare squared sides
// so integer multiples of simple radicals stay exact. Do not apply this
// equivalence to a requested length or area.
function squaredLength(t){
 const length=t.match(/^([1-9]\d{0,2})?(?:\\sqrt(?:\{([1-9]\d{0,2})\}|([1-9])))?$/);
 if(!t||!length)return;
 return Number(length[1]??1)**2*Number(length[2]??length[3]??1);
}
function sideRatio(parts,symmetric=false){
 const lengths=parts.map(squaredLength);
 if(lengths.some(x=>!x))return;
 if(symmetric&&lengths[1]>lengths[2])[lengths[1],lengths[2]]=[lengths[2],lengths[1]];
 const divisor=lengths.reduce(gcd);
 return lengths.map(x=>x/divisor).join(",");
}
function angleKeys(text,keys){
 for(const line of text.split("\n")){
  const t=line.replace(/\s/g,"");
  for(const match of t.matchAll(/\$A=(\d{1,3})\^\\circ,a=([^,$=]+),b=([^,$=]+)\$/g)){
   const ratio=sideRatio(match.slice(2));
   if(ratio)keys.set("angle:ssa:"+match[1]+":"+ratio,match[0]);
  }
  for(const match of t.matchAll(/\$a=([^,$=]+),b=([^,$=]+),c=([^,$=]+)\$/g)){
   const ratio=sideRatio(match.slice(1),true);
   if(ratio)keys.set("angle:sss:"+ratio,match[0]);
  }
  for(const match of t.matchAll(/\$([AB])C=(\d+),([AB])C=(\d+),AB=(\d+)\$。?\$\\sin([AB]),\\cos\6,\\tan\6\$/g)){
   const [,first,x,second,y,h,focus]=match;
   if(first===second)continue;
   const ratio=sideRatio(focus===first?[y,x,h]:[x,y,h]);
   if(ratio)keys.set("angle:trig:"+ratio,match[0]);
  }
  for(const match of t.matchAll(/向かい・隣・斜辺が\$(\d+),(\d+),(\d+)\$/g)){
   const ratio=sideRatio(match.slice(1));
   if(ratio)keys.set("angle:scale:"+ratio,match[0]);
  }
 }
}
// For a single numerical logarithm, keep the base and the entire
// argument. A decimal table value supplied in the prompt is not the task.
function logKeys(text,keys,requested){
 for(const m of text.matchAll(/\$([^$]+)\$/g)){
   if(requested&&!/^\s*(?:を|は)(?:[^$。]{0,24}(?:求め|計算|いくつ)|[？?])/.test(text.slice(m.index+m[0].length)))continue;
   const t=m[1].replace(/\s/g,"").replace(/\\dfrac/g,"\\frac");
   for(const term of t.matchAll(/\\log(?:_(?:\{(\d{1,6})\}|(\d)))?(\d{1,8}(?:\.\d{1,6})?)(?=$|[=+\-},]|\\(?:approx|cdot|times|quad|,|;|Longleftrightarrow))/g)){
     if(requested&&term[0]!==t)continue;
     const common=/底(?:が|は|を)\s*\$10\$/.test(text);
     // Bare log may also denote a natural logarithm. Require an explicit
     // base or a common-log context in the question before comparing.
     if(requested&&!common&&!term[1]&&!term[2])continue;
     const base=term[1]??term[2]??"10";
     if(Number(base)>0&&Number(base)!==1&&Number(term[3])>0)
       keys.set("log:"+base+":"+term[3],term[0]);
   }
 }
}
function countKeys(text,keys){
 const t=text.replace(/\s/g,"");
 // Compare the growth factor with the required ratio, not raw amounts.
 // Only parse an explicitly stated multiplier and an inclusive minimum.
 for(const m of t.matchAll(/初め\$([1-9]\d{0,6})\$(?:の量が|で[、,]?)(?:毎回|一回ごとに)\$([2-9])\$倍にな(?:ります。|る量が、?)初めて\$([1-9]\d{0,6})\$以上/g)){
   const start=Number(m[1]),target=Number(m[3]),d=gcd(start,target);
   keys.set(`growth:${m[2]}:${target/d}/${start/d}`,m[0]);
 }
 for(const m of t.matchAll(/\$([2-9])\^n\\ge(?:qq?)?([1-9]\d{0,6})(?=\$|\\|,)/g)){
   keys.set(`growth:${m[1]}:${m[2]}/1`,m[0]);
 }
 if(/何桁|桁数|小数第/.test(text)){
   for(const m of t.matchAll(/\$([2-9])\^(?:\{(-?\d{1,3})\}|(\d))\$/g)){
     keys.set(`digits:${m[1]}:${m[2]??m[3]}`,m[0]);
   }
 }
}
// A perpendicular to x=k or y=k can reduce a two-dimensional question
// to exactly the calculation shown by a number-line reminder. Match the
// two coordinates in either order. Equal lengths on their own do not count.
function axisDistanceKeys(text,keys){
 const t=text.replace(/\s/g,"");
 function pair(x,y,formula){
   const [a,b]=[Number(x),Number(y)].sort((a,b)=>a-b);
   keys.set("axis-distance:"+a+","+b,formula);
 }
 for(const m of t.matchAll(/(?:数直線上の)?(?:二点|2点)\$(-?\d{1,4}),(-?\d{1,4})\$(?:の間|間|の)?の?距離/g))pair(m[1],m[2],m[0]);
 for(const m of t.matchAll(/\$[A-Z]?\((-?\d{1,4}),(-?\d{1,4})\)\$と(?:直線|縦線|横線)?\$([xy])=(-?\d{1,4})\$(?:と)?(?:の間)?の距離/g))pair(m[3]==="x"?m[1]:m[2],m[4],m[0]);
 for(const m of t.matchAll(/\$[A-Z]?\((-?\d{1,4}),(-?\d{1,4})\)\$[、と]\$[A-Z]?\((-?\d{1,4}),(-?\d{1,4})\)\$(?:の間|間|の)?の?距離/g)){
   if(m[1]===m[3])pair(m[2],m[4],m[0]);
   else if(m[2]===m[4])pair(m[1],m[3],m[0]);
 }
 for(const m of t.matchAll(/\|(-?\d{1,4})-(?:\((-?\d{1,4})\)|(\d{1,4}))\|/g))pair(m[1],m[2]??m[3],m[0]);
}
// Fixing y=1 or y=-1 in x²+y²=5 reveals exactly the same unknown
// x-coordinates. Compare the equation that remains after substitution,
// retaining the unknown and both translations. Only match complete givens.
function circleCutKeys(text,keys){
 const clean=text.replace(/\s/g,"").replaceAll("^{2}","^2");
 for(const m of clean.matchAll(/\$(?:x|\(x([+-]\d{1,3})\))\^2\+(?:y|\(y([+-]\d{1,3})\))\^2=(\d{1,5})\$(?:と|、)(?:直線)?\$([xy])=(-?\d{1,3})\$/g)){
   const vertical=m[4]==="x";
   const shift=m[vertical?2:1],given=Number(m[5])+Number(m[vertical?1:2]??0);
   const u=vertical?"y":"x",remaining=Number(m[3])-given**2;
   const key=polynomialRelation((shift?"("+u+shift+")":u)+"^2="+remaining);
   if(key)keys.set("polynomial:"+key,m[0]);
 }
}
// Translate the center to the origin. For an exterior point (u,v),
// (um-v)^2=r^2(m^2+1) determines the slopes. Keeping a zero leading
// coefficient records the presence of the vertical tangent as well.
function tangentKeys(text,keys){
 if(!text.includes("接線")&&!text.includes("m"))return;
 const clean=text.replace(/\s/g,"").replaceAll("^{2}","^2").replace(/\\[lr]vert/g,"|");
 function record(u,v,square,formula){
   if(square<=0||u*u+v*v<=square)return;
   const terms=[u*u-square,-2*u*v,v*v-square];
   const k=terms.reduce(gcd)*Math.sign(terms.find(Boolean));
   keys.set("external-slopes:"+terms.map(x=>x/k).join(","),formula);
 }
 for(const found of clean.matchAll(/\$(?:x|\(x([+-]\d{1,3})\))\^2\+(?:y|\(y([+-]\d{1,3})\))\^2=(\d{1,5})\$に、?(?:点)?\$P?\((-?\d{1,3}),(-?\d{1,3})\)\$から引(?:く|ける|いた)接線/g)){
   record(Number(found[4])+Number(found[1]??0),Number(found[5])+Number(found[2]??0),Number(found[3]),found[0]);
 }
 for(const found of clean.matchAll(/\\d?frac\{(\d{1,3})\|m\|\}\{\\sqrt\{m\^2\+1\}\}=(?:\{(\d{1,3})\}|(\d{1,3}))(?![\d.])/g)){
   record(Number(found[1]),0,Number(found[2]??found[3])**2,found[0]);
 }
}
export function calculationKeys(text){
 const keys=new Map();
 angleKeys(text,keys);
 logKeys(text,keys,false);
 countKeys(text,keys);
 axisDistanceKeys(text,keys);
 circleCutKeys(text,keys);
 tangentKeys(text,keys);
 // Keep the color/count pairs together. A question about the two colors
 // being equally likely can disclose the same calculation as a direct draw.
 for(const m of text.matchAll(/([赤白青黄緑黒])玉\s*\$(\d+)\$\s*個[、と]\s*([赤白青黄緑黒])玉\s*\$(\d+)\$\s*個/g)){
   if(m[1]!==m[3])keys.set("balls:"+[m[1]+m[2],m[3]+m[4]].sort().join(","),m[0]);
 }
 for(const [,raw] of text.matchAll(/\$([^$]+)\$/g)){
  const t=raw.replace(/\s/g,"");
  if(/^-?\d+(?:\.\d+)?(?:,-?\d+(?:\.\d+)?){2,}$/.test(t)){
   keys.set("data:"+t.split(",").sort().join(","),raw);
  }
  for(const span of raw.split(",")){
   const relation=polynomialRelation(span),part=span.replace(/\s/g,"");
   if(relation)keys.set("polynomial:"+relation,raw);
   // Compare the *given side* of an identity, including a fill-in-the-blank
   // on its other side. Do not divide coefficients by a gcd here: 2x²−8
   // and x²−4 may have the same zeros but are different factorizations.
   for(const side of part.split("=")){
     const p=side.replace(/\^\{([2-4])\}/g,"^$1");
     if(/^[\d+^xyz-]{3,50}$/.test(p)&&/[xyz]\^[2-4]/.test(p)&&polynomialRelation(p+"=0"))
       keys.set("factor:"+p,raw);
   }
   // A worked square can expose a solution without repeating the equation.
   const square=part.match(/^x\^(?:2|\{2\})=(-?\d{1,6})$/);
   if(square)keys.set("square:"+Number(square[1]),raw);
   const radical=part.match(/^\\sqrt(?:\{(\d{1,6})\}|(\d))(?==|$)/);
   if(radical)keys.set("square:"+Number(radical[1]??radical[2]),raw);
   for(const match of part.matchAll(/(?:^|[=+])\((?:[-+]|\\pm)?(\d{1,3})(i?)\)\^(?:2|\{2\})(?=$|=)/g)){
    keys.set("square:"+Number(match[1])**2*(match[2]?-1:1),raw);
   }
  }
 }
 return keys;
}

// Report only queries actually asking for that decision. A coordinate tuple
// or a polynomial supplied in a graphing task is not a set of statistics or
// an equation-solving exercise.
export function requestedCalculations(prompt){
 const out=new Map();
 const verification=/この変形|誤りを|正しいですか|正しいか|理由だけ/.test(prompt);
 if(!verification)logKeys(prompt,out,true);
 if(!verification&&/(?:交点|共有点)(?:を|の座標|は)/.test(prompt)){
   // A follow-up direction to solve the quadratic does not make the
   // fixed coordinate (e.g. y = -1) a second equation to be solved.
   const cut=new Map();
   circleCutKeys(prompt,cut);
   if(cut.size)return cut;
 }
 for(const [key,formula] of calculationKeys(prompt)){
   if(key.startsWith("log:"))continue;
   if(key.startsWith("external-slopes:")){
     if(!verification&&/接線を/.test(prompt))out.set(key,formula);
     continue;
   }
   if(key.startsWith("growth:")||key.startsWith("digits:")){
     if(!verification)out.set(key,formula);
     continue;
   }
   if(key.startsWith("angle:")){
     if(/角 \$B,C\$ の組|角 \$A\$ を求め|\\cos A\$ を求め|\\tan [AB]\$ を求め|拡大後の/.test(prompt))out.set(key,formula);
     continue;
   }
   if(key.startsWith("balls:")){
     if(/確率/.test(prompt)&&/一つ|一個|\$1\$\s*個引/.test(prompt)&&!/袋\s*\$[AB]\$|箱\s*\$[AB]\$/.test(prompt))out.set(key,formula);
     continue;
   }
   if(verification)continue;
   if(key.startsWith("axis-distance:")){
    if(/距離/.test(prompt))out.set(key,formula);
   }else if(key.startsWith("factor:")){
    if(/因数分解|因数に分け|空欄|\\square/.test(prompt))out.set(key,formula);
   }else if(key.startsWith("data:")){
    // Frequency by class is an ordered vector. Sorting it changes which values are weighted.
    if(/階級|度数が順に/.test(prompt))continue;
    if(/平均|分散|標準偏差|中央値|四分位/.test(prompt))out.set(key,formula);
   }else if(/解き|の解を|すべての解|の実数解を|の全実数解|の実数解は|を解け|を満たす実数/.test(prompt)){
    out.set(key,formula);
   }
 }
 return out;
}
