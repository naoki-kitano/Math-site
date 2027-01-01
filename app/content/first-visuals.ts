export const equationStart={
  title:"左右を同じように変える",
  text:"大きい箱一つは $x$、小さい長方形一つは $1$。左右は同じ量です。",
  equation:"2x+3=9",
};

// The opening example moves right, then up. The changing offsets belong
// to the drawing. The equations describe the two completed moves.
export function parabolaTranslation(right:number,up:number){
  if(![right,up].every(n=>Number.isSafeInteger(n)&&n>0))throw RangeError("Expected a rightward and an upward shift");
  const movedX=`u+${right}`,originalX=`x-${right}`;
  const height=`(${originalX})^2`,finalHeight=`${height}+${up}`;
  return {
    right,up,movedX,originalX,height,finalHeight,
    title:"右へ移すと、式ではなぜ引く？",
    text:`放物線上の点 $(u,u^2)$ を右へ $${right}$ 移すと、横座標はどう変わりますか。`,
    equation:"y=x^2",
    afterRight:`横座標は $x=${movedX}$、高さは $u^2$ のまま。$u=${originalX}$ を代入します。`,
    movingUp:`次は上へ $${up}$。横座標は $x=${movedX}$ のままです。`,
    afterUp:`さらに上へ $${up}$ 移すと、どの点の高さにも $${up}$ が加わります。`,
  };
}

export const translationStart=parabolaTranslation(2,1);

export function parabolaOffset(progress:number,{right,up}=translationStart){
  return {h:right*Math.min(progress,1),k:up*Math.max(0,progress-1)};
}

export const rotationStart={
  title:"原点以外の点を中心に回す",
  text:String.raw`$\alpha=1+2i$ を中心に、点 $z=4+3i$ を反時計回りに $90^\circ$ 回します。`,
};

export const intervalStart={
  title:"区間内で高さを比べる",
  text:"実線の部分で、最も高い点と低い点を探します。",
  equation:"y=(x-1)^2",
};
