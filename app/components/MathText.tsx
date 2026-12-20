import katex from "katex";

// A TeX group keeps short factors like (n-1) intact without preventing a
// break at the next operator. Only apply it in prose. data-tex stays verbatim.
function inProse(tex: string) {
  if (!tex.includes("(") || /\\(?:text|verb|begin)/.test(tex)) return tex;
  return tex.replace(/\(([^()]+)\)/g, (factor, inside: string) => {
    // Estimate only short names and operands: e.g. a_n, x^2, \vec a, \frac12.
    // Leave nested and longer expressions free to use KaTeX's own breaks.
    const symbols = inside.replace(/\\(?:d?frac|sqrt|vec|overrightarrow)(?![A-Za-z])/g, "")
      .replace(/\{([a-zA-Z0-9]{1,2})\}/g, "$1").replace(/[ _^]/g, "");
    return /^[a-zA-Z0-9]{1,2}[+-][a-zA-Z0-9]{1,2}$/.test(symbols) ? "({"+inside+"})" : factor;
  });
}

// Only split independent, displayed statements at a top-level comma and
// explicit TeX space. Never cut through an argument, array or delimiter pair.
function equationList(tex:string) {
  if (!tex.includes("=") || !/,\s*\\q?quad(?![a-zA-Z])/.test(tex) ||
      /\\(?:begin|end|left|right|text|color|cancel|tag|def|verb|newcommand)|\\\\/.test(tex)) return;
  const parts=tex.split(/,\s*\\q?quad(?![a-zA-Z])/);
  for(const part of parts){
    if(!part.includes("="))return;
    let depth=0;
    for(const c of part){
      if("({[".includes(c))depth++;
      if(")}]".includes(c)&&--depth<0)return;
    }
    if(depth!==0)return;
  }
  return parts;
}

export function Formula({ tex, display = false, prose = false, equations = false }: {
  tex: string; display?: boolean; prose?: boolean; equations?: boolean;
}) {
  const signTable=tex.includes("\\begin{array}")&&tex.includes("f'(x)");
  let html: string | undefined;
  try {
    const render=(value:string)=>katex.renderToString(value, {
      displayMode:display, throwOnError:true, strict:"error", trust:false, output:"htmlAndMathml",
    });
    const parts=display&&equations?equationList(tex):undefined;
    if(parts){
      // Each equality can still wrap internally on an exceptionally narrow
      // screen. Retain the complete original data-tex on the enclosing span.
      const items=parts.map((part,i)=>render(part.trim()+(i+1<parts.length?",":"")));
      html='<span class="equation-list">'+items.join("")+'</span>';
    }else html=render(prose?inProse(tex):tex);
    // A combining arrow has zero advance. Native MathML in scaled diagrams
    // may paint it to the left of the base. Give the accent its own width.
    html = html.replaceAll("<mo>\u20d7</mo>", '<mo stretchy="true" mathsize="75%">→</mo>');
    // Inside a scaled SVG WebKit can round the native MathML fraction rule
    // to zero pixels. Preserve explicit rules (including barless binomials).
    // Prose uses KaTeX's HTML layer and retains its normal stroke width.
    html = html.replaceAll("<mfrac>", '<mfrac linethickness="2px">');
  } catch { /* Keep an explicit, accessible fallback for invalid content. */ }
  return html === undefined
    ? <span role="alert" className="math-error">数式を表示できませんでした。再読み込みしてください。</span>
    : <span className={(display ? "formula display" : "formula")+(signTable?" compact-sign-table":"")} data-tex={tex} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A line break inside 表裏裏表 makes one outcome look like two.
// Leave an ordinary break opportunity between consecutive outcomes.
function groupOutcomes(text: string) {
  if (text.length <= 2 || !/[表裏]{2}/.test(text)) return text;
  return text.split(/([表裏]{2,6}[、。]?)/).map((part, i) =>
    i % 2 === 1 ? <span key={i} className="coin-outcome">{part}</span> : part
  );
}

// Keep the short instruction at the end of a problem together. A long
// object or a formula before it can still wrap at its normal break points.
function proseGroups(text: string) {
  if (!text.endsWith("なさい。")) return groupOutcomes(text);
  const end = text.match(/(?:求め|答え|解き|書き|示し|述べ|計算し|微分し|積分し|表し|残し|調べ|説明し|比べ|描き|直し|確かめ|展開し|因数分解し|判定し|選び|挙げ|決め|し)?なさい。$/);
  if (!end) return groupOutcomes(text);
  return <>{groupOutcomes(text.slice(0, end.index))}<span className="question-ending">{end[0]}</span></>;
}

export function MathText({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  // Keep punctuation with its formula. Treat short names like x 軸 and
  // 第 n 項 and short counts like 100 個 as units, including punctuation.
  const term = (i: number) => /第 ?$/.test(parts[i-1]) &&
    /^\$(?:\d{1,3}|[nNkKij](?:[+-]\d)?)\$$/.test(parts[i]) && /^ ?項/.test(parts[i+1]);
  const opening = (i: number) => parts[i]?.match(term(i+1) ? /[（「]?第 ?$/ : /[（「]$/)?.[0] ?? "";
  const closing = (i: number) => {
    const text = parts[i] ?? "";
    const word = term(i-1) ? text.match(/^ ?項/)
      : /^\$[A-Za-z]\$$/.test(parts[i-1]) ? text.match(/^ ?(?:軸|座標)/)
      : /^\$\d{1,4}(?:\.\d{1,3})?\$$/.test(parts[i-1]) &&
        text.match(/^ ?(?:通り|種類|[個人回円枚冊倍台件本点組日年秒])目?(?=$|[ぁ-ゖ。、？」）・\s])/);
    const end = word ? word[0] : "";
    const after = text.slice(end.length).match(/^(?:[）」][。、]?|[。、])/)?.[0] ?? "";
    return end + after;
  };
  return <>{parts.map((part, i) => {
    if (i % 2 === 1) {
      const tex = part.slice(1, -1);
      const before = opening(i-1), after = closing(i+1);
      const count = before.length + after.length;
      if (!count) return <Formula key={i} tex={tex} prose />;
      const extra = count === 3 ? " three-marks" : count === 2 ? " two-marks" : "";
      return <span className={"formula-phrase"+extra} key={i}>{before}<Formula tex={tex} prose/>{after}</span>;
    }
    const prefix = i > 0 ? closing(i) : "";
    const suffix = i+1 < parts.length ? opening(i) : "";
    const body = part.slice(prefix.length, part.length - suffix.length);
    const gap = i+1 < parts.length && part.endsWith("。");
    return <span key={i}>{proseGroups(gap ? body + " " : body)}</span>;
  })}</>;
}
