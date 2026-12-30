import katex from "katex";

// Keep a short condition together and allow breaks between conditions.
// Restrict this to simple operands so that
// a comma in a point, decimal, nested argument or environment stays intact.
function shortConditions(tex: string) {
  if (!tex.includes("=")) return;
  const list = tex.split(/(,\s*(?:\\(?: |,|;|:|q?quad(?![a-zA-Z])))?\s*)/);
  for (let i = 0; i < list.length; i += 2) {
    const line = list[i].replace(/\\angle(?![a-zA-Z])/g, "∠").replace(/\^\\circ(?![a-zA-Z])/g, "°").replace(/ /g, "");
    // Leave long equalities free to use ordinary KaTeX break points.
    if (line.length > 11 || !line.includes("=") ||
        !line.split("=").every(x => /^(?:∠[A-Z]{1,3}|-?\d{1,4}°?|[A-Za-z]{1,3}|-?\d?[a-z](?:[+-]\d?[a-z0-9])?)$/.test(x))) return;
  }
  return list.map((part, i) => i % 2 ? part + "\\allowbreak " : "{" + part + "}").join("");
}

// A TeX group keeps short factors like (n-1) intact without preventing a
// break at the next operator. Only apply it in prose. data-tex stays verbatim.
function inProse(tex: string) {
  const list = shortConditions(tex);
  if (list) return list;
  // A constant left alone on the next line is easy to miss when
  // comparing a completed square with the original polynomial.
  if (/^\([a-zA-Z][+-]\d{1,2}\)\^2[+-]\d{1,2}$/.test(tex)) return "{" + tex + "}";
  if (!tex.includes("(") || /\\(?:text|verb|begin)/.test(tex)) return tex;
  return tex.replace(/\(([^()]+)\)/g, (factor, inside: string) => {
    // Estimate only short names and operands: e.g. a_n, x^2, \vec a, \frac12.
    // Leave nested and longer expressions free to use KaTeX's own breaks.
    const symbols = inside.replace(/\\(?:d?frac|sqrt|vec|overrightarrow)(?![A-Za-z])/g, "")
      .replace(/\{([a-zA-Z0-9]{1,2})\}/g, "$1").replace(/[ _^]/g, "");
    return /^[a-zA-Z0-9]{1,2}[+=-][a-zA-Z0-9]{1,2}$/.test(symbols) ? "({"+inside+"})" : factor;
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
  // Leave the four columns of ordered pairs intact on a narrow phone.
  // Only the array gutters change, not the size of the formula.
  const compactArray=tex.includes("\\begin{array}")&&
    (prose||tex.includes("f'(x)")||display&&/\\begin\{array\}\{c{4,}\}/.test(tex));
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
    : <span className={(display ? "formula display" : "formula")+(compactArray?" compact-array":"")} data-tex={tex} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A line break inside 表裏裏表 makes one outcome look like two.
// Leave an ordinary break opportunity between consecutive outcomes.
function groupOutcomes(text: string) {
  if (text.length <= 2 || !/[表裏]{2}/.test(text)) return text;
  return text.split(/([表裏]{2,6}[、。]?)/).map((part, i) =>
    i % 2 === 1 ? <span key={i} className="coin-outcome">{part}</span> : part
  );
}

// A question or explanation often ends just after a formula. Keep the
// short ending on one line, without binding the rest of the sentence.
function groupSentences(text: string) {
  const endings = /((?:です|ます|ません|でした|ました)(?:か)?。|ましょう。|ください。)/;
  if (!endings.test(text)) return groupOutcomes(text);
  return text.split(endings).map((part, i) =>
    i % 2 ? <span key={i} className="sentence-ending">{part}</span> : groupOutcomes(part)
  );
}

// Keep the short instruction at the end of a problem together. A long
// object or a formula before it can still wrap at its normal break points.
function proseGroups(text: string) {
  if (!text.endsWith("なさい。")) return groupSentences(text);
  const end = text.match(/(?:求め|答え|解き|書き|示し|述べ|計算し|微分し|積分し|表し|残し|調べ|説明し|比べ|描き|直し|確かめ|展開し|因数分解し|判定し|選び|挙げ|決め|し)?なさい。$/);
  if (!end) return groupSentences(text);
  return <>{groupSentences(text.slice(0, end.index))}<span className="question-ending">{end[0]}</span></>;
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
