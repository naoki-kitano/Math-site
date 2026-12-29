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
