// Install before navigation in Playwright. Wait only for the visible
// illustration. A later pane may still be preloading its own figures.
export function installPictureWait(){
  window.waitForVisiblePictures=async()=>{
    const visible=selector=>Array.from(document.querySelectorAll(selector))
      .some(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=="hidden");
    const start=performance.now();
    while(visible("[data-picture-loading]")){
      if(performance.now()-start>15000)throw Error("Still waiting for a visible illustration");
      await new Promise(done=>requestAnimationFrame(done));
    }
    if(visible("[data-picture-failure]"))throw Error("A visible illustration could not load");
  };
}

// An illustration served in the initial HTML can disappear during hydration.
// Sample every frame, including the interval before the client takes over.
export function watchOpeningPicture(){
  const record=window.openingPicture={lost:false,early:false,ready:false,vanished:false};
  let hadAction=false;
  function frame(){
    const pane=document.querySelector(".task-pane:not([hidden])");
    const visible=el=>el.getClientRects().length&&getComputedStyle(el).visibility!=="hidden";
    const actions=pane?[...pane.querySelectorAll(".step-next")].filter(visible):[];
    if(hadAction&&actions.length!==1)record.vanished=true;
    if(actions.length===1)hadAction=true;
    if(pane?.id==="basics"){
      // Counting tables and sequence cards are HTML. KaTeX also emits SVG
      // for roots and stretched delimiters, even in a text-only question.
      const drawing=[...pane.querySelectorAll(".structure-diagram > *, .base-change-scene, svg")]
        .some(el=>{
          if(el.closest(".katex,[data-picture-loading],[data-picture-failure]")||!visible(el))return false;
          const box=el.getBoundingClientRect();
          return box.width>0&&box.height>0;
        });
      const loading=[...pane.querySelectorAll("[data-picture-loading]")].some(visible);
      const active=actions.some(el=>!el.disabled);
      if(record.ready&&(loading||!drawing))record.lost=true;
      if(active&&loading)record.early=true;
      if(drawing&&!loading)record.ready=true;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
