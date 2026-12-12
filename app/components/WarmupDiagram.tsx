import type { WarmupRepair } from "../content/warmup-repairs";
import { Label, axis, navy, teal } from "./junior-operations/Drawing";

export default function WarmupDiagram({ kind }: { kind: NonNullable<WarmupRepair["diagram"]> }) {
  return kind === "hypotenuse" ? (
    <svg className="warmup-diagram" viewBox="0 0 240 134" role="img" fill="none"
      aria-label="直角をはさむ縦の辺が3、横の辺が4。向かいの斜辺がc。">
      <path d="M56 18V108H176" stroke={navy} strokeWidth="2"/>
      <path d="M56 98h10v10" stroke={axis} strokeWidth="1.4"/>
      <path d="M56 18L176 108" stroke={teal} strokeWidth="3"/>
      <Label x={41} y={64} tex="3"/>
      <Label x={116} y={121} tex="4" h={25}/>
      <Label x={130} y={52} tex="c"/>
    </svg>
  ) : (
    <svg className="warmup-diagram" viewBox="0 0 260 164" role="img" fill="none"
      aria-label="単位円の右端、真上、左端の角は順に0、2分のπ、π。高さは順に0、1、0。">
      <path d="M32 94H225 M130 156V22" stroke={axis} strokeWidth="1.3"/>
      <path d="M76 94A54 54 0 0 0 184 94" stroke={axis} strokeDasharray="4 4"/>
      <path d="M184 94A54 54 0 0 0 76 94" stroke={teal} strokeWidth="2.6"/>
      <path d="M130 94V40" stroke={teal} strokeWidth="2"/>
      <g fill={navy}>
        <circle cx="184" cy="94" r="3.5"/><circle cx="130" cy="40" r="3.5"/><circle cx="76" cy="94" r="3.5"/>
      </g>
      <Label x={237} y={94} w={26} tex="x"/>
      <Label x={115} y={19} w={20} tex="y"/>
      <Label x={116} y={107} w={20} tex="O"/>
      <Label x={199} y={76} tex="0"/>
      <Label x={151} y={22} tex="\frac{\pi}{2}" h={36}/>
      <Label x={61} y={76} tex="\pi"/>
      <Label x={117} y={64} w={18} tex="1"/>
    </svg>
  );
}
