import {useLayoutEffect,type RefObject} from "react";

/** Move just enough to fit the current explanation above the fixed navigation. */
export function useStepAlignment(panel:RefObject<HTMLElement|null>, step:number, enabled:boolean, keepHeading=false) {
  useLayoutEffect(()=>{
    const root=panel.current;
    if(!enabled||!root)return;
    const content=root.querySelector(".basic-passage,.formula-correspondence-readout,.walkthrough-current");
    const figure=root.querySelector(".walkthrough-visuals");
    const controls=root.querySelector(".learning-step-controls");
    if(!content||!controls)return;
    const align=(stepChanged=false)=>{
      if(!root.getClientRects().length)return;
      const topbar=document.querySelector(".topbar")?.getBoundingClientRect().bottom??0;
      const available=(keepHeading?root:content).getBoundingClientRect().top-topbar-8;
      const bottom=Math.max(content.getBoundingClientRect().bottom,figure?.getBoundingClientRect().bottom??0);
      const overlap=bottom+8-controls.getBoundingClientRect().top;
      // Closing a long example can leave its first line above the sticky header.
      // Restore that line once on the step change, without interrupting manual scrolling.
      if(stepChanged&&content.classList.contains("walkthrough-current")&&available<0)
        window.scrollBy({top:available,behavior:"instant"});
      else if(overlap>0&&available>0)window.scrollBy({top:Math.min(overlap,available),behavior:"instant"});
    };
    const frame=requestAnimationFrame(()=>align(true));
    const observer=new ResizeObserver(()=>align());
    observer.observe(content);
    if(figure)observer.observe(figure);
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();};
  },[panel,step,enabled,keepHeading]);
}
