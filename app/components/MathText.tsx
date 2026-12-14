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
  // KaTeX may start or end with an atomic box. Keep adjacent punctuation
  // with the formula, even when a parenthesis or quote also contains prose.
  const opening = (i: number) => parts[i]?.match(/[（「]$/)?.[0] ?? "";
  const closing = (i: number) => parts[i]?.match(/^(?:[）」][。、]?|[。、])/)?.[0] ?? "";
  return <>{parts.map((part, i) => {
    if (i % 2 === 1) {
      const tex = part.slice(1, -1);
      const before = opening(i-1), after = closing(i+1);
      const count = before.length + after.length;
      if (!count) return <Formula key={i} tex={tex} />;
      const extra = count === 3 ? " three-marks" : count === 2 ? " two-marks" : "";
      return <span className={"formula-phrase"+extra} key={i}>{before}<Formula tex={tex}/>{after}</span>;
    }
    const body = part.slice(i > 0 ? closing(i).length : 0, i+1 < parts.length && opening(i) ? -1 : undefined);
    const gap = i+1 < parts.length && part.endsWith("。");
    return <span key={i}>{gap ? body + " " : body}</span>;
  })}</>;
}
