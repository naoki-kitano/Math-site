"use client";

import { useState } from "react";
import { Formula, MathText } from "./MathText";

export default function PointGraph() {
  const [point, setPoint] = useState<"on" | "off">("on");
  const onCurve = point === "on",
    pointY = onCurve ? 111 : 146;
  const coords = Array.from({ length: 81 }, (_, i) => {
    const x = -2.5 + i / 16;
    return 170 + x * 48 + "," + (286 - (x * x + 1) * 35);
  }).join(" ");
  return (
    <div className="panel">
      <h3>同じ横の座標でも、縦の座標を比べよう</h3>
      <div className="graph-layout">
        <svg
          className="graph"
          viewBox="0 0 340 330"
          role="img"
          aria-label={
            point === "on"
              ? "放物線 y=xの2乗+1 と、その上にある点(2,5)"
              : "放物線 y=xの2乗+1 と、その下にある点(2,4)"
          }
        >
          <title>横の座標が2のとき、グラフの縦の座標は5</title>
          {[-2, -1, 0, 1, 2].map((x) => (
            <g key={x}>
              <line
                x1={170 + x * 48}
                y1="18"
                x2={170 + x * 48}
                y2="298"
                stroke="#e3eaf2"
              />
              <text
                x={170 + x * 48}
                y="312"
                textAnchor="middle"
                fontSize="16"
                fill="#43566b"
              >
                {x}
              </text>
            </g>
          ))}
          {[1, 2, 3, 4, 5, 6, 7].map((y) => (
            <g key={y}>
              <line
                x1="25"
                y1={286 - y * 35}
                x2="315"
                y2={286 - y * 35}
                stroke="#e3eaf2"
              />
              <text
                x="160"
                y={290 - y * 35}
                textAnchor="end"
                fontSize="16"
                fill="#43566b"
              >
                {y}
              </text>
            </g>
          ))}
          <line x1="25" y1="286" x2="318" y2="286" stroke="#344e6b" />
          <line x1="170" y1="18" x2="170" y2="299" stroke="#344e6b" />
          <polyline
            points={coords}
            fill="none"
            stroke="#087c70"
            strokeWidth="3"
          />
          <line
            x1="266"
            y1="286"
            x2="266"
            y2="111"
            stroke="#526d89"
            strokeDasharray="5 4"
          />
          <line
            x1="170"
            y1={pointY}
            x2="266"
            y2={pointY}
            stroke="#526d89"
            strokeDasharray="5 4"
          />
          {!onCurve && <circle cx="266" cy="111" r="4" fill="#087c70" />}
          <circle
            cx="266"
            cy={pointY}
            r="6"
            fill="#0b1f3a"
            stroke="white"
            strokeWidth="2"
          />
          <foreignObject x="196" y={pointY - 30} width="64" height="26">
            <div className="coordinate-point-symbol" style={{ fontSize: 19 }}>
              <Formula tex={onCurve ? "(2,5)" : "(2,4)"} />
            </div>
          </foreignObject>
          <foreignObject x="316" y="263" width="22" height="24">
            <Formula tex="x" />
          </foreignObject>
          <foreignObject x="178" y="9" width="22" height="24">
            <Formula tex="y" />
          </foreignObject>
        </svg>
        <div>
          <Formula tex="y=x^2+1" display />
          <div className="graph-controls">
            <button
              aria-pressed={point === "on"}
              onClick={() => setPoint("on")}
            >
              <MathText text="$(2,5)$" />
            </button>
            <button
              aria-pressed={point === "off"}
              onClick={() => setPoint("off")}
            >
              <MathText text="$(2,4)$" />
            </button>
          </div>
          <div aria-live="polite">
            <Formula tex={point === "on" ? "5=2^2+1" : "4\\ne2^2+1"} display />
            <p>
              {point === "on"
                ? "点の縦の座標と一致します。この点はグラフ上にあります。"
                : "点の縦の座標と一致しません。この点はグラフ上にありません。"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
