import katex from "katex";

export function Formula({ tex, display = false }: { tex: string; display?: boolean }) {
  const signTable=tex.includes("\\begin{array}")&&tex.includes("f'(x)");
  let html: string | undefined;
  try {
    html = katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: "error", trust: false, output: "htmlAndMathml" });
  } catch { /* Keep an explicit, accessible fallback for invalid content. */ }
  return html === undefined
    ? <span role="alert" className="math-error">数式を表示できませんでした。再読み込みしてください。</span>
    : <span className={(display ? "formula display" : "formula")+(signTable?" compact-sign-table":"")} data-tex={tex} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathText({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  // An inline KaTeX expression can end in an atomic box. WebKit and
  // Chromium may otherwise wrap a following Japanese stop onto a new line.
  const paired = (i: number) => parts[i-1]?.endsWith("（") && parts[i+1]?.startsWith("）");
  const stop = (i: number) => parts[i]?.match(paired(i-1) ? /^）[。、]?/ : /^[。、]/)?.[0] ?? "";
  return <>{parts.map((part, i) => {
    if (i % 2 === 1) {
      const tex = part.slice(1, -1), mark = stop(i+1);
      if (paired(i)) return <span key={i} className={mark.length===2?"formula-phrase parenthesized with-stop":"formula-phrase parenthesized"}>（<Formula tex={tex}/>{mark}</span>;
      return mark ? <span className="formula-phrase" key={i}><Formula tex={tex}/>{mark}</span>
        : <Formula key={i} tex={tex} />;
    }
    const body = part.slice(i>0 ? stop(i).length : 0, paired(i+1) ? -1 : undefined);
    const gap = i+1 < parts.length && part.endsWith("。");
    return <span key={i}>{gap ? body + " " : body}</span>;
  })}</>;
}
