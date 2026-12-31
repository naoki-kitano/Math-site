// Inspect the real typeset elements; an empty alert count alone cannot detect a clipped result.
export function inspectDisplay({ kind, diagram }) {
  const pane = document.querySelector('.task-pane:not([hidden])');
  if (!pane) throw Error('No current task');
  const visible = (e) =>
    !!e.getClientRects().length &&
    !e.closest('[hidden],.sr-only,.katex-mathml,.formula-flight,.formula-transfer-overlay') &&
    getComputedStyle(e).visibility !== 'hidden' &&
    (!e.closest('details:not([open])') || !!e.closest('details:not([open])>summary'));
  const labels = [];
  const failures = [],
    add = (type, detail) => {
      if (failures.length < 14) failures.push({ type, detail });
    };
  for(const path of window.implicitDiagramFills(pane)) add('implicit-svg-fill',path);
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > width + 2 || innerWidth > width + 2)
    add('viewport', { viewport: width, document: document.documentElement.scrollWidth, innerWidth });
  const raw = [],
    walker = document.createTreeWalker(pane, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode,
      e = n.parentElement;
    if (
      e &&
      !e.closest('.katex,script,style,svg title,svg desc') &&
      /\$|\\[A-Za-z]{2,}/.test(n.textContent) &&
      visible(e)
    )
      raw.push(n.textContent.slice(0, 100));
  }
  if (raw.length) add('untypeset', raw.slice(0, 3));
  for (const el of pane.querySelectorAll('.math-error,.katex-error'))
    if (visible(el)) add('math-error', el.textContent.slice(0, 100));
  for (const el of pane.querySelectorAll(
    '.formula.display,.math-table-scroll,.structure-diagram,.panel,.transfer-source,.transfer-target,.walkthrough-current,.walkthrough-visuals',
  )) {
    if (!(el instanceof HTMLElement) || !visible(el) || !el.clientWidth || !el.clientHeight) continue;
    const css = getComputedStyle(el);
    for (const [direction, overflow, delta] of [
      ['horizontal', css.overflowX, el.scrollWidth - el.clientWidth],
      ['vertical', css.overflowY, el.scrollHeight - el.clientHeight],
    ]) {
      if (/scroll|auto/.test(overflow) && delta > 2)
        add('internal-scroll', { direction, delta, group: el.className, tex: el.dataset.tex });
    }
  }
  const equations = [...pane.querySelectorAll('.katex-html')].filter(visible);
  for (const el of equations) {
    if (el.closest('foreignObject,.transfer-template,[aria-hidden="true"]:not(.katex-html)')) continue;
    const bounds = el.getBoundingClientRect();
    if (bounds.width < 1) continue;
    const tex = el.closest('[data-tex]')?.getAttribute('data-tex')?.slice(0, 140);
    const content = el.closest(
      '.step,.question h3,.example>p,.basic-passage,.formula-correspondence-lines,.formula-transfer,.note,.lesson-start',
    );
    const candidates = [...el.children].filter((e) => e.classList.contains('base'));
    // KaTeX can split even a short a+b at the right edge of a line.
    // Keep it intact if it would fit on a fresh line. A genuinely long
    // expression may still wrap at legitimate operator boundaries.
    const inline=el.closest(':is(p,h2,h3,h4,li,td,th,.option,.option > span) > .formula:not(.display)');
    if(inline&&candidates.length>1&&inline.getClientRects().length>1){
      const pieces=candidates.map(c=>c.getBoundingClientRect());
      const span=pieces.reduce((sum,r)=>sum+r.width,0);
      if(span+2<inline.parentElement.clientWidth&&Math.max(...pieces.map(r=>r.top))>=Math.min(...pieces.map(r=>r.bottom)))
        add('split-short-expression',{tex,width:Math.round(span)});
    }
    const box = content?.getBoundingClientRect();
    for (const part of candidates) {
      const r = part.getBoundingClientRect();
      if (r.left < -2 || r.right > width + 2)
        add('equation-outside-screen', { tex, left: Math.round(r.left), right: Math.round(r.right) });
      else if (box && (r.left < box.left - 3 || r.right > box.right + 3))
        add('equation-outside-card', {
          tex,
          container: content.className,
          excess: Math.ceil(Math.max(box.left - r.left, r.right - box.right)),
        });
    }
  }
  const mainButtons = [...pane.querySelectorAll('.step-next')].filter(visible);
  if (mainButtons.length !== 1) add('primary-count',mainButtons.length);
  const next = mainButtons[0];
  const nav = next?.getBoundingClientRect();
  if (nav && (nav.top < 0 || nav.bottom > innerHeight + 2 || nav.right > width + 2 || nav.left < -2))
    add('navigation-outside-screen', { left: nav.left, top: nav.top, bottom: nav.bottom });
  if (nav && !next.contains(document.elementFromPoint(nav.x+nav.width/2,nav.y+nav.height/2)))
    add('navigation-obscured',{label:next.textContent});
  const footer = document.querySelector('main ~ footer');
  if (nav && pane.dataset.taskPane !== 'help' && footer && getComputedStyle(footer).visibility === 'visible') {
    const bounds = footer.getBoundingClientRect();
    const toolbar = next.parentElement.getBoundingClientRect().top;
    if (bounds.height && bounds.top < toolbar) add('footer-above-controls', Math.ceil(toolbar - bounds.top));
  }
  const main = pane.querySelector('.relation-explorer>[data-step-content],.formula-correspondence>[data-step-content],.formula-correspondence-readout,.basic-passage,.walkthrough-current');
  const body = main && visible(main) ? main.getBoundingClientRect() : null;
  const overlap =
    nav && body ? Math.max(0, Math.ceil(body.bottom - next.parentElement.getBoundingClientRect().top)) : 0;
  // A tall explanation can use ordinary page scrolling. A diagram step that fits between
  // the fixed header and controls should be fully readable immediately after advancing.
  if (body && nav && /^example-\d+-\d+$/.test(kind) && main.classList.contains('walkthrough-current')) {
    const aside = main.parentElement.querySelector('.walkthrough-visuals');
    const hasFigure = [main, aside].some((part) => part?.querySelector('figure,.structure-diagram,[role="img"]'));
    const bottom = Math.max(body.bottom, aside?.getBoundingClientRect().bottom ?? 0);
    const toolbar = next.parentElement.getBoundingClientRect().top;
    const header = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
    if (hasFigure && bottom - body.top <= toolbar - header - 16 && bottom > toolbar + 2) {
      add('diagram-under-navigation', { overlap: Math.ceil(bottom - toolbar), height: Math.ceil(bottom - body.top) });
    }
  }
  const shapes = [];
  // SVG labels have their own pixel test. Keep the graph, formula or HTML-based diagram as the screenshot unit here.
  const visual = pane.querySelector(
    '.operation-drawing,.structure-diagram,.base-change-diagram,.formula-transfer,.walkthrough-current>figure,.walkthrough-visuals',
  );
  const graphSelector =
    'svg:not(.transfer-arrows),.structure-diagram,figure,.formula-transfer,.relation-explorer,.walkthrough-visuals>*,.walkthrough-current>[role="img"]';
  const allGraphs = [...pane.querySelectorAll(graphSelector)];
  const graphNodes = allGraphs.filter((g) => visible(g) && !g.closest('.katex,foreignObject')),
    targets = {};
  for (const g of graphNodes) {
    const cls = g.getAttribute('class')?.trim().split(/\s+/)[0];
    const parent = g.parentElement,
      owner = parent?.closest('[data-relation],[data-kind],figure,[class*="explorer"]');
    const ownerClass =
      owner?.getAttribute('data-relation') ??
      owner?.getAttribute('data-kind') ??
      owner?.getAttribute('class')?.trim().split(/\s+/).slice(0, 2).join('-');
    const visualType = diagram || cls || ownerClass || parent?.classList[0] || g.tagName.toLowerCase();
    if (!shapes.includes(visualType)) {
      shapes.push(visualType);
      targets[visualType] = allGraphs.indexOf(g);
    }
    const rect = g.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && (rect.right > width + 2 || rect.left < -2))
      add('figure-outside-screen', { type: visualType, left: Math.round(rect.left), right: Math.round(rect.right) });
  }
  // Native SVG text is independent from HTML labels inside foreignObject.
  // Bounding boxes flag candidates for screenshot review; they do not prove the ink overlaps.
  for (const svg of pane.querySelectorAll('svg')) {
    if (!visible(svg) || svg.closest('foreignObject')) continue;
    const g = svg.getBoundingClientRect(),
      clip = getComputedStyle(svg).overflow !== 'visible';
    const seen = [];
    // Browser support for math-style determines whether the visible
    // label is native MathML or the HTML copy of the same expression.
    const markerSelector='foreignObject .katex-html,foreignObject .katex-mathml semantics > :first-child';
    for (const label of svg.querySelectorAll('text,'+markerSelector)) {
      const host=label.closest('foreignObject')??label;
      if (host.ownerSVGElement !== svg || !visible(host)) continue;
      if (!label.getClientRects().length || getComputedStyle(label).visibility==='hidden') continue;
      const native=label.closest('.katex-mathml');
      if (native && getComputedStyle(native).position==='absolute') continue;
      let hidden=false;
      for (let el=label;el&&el!==svg;el=el.parentElement) if(Number(getComputedStyle(el).opacity)<0.18){hidden=true;break;}
      if(hidden)continue;
      const rect = label.getBoundingClientRect(),
        text = label.closest('[data-tex]')?.dataset.tex ?? label.textContent.trim().replaceAll('\u200b','');
      if (!text || rect.width < 1 || rect.height < 1) continue;
      if (
        clip &&
        (rect.left < g.left - 2 || rect.right > g.right + 2 || rect.top < g.top - 2 || rect.bottom > g.bottom + 2)
      ) {
        labels.push({
          type: 'svg-edge',
          text,
          svg: svg.getAttribute('class'),
          excess: Math.ceil(
            Math.max(g.left - rect.left, rect.right - g.right, g.top - rect.top, rect.bottom - g.bottom),
          ),
        });
      }
      if (rect.left < -2 || rect.right > width + 2)
        labels.push({ type: 'screen-edge', text, excess: Math.ceil(Math.max(-rect.left, rect.right - width)) });
      for (const prior of seen) {
        if (prior.host===host) continue;
        const x = Math.min(rect.right, prior.rect.right) - Math.max(rect.left, prior.rect.left);
        const y = Math.min(rect.bottom, prior.rect.bottom) - Math.max(rect.top, prior.rect.top);
        const fraction = (x * y) / Math.min(rect.width * rect.height, prior.rect.width * prior.rect.height);
        if (x > 2 && y > 2 && fraction > 0.35)
          labels.push({ type: 'overlap', text: [prior.text, text], fraction: Number(fraction.toFixed(2)) });
      }
      seen.push({ text, rect, host });
    }
  }
  if (diagram && (!visual || visual.getBoundingClientRect().height < 4)) add('missing-diagram', diagram);
  if (pane.dataset.taskPane === 'operation' && visual && nav && visual.getBoundingClientRect().bottom > next.parentElement.getBoundingClientRect().top + 2) {
    add('diagram-under-navigation', { bottom: visual.getBoundingClientRect().bottom, toolbar: next.parentElement.getBoundingClientRect().top });
  }
  const mathFonts = [...document.fonts]
    .filter((f) => f.status === 'loaded' && f.family.startsWith('KaTeX'))
    .map((f) => f.family);
  if (equations.length && !mathFonts.length) add('missing-font', 'KaTeX');
  const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
  const controls = next?.parentElement.getBoundingClientRect().top ?? innerHeight;
  if (nav && (/^(basics-\d+|example-\d+-\d+)$/.test(kind) || /-solution-\d+$/.test(kind))) {
    // Optional actions can be below the fold. Their labels must never
    // straddle the fixed controls, even when the question itself fits.
    const actions = kind.startsWith('basics-')
      ? '.mathi-paced-visual>.unit-reduced,.mathi-paced-visual>.mathi-visual-options>summary,.basics-reader>.supplement:not([open])>summary,.formula-correspondence+.original-explanation:not([open])>summary'
      : '.feedback .question-help>.text-link,.example-walkthrough>.supplement:not([open])>summary';
    for (const toggle of pane.querySelectorAll(actions)) {
      if (!visible(toggle)) continue;
      const range = document.createRange();
      range.selectNodeContents(toggle);
      const rect = range.getBoundingClientRect();
      if (rect.top < controls - 1 && rect.bottom > controls + 1)
        add('visual-control-cut', {label:toggle.textContent, top:rect.top, bottom:rect.bottom, controls});
    }
  }
  const content = Array.from(pane.querySelectorAll(
    '[data-task-pane="basics"] [data-step-content],.question [data-step-content],.walkthrough-visuals figure,.walkthrough-visuals svg[role=img],.walkthrough-visuals .focused-coordinate>*,.walkthrough-current,.formula-correspondence-readout,.start-check,.basic-passage,.structure-diagram,.operation-drawing'
  )).filter(visible).map(el=>el.getBoundingClientRect());
  const edge=nav?Math.ceil(Math.max(0,...content.map(r=>r.bottom-controls))):0;
  const upperEdge=nav?Math.ceil(Math.max(0,...content.map(r=>top-r.top))):0;
  const pause=Array.from(pane.querySelectorAll('.practice-pause')).find(visible);
  if(pause){
    const r=pause.getBoundingClientRect();
    const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
    if(r.width<44||r.height<44||!pause.contains(hit)||r.top<top-2||r.bottom>controls+2)
      add('pause-target',{width:r.width,height:r.height,top:r.top,bottom:r.bottom});
    if(!pause.closest('.question-body')?.querySelector('h3:focus'))
      add('unfocused-question-after-rating',{kind});
  }
  // The deliberately expanded full solution is a scrollable document.
  // The current step must fit without hiding its conditions or labels.
  if (/^(?:basics-\d+|operation-\d+|example-\d+-\d+|(?:guided|practice|warmup)-\d+(?:-solution-\d+)?)$/.test(kind) && (edge>2 || upperEdge>2))
    add('current-step-outside-view',{edge,upperEdge});
  // Reconstruct visible math from the formula nodes. Reading textContent
  // directly would count both the HTML and MathML copies of an equation.
  const intro=pane.querySelector('.basic-passage');
  const asText=element=>{
    if(!element||!visible(element))return '';
    const copy=element.cloneNode(true);
    for(const node of copy.querySelectorAll('.formula[data-tex]'))node.replaceWith('$'+node.dataset.tex+'$');
    return copy.textContent.replace(/\s/g,'');
  };
  if (kind === 'basics-0') {
    const title = asText(document.querySelector('.focused-hero h1'));
    const heading = asText(pane.querySelector(':scope > h2'));
    if (heading && heading === title) add('repeated-lesson-heading', heading);
    if (intro && !heading) {
      const label = document.getElementById(pane.getAttribute('aria-labelledby') || '');
      if (!title || asText(label) !== title) add('missing-passage-heading', title);
    }
  }
  const reading=intro&&visible(intro)&&/^basics-\d+$/.test(kind)?{
    text:asText(intro.querySelector('p:not(.basic-context)')),
    context:asText(intro.querySelector('p.basic-context')),
  }:null;
  const formula=pane.querySelector('[data-formula-lesson]');
  const formulaStep=formula&&visible(formula)&&/^basics-\d+$/.test(kind)?{
    text:asText(formula.querySelector('.formula-correspondence-readout > p, .operation-captions > p[aria-hidden="false"]')),
    context:asText(formula.querySelector('.start-check')),
    question:asText(formula.querySelector('.formula-correspondence-readout > p ~ p')),
    formulas:[...formula.querySelectorAll('.formula-correspondence-lines .formula[data-tex],.transfer-source .formula[data-tex],.transfer-result .formula[data-tex]')]
      .filter(visible).map(el=>el.dataset.tex),
  }:null;
  const captionNodes=[...pane.querySelectorAll('.operation-captions>p')].filter(visible);
  if(/^operation-\d+$/.test(kind) && (captionNodes.length!==1||!asText(captionNodes[0])))
    add('operation-caption-count',captionNodes.length);
  const walk = pane.querySelector('.example-walkthrough');
  const example=/^example-\d+-\d+$/.test(kind)?pane.querySelector('article.example'):null;
  const working=walk?.querySelector('.walkthrough-current .step>div');
  const worked=example?{
    title:asText(example.querySelector(':scope > h2')),
    prompt:asText(example.querySelector(':scope > p')),
    tex:example.querySelector(':scope > .formula.display')?.dataset.tex??'',
    ...(walk?.hasAttribute('data-visual-step')?{diagram:true}:{
      paired:!!walk?.querySelector('.walkthrough-visuals>*'),
      heading:asText(working?.querySelector(':scope > strong')),
      text:asText(working?.querySelector(':scope > p')),
      formulas:[...(working?.querySelectorAll('.formula.display[data-tex]')??[])]
        .filter(el=>visible(el)&&!el.closest('.transfer-template,.transfer-overlay')).map(el=>el.dataset.tex),
    }),
  }:null;
  // Custom visual introductions change the prompt alongside the drawing.
  const visualCopy=/^basics-\d+$/.test(kind)&&!reading&&!formulaStep
    ?[...pane.querySelectorAll('h2,h3,p')].filter(el=>visible(el)&&!el.closest('details,svg')).map(asText).filter(Boolean)
    :null;
  return {
    kind,
    ...(pause?{pause:true}:{}),
    ...(reading?{reading}:{}),
    ...(worked?{worked}:{}),
    ...(visualCopy?{visualCopy}:{}),
    ...(formulaStep?{formulaStep}:{}),
    ...(captionNodes.length?{caption:asText(captionNodes[0])}:{}),
    pane: pane.dataset.taskPane,
    stage: walk?.dataset.step ?? pane.querySelector('[data-stage]')?.dataset.stage,
    equations: equations.length,
    shapes,
    graphSelector,
    targets,
    overlap,
    slot:nav?[nav.x+nav.width/2,nav.y+nav.height/2]:null,
    edge, upperEdge,
    failures,
    ...(labels.length ? { labels: labels.slice(0, 12) } : {}),
  };
}
