import {clamp,pyramidPlanes} from "../../lib/section-geometry";
import {
  amber,
  blue,
  Dot,
  lightAmber,
  lightBlue,
  line,
  MathLabel,
  m,
  mix,
  ink,
  point,
  Polygon,
  scene,
  Segment,
} from "./drawing";
import type { Point } from "./drawing";

const rad = (deg: number) => (deg * Math.PI) / 180;
function polar(origin: Point, r: number, angle: number): Point {
  return [
    origin[0] + r * Math.cos(rad(angle)),
    origin[1] - r * Math.sin(rad(angle)),
  ];
}
function arc(
  origin: Point,
  radius: number,
  from: number,
  to: number,
  color = amber,
) {
  const path = Array.from({ length: 41 }, (_, i) =>
    polar(origin, radius, mix(from, to, i / 40)).join(","),
  ).join(" ");
  return (
    <polyline points={path} fill="none" stroke={color} strokeWidth="2.4" />
  );
}
function rightAngle(x: number, y: number, size = 7) {
  return (
    <path d={`M${x - size} ${y}v${-size}h${size}`} fill="none" stroke={line} />
  );
}
function rightTriangle(t: number, mode: "role" | "similar" | "unknown") {
  const factor = mode === "role" ? 1 : mix(0.58, 1, t),
    x = 65,
    y = 138,
    u = 29 * factor;
  const a: Point = [x, y],
    b: Point = [x + 4 * u, y],
    c: Point = [b[0], y - 3 * u];
  const marker = point(a, c, t);
  return (
    <>
      <Polygon points={[a, b, c]} />
      {rightAngle(...b)}
      <MathLabel
        p={[x + 2 * u, y + 15]}
        tex={mode === "role" || t === 1 ? "4" : "4k"}
      />
      <MathLabel
        p={[b[0] + 19, y - 1.5 * u]}
        tex={mode === "role" || t === 1 ? "3" : "3k"}
      />
      <MathLabel
        p={[x + 2 * u - 8, y - 1.5 * u - 13]}
        tex={mode === "role" || t === 1 ? "5" : "5k"}
      />
      {mode === "role" ? (
        <>
          <Dot p={marker} color={amber} />
          <Segment
            a={t < 0.5 ? b : a}
            b={t < 0.5 ? c : b}
            color={amber}
            width={4}
          />
        </>
      ) : (
        <>
          {arc(a, 17, 0, (Math.atan(0.75) * 180) / Math.PI)}
          <Dot p={c} color={amber} />
        </>
      )}
    </>
  );
}
const accent="#176c82",opposite="#936114";
const naming=(p:Point,tex:string,color=ink)=>
  <MathLabel p={p} tex={tex} color={color} width={42} size={15}/>;

function squareDiagonal(t:number){
  const a:Point=[102,136],b:Point=[218,136],c:Point=[218,20],d:Point=[102,20];
  const show=clamp((t-.78)/.22);
  return <g data-triangle="square">
    <polygon points={[a,b,c].join(" ")} fill={lightBlue} opacity={show}/>
    <polyline points={[a,d,c].join(" ")} stroke={line} strokeWidth="2" fill="none" opacity={1-show*.72}/>
    <polyline points={[a,b,c].join(" ")} stroke={accent} strokeWidth="2.6" fill="none"/>
    {rightAngle(...b,10)}
    {naming([160,152],"1",accent)}
    {naming([234,78],"1",accent)}
    <Segment a={a} b={point(a,c,t)} color={opposite} width={3}/>
    {show>0&&<g opacity={show}>
      {arc(a,26,0,45,accent)}
      {arc(c,26,-135,-90,accent)}
      {naming([146,64],m`\sqrt2`,opposite)}
      {naming([153,116],m`45^\circ`)}
      {naming([197,71],m`45^\circ`)}
    </g>}
  </g>;
}

function sharedHeight(t:number){
  const shift=clamp(t-1);
  const a:Point=[44,132],b:Point=[276,132],c:Point=[113+94*shift,37],h:Point=[c[0],132];
  const alpha=Math.atan2(95,h[0]-a[0])*180/Math.PI,beta=Math.atan2(95,h[0]-b[0])*180/Math.PI;
  return <g data-triangle="shared-height">
    {t>1&&<Segment a={[83,37]} b={[238,37]} color={line} dash/>}
    <Polygon points={[a,b,c]} color={ink} fill={lightBlue}/>
    <Segment a={c} b={point(c,h,clamp(t))} color={accent} width={3.3}/>
    {arc(a,19,0,alpha,opposite)}
    {arc(b,19,beta,180,opposite)}
    {naming([35,146],"A")}{naming([285,146],"B")}{naming([c[0],19],"C")}
    {naming([(a[0]+c[0])/2-12,70],"b")}
    {naming([(b[0]+c[0])/2+12,70],"a")}
    {t>.85&&<g opacity={clamp((t-.85)/.15)}>
      {rightAngle(...h,9)}
      {naming([h[0],149],"H")}
      {naming([h[0]+14,88],"h",accent)}
    </g>}
  </g>;
}

function altitude(t:number){
  const a:Point=[48,132],b:Point=[265,132],c:Point=[122,33],h:Point=[c[0],132];
  return <g data-triangle="area">
    <Polygon points={[a,b,c]} color={ink}/>
    <Segment a={c} b={point(c,h,t)} color={accent} width={3}/>
    {arc(a,20,0,Math.atan2(99,74)*180/Math.PI)}
    {naming([40,147],"A")}{naming([273,147],"B")}{naming([122,17],"C")}
    {t>.9&&<g opacity={clamp((t-.9)/.1)}>
      {rightAngle(...h,9)}
      {naming([h[0],148],"H")}
      {naming([h[0]+14,85],"h",accent)}
    </g>}
  </g>;
}

function supplementaryHeight(t:number){
  const a:Point=[119,130],b:Point=[261,130],angle=60+60*t;
  const c=polar(a,99,angle),h:Point=[c[0],a[1]];
  const delta=c[0]-a[0],visible=clamp((Math.abs(delta)-19)/20);
  const start=polar(a,99,60),end=polar(a,99,120);
  return <g data-triangle="area-turn">
    <Polygon points={[a,b,c]} color={ink} fill={lightBlue}/>
    {t>0&&<Segment a={start} b={end} color={line} dash/>}
    {delta<0&&<Segment a={a} b={h} color={line} dash/>}
    <Segment a={c} b={h} color={accent} width={3.2}/>
    {arc(a,24,0,angle,opposite)}
    {naming([a[0],148],"A")}{naming([273,148],"B")}{naming([c[0],c[1]-16],"C")}
    {visible>0&&<g opacity={visible}>
      <path d={`M${h[0]} 121 h9 v9`} stroke={line} strokeWidth="1.7" fill="none"/>
      {naming([h[0],148],"H")}
      {naming([h[0]+Math.sign(delta)*14,83],"h",accent)}
    </g>}
  </g>;
}
function circleAngle(t: number, mode: "coordinate" | "identity" | "mirror") {
  const origin: Point = [158, 126],
    radius = 92;
  const angle =
    mode === "coordinate"
      ? mix(45, 120, t)
      : mode === "mirror"
        ? mix(35, 145, t)
        : 120;
  const p = polar(origin, radius, angle),
    foot: Point = [p[0], origin[1]];
  return (
    <>
      {arc(origin, radius, 0, 180, blue)}
      <Segment a={[42, 126]} b={[281, 126]} color={line} />
      <Segment a={[158, 141]} b={[158, 13]} color={line} />
      <MathLabel p={[292, 126]} tex="x" width={22} />
      <MathLabel p={[147, 12]} tex="y" width={22} />
      <MathLabel p={[167, 143]} tex="0" width={22} />
      {mode === "mirror" && (
        <>
          <Segment a={origin} b={polar(origin, radius, 35)} color={amber} dash />
          <MathLabel p={[249, 58]} tex={m`35^\circ`} width={43} color={amber} />
          {t === 1 && <MathLabel p={[68, 58]} tex={m`145^\circ`} width={52} />}
          <Segment
            a={polar(origin, radius, 35)}
            b={polar(origin, radius, 145)}
            dash
            color={amber}
          />
          <Dot p={polar(origin, radius, 35)} open color={amber} />
        </>
      )}
      <Segment a={origin} b={p} />
      {mode !== "mirror" && arc(origin, 14, 0, angle)}
      {mode === "coordinate" && (
        <>
          <MathLabel p={polar(origin, 38, angle / 2)} tex={t === 0 ? m`45^\circ` : t === 1 ? m`120^\circ` : m`\theta`} width={46} />
          {t === 1 && <>
            <MathLabel p={[foot[0] - 8, 145]} tex={m`\cos120^\circ`} color={blue} width={75} />
            <MathLabel p={[242, p[1]]} tex={m`\sin120^\circ`} color={amber} width={75} />
          </>}
        </>
      )}
      {mode === "identity" && (
        <>
          <MathLabel p={[145, 76]} tex="1" width={19} />
          <MathLabel p={[177, 109]} tex={m`\theta`} width={22} />
          {t === 1 && <>
            <path d={`M${foot[0]} ${foot[1]-7}h7v7`} stroke={line} fill="none" />
            <MathLabel p={[123, 145]} tex={m`|\cos\theta|`} width={72} />
            <MathLabel p={[40, 86]} tex={m`\sin\theta`} width={48} />
          </>}
        </>
      )}
      <Segment
        a={p}
        b={mode === "identity" ? point(p, foot, t) : foot}
        color={amber}
        dash
      />
      {mode === "identity" && (
        <Segment a={foot} b={point(foot, origin, t)} color={amber} width={3} />
      )}
      {mode === "coordinate" && (
        <Segment a={p} b={[origin[0], p[1]]} dash color={amber} />
      )}
      <Dot p={p} />
    </>
  );
}
function chord(t:number){
  const o:Point=[160,76],r=59,angle=mix(240,330,t);
  const b=polar(o,r,150),c=polar(o,r,30),a=polar(o,r,angle);
  const direction=(to:Point)=>Math.atan2(a[1]-to[1],to[0]-a[0])*180/Math.PI;
  const final=clamp((t-.92)/.08);
  return <g data-triangle="chord">
    <circle cx={o[0]} cy={o[1]} r={r} stroke={line} fill="none" strokeWidth="1.6"/>
    <Segment a={a} b={c} color={ink}/>
    <Segment a={a} b={b} color={opposite} width={2.6}/>
    <Segment a={b} b={c} color={accent} width={3.2}/>
    {arc(a,18,direction(c),direction(b),accent)}
    <Dot p={o} color={ink} r={2.4}/><Dot p={a} color={accent} r={3.3}/>
    {naming([b[0]-16,b[1]-5],"B")}{naming([c[0]+16,c[1]-5],"C")}
    {naming(polar(o,r+17,angle),"A")}
    {final>0&&<g opacity={final}>
      {naming([140,90],"2R",opposite)}
      {naming([175,63],"O")}
    </g>}
    {t===1&&<path d={`M${c[0]-8} ${c[1]}v8h8`} stroke={line} strokeWidth="1.8" fill="none"/>}
  </g>;
}
function hinge(t: number, angleTarget: boolean) {
  const a: Point = [124, 136],
    b: Point = [224, 136];
  const end = angleTarget ? (Math.acos(1 / 9) * 180) / Math.PI : 110,
    theta = mix(38, end, t);
  const c = polar(a, 100, theta);
  return (
    <>
      <Polygon points={[a, b, c]} fill="none" />
      <Segment a={b} b={c} color={amber} width={3} />
      {arc(a, 22, 0, theta)}
      <MathLabel p={[a[0] - 14, a[1] + 10]} tex="A" width={23} />
      {!angleTarget && <MathLabel p={[mix(b[0], c[0], 0.5) + 16, mix(b[1], c[1], 0.5) - 3]} tex="a" color={amber} width={24} />}
      <MathLabel p={[174, 151]} tex="3" />
      <MathLabel
        p={[mix(a[0], c[0], 0.5) - 13, mix(a[1], c[1], 0.5) - 3]}
        tex="3"
      />
      {angleTarget && t === 1 && (
        <MathLabel
          p={[mix(b[0], c[0], 0.5) + 14, mix(b[1], c[1], 0.5) - 4]}
          tex="4"
        />
      )}
    </>
  );
}
function swing(t:number) {
  const a:Point=[44,124],scale=104,c=polar(a,scale*Math.sqrt(2),30);
  // Use the same point names, angles and colours as the derivation and example.
  const far=polar(c,scale,-45),near=polar(c,scale,-135);
  const theta=mix(-45,-135,t),tip=polar(c,scale,theta);
  return <g data-triangle="two-sides">
    <Segment a={a} b={[301,124]} color={ink}/>
    <Segment a={a} b={c} color={ink}/>
    {arc(a,23,0,30,ink)}
    {t>0&&arc(c,scale,-45,theta,line)}
    <Segment a={c} b={far} color={accent} width={2.6}/>
    {t>0&&<g opacity={clamp(t/.13)}>
      <Segment a={c} b={tip} color={opposite} width={2.6} dash={t===1}/>
      <Dot p={tip} color={opposite}/>
    </g>}
    {naming([c[0],c[1]-17],"C")}
    <MathLabel p={[41,144]} tex={m`A=30^\circ`} width={70} size={15}/>
    {naming([far[0]+10,145],"B_1",accent)}
    {naming([91,77],m`\sqrt2`)}
    {naming(polar(point(c,far,.48),17,45),"1",accent)}
    <Dot p={far} color={accent}/>
    {arc(far,21,135,180,accent)}
    {t===1&&<g>
      {arc(near,17,45,180,opposite)}
      {naming([near[0]-6,145],"B_2",opposite)}
      {naming(polar(point(c,near,.48),17,-45),"1",opposite)}
    </g>}
  </g>;
}
function pyramid(t: number) {
  const {v,o,m,a,b,c,d,p,face,travel}=pyramidPlanes(t);
  const context=clamp(1-face/.16);
  const offset=clamp((face-.25)/.22);
  const tag=clamp(1-face/.12);
  const front=clamp((face-.88)/.12);
  const mark=clamp((t-1.95)/.05)*tag;
  const base="#936114",height="#176c82";
  const name=(q:Point,tex:string,dx:number,dy:number)=>
    <MathLabel p={[q[0]+dx,q[1]+dy]} tex={tex} width={26} size={16}/>;
  return <g data-pyramid-plane={t}>
    {context>0&&<g opacity={context}>
      <polyline points={[a,d,c].join(" ")} fill="none" stroke={line} strokeWidth="1.6" strokeDasharray="4 4"/>
      <Segment a={v} b={d} color={line} dash/>
      <polyline points={[v,a,b,c,v,b].join(" ")} fill="none" stroke={line} strokeWidth="1.8"/>
    </g>}
    {tag>0&&<g opacity={tag}>
      {name(a,"A",-14,6)}{name(b,"B",12,9)}
      {name(c,"C",15,-1)}{name(d,"D",-15,-9)}
      {name(m,"M",-3,19)}
      <Dot p={m} color={ink} r={2.2}/>
    </g>}
    <polygon points={[o,p,v].join(" ")} fill={lightBlue} fillOpacity=".72"/>
    <Segment a={o} b={p} color={base} width={3}/>
    <Segment a={p} b={v} color={ink} width={2.6}/>
    <Segment a={v} b={o} color={height} width={3.2}/>
    {mark>0&&<g opacity={mark}>
      <Segment a={o} b={m} color={base} width={1.8} dash/>
      <Segment a={v} b={m} color={ink} width={1.6} dash/>
    </g>}
    <Dot p={p} color={base} r={2.6}/>
    <Dot p={o} color={height} r={2.6}/>
    {name(o,"O",9+5*offset,14-11*offset)}{name(v,"V",0,-16)}
    {front>0&&<g opacity={front}>
      {rightAngle(...o,9)}
      {name(p,travel===0?"M":"A",-12,8)}
    </g>}
  </g>;
}
function measure(t: number) {
  const a: Point = [35, 135],
    b: Point = [252, 135],
    c: Point = [252, 31];
  const ray = point(a, c, t);
  return (
    <>
      <Segment a={[20, 135]} b={[287, 135]} color={line} />
      <rect
        x="252"
        y="31"
        width="17"
        height="104"
        fill={lightAmber}
        stroke={amber}
      />
      <Segment a={a} b={b} width={3} />
      <Segment a={a} b={ray} color={blue} />
      <Dot p={ray} />
      {arc(a, 30, 0, (Math.atan2(104, 217) * 180) / Math.PI)}
      {rightAngle(...b)}
      <MathLabel p={[147, 150]} tex="d" />
      <MathLabel p={[280, 78]} tex="h" />
      <MathLabel p={[78, 124]} tex={m`\theta`} width={27} />
    </>
  );
}
export const trigonometryOperations = {
  "m1-right-triangle": scene(
    "見る角をもう一方に移す",
    [
      m`直角三角形の辺の長さは $3,4,5$。左の鋭角から見ると、長さ $3$ の辺が向かいです。`,
      m`もう一方の鋭角から見ると、向かいは長さ $4$ の辺に替わります。斜辺はいつも直角の向かいです。`,
    ],
    (t) => rightTriangle(t, "role"),
  ),
  "m1-trig-meaning": scene(
    "角を保ったまま三辺を伸ばす",
    [
      m`三辺が $3k,4k,5k$ の相似な直角三角形を拡大します。$k>0$ です。`,
      m`三辺が同じ倍率で伸びるので、左下の角の正弦 $\dfrac{3k}{5k}=\dfrac35$ は一定です。`,
    ],
    (t) => rightTriangle(t, "similar"),
  ),
  "m1-special-angles": scene(
    "正方形から作る 45 度",
    [
      m`一辺 $1$ の正方形に対角線を引きます。`,
      m`等しい二辺をもつ直角三角形では、二つの鋭角がともに $45^\circ$。斜辺は $\sqrt{1^2+1^2}=\sqrt2$ です。`,
    ],
    squareDiagonal,
  ),
  "m1-trig-sides-angles": scene(
    "斜辺の長さまで相似に拡大する",
    [
      m`左下の角の正弦が $\dfrac35$ の直角三角形。斜辺の長さを $5$ に合わせます。`,
      m`斜辺が $5$ に届くと、向かいの辺は $5\times\dfrac35=3$。角を保つので同じ比が使えます。`,
    ],
    (t) => rightTriangle(t, "unknown"),
  ),
  "m1-trig-coordinates": scene(
    "半円上の点を鈍角側へ回す",
    [
      m`単位円で正の横軸からの角を $45^\circ$ から $120^\circ$ へ広げます。`,
      m`点は縦軸の左、横軸の上です。横座標の $\cos120^\circ$ は負、縦座標の $\sin120^\circ$ は正です。`,
    ],
    (t) => circleAngle(t, "coordinate"),
  ),
  "m1-trig-relations": scene(
    "半径と二つの座標で三角形を作る",
    [
      m`単位円上の点から横軸へ垂線を下ろします。半径は $1$ です。`,
      m`直角をはさむ辺の長さは座標の絶対値。三平方の定理から $\cos^2\theta+\sin^2\theta=1$ です。`,
    ],
    (t) => circleAngle(t, "identity"),
  ),
  "m1-equal-sines": scene(
    "同じ高さのもう一つの点を探す",
    [
      m`単位半円で $35^\circ$ の点と同じ高さになる点を、反対側で探します。`,
      m`縦軸について対称な $145^\circ$ の点で再び重なります。二点の縦座標、つまり正弦は等しくなります。`,
    ],
    (t) => circleAngle(t, "mirror"),
  ),
  "m1-sine-law": scene(
    "高さが変わらない動かし方",
    [
      m`$AC=b$、$BC=a$ とします。$C$ から底辺 $AB$ に垂線を下ろします。`,
      m`左の三角形では $h=b\sin A$、右では $h=a\sin B$。高さ $CH$ は共通です。`,
      m`$C$ を $AB$ と平行に動かすと、辺も角も変わります。それでも高さは同じなので、$b\sin A=a\sin B$ は一定です。`,
    ],
    sharedHeight,
  ),
  "m1-sine-circumcircle": scene(
    "弦を保ち、斜辺を直径にする",
    [
      m`弦 $BC$ を固定し、$A$ を同じ弧の上で動かします。同じ弧を見込むので、角 $A$ は一定です。`,
      m`$AB$ が中心 $O$ を通ると、角 $C$ は直角です。半径を $R$ とすると斜辺は $2R$。したがって $BC=2R\sin A$ です。`,
    ],
    chord,
  ),
  "m1-cosine-law-side": scene(
    "二辺の長さを保って角を開く",
    [
      m`長さ $3,3$ の二辺を固定し、間の角 $A$ を広げます。`,
      m`向かいの辺 $a$ は伸びます。余弦定理 $a^2=18-18\cos A$ も、余弦が減るとこの辺が長くなることを表します。`,
    ],
    (t) => hinge(t, false),
  ),
  "m1-cosine-law-angle": scene(
    "三辺がそろう開きを探す",
    [
      m`長さ $3,3$ の二辺を開き、向かいが $4$ になるところを探します。`,
      m`三辺がそろうと角 $A$ が決まります。$4^2=3^2+3^2-2\cdot3\cdot3\cos A$ から $\cos A=\dfrac19$ です。`,
    ],
    (t) => hinge(t, true),
  ),
  "m1-triangle-choice": scene(
    "同じ辺が底辺に届く二か所",
    [
      m`$A=30^\circ,\ AC=\sqrt2,\ BC=1$。$C$ を中心に、長さ $1$ の辺を遠い点 $B_1$ から振ります。`,
      m`近い点 $B_2$ でも底辺に届きます。$A$ の方を向いた角は、$B_1$ では $45^\circ$、$B_2$ では $135^\circ$ です。`,
    ],
    swing,
  ),
  "m1-triangle-area": scene(
    "角を補角に変えて面積を比べる",
    [
      m`角 $A$ は $60^\circ$。$AB$ と $AC$ の長さを保ち、角 $A$ を $120^\circ$ まで広げます。`,
      m`垂線の足 $H$ は底辺の延長上に移ります。$\sin120^\circ=\sin60^\circ$ なので、最後は元と同じ高さ、同じ面積です。`,
    ],
    supplementaryHeight,
  ),
  "m1-measurement": scene(
    "見上げる線から直角三角形を取り出す",
    [
      m`水平な地面と同じ高さの観測点から、距離 $d$ だけ離れた建物の頂上を見ます。`,
      m`視線と水平線の角が $\theta$ なら、向かいの高さ $h$ は $d\tan\theta$ です。`,
    ],
    measure,
  ),
  "m1-space-triangles": {
    ...scene(
      "側面の高さと側辺",
      [
        m`正方形 $ABCD$ の中心 $O$ の真上に頂点 $V$ があります。$M$ は辺 $AB$ の中点です。`,
        m`$VA=VB$ なので、中点へ引いた $VM$ が側面の高さです。断面の半分を取り出すと、$VO\perp OM$ です。`,
        m`側辺 $VA$ には、$M$ の代わりに $A$ を通る断面を使います。$OA$ は直角三角形 $OMA$ の斜辺です。`,
        m`どちらも高さ $VO$ は同じです。底辺は $OM<OA$ なので、三平方の定理から $VM<VA$ です。`,
      ],
      pyramid,
    ),
    duration: 1250,
  },
  "m1-trigonometry-check": scene(
    "二辺と間の角から面積を作る",
    [
      m`三角形で $AB,AC$ と間の角 $A$ が分かっています。底辺 $AB$ に必要な高さを作ります。`,
      m`$AC$ の垂直方向の長さは $AC\sin A$。三辺を全て求める前に、底辺と高さで面積が決まります。`,
    ],
    altitude,
  ),
};
