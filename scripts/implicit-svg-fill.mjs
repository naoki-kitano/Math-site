// Playwright only. Open SVG paths also paint the region between their
 // final and initial points unless the fill (possibly inherited) is none.
export function installFillCheck() {
  window.implicitDiagramFills = (pane) => {
    const findings = [];
    for (const path of pane.querySelectorAll("svg :is(path,polyline):not([fill])")) {
      if (path.closest("defs,foreignObject,clipPath,marker,mask,.katex,[hidden]")) continue;
      const css = getComputedStyle(path);
      if (css.fill !== "rgb(0, 0, 0)" || Number(css.fillOpacity) === 0 ||
          css.stroke === "none" || css.visibility !== "visible" || !path.getClientRects().length) continue;
      const {x,y,width,height} = path.getBBox();
      if (!width || !height) continue;
      const step = Math.min(1,width/16,height/16);
      const inside = (x,y) => path.isPointInFill(new DOMPoint(x,y));
      // Stay inside the fill in every direction. A single straight
      // segment, including a dashed one, has no such interior.
      const area = [[.23,.17],[.77,.83],[.42,.56],[.17,.74],[.83,.26],[.5,.5]]
        .some(([u,v]) => {
          const px = x + width*u, py = y + height*v;
          return inside(px+step,py) && inside(px-step,py) &&
            inside(px,py+step) && inside(px,py-step) &&
            !path.isPointInStroke(new DOMPoint(px,py));
        });
      if (area) findings.push(path.outerHTML.slice(0,180));
    }
    return findings;
  };
}
