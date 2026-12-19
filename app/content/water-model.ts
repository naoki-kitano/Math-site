// Keep the measurements, the fitted line and the plotted residuals together.
const start={minutes:1,litres:22},end={minutes:7,litres:10};
const duration=end.minutes-start.minutes;
const change=end.litres-start.litres;
const slope=change/duration;
const intercept=start.litres-slope*start.minutes;

export function waterAt(minutes:number){return intercept+slope*minutes;}
function measurement(minutes:number,litres:number){
 const estimate=waterAt(minutes);
 return {minutes,litres,estimate,residual:litres-estimate};
}
export const tank={
 start,end,duration,change,slope,intercept,
 first:measurement(4,19),second:measurement(5,11),
};
