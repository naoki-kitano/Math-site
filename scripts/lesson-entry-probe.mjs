import assert from "node:assert/strict";

// The answer button in the first task may have the same text and even the
// same exercise ID. Watch from the first paint, before waiting for React.
export function observeLessonEntry(){
  const expected=location.hash==="#return-question"?"return":
    location.hash==="#targeted-review"?"target":null;
  if(!expected)return;
  const observe=()=>{
    const hero=document.querySelector("main[data-resolving-lesson] .focused-hero");
    if(hero?.getClientRects().length&&getComputedStyle(hero).visibility==="visible"){
      window.firstLessonPane={expected,actual:"intro"};
      return;
    }
    const pane=[...document.querySelectorAll(".task-pane:not([hidden])")]
      .find(el=>el.getClientRects().length&&getComputedStyle(el).visibility==="visible");
    if(!pane){requestAnimationFrame(observe);return;}
    window.firstLessonPane={expected,actual:pane.dataset.taskPane};
  };
  requestAnimationFrame(observe);
}

export async function verifyFirstPane(page,expected){
  await page.waitForFunction(()=>window.firstLessonPane);
  assert.deepEqual(await page.evaluate(()=>window.firstLessonPane),{expected,actual:expected},page.url());
}
