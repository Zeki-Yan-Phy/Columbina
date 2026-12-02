---
title: "函数、极限与连续"
cssclasses:
  - castorice-note
modified: 2026-12-01
tags:
  - 数学/微积分
source: calculus_notes.tex
source_start_line: 18
---

## 函数

设数集 $D\subset\mathbb{R}$，若对每个 $x\in D$，按对应法则 $f$ 都有唯一确定的 $y$ 与之对应，则称 $y=f(x)$ 为定义在 $D$ 上的函数，$D$ 为定义域。常见性质：有界性、单调性、奇偶性、周期性。基本初等函数包括幂函数、指数函数、对数函数、三角函数、反三角函数；由它们经有限次四则运算和复合得到的函数统称**初等函数**。

## 反函数

设 $y=f(x)$ 在区间 $I$ 上严格单调，则对每个 $y\in f(I)$ 恰有一个 $x\in I$ 使 $y=f(x)$，由此反解出 $x$ 是 $y$ 的函数，记为 $x=f^{-1}(y)$，称 $f^{-1}$ 为 $f$ 的**反函数**。习惯把自变量改写作 $x$，即 $y=f^{-1}(x)$，此时其中的 $x$ 就是原函数的 $y$：

$$
\boxed{f^{-1}\bigl(f(x)\bigr)=x\ (x\in I),\qquad f\bigl(f^{-1}(y)\bigr)=y\ (y\in f(I))}
$$

单调性相同（$f$ 增则 $f^{-1}$ 增）；$y=f(x)$ 与 $y=f^{-1}(x)$ 的图形关于直线 $y=x$ 对称；$f$ 的定义域与值域分别成为 $f^{-1}$ 的值域与定义域。

## 隐函数

设 $F(x_0,y_0)=0$。若存在 $x_0$ 和 $y_0$ 的邻域，使该 $x$ 邻域中每个 $x$ 都在所选 $y$ 邻域中唯一对应一个满足 $F(x,y)=0$ 的 $y$，则这个对应关系 $y=y(x)$ 称为方程在该点附近确定的**隐函数**，即

$$
\boxed{F\bigl(x,y(x)\bigr)\equiv0,\qquad y(x_0)=y_0}
$$

能写成 $y=f(x)$ 形式的称**显函数**；隐函数不一定能解出 $y$ 的初等表达式，但只要上述唯一性成立就有 $y=y(x)$。

## 参数方程

若 $x,y$ 都由同一变量 $t$ 表示，即

$$
\boxed{\begin{cases}x=\varphi(t)\\[2pt] y=\psi(t)\end{cases}\quad t\in[\alpha,\beta]}
$$

且 $t$ 取遍 $[\alpha,\beta]$ 时点 $(x,y)$ 描出曲线 $\Gamma$，则称上式为 $\Gamma$ 的**参数方程**，$t$ 为**参数**。有时可以消去 $t$ 得到 $x,y$ 的关系，但仍需保留参数范围对曲线的限制。

### 常用初等函数

1. 幂函数 $y=x^\mu$
1. 指数函数 $y=a^x\ (a>0,a\ne1)$
1. 对数函数 $y=\log_a x\ (a>0,a\ne1)$
1. 三角函数 $\sin x,\ \cos x,\ \tan x,\ \cot x,\ \sec x,\ \csc x$
1. 反三角函数 $\arcsin x,\ \arccos x,\ \arctan x,\ \mathrm{arccot}\,x$（此处 $\mathrm{arccot}$ 的值域取 $(0,\pi)$）
1. 双曲函数 $\sinh\,x,\ \cosh\,x,\ \tanh\,x,\ \coth\,x$（由指数函数定义：$\sinh\,x=\frac{e^x-e^{-x}}{2}$，$\cosh\,x=\frac{e^x+e^{-x}}{2}$，$\tanh\,x=\frac{e^x-e^{-x}}{e^x+e^{-x}}$，$\coth\,x=\frac{e^x+e^{-x}}{e^x-e^{-x}}$）
1. 反双曲函数：$\operatorname{arsinh}\,x=\ln\left(x+\sqrt{x^2+1}\right)$（$x\in\mathbb R$），$\operatorname{arcosh}\,x=\ln\left(x+\sqrt{x^2-1}\right)$（$x\ge1$），$\operatorname{artanh}\,x=\frac12\ln\frac{1+x}{1-x}$（$|x|<1$）。
1. 分段函数 $|x|,\ \mathrm{sgn}\,x,\ [x]$；其中取整函数 $[x]=\lfloor x\rfloor$ 表示不大于 $x$ 的最大整数。

## 常用恒等式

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

1. 数列极限 $\lim_{n\to\infty}x_n=a$：$\forall\varepsilon>0,\exists N>0$，当 $n>N$ 时 $|x_n-a|<\varepsilon$。
1. 函数在有限点极限 $\lim_{x\to x_0}f(x)=A$：$\forall\varepsilon>0,\exists\delta>0$，当 $0<|x-x_0|<\delta$ 时 $|f(x)-A|<\varepsilon$。
1. 函数在正无穷远极限 $\lim_{x\to+\infty}f(x)=A$：$\forall\varepsilon>0,\exists X>0$，当 $x>X$ 时 $|f(x)-A|<\varepsilon$。若记 $x\to\infty$ 表示 $|x|\to\infty$，则需正、负无穷两个方向均趋于 $A$。
1. 单侧极限：

   $$
   \lim_{x\to x_0^-}f(x)=A:\ \forall\varepsilon>0,\exists\delta>0,\ -\delta<x-x_0<0\text{ 时 }|f(x)-A|<\varepsilon
   $$

   $$
   \boxed{\lim_{x\to x_0}f(x)=A\ \Longleftrightarrow\ f(x_0^-)=f(x_0^+)=A}
   $$

   类似地 $\lim_{x\to\infty}f(x)=A\Longleftrightarrow\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)=A$。

## 极限的性质

（以 $\lim_{x\to x_0}f(x)=A$ 为例）：

1. **唯一性**：若极限存在，则唯一。即若 $\lim f(x)=A$ 且 $\lim f(x)=B$，则 $A=B$。
1. **局部有界性**：若 $\lim_{x\to x_0}f(x)=A$，则存在 $\delta>0$ 和 $M>0$，使得当 $0<|x-x_0|<\delta$ 时 $|f(x)|\le M$。注意是**局部**有界（仅在 $x_0$ 附近），不是整个定义域有界。
1. **局部保号性**：若 $\lim_{x\to x_0}f(x)=A>0$，则存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时 $f(x)>0$（取 $\varepsilon=A/2$ 即得）。更一般地，若 $A>0$（或 $A<0$），则 $f(x)$ 在 $x_0$ 附近与 $A$ 同号。推论：若在 $x_0$ 附近 $f(x)\ge0$ 且 $\lim f(x)=A$，则 $A\ge0$。
1. **保不等式性**：若在 $x_0$ 附近 $f(x)\le g(x)$，且 $\lim f(x)=A,\lim g(x)=B$，则 $A\le B$。

## 极限存在准则

1. **夹逼定理**：若在 $x_0$ 附近 $g(x)\le f(x)\le h(x)$，且 $\lim g(x)=\lim h(x)=A$，则 $\lim f(x)=A$。
1. **单调有界准则**：单调递增有上界（或单调递减有下界）的数列必有极限。

## 极限运算法则

若 $\lim f(x)=A,\lim g(x)=B$，则

$$
\lim[f(x)\pm g(x)]=A\pm B,\quad
\lim[f(x)g(x)]=AB,\quad
\lim\frac{f(x)}{g(x)}=\frac{A}{B}\ (B\ne0)
$$

### 复合函数的极限

若 $\lim_{x\to x_0}g(x)=u_0$，且在 $x_0$ 附近 $g(x)\ne u_0$，又 $\lim_{u\to u_0}f(u)=A$，则

$$
\boxed{\lim_{x\to x_0}f[g(x)]=A}
$$

即外层极限存在、内层极限存在且内层不取极限值时，可代入求复合函数极限；积分换元另需使用链式法则及相应积分条件。

## 两个重要极限

$$
\boxed{\lim_{x\to0}\frac{\sin x}{x}=1}
\qquad
\boxed{\lim_{x\to\infty}\left(1+\frac{1}{x}\right)^x=e}
$$

## 海涅定理（归结原则）

$$
\boxed{\lim_{x\to x_0}f(x)=A\ \Longleftrightarrow\ \forall\{x_n\},\,x_n\to x_0,\,x_n\ne x_0,\ \lim_{n\to\infty}f(x_n)=A}
$$

即函数极限存在当且仅当对任意趋于 $x_0$ 的数列，对应的函数值数列极限都存在且相等。常用于借助数列反例证明函数极限不存在。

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

## 连续与间断

1. $f(x)$ 在 $x_0$ 连续 $\Longleftrightarrow \lim_{x\to x_0}f(x)=f(x_0)$。
1. 间断点分类：第一类（左右极限均有限存在）——可去间断点（左右极限相等，但该点函数值不存在或不等于极限）、跳跃间断点（左右极限不等）；第二类（左右极限至少一个不是有限值）包括无穷间断点、振荡间断点。

## 闭区间连续函数性质

$$
\boxed{\text{最值定理：闭区间上连续函数必有最大值和最小值}}
$$

$$
\boxed{\text{零点定理：若 }f\in C[a,b],\,f(a)f(b)<0,\text{ 则 }\exists\xi\in(a,b)\text{ 使 }f(\xi)=0}
$$

介值定理：闭区间连续函数可取到介于最大值与最小值之间的一切值。
