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
      aria-label="単位円上の点 P と原点を結び、正の横軸からの角を θ とする。横軸から点 P までの高さが正弦。">
      <path d="M35 82H230 M133 154V7" stroke={axis} strokeWidth="1.3"/>
      <circle cx="133" cy="82" r="65" stroke={axis} strokeWidth="1.4"/>
      <path d="M133 82L94 30" stroke={navy} strokeWidth="2"/>
      <path d="M156 82A23 23 0 0 0 119.2 63.6" stroke={axis} strokeWidth="1.5"/>
      <path d="M94 82V30" stroke={teal} strokeWidth="3"/>
      <path d="M51 56H90 M94 30H133" stroke={teal} strokeWidth="1.4" strokeDasharray="4 3"/>
      <circle cx="94" cy="30" r="3.8" fill={teal}/>
      <Label x={244} y={82} w={26} tex="x"/>
      <Label x={171} y={13} w={20} tex="y"/>
      <Label x={120} y={95} w={20} tex="O"/>
      <Label x={82} y={17} w={22} tex="P"/>
      <Label x={150} y={53} w={20} tex="\theta"/>
      <Label x={26} y={56} w={50} tex="\sin\theta"/>
    </svg>
  );
}
