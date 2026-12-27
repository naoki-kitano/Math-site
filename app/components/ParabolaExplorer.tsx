"use client";
import {useFigureMotion,motionQuery} from "../lib/use-figure-motion";
import { memo, useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { Formula, MathText } from "./MathText";
import { useStepAlignment } from "../lib/use-step-alignment";
import LearningStepControls from "./LearningStepControls";

const px = (x: number) => 175 + 44 * x;
const py = (y: number) => 326 - 44 * y;
const curve = (h: number, k: number) => Array.from({ length: 121 }, (_, i) => {
  const u = -2.25 + 4.5 * i / 120;
  return `${i ? "L" : "M"}${px(u + h)},${py(u * u + k)}`;
}).join(" ");
const sample = [-1, 0, 1];
const focus = "#85500d";
const captions = [
  "放物線上の点 $(u,u^2)$ を右へ $2$ 移すと、横座標はどう変わりますか。",
  "移動後の横座標は $x=u+2$。これを $u=x-2$ と解いて、高さ $u^2$ に代入します。",
  "さらに上へ $1$ 移すと、どの点の高さにも $1$ が加わります。",
];
// Size the row to the longest caption at the current width. The axes must
// stay put when the point moves, even if the explanation gains a line.
const TranslationReading = memo(function TranslationReading({stage, moving}: {stage: number; moving: boolean}) {
  return <div className="translation-readout mathi-current-reading" aria-live="polite">
    <div className="operation-captions">
      {captions.map((text, i) => <p key={i} aria-hidden={i !== stage}><MathText text={text} /></p>)}
    </div>
    <div className="mathi-translation-formula" aria-hidden={moving}>
      <Formula tex={["y=x^2", "y=(x-2)^2", "y=(x-2)^2+1"][stage]} display />
    </div>
  </div>;
});

function Label({ x, y, tex, width = 100 }: { x: number; y: number; tex: string; width?: number }) {
  return <foreignObject x={px(x) - width / 2} y={py(y) - 16} width={width} height="44"><div className="unit-math-label"><Formula tex={tex} /></div></foreignObject>;
}

export default function ParabolaExplorer({ onCompletionChange,onContinue,onBack,onProgressChange }: { onCompletionChange?: (complete: boolean) => void;onContinue?:()=>void;onBack?:()=>void;onProgressChange?:(progress:number)=>void } = {}) {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const {system:systemReduced,reduced,setManual:setManualReduced}=useFigureMotion();
  const [selected, setSelected] = useState(0);
  const current = useRef(0);
  const target = useRef(1);
  const id = useId().replace(/:/g, "");
  const h = 2 * Math.min(progress, 1), k = Math.max(0, progress - 1);
  const stage = playing ? (progress < 1 ? 1 : 2) : progress === 0 ? 0 : progress <= 1 ? 1 : 2;
  const moving = playing || !Number.isInteger(progress);
  const x = px(selected + h), y = py(selected ** 2 + k);
  const labelX = px(h) + 23 * selected, labelY = py(k + 3.35);
  const horizontal = k === 0;
  const showArrow = 44 * (horizontal ? h : k) > 25;
  const complete = progress === 2 && !playing;
  const previousStage = useRef(stage);
  const reportProgress = useEffectEvent((value: number) => onProgressChange?.(value / 2));
  useEffect(() => { if (previousStage.current !== stage) { previousStage.current = stage; reportProgress(stage); } }, [stage]);
  const setPosition = (p: number) => { current.current = p; setProgress(p); };
  const go = (p: number) => { setPlaying(false); setPosition(p); };
  useEffect(() => { onCompletionChange?.(complete); }, [complete, onCompletionChange]);
  useEffect(() => {
    if (!playing || reduced) return;
    let frame: number, previous: number | undefined;
    const tick = (now: number) => {
      const elapsed = previous === undefined ? 0 : Math.min(now - previous, 80);
      previous = now;
      const next = Math.min(target.current, current.current + elapsed / 2400);
      current.current = next; setProgress(next);
      if (next >= target.current) setPlaying(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, reduced]);
  useEffect(() => {
    const media = window.matchMedia(motionQuery);
    const stop = () => {
      if (!media.matches) return;
      setPlaying(false);
      const next = playing ? target.current : Math.ceil(current.current);
      current.current = next;
      setProgress(next);
    };
    media.addEventListener("change", stop);
    return () => media.removeEventListener("change", stop);
  }, [playing]);
  const play = () => {
    target.current = current.current < 1 ? 1 : 2;
    if (reduced) { go(target.current); return; }
    setPlaying(true);
  };
  const panel = useRef<HTMLElement>(null);
  useStepAlignment(panel, `${stage}-${selected}-${playing}`, true, true);
  return <section ref={panel} className="parabola-explorer panel mathi-paced-visual" aria-labelledby={`${id}-heading`} data-stage={stage} data-complete={complete}>
    <h3 id={`${id}-heading`}>右へ移すのに、式では引くのはなぜ？</h3>
    <div data-step-content="">
    <TranslationReading stage={stage} moving={moving}/>
    <svg viewBox="0 0 500 390" className="parabola-diagram" role="img" aria-labelledby={`${id}-title ${id}-desc`} data-progress={progress}>
      <title id={`${id}-title`}>放物線を右へ2、上へ1移動する</title><desc id={`${id}-desc`}>破線は元の放物線。三つの点をまず右へ2、次に上へ1動かします。{!moving && `選んだ点の座標は（${selected + h}, ${selected ** 2 + k}）です。`}</desc>
      <defs><marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="10" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill={focus} /></marker></defs>
      {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map(x => <line key={x} x1={px(x)} x2={px(x)} y1="30" y2="352" stroke="#e3eaf2" />)}
      {[0, 1, 2, 3, 4, 5, 6].map(y => <line key={y} x1="40" x2="463" y1={py(y)} y2={py(y)} stroke="#e3eaf2" />)}
      <line x1="35" x2="470" y1={py(0)} y2={py(0)} stroke="#66788d" /><line x1={px(0)} x2={px(0)} y1="20" y2="354" stroke="#66788d" />
      {[-2, 0, 2, 4, 6].map(x => <Label key={x} x={x} y={-.9} tex={String(x)} width={36} />)}
      {[2, 4, 6].map(y => <Label key={y} x={-3.45} y={y} tex={String(y)} width={36} />)}
      <Label x={6.8} y={-.14} tex="x" width={30} /><Label x={.24} y={6.72} tex="y" width={30} />
      <path d={curve(0, 0)} stroke="#8c9eaf" strokeWidth="2" strokeDasharray="5 5" fill="none" />
      <path d={curve(h, k)} stroke="#087c70" strokeWidth="3" fill="none" />
      {/* Draw the two translations separately. The left point lands exactly
          on the old right point, so all moving points must be in front. */}
      {progress > 0 && sample.map(u => <g key={u}>
        <path d={`M${px(u)},${py(u ** 2)} H${px(u + h)} V${py(u ** 2 + k)}`} stroke="#acbdcb" strokeWidth="1.5" fill="none" />
        <circle cx={px(u)} cy={py(u ** 2)} r="4" fill="white" stroke="#8496a6" />
      </g>)}
      {k > 0 && <path d={`M${px(selected)},${py(selected ** 2)} H${x}`} fill="none" stroke={focus} strokeDasharray="5 4" strokeWidth="2" />}
      {progress > 0 && <line className="point-translation"
        x1={horizontal ? px(selected) + Math.min(4, h * 44) : x} y1={py(selected ** 2)}
        x2={horizontal && showArrow ? x - 10 : x} y2={!horizontal && showArrow ? y + 10 : y}
        stroke={focus} strokeWidth="3" markerEnd={showArrow ? `url(#${id}-arrow)` : undefined} />}
      {!moving && <line x1={labelX} y1={labelY + 17} x2={x} y2={y - 10} stroke={focus} strokeWidth="1.8" strokeDasharray="3 4" />}
      {sample.map(u => <circle key={u} cx={px(u + h)} cy={py(u ** 2 + k)} r={u === selected ? 7 : 4} fill={u === selected ? focus : "#087c70"} stroke="white" strokeWidth="1.5" />)}
      {!moving && <foreignObject x={labelX - 54} y={labelY - 18} width={108} height={45}>
        <div className="unit-math-label translated-coordinate">
          <Formula tex={`(${selected + h},${selected ** 2 + k})`} />
        </div>
      </foreignObject>}
    </svg>
    </div>
    <LearningStepControls className="unit-controls mathi-stage-controls" onPrevious={stage > 0 ? () => go(stage - 1) : onBack} onNext={progress<2?(playing?()=>setPlaying(false):play):onContinue} nextLabel={playing?"停止":"次へ"}/>
    <label className="unit-reduced"><input type="checkbox" checked={reduced} disabled={systemReduced} onChange={e => { setManualReduced(e.target.checked); setPlaying(false); if (e.target.checked) setPosition(playing ? target.current : Math.ceil(progress)); }} />動きを減らす{systemReduced && "（端末の設定を使用）"}</label>
    <details className="mathi-visual-options"><summary>別の点を追う</summary><div className="graph-controls" role="group" aria-label="追いかける点">{sample.map(u => <button key={u} aria-pressed={selected === u} onClick={() => setSelected(u)}><MathText text={u === 0 ? "頂点 $(0,0)$" : `$(${u},1)$ の点`} /></button>)}</div></details>
    <details className="supplement mathi-visual-options"><summary>文字で確かめる</summary><p><MathText text="元の点を $(u,u^2)$ とすると、移動後は $x=u+2$、$y=u^2+1$。$u=x-2$ を代入すると $y=(x-2)^2+1$ です。これはすべての実数 $u$ について成り立ち、三つの点だけで確かめた結論ではありません。" /></p><Formula tex="(u,u^2)\longmapsto(u+2,u^2+1)" display /></details>
  </section>;
}
