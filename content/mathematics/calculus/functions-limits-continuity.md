---
title: "函数、极限与连续"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 数学/微积分
source: calculus_notes.tex
source_start_line: 18
---

## 函数的基本概念与表示

**函数**

设数集 $D\subset\mathbb{R}$，若对每个 $x\in D$，按对应法则 $f$ 都有唯一确定的 $y$ 与之对应，则称 $y=f(x)$ 为定义在 $D$ 上的函数，$D$ 为定义域。常见性质：有界性、单调性、奇偶性、周期性。基本初等函数包括幂函数、指数函数、对数函数、三角函数、反三角函数；由它们经有限次四则运算和复合得到的函数统称**初等函数**。

**反函数**

设 $y=f(x)$ 在区间 $I$ 上严格单调，则对每个 $y\in f(I)$ 恰有一个 $x\in I$ 使 $y=f(x)$，由此反解出 $x$ 是 $y$ 的函数，记为 $x=f^{-1}(y)$，称 $f^{-1}$ 为 $f$ 的**反函数**。习惯把自变量改写作 $x$，即 $y=f^{-1}(x)$，此时其中的 $x$ 就是原函数的 $y$：

$$
\boxed{f^{-1}\bigl(f(x)\bigr)=x\ (x\in I),\qquad f\bigl(f^{-1}(y)\bigr)=y\ (y\in f(I))}
$$

单调性相同（$f$ 增则 $f^{-1}$ 增）；$y=f(x)$ 与 $y=f^{-1}(x)$ 的图形关于直线 $y=x$ 对称；$f$ 的定义域与值域分别成为 $f^{-1}$ 的值域与定义域。

**隐函数**

设 $F(x_0,y_0)=0$。若存在 $x_0$ 和 $y_0$ 的邻域，使该 $x$ 邻域中每个 $x$ 都在所选 $y$ 邻域中唯一对应一个满足 $F(x,y)=0$ 的 $y$，则这个对应关系 $y=y(x)$ 称为方程在该点附近确定的**隐函数**，即

$$
\boxed{F\bigl(x,y(x)\bigr)\equiv0,\qquad y(x_0)=y_0}
$$

能写成 $y=f(x)$ 形式的称**显函数**；隐函数不一定能解出 $y$ 的初等表达式，但只要上述唯一性成立就有 $y=y(x)$。

**参数方程**

若 $x,y$ 都由同一变量 $t$ 表示，即

$$
\boxed{\begin{cases}x=\varphi(t)\\[2pt] y=\psi(t)\end{cases}\quad t\in[\alpha,\beta]}
$$

且 $t$ 取遍 $[\alpha,\beta]$ 时点 $(x,y)$ 描出曲线 $\Gamma$，则称上式为 $\Gamma$ 的**参数方程**，$t$ 为**参数**。有时可以消去 $t$ 得到 $x,y$ 的关系，但仍需保留参数范围对曲线的限制。

## 常用初等函数与恒等式

**常用初等函数**

1. 幂函数 $y=x^\mu$
1. 指数函数 $y=a^x\ (a>0,a\ne1)$
1. 对数函数 $y=\log_a x\ (a>0,a\ne1)$
1. 三角函数 $\sin x,\ \cos x,\ \tan x,\ \cot x,\ \sec x,\ \csc x$
1. 反三角函数 $\arcsin x,\ \arccos x,\ \arctan x,\ \mathrm{arccot}\,x$（此处 $\mathrm{arccot}$ 的值域取 $(0,\pi)$）
1. 双曲函数 $\sinh\,x,\ \cosh\,x,\ \tanh\,x,\ \coth\,x$（由指数函数定义：$\sinh\,x=\frac{e^x-e^{-x}}{2}$，$\cosh\,x=\frac{e^x+e^{-x}}{2}$，$\tanh\,x=\frac{e^x-e^{-x}}{e^x+e^{-x}}$，$\coth\,x=\frac{e^x+e^{-x}}{e^x-e^{-x}}$）
1. 反双曲函数：$\operatorname{arsinh}\,x=\ln\left(x+\sqrt{x^2+1}\right)$（$x\in\mathbb R$），$\operatorname{arcosh}\,x=\ln\left(x+\sqrt{x^2-1}\right)$（$x\ge1$），$\operatorname{artanh}\,x=\frac12\ln\frac{1+x}{1-x}$（$|x|<1$）。
1. 分段函数 $|x|,\ \mathrm{sgn}\,x,\ [x]$；其中取整函数 $[x]=\lfloor x\rfloor$ 表示不大于 $x$ 的最大整数。

**常用恒等式**

1. **三角平方关系**：

   $$
   \boxed{\sin^2\alpha+\cos^2\alpha=1,\qquad 1+\tan^2\alpha=\sec^2\alpha,\qquad 1+\cot^2\alpha=\csc^2\alpha}
   $$

1. **和差角**：

   $$
   \boxed{
   \begin{aligned}
   &\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta\\
   &\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta\\
   &\tan(\alpha\pm\beta)=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}
   \end{aligned}}
   $$

1. **倍角与半角**：

   $$
   \boxed{
   \begin{aligned}
   &\sin2\alpha=2\sin\alpha\cos\alpha\\
   &\cos2\alpha=\cos^2\alpha-\sin^2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1\\
   &\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}\\
   &\sin^2\alpha=\frac{1-\cos2\alpha}{2},\qquad \cos^2\alpha=\frac{1+\cos2\alpha}{2}
   \end{aligned}}
   $$

1. **积化和差**：

   $$
   \boxed{
   \begin{aligned}
   &\sin\alpha\cos\beta=\frac12\left[\sin(\alpha+\beta)+\sin(\alpha-\beta)\right]\\
   &\cos\alpha\sin\beta=\frac12\left[\sin(\alpha+\beta)-\sin(\alpha-\beta)\right]\\
   &\cos\alpha\cos\beta=\frac12\left[\cos(\alpha+\beta)+\cos(\alpha-\beta)\right]\\
   &\sin\alpha\sin\beta=-\frac12\left[\cos(\alpha+\beta)-\cos(\alpha-\beta)\right]
   \end{aligned}}
   $$

1. **和差化积**：

   $$
   \boxed{
   \begin{aligned}
   &\sin A+\sin B=2\sin\frac{A+B}{2}\cos\frac{A-B}{2}\\
   &\sin A-\sin B=2\cos\frac{A+B}{2}\sin\frac{A-B}{2}\\
   &\cos A+\cos B=2\cos\frac{A+B}{2}\cos\frac{A-B}{2}\\
   &\cos A-\cos B=-2\sin\frac{A+B}{2}\sin\frac{A-B}{2}
   \end{aligned}}
   $$

1. **对数与指数运算**（$a>0$、$a\ne1$，对数的真数均为正）：

   $$
   \boxed{
   \begin{aligned}
   &\log_a(MN)=\log_aM+\log_aN,\qquad \log_a\frac MN=\log_aM-\log_aN\\
   &\log_aM^n=n\log_aM,\qquad \log_ab=\frac{\ln b}{\ln a}\\
   &a^{x+y}=a^xa^y,\qquad (a^x)^y=a^{xy},\qquad a^{\log_ax}=x
   \end{aligned}}
   $$

1. **双曲函数**：

   $$
   \boxed{
   \begin{aligned}
   &\cosh^2x-\sinh^2x=1,\qquad 1-\tanh^2x=\frac{1}{\cosh^2x},\qquad \coth^2x-1=\frac{1}{\sinh^2x}\\
   &\sinh2x=2\,\sinh\,x\,\cosh\,x,\qquad \cosh2x=\cosh^2x+\sinh^2x=2\,\cosh^2x-1=1+2\,\sinh^2x\\
   &\tanh2x=\frac{2\,\tanh\,x}{1+\tanh^2x},\qquad \sinh^2x=\frac{\cosh2x-1}{2},\qquad \cosh^2x=\frac{\cosh2x+1}{2}\\
   &\sinh(x\pm y)=\sinh\,x\,\cosh\,y\pm\cosh\,x\,\sinh\,y\\
   &\cosh(x\pm y)=\cosh\,x\,\cosh\,y\pm\sinh\,x\,\sinh\,y\\
   &\tanh(x\pm y)=\frac{\tanh\,x\pm\tanh\,y}{1\pm\tanh\,x\,\tanh\,y}
   \end{aligned}}
   $$

1. **反三角函数**：

   $$
   \boxed{
   \begin{aligned}
   &\text{负角：}\arcsin(-x)=-\arcsin x &&\arccos(-x)=\pi-\arccos x\\
   &\phantom{\text{负角：}}\arctan(-x)=-\arctan x &&\mathrm{arccot}(-x)=\pi-\mathrm{arccot}\,x\\
   &\text{复合：}\sin(\arcsin x)=x\ (|x|\le1) &&\cos(\arcsin x)=\sqrt{1-x^2}\ (|x|\le1)\\
   &\phantom{\text{复合：}}\arcsin(\sin x)=x\ \left(|x|\le\tfrac\pi2\right) &&\arctan(\tan x)=x\ \left(|x|<\tfrac\pi2\right)\\
   &\text{加法：}\arctan x+\arctan y=\arctan\frac{x+y}{1-xy}\ (xy<1)\\
   &\text{减法：}\arctan x-\arctan y=\arctan\frac{x-y}{1+xy}\ (xy>-1) &&2\arctan x=\arctan\frac{2x}{1-x^2}\ (|x|<1)\\
   &\text{换算：}\arcsin x=\arctan\frac{x}{\sqrt{1-x^2}}\ (|x|<1) &&\arctan x=\arcsin\frac{x}{\sqrt{1+x^2}}\\
   &\text{互余：}\arcsin x+\arccos x=\frac\pi2 &&\arctan x+\mathrm{arccot}\,x=\frac\pi2\\
   &\phantom{\text{互余：}}\arctan x+\arctan\frac1x=\frac\pi2\ (x>0) &&\arctan\frac1x+\arctan x=-\frac\pi2\ (x<0)
   \end{aligned}}
   $$

1. **反双曲函数**：

   $$
   \boxed{
   \begin{aligned}
   &\text{负角：}\operatorname{arsinh}(-x)=-\operatorname{arsinh}\,x &&\operatorname{artanh}(-x)=-\operatorname{artanh}\,x\\
   &\text{复合：}\sinh(\operatorname{arsinh}\,x)=x &&\cosh(\operatorname{arsinh}\,x)=\sqrt{1+x^2}\\
   &\phantom{\text{复合：}}\operatorname{arsinh}(\sinh\,x)=x &&\tanh(\operatorname{artanh}\,x)=x\ (|x|<1)\\
   &\text{加减：}\operatorname{artanh}\,x\pm\operatorname{artanh}\,y=\operatorname{artanh}\frac{x\pm y}{1\pm xy}\quad(|x|,|y|<1)\\
   &\phantom{\text{加减：}}2\,\operatorname{artanh}\,x=\operatorname{artanh}\frac{2x}{1+x^2}\quad(|x|<1)\\
   &\text{换算：}\operatorname{arsinh}\,x=\operatorname{artanh}\frac{x}{\sqrt{1+x^2}} &&\operatorname{artanh}\,x=\operatorname{arsinh}\frac{x}{\sqrt{1-x^2}}\ (|x|<1)\\
   &\text{换算：}\operatorname{arcosh}\,x=\operatorname{arsinh}\sqrt{x^2-1}\ (x\ge1) &&\operatorname{artanh}\,\frac1x=\frac12\ln\frac{x+1}{x-1}\ (|x|>1)
   \end{aligned}}
   $$

## 极限定义

**数列极限**　设数列为 $\{x_n\}$。若存在常数 $a$，对于任意给定的 $\varepsilon>0$，总存在正整数 $N$，使得当 $n>N$ 时均有

$$
\boxed{|x_n-a|<\varepsilon}
$$

则称数列 $\{x_n\}$ 收敛于 $a$，记为

$$
\lim_{n\to\infty}x_n=a.
$$

其中，$\varepsilon$ 表示允许的误差，$N$ 是根据误差要求选取的下标界限。无论给定的误差有多小，只要下标充分大，数列的所有后续项都会落在区间 $(a-\varepsilon,a+\varepsilon)$ 内。

**函数在有限点的极限**　设函数 $f(x)$ 在 $x_0$ 的某去心邻域内有定义，即在 $x_0$ 附近除 $x_0$ 本身以外的各点都有定义。若存在常数 $A$，对于任意给定的 $\varepsilon>0$，总存在 $\delta>0$，使得

$$
\boxed{0<|x-x_0|<\delta\Longrightarrow |f(x)-A|<\varepsilon}
$$

则称当 $x\to x_0$ 时，函数 $f(x)$ 的极限为 $A$，记为

$$
\lim_{x\to x_0}f(x)=A.
$$

这里，$\varepsilon$ 控制函数值与极限值之间的距离，$\delta$ 控制自变量与目标点之间的距离。先给定精度要求 $\varepsilon$，再根据它选取 $\delta$。选定的 $\delta$ 必须保证落在上述范围内的所有 $x$ 都满足精度要求。

条件 $0<|x-x_0|$ 排除了 $x=x_0$ 的情况。因此，函数在某点的极限与函数在该点是否有定义、取何值无关。

**函数在无穷远处的极限**　若对于任意 $\varepsilon>0$，存在 $X>0$，使得

$$
x>X\Longrightarrow |f(x)-A|<\varepsilon,
$$

则记为

$$
\lim_{x\to+\infty}f(x)=A.
$$

类似地，将条件换为 $x<-X$，便得到 $x\to-\infty$ 时的极限定义。

若用 $x\to\infty$ 表示 $|x|\to\infty$，则

$$
\boxed{\lim_{x\to\infty}f(x)=A\iff
\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)=A}
$$

**单侧极限**　当自变量仅从 $x_0$ 的一侧趋近于 $x_0$ 时，所得极限称为单侧极限。

左极限 $\displaystyle\lim_{x\to x_0^-}f(x)=A$ 要求对任意 $\varepsilon>0$，存在 $\delta>0$，使得

$$
-\delta<x-x_0<0\Longrightarrow |f(x)-A|<\varepsilon.
$$

右极限 $\displaystyle\lim_{x\to x_0^+}f(x)=A$ 相应地要求对任意 $\varepsilon>0$，存在 $\delta>0$，使得

$$
0<x-x_0<\delta\Longrightarrow |f(x)-A|<\varepsilon.
$$

当函数在 $x_0$ 两侧的某个去心邻域内有定义时，双侧极限存在的充要条件是左右极限均存在且相等。将左右极限分别简记为 $f(x_0^-)$ 和 $f(x_0^+)$，则

$$
\boxed{\lim_{x\to x_0}f(x)=A\iff f(x_0^-)=f(x_0^+)=A}
$$

## 极限的性质、存在准则与运算

**极限的性质**

（以 $\lim_{x\to x_0}f(x)=A$ 为例）：

1. **唯一性**：若极限存在，则唯一。即若 $\lim f(x)=A$ 且 $\lim f(x)=B$，则 $A=B$。
1. **局部有界性**：若 $\lim_{x\to x_0}f(x)=A$，则存在 $\delta>0$ 和 $M>0$，使得当 $0<|x-x_0|<\delta$ 时 $|f(x)|\le M$。注意是**局部**有界（仅在 $x_0$ 附近），不是整个定义域有界。
1. **局部保号性**：若 $\lim_{x\to x_0}f(x)=A>0$，则存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时 $f(x)>0$（取 $\varepsilon=A/2$ 即得）。更一般地，若 $A>0$（或 $A<0$），则 $f(x)$ 在 $x_0$ 附近与 $A$ 同号。推论：若在 $x_0$ 附近 $f(x)\ge0$ 且 $\lim f(x)=A$，则 $A\ge0$。
1. **保不等式性**：若在 $x_0$ 附近 $f(x)\le g(x)$，且 $\lim f(x)=A,\lim g(x)=B$，则 $A\le B$。

**极限存在准则**

1. **夹逼定理**：若在 $x_0$ 附近 $g(x)\le f(x)\le h(x)$，且 $\lim g(x)=\lim h(x)=A$，则 $\lim f(x)=A$。
1. **单调有界准则**：单调递增有上界（或单调递减有下界）的数列必有极限。

**极限运算法则**

若 $\lim f(x)=A,\lim g(x)=B$，则

$$
\lim[f(x)\pm g(x)]=A\pm B,\quad
\lim[f(x)g(x)]=AB,\quad
\lim\frac{f(x)}{g(x)}=\frac{A}{B}\ (B\ne0)
$$

**复合函数的极限**

若 $\lim_{x\to x_0}g(x)=u_0$，且在 $x_0$ 附近 $g(x)\ne u_0$，又 $\lim_{u\to u_0}f(u)=A$，则

$$
\boxed{\lim_{x\to x_0}f[g(x)]=A}
$$

即外层极限存在、内层极限存在且内层不取极限值时，可代入求复合函数极限；积分换元另需使用链式法则及相应积分条件。

## 两个重要极限

**第一重要极限**

$$
\boxed{\lim_{x\to0}\frac{\sin x}{x}=1}
$$

其中 $x$ 采用弧度制。

**几何推导**　设单位圆的圆心为 $O$，半径 $OA=OB=1$，圆心角 $\angle AOB=x$，其中 $0<x<\frac{\pi}{2}$。过点 $A$ 作单位圆的切线，与射线 $OB$ 交于点 $T$。

<div style="text-align:center"><img src="./functions-limits-continuity-images/limit-circle.svg" alt="单位圆中三角形 OAB、扇形 OAB 与三角形 OAT 的面积依次增大" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

由三角形与扇形之间的面积关系，

$$
S_{\triangle OAB}<S_{\text{扇形}OAB}<S_{\triangle OAT}.
$$

三角形 $OAB$ 和 $OAT$ 的底边均为 $OA$，高分别为 $\sin x$ 和 $\tan x$。单位圆中圆心角为 $x$ 的扇形面积是 $\frac{x}{2}$，因此

$$
\frac12\sin x<\frac12x<\frac12\tan x.
$$

由 $\sin x<x<\frac{\sin x}{\cos x}$ 及 $x>0$、$\cos x>0$，得到

$$
\cos x<\frac{\sin x}{x}<1.
$$

当 $x\to0^+$ 时，两端均趋于 $1$，由夹逼定理，

$$
\lim_{x\to0^+}\frac{\sin x}{x}=1.
$$

又因为 $\frac{\sin x}{x}$ 是偶函数，左右极限相等，故结论成立。

**第二重要极限**

$$
\boxed{\lim_{x\to\infty}\left(1+\frac1x\right)^x=e}
$$

其中 $e$ 为自然对数的底数，$e\approx2.718281828$。

首先考虑数列

$$
a_n=\left(1+\frac1n\right)^n.
$$

由二项式定理，

$$
\begin{aligned}
a_n={}&1+1+\frac1{2!}\left(1-\frac1n\right)\\
&+\frac1{3!}\left(1-\frac1n\right)\left(1-\frac2n\right)+\cdots.
\end{aligned}
$$

其中第 $k$ 次幂对应的项为

$$
\binom nk\frac1{n^k}
=\frac1{k!}\left(1-\frac1n\right)\cdots
\left(1-\frac{k-1}{n}\right),\quad 2\le k\le n.
$$

当 $n$ 增大时，展开式中已有的各项均不减，并且增加新的正项，因此数列单调递增。另一方面，上式中每个括号内的因子都不超过 $1$，故

$$
a_n\le 1+1+\frac1{2!}+\cdots+\frac1{n!}.
$$

对于 $k\ge2$，有 $k!\ge2^{k-1}$，于是

$$
a_n\le 2+\frac12+\frac14+\cdots+\frac1{2^{n-1}}<3.
$$

由单调有界准则，数列极限存在。将这个极限定义为 $e$。

$$
\boxed{e=\lim_{n\to\infty}\left(1+\frac1n\right)^n}
$$

对于一般实数 $x\to+\infty$，取整数 $n$ 使 $n\le x<n+1$，则

$$
\left(1+\frac1{n+1}\right)^n
\le\left(1+\frac1x\right)^x
\le\left(1+\frac1n\right)^{n+1}.
$$

左右两端分别为

$$
\frac{a_{n+1}}{1+\frac1{n+1}},
\qquad a_n\left(1+\frac1n\right),
$$

均趋于 $e$，由夹逼定理得到正无穷方向的结论。

当 $x\to-\infty$ 时，令 $t=-x-1$，则 $t\to+\infty$，且

$$
\left(1+\frac1x\right)^x
=\left(1+\frac1t\right)^{t+1}\to e.
$$

因此两个方向的极限均为 $e$。

**常用变形**　令 $u=\frac1x$，可将第二重要极限写成

$$
\boxed{\lim_{u\to0}(1+u)^{1/u}=e}
$$

进一步，对于常数 $a,b$，有

$$
\lim_{x\to0}(1+ax)^{b/x}=e^{ab},
\qquad
\lim_{x\to\infty}\left(1+\frac ax\right)^{bx}=e^{ab}.
$$

更一般地，若 $u(x)\to0$，且 $u(x)v(x)\to A$，则

$$
\boxed{\lim[1+u(x)]^{v(x)}=e^A}
$$

当 $u\ne0$ 时，将 $(1+u)^v$ 写成 $\big[(1+u)^{1/u}\big]^{uv}$ 即可得到结论。若 $u$ 在趋近过程中反复取零，则必有 $A=0$，在这些点上原式也等于 $1$。这是处理 $1^\infty$ 型未定式的重要方法。

## 海涅定理（归结原则）

函数极限要求自变量在指定范围内任意趋近目标点时，函数值都趋于同一个值。海涅定理说明，可以通过考察数列来判断这一点。

**定理**　设函数 $f(x)$ 在 $x_0$ 的某去心邻域内有定义，则

$$
\lim_{x\to x_0}f(x)=A
$$

的充要条件是，对于任意满足 $x_n\ne x_0$、$x_n\to x_0$ 的定义域内数列 $\{x_n\}$，均有

$$
\boxed{\lim_{n\to\infty}f(x_n)=A}
$$

**必要性**　若 $\lim_{x\to x_0}f(x)=A$，则对任意 $\varepsilon>0$，存在 $\delta>0$，使得

$$
0<|x-x_0|<\delta\Longrightarrow |f(x)-A|<\varepsilon.
$$

由于 $x_n\to x_0$ 且 $x_n\ne x_0$，当 $n$ 充分大时，必有 $0<|x_n-x_0|<\delta$。因此 $|f(x_n)-A|<\varepsilon$，即 $f(x_n)\to A$。

**充分性**　假设函数不趋于 $A$。根据极限定义的否定，存在某个固定的 $\varepsilon_0>0$，无论取多小的 $\delta>0$，总能找到一点 $x$，使得

$$
0<|x-x_0|<\delta,\qquad |f(x)-A|\ge\varepsilon_0.
$$

依次取 $\delta=\frac1n$，便可选出数列 $\{x_n\}$，满足

$$
0<|x_n-x_0|<\frac1n,\qquad |f(x_n)-A|\ge\varepsilon_0.
$$

此时 $x_n\to x_0$，但 $f(x_n)$ 不趋于 $A$，与已知条件矛盾，故充分性成立。

**应用**　若能找到两个趋于同一点且都不取该点的数列，使对应的函数值数列趋于不同的极限，则原函数极限不存在。

例如，考察 $\displaystyle\lim_{x\to0}\sin\frac1x$。取

$$
x_n=\frac1{2n\pi+\frac\pi2},
\qquad y_n=\frac1{2n\pi+\frac{3\pi}2}.
$$

虽然 $x_n,y_n$ 均趋于 $0$，但

$$
\sin\frac1{x_n}=1,\qquad \sin\frac1{y_n}=-1.
$$

故原极限不存在。

## 无穷小与无穷大

极限为 $0$ 的变量称无穷小。若 $\alpha,\beta$ 均为无穷小：

1. $\lim\frac{\beta}{\alpha}=0$，称 $\beta$ 是 $\alpha$ 的高阶无穷小，记 $\beta=o(\alpha)$；
1. $\lim\frac{\beta}{\alpha}=c\ne0$，称同阶无穷小；
1. $\lim\frac{\beta}{\alpha}=1$，称等价无穷小，记 $\alpha\sim\beta$。

常用等价无穷小（$x\to0$）：$\sin x\sim x$，$\tan x\sim x$，$e^x-1\sim x$，$\ln(1+x)\sim x$，$1-\cos x\sim\frac{x^2}{2}$，$(1+x)^\alpha-1\sim\alpha x$（$\alpha\ne0$）。

$$
\boxed{\text{等价无穷小替换：若 }\alpha\sim\alpha',\,\beta\sim\beta',\text{ 则 }\lim\frac{\alpha}{\beta}=\lim\frac{\alpha'}{\beta'}}
$$

上式假定相关分母在去心邻域内非零，且右边极限存在（包括趋于无穷的情形）。乘除因子可以按上述条件替换；加减中直接替换可能因主项抵消而出错，须检验替换误差相对于最终结果的阶数。

## 连续性与闭区间性质

**连续与间断**

1. $f(x)$ 在 $x_0$ 连续 $\Longleftrightarrow \lim_{x\to x_0}f(x)=f(x_0)$。
1. 间断点分类：第一类（左右极限均有限存在）——可去间断点（左右极限相等，但该点函数值不存在或不等于极限）、跳跃间断点（左右极限不等）；第二类（左右极限至少一个不是有限值）包括无穷间断点、振荡间断点。

**闭区间连续函数性质**

$$
\boxed{\text{最值定理：闭区间上连续函数必有最大值和最小值}}
$$

$$
\boxed{\text{零点定理：若 }f\in C[a,b],\,f(a)f(b)<0,\text{ 则 }\exists\xi\in(a,b)\text{ 使 }f(\xi)=0}
$$

介值定理：闭区间连续函数可取到介于最大值与最小值之间的一切值。

## 一致连续

**定义** 设 $f:D\to\mathbb R$，其中 $D\subseteq\mathbb R$。若对任意 $\varepsilon>0$，都存在一个 $\delta>0$，使得对任意 $x,y\in D$，

$$
\boxed{|x-y|<\delta\quad\Longrightarrow\quad |f(x)-f(y)|<\varepsilon,}
$$

则称 $f$ 在 $D$ 上**一致连续**。其中 $\delta$ 可以依赖 $\varepsilon$，但不能依赖点 $x,y$：它要对整个 $D$ 中的点对共同有效。

**与连续的区别** 在每一点连续时，可以对不同的点分别选择 $\delta$；一致连续要求同一个 $\delta$ 适用于整个集合。因此一致连续蕴含处处连续，反之一般不成立。

**极限式** 定义

$$
\omega_f(\delta)=\sup_{\substack{x,y\in D\\|x-y|<\delta}}|f(x)-f(y)|.
$$

它表示整个 $D$ 中距离小于 $\delta$ 的点对所产生的函数值差的上界。若这些差值无界，约定 $\omega_f(\delta)=+\infty$。则

$$
\boxed{f\text{ 在 }D\text{ 上一致连续}\quad\Longleftrightarrow\quad
\lim_{\delta\to0^+}\omega_f(\delta)=0.}
$$

**推导** 若一致连续，对任意 $\varepsilon>0$，用 $\varepsilon/2$ 作允许误差，可找到 $\delta_0>0$。当 $0<\delta\leq\delta_0$ 时，所有参与上确界的差值均小于 $\varepsilon/2$，故 $\omega_f(\delta)\leq\varepsilon/2<\varepsilon$。反过来，若 $\omega_f(\delta)\to0$，取足够小的 $\delta$ 使 $\omega_f(\delta)<\varepsilon$，则对所有 $|x-y|<\delta$ 的点对，$|f(x)-f(y)|\leq\omega_f(\delta)<\varepsilon$。

**例：$f(x)=x^2$** 它在 $\mathbb R$ 上连续，但不一致连续。取 $x_n=n$、$y_n=n+1/n$，则

$$
|x_n-y_n|=\frac1n\to0,\qquad
|f(y_n)-f(x_n)|=2+\frac1{n^2}\to2.
$$

因此点对的距离可以任意小，函数值之差却始终大于 $2$。若限制在 $[-M,M]$（$M>0$），则

$$
|x^2-y^2|=|x-y||x+y|\leq2M|x-y|.
$$

对任意 $\varepsilon>0$ 取 $\delta=\varepsilon/(2M)$，即可对整个区间保证函数值之差小于 $\varepsilon$。所以 $x^2$ 在每个有界区间上一致连续。

**闭区间上的一致连续定理** 若 $f$ 在闭有界区间 $[a,b]$ 上连续，则 $f$ 在该区间上一致连续。这称为 **Heine–Cantor 定理**。

**推导** 若结论不成立，则存在 $\varepsilon_0>0$，对每个正整数 $n$ 都能找到 $x_n,y_n\in[a,b]$，使

$$
|x_n-y_n|<\frac1n,\qquad |f(x_n)-f(y_n)|\geq\varepsilon_0.
$$

由有界数列的聚点定理，可取子列 $x_{n_k}\to c\in[a,b]$。又因

$$
|y_{n_k}-c|\leq|y_{n_k}-x_{n_k}|+|x_{n_k}-c|\longrightarrow0,
$$

故 $y_{n_k}\to c$。由 $f$ 在 $c$ 处连续，两列函数值都趋于 $f(c)$，因而函数值之差趋于零，与它始终不小于 $\varepsilon_0$ 矛盾。

**常用充分条件** 若存在 $L\geq0$，使任意 $x,y\in D$ 满足 $|f(x)-f(y)|\leq L|x-y|$，则 $f$ 一致连续。这称为 **Lipschitz 条件**，它不是必要条件。若 $f$ 在区间上连续、在其内部可导且导数有界，可用拉格朗日中值定理得到该条件。

## 函数列与收敛方式

**函数列与逐点收敛**

**函数列的定义** 设 $D\subseteq\mathbb R$。对每个正整数 $n$，都有一个定义在 $D$ 上的函数 $f_n:D\to\mathbb R$。这些函数按下标排列，构成一个**函数列**：

$$
\boxed{\{f_n\}_{n=1}^{\infty}=f_1,f_2,\ldots,f_n,\ldots.}
$$

其中 $n$ 是函数序号，$x$ 是自变量。例如 $f_n(x)=x^n$（$x\in[0,1]$）确定函数列 $x,x^2,x^3,\ldots$。固定一个 $x\in D$ 后，函数值 $f_1(x),f_2(x),\ldots$ 构成一个普通数列。

**逐点收敛的定义** 如果对每个固定的 $x\in D$，数列 $\{f_n(x)\}$ 都收敛，其极限记为 $f(x)$，则称 $\{f_n\}$ 在 $D$ 上**逐点收敛**于 $f$，$f$ 称为**逐点极限函数**：

$$
\boxed{\lim_{n\to\infty}f_n(x)=f(x)\qquad\text{对每个 }x\in D.}
$$

等价地，

$$
\boxed{\forall x\in D,\ \forall\varepsilon>0,\ \exists N=N(x,\varepsilon),\
\ \forall n\geq N:\quad |f_n(x)-f(x)|<\varepsilon.}
$$

这里 $N$ 是项数门槛；对不同的固定点 $x$，允许选择不同的 $N$。

**函数列的一致收敛**

**定义** 若对任意 $\varepsilon>0$，都存在正整数 $N$，使当 $n\geq N$ 时，所有 $x\in D$ 同时满足 $|f_n(x)-f(x)|<\varepsilon$，则称 $\{f_n\}$ 在 $D$ 上**一致收敛**于 $f$，记作 $f_n\rightrightarrows f$。即

$$
\boxed{\forall\varepsilon>0,\ \exists N=N(\varepsilon),\
\ \forall n\geq N,\ \forall x\in D:\quad |f_n(x)-f(x)|<\varepsilon.}
$$

与逐点收敛不同，这里的 $N$ 不能依赖 $x$，必须对整个 $D$ 同时有效。一致收敛蕴含逐点收敛，反之一般不成立。

**极限式** 定义第 $n$ 项在整个 $D$ 上的误差上界 $E_n=\sup_{x\in D}|f_n(x)-f(x)|$；若误差无界，约定 $E_n=+\infty$。则

$$
\boxed{f_n\rightrightarrows f\text{ 在 }D\text{ 上}
\quad\Longleftrightarrow\quad
\lim_{n\to\infty}\sup_{x\in D}|f_n(x)-f(x)|=0.}
$$

**推导** 若一致收敛，对任意 $\varepsilon>0$，先以 $\varepsilon/2$ 为允许误差，取对所有 $x$ 有效的 $N$。则 $n\geq N$ 时 $E_n\leq\varepsilon/2<\varepsilon$，故 $E_n\to0$。反过来，若 $E_n\to0$，从某一项起 $E_n<\varepsilon$，对所有 $x\in D$ 都有 $|f_n(x)-f(x)|\leq E_n<\varepsilon$。

**例：逐点收敛但不一致收敛** 在 $[0,1]$ 上令 $f_n(x)=x^n$。固定 $x$ 后，

$$
f_n(x)\longrightarrow f(x)=
\begin{cases}0,&0\leq x<1,\\1,&x=1.\end{cases}
$$

对 $x<1$，误差为 $x^n$；对 $x=1$，误差为零。所以

$$
\sup_{x\in[0,1]}|f_n(x)-f(x)|=\sup_{0\leq x<1}x^n=1.
$$

上确界 $1$ 没有在 $x<1$ 的范围内取到，但 $x$ 越接近 $1$，误差就越接近 $1$。误差上界不趋于零，故不一致收敛。若将定义域缩小为 $[0,q]$（$0<q<1$），则

$$
\sup_{x\in[0,q]}|x^n|=q^n\longrightarrow0,
$$

所以函数列在 $[0,q]$ 上一致收敛于零。一致收敛性依赖所讨论的集合。

## 一致收敛与连续、积分、求导

**连续性** 若 $f_n$ 在 $D$ 上一致收敛于 $f$，且每个 $f_n$ 在 $x_0\in D$ 处连续，则 $f$ 在 $x_0$ 处连续。

**推导** 插入 $f_n(x)$ 和 $f_n(x_0)$，由三角不等式，

$$
|f(x)-f(x_0)|\leq |f(x)-f_n(x)|
+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|.
$$

给定 $\varepsilon>0$，先由一致收敛固定充分大的 $n$，使首尾两项都小于 $\varepsilon/3$；再由这个固定的 $f_n$ 在 $x_0$ 连续，令 $x$ 足够接近 $x_0$，使中间一项小于 $\varepsilon/3$。因此总差小于 $\varepsilon$。

**定积分** 若每个 $f_n$ 在 $[a,b]$ 上黎曼可积，且 $f_n$ 一致收敛于 $f$，则 $f$ 也黎曼可积，且

$$
\boxed{\lim_{n\to\infty}\int_a^b f_n(x)\,dx=\int_a^b f(x)\,dx.}
$$

记 $E_n=\sup_{[a,b]}|f_n-f|\to0$，则

$$
\left|\int_a^b f_n-\int_a^b f\right|
\leq\int_a^b|f_n-f|\leq(b-a)E_n\longrightarrow0.
$$

这解释了积分值为何收敛；定理中的可积性结论也需要一致收敛。对于反常积分，须另行检查条件。

**求导** 一致收敛本身不能保证极限函数可导。令 $f_n(x)=\sqrt{x^2+1/n}$，则

$$
0\leq f_n(x)-|x|=\frac{1/n}{\sqrt{x^2+1/n}+|x|}\leq\frac1{\sqrt n}.
$$

所以 $f_n$ 在 $\mathbb R$ 上一致收敛于 $|x|$。每个 $f_n$ 均可导，但 $|x|$ 在 $0$ 处不可导。

**逐项求导的一个充分条件** 若 $f_n$ 在 $[a,b]$ 上连续可导，导数列 $f_n'$ 在 $[a,b]$ 上一致收敛于 $g$，且存在 $x_0\in[a,b]$ 使 $\{f_n(x_0)\}$ 收敛，则 $f_n$ 一致收敛于某个 $f$，并在区间内部有

$$
\boxed{f'(x)=g(x)=\lim_{n\to\infty}f_n'(x).}
$$

端点处按相应的单侧导数理解。某一点函数值收敛的条件用于控制整体平移：例如 $f_n(x)=x+n$ 的导数恒为 $1$，但函数列本身不收敛。

**两种“一致”的区别** 一致连续研究一个函数能否用同一个 $\delta$ 控制整个定义域中点对的函数值差；一致收敛研究一列函数能否用同一个 $N$ 控制整个定义域上的误差。
