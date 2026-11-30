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
  return <>{parts.map((part, i) => {
    if (i % 2 === 1) return <Formula key={i} tex={part.slice(1, -1)} />;
    const beforeFormula = i + 1 < parts.length;
    return <span key={i}>{beforeFormula && part.endsWith("。") ? part + " " : part}</span>;
  })}</>;
}
