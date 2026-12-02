---
title: "一元微分学"
cssclasses:
  - castorice-note
modified: 2026-12-01
tags:
  - 数学/微积分
source: calculus_notes.tex
source_start_line: 254
---

## 导数定义

$$
\boxed{f'(x_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}}
$$

几何意义：曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处切线的斜率。$f$ 在 $x_0$ 可导 $\Rightarrow$ 连续，反之不然。

## 求导法则

设 $u=u(x)$、$v=v(x)$ 在 $x$ 处可导，则

1. **四则**：

   $$
   (u\pm v)'=u'\pm v',\qquad (Cu)'=Cu'\ (C\text{ 为常数}),
   $$

   $$
   \boxed{(uv)'=u'v+uv'}
   $$

   $$
   \boxed{\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^{2}}}\quad\bigl(v(x)\ne0\bigr)
   $$

   乘法法则对 $n$ 个因子推广为 $(u_1u_2\cdots u_n)'=\sum_{i=1}^{n}u_1\cdots u_{i-1}u_i'u_{i+1}\cdots u_n$。

1. **链式法则**：若 $y=f(u)$ 在 $u=g(x)$ 处可导，$u=g(x)$ 在 $x$ 处可导，则复合函数 $y=f\bigl(g(x)\bigr)$ 在 $x$ 处可导，且

   $$
   \boxed{\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}=f'\bigl(g(x)\bigr)\,g'(x)}
   $$

   多层复合逐层相乘：$y=f(u),\ u=g(v),\ v=h(x)$ 时 $\dfrac{dy}{dx}=\dfrac{dy}{du}\cdot\dfrac{du}{dv}\cdot\dfrac{dv}{dx}$。链式法则是求导的核心，隐函数、参数方程、反函数的求导都由它推出。

1. **反函数求导**：设 $f$ 在所考察点附近连续且严格单调，$f$ 在该点可导、$f'(x)\ne0$，则反函数在 $y=f(x)$ 处可导，且

   $$
   \boxed{\frac{dx}{dy}=\frac{1}{\dfrac{dy}{dx}}=\frac{1}{f'(x)}}
   $$

   验证：反函数可导后，对 $f\bigl(f^{-1}(y)\bigr)=y$ 求导得 $f'(x)\dfrac{dx}{dy}=1$。若 $f$ 还在该点附近二阶可导，二阶导数为

   $$
   \frac{d^2x}{dy^2}=\frac{d}{dy}\left(\frac{1}{f'(x)}\right)=-\frac{f''(x)}{\bigl[f'(x)\bigr]^{3}}.
   $$

## 隐函数求导

局部唯一性本身不保证隐函数可导。常用充分条件是 $F(x_0,y_0)=0$，$F$ 在该点附近具有连续偏导数且 $F_y(x_0,y_0)\ne0$；此时附近存在可导的隐函数，对恒等式 $F(x,y(x))=0$ 求导可得

$$
\boxed{y'=-\frac{F_x}{F_y}}
$$

其中偏导数在 $(x,y(x))$ 处计算。

## 参数方程求导

参数方程 $\begin{cases}x=\varphi(t)\\y=\psi(t)\end{cases}$，若两函数在所考察点可导且 $\varphi'(t)\ne0$，则

$$
\boxed{\frac{dy}{dx}=\frac{\psi'(t)}{\varphi'(t)}}
$$

若上述比值对 $t$ 也可导，二阶导数为：

$$
\frac{d^2y}{dx^2}=\frac{d}{dx}\left(\frac{dy}{dx}\right)=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}
$$

### 基本求导公式表

各公式在相应函数可导的区间使用；特别地，$\arcsin,\arccos$ 的导数公式要求 $|x|<1$，$\operatorname{arcosh}$ 要求 $x>1$，$\operatorname{artanh}$ 要求 $|x|<1$。

$$
\boxed{
\begin{aligned}
&(c)'=0 &&(x^\alpha)'=\alpha x^{\alpha-1} &&(e^x)'=e^x &&(a^x)'=a^x\ln a\\
&(\ln x)'=\frac1x &&(\log_a x)'=\frac{1}{x\ln a}\\
&(\sin x)'=\cos x &&(\cos x)'=-\sin x &&(\tan x)'=\sec^2 x &&(\cot x)'=-\csc^2 x\\
&(\sec x)'=\sec x\tan x &&(\csc x)'=-\csc x\cot x\\
&(\arcsin x)'=\frac{1}{\sqrt{1-x^2}} &&(\arccos x)'=-\frac{1}{\sqrt{1-x^2}}\\
&(\arctan x)'=\frac{1}{1+x^2} &&(\mathrm{arccot}\,x)'=-\frac{1}{1+x^2}\\
&(\sinh\,x)'=\cosh\,x &&(\cosh\,x)'=\sinh\,x &&(\tanh\,x)'=\frac{1}{\cosh^2 x} &&(\coth\,x)'=-\frac{1}{\sinh^2 x}\\
&(\operatorname{arsinh}\,x)'=\frac{1}{\sqrt{1+x^2}} &&(\operatorname{arcosh}\,x)'=\frac{1}{\sqrt{x^2-1}} &&(\operatorname{artanh}\,x)'=\frac{1}{1-x^2}
\end{aligned}}
$$

## 高阶导数

$f^{(n)}(x)=(f^{(n-1)}(x))'$。常用：$(e^x)^{(n)}=e^x$，$(\sin x)^{(n)}=\sin(x+\frac{n\pi}{2})$，莱布尼茨公式 $(uv)^{(n)}=\sum_{k=0}^n\binom{n}{k}u^{(k)}v^{(n-k)}$。

## 微分

若 $\Delta y=f(x_0+\Delta x)-f(x_0)$ 可表示为 $\Delta y=A\Delta x+o(\Delta x)$，则称 $f$ 在 $x_0$ 可微，$dy=A\Delta x=f'(x_0)dx$。

## 微分中值定理

（条件：闭区间 $[a,b]$ 上连续，开区间 $(a,b)$ 内可导）：

1. **罗尔定理**：额外要求 $f(a)=f(b)$，则 $\exists\xi\in(a,b)$ 使 $f'(\xi)=0$。
1. **拉格朗日中值定理**：

   $$
   \boxed{f(b)-f(a)=f'(\xi)(b-a),\quad \xi\in(a,b)}
   $$

1. **柯西中值定理**：$g$ 同样在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，且 $g'(x)\ne0$，则

   $$
   \frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)},\quad \xi\in(a,b)
   $$

## 洛必达法则

1. 条件：$\lim f(x)=\lim g(x)=0$（或均为 $\infty$）；在 $x_0$ 某去心邻域内 $f,g$ 可导且 $g'(x)\ne0$；$\lim\frac{f'(x)}{g'(x)}$ 存在（或为 $\infty$）。
1. 结论：

   $$
   \boxed{\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}}
   $$

   其他未定式（$0\cdot\infty$、$\infty-\infty$、$0^0$、$1^\infty$、$\infty^0$）先化为 $\frac{0}{0}$ 或 $\frac{\infty}{\infty}$ 再用。

## 泰勒公式

设 $f$ 在 $x_0$ 处 $n$ 阶可导，则

$$
f(x)=P_n(x)+R_n(x)
$$

其中**$n$ 次泰勒多项式**为

$$
P_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
=f(x_0)+f'(x_0)(x-x_0)+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n
$$

$R_n(x)=f(x)-P_n(x)$ 称为**余项**，它衡量"用多项式代替函数"带来的误差。$x_0=0$ 时的特例称为麦克劳林公式。

**两种余项形式**：

1. **佩亚诺（Peano）余项**：条件最弱，只要求 $f$ 在 $x_0$ 处 $n$ 阶可导。

   $$
   \boxed{R_n(x)=o\bigl((x-x_0)^n\bigr)\qquad (x\to x_0)}
   $$

   含义是：$R_n(x)$ 是比 $(x-x_0)^n$ 更高阶的无穷小，即 $f(x)-P_n(x)=o((x-x_0)^n)$。

   **特点**：只给出渐近阶，一般不给可直接使用的误差常数；但条件弱、使用方便。\\
   **用途**：求极限时确定展开阶数、判断无穷小的阶。例如求 $\lim\limits_{x\to0}\dfrac{\cos x-1+\frac{x^2}{2}}{x^4}$，须把 $\cos x$ 展开到 $x^4$ 项（写成 $\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4)$），才能得到极限 $\frac1{24}$。

1. **拉格朗日（Lagrange）余项**：条件较强，要求 $f$ 在包含 $x_0$ 与 $x$ 的区间上 $n+1$ 阶可导。此时

   $$
   \boxed{R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1},\qquad \xi\text{ 介于 }x_0\text{ 与 }x\text{ 之间}}
   $$

   其中 $\xi$ 只保证存在，一般无法求出具体值。

   **特点**：给出余项的显式表达式，**可以估计误差**。\\
   **用途**：误差估计、证明不等式。例如 $e^x$ 在 $x_0=0$ 展开到 $n$ 阶，取 $\xi$ 介于 $0$ 与 $x$ 之间，

   $$
   |R_n(x)|=\frac{e^{\xi}}{(n+1)!}|x|^{n+1}\le\frac{e^{|x|}}{(n+1)!}|x|^{n+1}
   $$

   由此可估计 $e^x$ 用多项式近似的误差：$x$ 固定时，误差随 $n$ 增大按 $1/(n+1)!$ 的速度趋于零。

**用泰勒公式证明不等式的作用**：把 $f(x)$ 换成"$x_0$ 处的函数值与导数"加上余项，抽象条件由此化为可放缩的显式式子。

$$
\boxed{f(x)=T_n(x)+R_n(x),\qquad R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}}
$$

其中 $\xi$ 介于 $x_0$ 与 $x$ 之间，$T_n(x)$ 只含 $f$ 在 $x_0$ 处的函数值与 $n$ 阶以内的导数。

1. **消项**：若 $f(x_0),f'(x_0),\dots,f^{(n)}(x_0)$ 均已知（题中常给成 $0$），则 $T_n$ 显式已知，$f(x)$ 的大小完全由 $R_n$ 决定。
1. **定号**：$R_n$ 的符号由 $f^{(n+1)}(\xi)$ 与 $(x-x_0)^{n+1}$ 两个因子共同决定。
1. **放缩**（最简单的一种情形）：若有 $|f^{(n+1)}|\le M$，则

   $$
   |f(x)-T_n(x)|\le\frac{M}{(n+1)!}\,|x-x_0|^{n+1},
   $$

   界中只出现 $M$ 与 $x$ 到 $x_0$ 的距离，与 $f$ 的具体形状无关。

第 3 条只是示例（直接对余项取绝对值上界，且只在一个点展开），不是通法：结论涉及内点极值时在极值点展开（$f'(c)=0$ 使一次项消失），条件给在两端时在两点各展一次再相加或相减消项，结论带参数时先定展开点与阶数。泰勒公式提供的是"函数值 $=$ 已知部分 $+$ 受导数控制的余项"这一结构，具体不等式按题设条件选展开点、阶数与合并余项的方式。

**另注**：仅凭佩亚诺余项的阶数通常不能判断余项符号或得到具体误差常数；若另有更强信息，也可进一步估计，拉格朗日余项是常用方法之一。

**两种余项的区别**：佩亚诺余项条件弱（只要 $n$ 阶可导）、结论只是"高阶无穷小"、用于极限与阶的判定；拉格朗日余项条件强（要 $n+1$ 阶可导）、结论是定量表达式、用于误差估计。同一函数在该点足够光滑时两种写法都成立，按用途选用：算极限用佩亚诺，估误差用拉格朗日。

**常用麦克劳林展开**（均带佩亚诺余项）：

$$
e^x=1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+o(x^n)
$$

$$
\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+\frac{(-1)^n x^{2n+1}}{(2n+1)!}+o(x^{2n+1})
$$

$$
\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+\frac{(-1)^n x^{2n}}{(2n)!}+o(x^{2n})
$$

$$
\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots+\frac{(-1)^{n-1}x^{n}}{n}+o(x^n)
$$

$$
\frac{1}{1-x}=1+x+x^2+\cdots+x^n+o(x^n)
$$

$$
(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+o(x^2)
$$

## 导数应用

1. 单调性：$f'(x)>0\Rightarrow$ 单调增；$f'(x)<0\Rightarrow$ 单调减。
1. 极值：一阶判别法：$f'(x_0)=0$ 且 $f'$ 在 $x_0$ 两侧变号。二阶判别法：$f'(x_0)=0$，$f''(x_0)>0$ 为极小值，$f''(x_0)<0$ 为极大值。**高阶判别法**：若 $f'(x_0)=f''(x_0)=\cdots=f^{(n-1)}(x_0)=0$ 而 $f^{(n)}(x_0)\ne0$，则 $n$ 为奇数时 $x_0$ 不是极值点；$n$ 为偶数时 $f^{(n)}(x_0)>0$ 为极小值、$f^{(n)}(x_0)<0$ 为极大值。
1. 凹凸性：$f''>0$ 为凹（向上），$f''<0$ 为凸（向下）；凹凸性改变的点为拐点。
1. 渐近线：水平渐近线 $y=\lim f(x)$，垂直渐近线 $x=x_0$（$\lim_{x\to x_0}f(x)=\infty$），斜渐近线 $y=kx+b$（$k=\lim\frac{f(x)}{x}$，$b=\lim[f(x)-kx]$）。
1. **曲率**：

   $$
   \boxed{K=\frac{|y''|}{(1+y'^2)^{3/2}}}
   $$

   曲率半径 $R=\frac1K$。曲率中心坐标：$\xi=x-\frac{y'(1+y'^2)}{y''}$，$\eta=y+\frac{1+y'^2}{y''}$。曲率圆以曲率中心为心、$R$ 为半径。曲率中心轨迹为原曲线的**渐屈线**，原曲线为其**渐开线**。
