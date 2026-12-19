// The introductory expectation and variance use one draw from the same
// four equally likely cards. A repeated score has two full contributions.
const cards=[0,2,2,8] as const;
const average=(values:readonly number[])=>values.reduce((a,b)=>a+b,0)/values.length;
const mean=average(cards),deviations=cards.map(x=>x-mean);
const squares=cards.map(x=>x*x),areas=deviations.map(d=>d*d);
const variance=average(areas);
export const scoreModel={
  cards,mean,deviations,squares,areas,variance,
  secondMoment:average(squares),sd:Math.sqrt(variance),
  values:[...new Set(cards)],
};
