import { reviewFamilies } from "./review-families";

const m = String.raw;

export const algebraReview = reviewFamilies(
  {
    "虚部には符号を含める": {
      ids: ["complex-numbers-2-v1", "complex-numbers-4-v1", "complex-numbers-10-v1"],
      text: m`実数 $a,b$ に対し、$a+bi$ の虚部は $b$ です。$2-7i=2+(-7)i$ の虚部は $-7$ です。`,
    },
    "見えない実部を補う": {
      id: "complex-numbers-5-v1",
      text: m`実数 $a,b$ に対し、$a+bi$ の実部は $a$ です。例えば $3i=0+3i$ では、実部は $0$、虚部は $3$ です。`,
      alternate: {
        kind: "number", prompt: m`$-7i$ の実部は？`, correct: 0,
        hint: m`実数 $a,b$ を使って $a+bi$ の形に書きます。`,
        title: "実数の項を補う", reason: m`$-7i=0+(-7)i$ なので、実部は $0$ です。`,
        answer: m`$0$`,
      },
    },
    "等しい複素数の実部を比べる": {
      id: "complex-numbers-3-v1",
      text: m`複素数が等しければ、実部どうしも虚部どうしも等しくなります。実数 $u$ が $u+i=4+i$ を満たすなら、実部を比べて $u=4$ です。`,
      alternate: {
        kind: "number", prompt: m`実数 $a$ が $a-3i=-5-3i$ を満たすとき、$a$ は？`, correct: -5,
        hint: m`複素数の等式で、$i$ を含まない部分どうしを比べます。`,
        title: "実部をそろえる", reason: m`等しい複素数は実部も等しいので、$a=-5$ です。`,
        answer: m`$-5$`,
      },
    },
  },
  {
    "実部どうし、虚部どうしを足す": {
      id: "complex-arithmetic-4-v1",
      text: m`$i$ のつく項どうしをまとめます。$(5-i)+(3+4i)=(5+3)+(-1+4)i=8+3i$ です。`,
      alternate: {
        kind: "paper", prompt: m`$(4-5i)+(-2+3i)$ を計算しなさい。`,
        hint: m`$i$ のつく項と、つかない項をそれぞれまとめます。`,
        title: "符号を含めて足す", reason: m`実部は $4+(-2)=2$、虚部は $-5+3=-2$ なので、和は $2-2i$ です。`,
        answer: m`$2-2i$`,
      },
    },
    "引き算の符号を両方の項に付ける": {
      id: "complex-arithmetic-5-v1",
      text: m`$(4+2i)-(1+5i)$ では、実部は $4-1$、虚部は $2-5$ です。引く符号を両方に付けるので、答えは $3-3i$ です。`,
      alternate: {
        kind: "paper", prompt: m`$(2-3i)-(5-4i)$ を計算しなさい。`,
        hint: m`後ろの括弧を外すと、二つの項の符号はどう変わりますか。`,
        title: "負の虚部を引く", reason: m`実部は $2-5=-3$、虚部は $-3-(-4)=1$ なので、差は $-3+i$ です。`,
        answer: m`$-3+i$`,
      },
    },
    "積を展開して虚数単位の二乗を直す": {
      ids: ["complex-arithmetic-6-v1", "complex-arithmetic-10-v1"],
      text: m`$(3+i)(2-i)=6-3i+2i-i^2$。$i^2=-1$ なので、最後の項は $+1$ となり、積は $7-i$ です。`,
    },
    "二乗で現れる積を二つ数える": {
      id: "complex-arithmetic-7-v1",
      text: m`$(1+2i)^2$ を展開すると $1+2\cdot1\cdot2i+(2i)^2$。$(2i)^2=-4$ なので、答えは $-3+4i$ です。`,
      alternate: {
        kind: "paper", prompt: m`$(3-2i)^2$ を計算しなさい。`,
        hint: m`$(a-b)^2$ の $b$ に $2i$ を当てはめます。`,
        title: "二乗の項まで計算する", reason: m`$(3-2i)^2=9-12i+4i^2$。$i^2=-1$ なので $5-12i$ です。`,
        answer: m`$5-12i$`,
      },
    },
    "共役を掛けて分母を実数にする": {
      ids: ["complex-arithmetic-8-v1", "complex-arithmetic-11-v1"],
      text: m`分母とその共役の積は実数です。$\dfrac{1}{3+i}$ の分子と分母に $3-i$ を掛けると、$\dfrac{3-i}{3^2+1^2}=\dfrac{3-i}{10}$ です。`,
    },
    "共役を掛けた後の分子を展開する": {
      id: "complex-arithmetic-9-v1",
      text: m`$\dfrac{1+i}{2-i}$ の分子と分母に $2+i$ を掛けます。分母は $2^2+1^2=5$。分子も展開すると $(1+i)(2+i)=1+3i$ なので、商は $\dfrac{1+3i}{5}$ です。`,
      alternate: {
        kind: "paper", prompt: m`$\dfrac{2-i}{2+i}$ を計算しなさい。`,
        hint: m`分母の共役を分子にも掛けると、分子は何の二乗になりますか。`,
        title: "分子の二乗と分母の積", reason: m`分子と分母に $2-i$ を掛けます。分母は $2^2+1^2=5$、分子は $(2-i)^2=4-4i-1=3-4i$ なので、商は $\dfrac{3-4i}{5}$ です。`,
        answer: m`$\dfrac{3-4i}{5}$`,
      },
    },
  },
  {
    "和と積から一次式に分ける": {
      ids: ["quadratic-equations-4-v1", "quadratic-equations-11-v1"],
      text: m`$x^2-x-12$ では、和が $-1$、積が $-12$ の二数は $-4,3$ です。$(x-4)(x+3)=0$ なら少なくとも一方の因数が $0$ なので、$x=4,-3$ です。`,
    },
    "負の数になる二乗を解く": {
      id: "quadratic-equations-5-v1",
      text: m`$x^2+25=0$ なら $x^2=-25$。$i^2=-1$ なので、$5i$ も $-5i$ も二乗すると $-25$ です。解は $x=\pm5i$ です。`,
      alternate: {
        kind: "paper", prompt: m`$x^2+49=0$ を複素数の範囲で解きなさい。`,
        hint: m`$x^2$ だけを左辺に残すと、右辺の符号はどうなりますか。`,
        title: "二乗して負になる数", reason: m`$x^2=-49$。$i^2=-1$ より $(7i)^2=(-7i)^2=-49$ なので、解は $x=\pm7i$ です。`,
        answer: m`$x=\pm7i$`,
      },
    },
    "解の公式の根号の中が負のとき": {
      ids: ["quadratic-equations-6-v1", "quadratic-equations-7-v1", "quadratic-equations-10-v1"],
      text: m`$x^2+4x+13=0$ では、解の公式の根号の中は $4^2-4\cdot13=-36$。$\sqrt{-36}=6i$ なので $x=\dfrac{-4\pm6i}{2}=-2\pm3i$ です。`,
    },
    "同じ因数が二つあるとき": {
      id: "quadratic-equations-8-v1",
      text: m`$x^2+10x+25=(x+5)^2$。二乗が $0$ になるのは $x+5=0$ のときだけなので、$x=-5$ が重解です。`,
      alternate: {
        kind: "paper", prompt: m`$x^2+6x+9=0$ を複素数の範囲で解きなさい。`,
        hint: m`和が $6$、積が $9$ になる二数を探します。`,
        title: "同じ一次式を二つ掛ける", reason: m`$(x+3)^2=0$ なので $x+3=0$。解は $x=-3$（重解）です。`,
        answer: m`$x=-3$（重解）`,
      },
    },
    "正の数の平方根を両方取る": {
      id: "quadratic-equations-9-v1",
      text: m`$x^2-3=0$ なら $x^2=3$。$\sqrt3$ と $-\sqrt3$ はどちらも二乗して $3$ になるので、$x=\pm\sqrt3$ です。`,
      alternate: {
        kind: "paper", prompt: m`$x^2-7=0$ を複素数の範囲で解きなさい。`,
        hint: m`$x^2$ だけを左辺に残し、二乗する前の符号を考えます。`,
        title: "二乗する前の二つの符号", reason: m`$x^2=7$。$\sqrt7$ も $-\sqrt7$ も二乗して $7$ になるので、$x=\pm\sqrt7$ です。`,
        answer: m`$x=\pm\sqrt7$`,
      },
    },
  },
  {
    "解を代入すると消える因数を作る": {
      ids: ["equation-from-roots-4-v1", "equation-from-roots-5-v1", "equation-from-roots-6-v1", "equation-from-roots-10-v1"],
      text: m`解が $-3,4$ なら、その値で $0$ になる因数は $x+3,x-4$。積を $0$ とおくと $(x+3)(x-4)=0$、すなわち $x^2-x-12=0$ です。`,
    },
    "重解に対応する因数を二つ使う": {
      id: "equation-from-roots-7-v1",
      text: m`二次方程式で $2$ が重解なら、$x-2$ が二つ必要です。二次の係数が $1$ なら $(x-2)^2=0$、すなわち $x^2-4x+4=0$ です。`,
      alternate: {
        kind: "paper", prompt: m`$-4$ を重解とし、二次の係数が $1$ の二次方程式を作りなさい。`,
        hint: m`$x=-4$ を代入すると $0$ になる一次式は何ですか。`,
        title: "同じ因数を二つ掛ける", reason: m`重解 $-4$ に対応する因数 $x+4$ を二つ使います。$(x+4)^2=0$ より $x^2+8x+16=0$ です。`,
        answer: m`$x^2+8x+16=0$`,
      },
    },
    "共役な解から二次式を作る": {
      ids: ["equation-from-roots-8-v1", "equation-from-roots-9-v1", "equation-from-roots-11-v1"],
      text: m`解が $1\pm2i$ なら、二つの因数の積は $(x-1-2i)(x-1+2i)$。平方の差を使うと $(x-1)^2-(2i)^2=(x-1)^2+4$ なので、方程式の一つは $x^2-2x+5=0$ です。`,
    },
  },
  {
    "共通因数の次に和と積を見る": {
      id: "factor-theorem-6-v1",
      text: m`まず全項に共通する因数をくくります。残った式が $x^2+px+q$ なら、和が $p$、積が $q$ となる二数を探して、さらに二つの一次式に分けます。`,
      alternate: {
        kind: "paper", prompt: m`$x^3+7x^2+10x$ を因数分解しなさい。`,
        hint: m`すべての項に共通する因数を先に取り出します。`,
        title: "残る二次式の積と和を見る", reason: m`$x$ でくくると $x(x^2+7x+10)$。積が $10$、和が $7$ の二数は $2,5$ なので $x(x+2)(x+5)$ です。`,
        answer: m`$x(x+2)(x+5)$`,
      },
    },
    "一次因数を見つけて商も分解する": {
      ids: ["factor-theorem-7-v1", "factor-theorem-10-v1"],
      text: m`$P(x)=x^3-2x^2-9x+18$ なら、$P(2)=0$ なので $x-2$ で割れます。商 $x^2-9$ も分解すると $P(x)=(x-2)(x-3)(x+3)$ です。`,
    },
    "整数係数でどこまで分解できるか": {
      id: "factor-theorem-9-v1",
      text: m`$x^3+2x^2-3x-6$ は、前後の二項ずつをくくると $(x+2)(x^2-3)$。$x^2-3=0$ の解は $\pm\sqrt3$。整数係数の一次式の解は有理数なので、これ以上は分解できません。`,
      alternate: {
        kind: "paper", prompt: m`$x^3-2x^2-5x+10$ を整数係数の範囲で因数分解しなさい。`,
        hint: m`前の二項と後ろの二項から、同じ一次式を取り出せますか。`,
        title: "残った二次式の解を調べる", reason: m`$x^2(x-2)-5(x-2)=(x-2)(x^2-5)$。$x^2-5=0$ の解 $\pm\sqrt5$ は無理数なので、整数係数の一次式には分解できません。`,
        answer: m`$(x-2)(x^2-5)$`,
      },
    },
  },
  {
    "共通因数を残して二乗を解く": {
      ids: ["higher-equations-4-v1", "higher-equations-10-v1"],
      text: m`$x^3-16x=0$ を $x$ で割ると、$x=0$ が抜けます。$x(x-4)(x+4)=0$ とくくれば、どれかの因数が $0$ なので、解は $0,4,-4$ です。`,
    },
    "共通因数と虚数解を両方残す": {
      id: "higher-equations-5-v1",
      text: m`$x^3+16x=0$ を $x$ で割ると $x=0$ が抜けます。$x(x^2+16)=0$ なら $x=0$ または $x^2=-16$ なので、解は $x=0,\pm4i$ です。`,
      alternate: {
        kind: "paper", prompt: m`$x^3+36x=0$ を複素数の範囲で解きなさい。`,
        hint: m`最初に $x$ でくくると、どの因数が $0$ になりえますか。`,
        title: "二次式の解も残す", reason: m`$x(x^2+36)=0$ なので $x=0$ または $x^2=-36$。$i^2=-1$ より、解は $x=0,\pm6i$ です。`,
        answer: m`$x=0,\pm6i$`,
      },
    },
    "同じ括弧ができるようにくくる": {
      id: "higher-equations-6-v1",
      text: m`例えば $x^3+x^2-9x-9$ は $x^2(x+1)-9(x+1)$ です。$(x+1)(x^2-9)$ と書けるので、値が $0$ になるのはどちらかの因数が $0$ のときです。`,
      alternate: {
        kind: "paper", prompt: m`$x^3-3x^2-4x+12=0$ を複素数の範囲で解きなさい。`,
        hint: m`前の二項と後ろの二項を、それぞれくくります。`,
        title: "二次式も分解する", reason: m`$x^2(x-3)-4(x-3)=(x-3)(x^2-4)$。さらに $x^2-4=(x-2)(x+2)$ なので、各因数を $0$ にして $x=3,2,-2$ です。`,
        answer: m`$x=3,2,-2$`,
      },
    },
    "二次方程式にしてから戻す": {
      id: "higher-equations-7-v1",
      text: m`$x^4-34x^2+225=0$ は、$t=x^2$ とおくと $(t-9)(t-25)=0$。$x^2=9$ または $x^2=25$ に戻すと、解は $x=\pm3,\pm5$ です。`,
      alternate: {
        kind: "paper", prompt: m`$x^4-13x^2+36=0$ を複素数の範囲で解きなさい。`,
        hint: m`$x^4$ と $x^2$ を、同じ文字の二乗と一乗で表せますか。`,
        title: "二つの値をそれぞれ戻す", reason: m`$t=x^2$ とおくと $t^2-13t+36=(t-4)(t-9)=0$。$x^2=4$ または $x^2=9$ なので、解は $x=\pm2,\pm3$ です。`,
        answer: m`$x=\pm2,\pm3$`,
      },
    },
    "四乗を二乗の二乗と見る": {
      id: "higher-equations-8-v1",
      text: m`$x^4-a^2=(x^2-a)(x^2+a)$ です。$a>0$ なら $x^2=a$ から実数解が二つ、$x^2=-a$ から $i^2=-1$ を使って虚数解が二つ出ます。`,
      alternate: {
        kind: "paper", prompt: m`$x^4-16=0$ を複素数の範囲で解きなさい。`,
        hint: m`$x^4$ を $x^2$ の二乗、$16$ を $4$ の二乗と見ます。`,
        title: "二つの二次方程式を解く", reason: m`$(x^2-4)(x^2+4)=0$ より、$x^2=4$ または $x^2=-4$。したがって $x=2,-2,2i,-2i$ です。`,
        answer: m`$x=2,-2,2i,-2i$`,
      },
    },
    "三乗の和を二つの因数に分ける": {
      id: "higher-equations-9-v1",
      text: m`$x^3+a^3=(x+a)(x^2-ax+a^2)$ です。積が $0$ なら、一次式も二次式もそれぞれ $0$ とおいて調べます。二次式では平方完成や解の公式を使えます。`,
      alternate: {
        kind: "paper", prompt: m`$x^3+8=0$ を複素数の範囲で解きなさい。`,
        hint: m`$8=2^3$ と見て、三乗の和を因数分解します。`,
        first: { title: "三乗の和を分ける", text: m`$(x+2)(x^2-2x+4)=0$ です。$x=-2$ と、残りの二次方程式の解を求めます。` },
        title: "虚数解も取り出す", reason: m`$x^2-2x+4=0$ は $(x-1)^2=-3$ なので $x=1\pm\sqrt3i$。一次式からの解も合わせて $x=-2,1+\sqrt3i,1-\sqrt3i$ です。`,
        answer: m`$x=-2,1+\sqrt3i,1-\sqrt3i$`,
      },
    },
    "二乗に戻すときに負の値も残す": {
      id: "higher-equations-11-v1",
      text: m`$x^4-x^2-6=0$ で $t=x^2$ とおくと $(t-3)(t+2)=0$。複素数の範囲では $x^2=-2$ にも解があります。$x^2=3$ の解と合わせて $x=\pm\sqrt3,\pm\sqrt2i$ です。`,
      alternate: {
        kind: "paper", prompt: m`$x^4+5x^2-36=0$ を複素数の範囲で解きなさい。`,
        hint: m`$t=x^2$ とおいて $t$ の方程式を解きます。$x$ の範囲は何でしたか。`,
        title: "二乗が負になる場合も解く", reason: m`$t=x^2$ とおくと $t^2+5t-36=(t-4)(t+9)=0$。$x^2=4$ または $x^2=-9$ なので、解は $x=\pm2,\pm3i$ です。`,
        answer: m`$x=\pm2,\pm3i$`,
      },
    },
  },
  {
    "共通因数と虚数解を両方残す": {
      id: "chapter-two-check-12-v1",
      useLessonRepair: true,
      alternate: {
        kind: "paper", prompt: m`$x^3+25x=0$ を複素数の範囲で解きなさい。`,
        hint: m`$x$ で割ると、どの解が消えますか。`,
        title: "二つの因数を調べる", reason: m`$x(x^2+25)=0$ なので $x=0$ または $x^2=-25$。$i^2=-1$ より、解は $x=0,\pm5i$ です。`,
        answer: m`$x=0,\pm5i$`,
      },
    },
    "共通因数を残して二乗を解く": {
      id: "chapter-two-check-21-v1",
      useLessonRepair: true,
      alternate: {
        kind: "paper", prompt: m`$x^3-49x=0$ を複素数の範囲で解きなさい。`,
        hint: m`すべての項に共通する因数を残して、積の形にします。`,
        title: "三つの因数を調べる", reason: m`$x(x^2-49)=x(x-7)(x+7)=0$。いずれかの因数が $0$ になるので、解は $x=0,\pm7$ です。`,
        answer: m`$x=0,\pm7$`,
      },
    },
  },
);
