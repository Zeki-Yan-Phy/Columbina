---
title: "一元微分学"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 数学/微积分
source: calculus_notes.tex
source_start_line: 254
---

## 导数的定义与求导法则

**导数定义**

$$
\boxed{f'(x_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}}
$$

几何意义：曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处切线的斜率。$f$ 在 $x_0$ 可导 $\Rightarrow$ 连续，反之不然。

**求导法则**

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

**隐函数求导**

局部唯一性本身不保证隐函数可导。常用充分条件是 $F(x_0,y_0)=0$，$F$ 在该点附近具有连续偏导数且 $F_y(x_0,y_0)\ne0$；此时附近存在可导的隐函数，对恒等式 $F(x,y(x))=0$ 求导可得

$$
\boxed{y'=-\frac{F_x}{F_y}}
$$

其中偏导数在 $(x,y(x))$ 处计算。

**参数方程求导**

参数方程 $\begin{cases}x=\varphi(t)\\y=\psi(t)\end{cases}$，若两函数在所考察点可导且 $\varphi'(t)\ne0$，则

$$
\boxed{\frac{dy}{dx}=\frac{\psi'(t)}{\varphi'(t)}}
$$

若上述比值对 $t$ 也可导，二阶导数为：

$$
\frac{d^2y}{dx^2}=\frac{d}{dx}\left(\frac{dy}{dx}\right)=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}
$$

## 基本求导公式表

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

**定义**　若函数 $y=f(x)$ 的导函数 $f'(x)$ 仍可导，则称 $f'(x)$ 的导数为 $f(x)$ 的二阶导数，记为

$$
y''=f''(x)=\frac{d^2y}{dx^2}.
$$

依次类推，若 $n-1$ 阶导数仍可导，则定义 $n$ 阶导数为

$$
\boxed{f^{(n)}(x)=\left(f^{(n-1)}(x)\right)'}
$$

约定 $f^{(0)}(x)=f(x)$。二阶及以上的导数统称为高阶导数。

**常用高阶导数公式**　设 $n$ 为正整数。对幂函数和指数函数，有

$$
\begin{aligned}
(x^\alpha)^{(n)}
&=\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n},\\
(e^{ax})^{(n)}&=a^ne^{ax},\\
(a^x)^{(n)}&=a^x(\ln a)^n.
\end{aligned}
$$

一般实指数幂取 $x>0$，指数函数 $a^x$ 取 $a>0$。特别地，$m$ 次多项式的 $m$ 阶导数为常数，超过 $m$ 阶的导数恒为零。

对对数函数和三角函数，有

$$
\begin{aligned}
(\ln x)^{(n)}&=(-1)^{n-1}\frac{(n-1)!}{x^n},\quad x>0,\\
(\sin ax)^{(n)}&=a^n\sin\left(ax+\frac{n\pi}{2}\right),\\
(\cos ax)^{(n)}&=a^n\cos\left(ax+\frac{n\pi}{2}\right).
\end{aligned}
$$

**莱布尼茨公式**　若 $u,v$ 均具有 $n$ 阶导数，则

$$
\boxed{(uv)^{(n)}=\sum_{k=0}^{n}\binom nk u^{(k)}v^{(n-k)}}
$$

其展开形式与二项式定理类似。连续求导可得

$$
\begin{aligned}
(uv)'&=u'v+uv',\\
(uv)''&=u''v+2u'v'+uv'',\\
(uv)'''&=u'''v+3u''v'+3u'v''+uv'''.
\end{aligned}
$$

每次对乘积求导时，分别对两个因子中的一个求导，另一个保持不变。在 $n$ 次求导中，选出 $k$ 次对 $u$ 求导，其余 $n-k$ 次对 $v$ 求导，共有 $\binom nk$ 种选法。合并同类项便得到上式。

## 微分

**微分的定义**　设函数 $y=f(x)$ 在 $x_0$ 的某邻域内有定义。自变量取得增量 $\Delta x$ 时，函数的增量为

$$
\Delta y=f(x_0+\Delta x)-f(x_0).
$$

若存在与 $\Delta x$ 无关的常数 $A$，使得

$$
\boxed{\Delta y=A\Delta x+o(\Delta x)}
$$

则称 $f$ 在 $x_0$ 处可微，并称其中的线性部分 $A\Delta x$ 为函数在该点的微分，记为 $dy$。

其中 $o(\Delta x)$ 表示比 $\Delta x$ 高阶的无穷小，即当 $\Delta x\to0$ 时，余项与 $\Delta x$ 的比值趋于零。

**可微与可导的关系**　对于一元函数，可微与可导等价。

若 $f$ 在 $x_0$ 处可微，将增量表达式两边同除以 $\Delta x\ne0$，得

$$
\frac{\Delta y}{\Delta x}=A+\frac{o(\Delta x)}{\Delta x}.
$$

令 $\Delta x\to0$，得到 $f'(x_0)=A$。

反之，若 $f'(x_0)$ 存在，则 $\frac{\Delta y}{\Delta x}-f'(x_0)\to0$。将这个差记为 $\varepsilon(\Delta x)$，便有

$$
\begin{aligned}
\Delta y&=f'(x_0)\Delta x+\varepsilon(\Delta x)\Delta x\\
&=f'(x_0)\Delta x+o(\Delta x).
\end{aligned}
$$

因此 $f$ 在 $x_0$ 处可微。规定自变量的微分 $dx=\Delta x$，于是

$$
\boxed{dy=f'(x_0)\,dx}
$$

**几何意义**　当自变量从 $x_0$ 变化到 $x_0+\Delta x$ 时，$\Delta y$ 是曲线上纵坐标的增量，$dy$ 是曲线在 $x_0$ 处的切线上纵坐标的增量。

<div style="text-align:center"><img src="./differential-calculus-images/differential.svg" alt="从切点出发，横坐标增加 Δx，曲线上升 Δy，切线上升 dy，两者的高度差是线性近似的误差。" width="480" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

当 $\Delta x$ 充分小时，可以用切线近似曲线，从而得到

$$
\boxed{f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x}
$$

**微分运算法则**　设 $u,v$ 可微，$C$ 为常数，则

$$
\begin{aligned}
d(C)&=0,\\
d(u\pm v)&=du\pm dv,\\
d(Cu)&=C\,du,\\
d(uv)&=v\,du+u\,dv,\\
d\left(\frac uv\right)&=\frac{v\,du-u\,dv}{v^2},\quad v\ne0.
\end{aligned}
$$

**一阶微分形式不变性**　设 $y=f(u)$，$u=g(x)$，且 $f,g$ 在相应点可导。由复合函数求导法则，

$$
dy=f'(u)g'(x)\,dx.
$$

又因为 $du=g'(x)\,dx$，所以

$$
\boxed{dy=f'(u)\,du}
$$

无论 $u$ 是自变量还是中间变量，一阶微分的表达形式均保持不变。

## 微分中值定理

微分中值定理建立了函数在一个区间上的整体变化与区间内部某点的瞬时变化率之间的联系。以下设 $a<b$。

**罗尔定理**　若函数 $f(x)$ 满足

1. 在闭区间 $[a,b]$ 上连续；
2. 在开区间 $(a,b)$ 内可导；
3. $f(a)=f(b)$；

则至少存在一点 $\xi\in(a,b)$，使得

$$
\boxed{f'(\xi)=0}
$$

<div style="text-align:center"><img src="./differential-calculus-images/mvt0.svg" alt="罗尔定理，点 P 处的切线水平" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**几何意义**　当曲线两端点 $A,B$ 的高度相同时，曲线内部至少存在一点 $P$，其切线平行于 $x$ 轴。

**证明**　由闭区间连续函数的最值定理，$f(x)$ 在 $[a,b]$ 上必能取得最大值和最小值。

若最大值等于最小值，则函数为常数，区间内部任意一点的导数均为零。

若最大值与最小值不同，由于两端点函数值相同，至少有一个最值在区间内部取得。设该点为 $\xi$。

以取得最大值为例，当 $h$ 充分接近零时，$f(\xi+h)-f(\xi)\le0$。因此

$$
\begin{cases}
\dfrac{f(\xi+h)-f(\xi)}h\le0,&h>0,\\[6pt]
\dfrac{f(\xi+h)-f(\xi)}h\ge0,&h<0.
\end{cases}
$$

由于 $f$ 在 $\xi$ 处可导，左右导数相等，只能有 $f'(\xi)=0$。取得最小值时同理。

**拉格朗日中值定理**　若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，在开区间 $(a,b)$ 内可导，则至少存在一点 $\xi\in(a,b)$，使得

$$
\boxed{f'(\xi)=\frac{f(b)-f(a)}{b-a}}
$$

等价地，

$$
\boxed{f(b)-f(a)=f'(\xi)(b-a)}
$$

<div style="text-align:center"><img src="./differential-calculus-images/mvt1.svg" alt="拉格朗日中值定理，点 P 处的切线与割线 AB 平行" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**几何意义**　曲线内部至少存在一点 $P$，其切线与连接两端点的割线 $AB$ 平行。即函数在某点的瞬时变化率等于整个区间上的平均变化率。

**证明**　连接曲线两端点的直线方程为

$$
l(x)=f(a)+\frac{f(b)-f(a)}{b-a}(x-a).
$$

构造辅助函数

$$
F(x)=f(x)-l(x).
$$

它表示曲线与割线在相同横坐标处的纵坐标之差。因为 $F(a)=F(b)=0$，且 $F$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，由罗尔定理，存在 $\xi\in(a,b)$，使得

$$
F'(\xi)=f'(\xi)-\frac{f(b)-f(a)}{b-a}=0.
$$

整理即得结论。

**常用推论**　在相应函数满足拉格朗日中值定理条件的前提下，有以下结论。

1. 若区间内部 $f'(x)=0$，则 $f(x)$ 在该区间上为常数。
2. 若 $f'(x)=g'(x)$，则 $f(x)-g(x)=C$，其中 $C$ 为常数。
3. 若 $|f'(x)|\le M$，则区间内任意两点满足 $|f(x_1)-f(x_2)|\le M|x_1-x_2|$。

**柯西中值定理**　设函数 $f(x),g(x)$ 满足以下条件。

1. 在闭区间 $[a,b]$ 上连续；
2. 在开区间 $(a,b)$ 内可导；
3. 对任意 $x\in(a,b)$，均有 $g'(x)\ne0$。

则至少存在一点 $\xi\in(a,b)$，使得

$$
\boxed{\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}}
$$

其中 $g(b)\ne g(a)$，否则由罗尔定理，区间内部必存在一点使 $g'(x)=0$，与条件矛盾。

<div style="text-align:center"><img src="./differential-calculus-images/mvt2.svg" alt="柯西中值定理，参数曲线在 P 处的切线与割线 AB 平行" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**几何意义**　考虑以 $t$ 为参数的平面曲线

$$
\begin{cases}
x=g(t),\\
y=f(t).
\end{cases}
$$

曲线两端点 $A,B$ 之间的割线斜率为

$$
\frac{f(b)-f(a)}{g(b)-g(a)},
$$

而曲线在参数 $t=\xi$ 对应的点 $P$ 处的切线斜率为

$$
\frac{dy}{dx}=\frac{f'(\xi)}{g'(\xi)}.
$$

柯西中值定理说明，曲线上至少存在一点，其切线与端点割线平行。

**证明**　令

$$
k=\frac{f(b)-f(a)}{g(b)-g(a)},
$$

构造辅助函数 $F(x)=f(x)-kg(x)$。由 $k$ 的定义可知

$$
F(b)-F(a)=f(b)-f(a)-k[g(b)-g(a)]=0.
$$

由罗尔定理，存在 $\xi\in(a,b)$，使得

$$
F'(\xi)=f'(\xi)-kg'(\xi)=0.
$$

代入 $k$ 的表达式即得结论。

**三个定理之间的关系**　柯西中值定理中取 $g(x)=x$，便得到拉格朗日中值定理。在拉格朗日中值定理中进一步要求 $f(a)=f(b)$，便得到罗尔定理。

$$
\boxed{\text{柯西}\xrightarrow{g(x)=x}\text{拉格朗日}\xrightarrow{f(a)=f(b)}\text{罗尔}}
$$

## 洛必达法则

**未定式**　当分子与分母同时趋于零，或其绝对值均趋于无穷大时，仅凭分子和分母各自的极限无法确定商的极限。这两类未定式分别记为 $\frac00$ 和 $\frac{\infty}{\infty}$。商的极限取决于分子和分母趋于零或趋于无穷大的相对速度。

**洛必达法则**　设函数 $f(x),g(x)$ 满足以下条件。

1. 当 $x\to x_0$ 时，分子与分母构成 $\frac00$ 型或 $\frac{\infty}{\infty}$ 型未定式。
2. 在 $x_0$ 的某去心邻域内，$f,g$ 均可导，且 $g'(x)\ne0$。
3. 导数之比 $\frac{f'(x)}{g'(x)}$ 的极限存在，或趋于正无穷或负无穷。

则

$$
\boxed{\lim_{x\to x_0}\frac{f(x)}{g(x)}=\lim_{x\to x_0}\frac{f'(x)}{g'(x)}}
$$

该法则同样适用于单侧极限及无穷远处的极限，相应地将条件限制在对应的单侧邻域或无穷远区间内。

**原理推导（零比零型）**　设

$$
\lim_{x\to x_0}f(x)=\lim_{x\to x_0}g(x)=0.
$$

补充或重新规定 $f(x_0)=g(x_0)=0$，则两个函数均在 $x_0$ 处连续，且不改变原极限。

在以 $x_0$ 和 $x$ 为端点的区间上应用柯西中值定理，存在介于二者之间的 $\xi$，使得

$$
\frac{f(x)-f(x_0)}{g(x)-g(x_0)}=\frac{f'(\xi)}{g'(\xi)}.
$$

由于 $f(x_0)=g(x_0)=0$，得到

$$
\frac{f(x)}{g(x)}=\frac{f'(\xi)}{g'(\xi)}.
$$

当 $x\to x_0$ 时，夹在 $x$ 与 $x_0$ 之间的 $\xi$ 也趋于 $x_0$。因此，若导数之比的极限存在，则

$$
\boxed{\lim_{x\to x_0}\frac{f(x)}{g(x)}=\lim_{\xi\to x_0}\frac{f'(\xi)}{g'(\xi)}}
$$

这就说明了为什么可以通过分子、分母分别求导来计算原极限。

**其他未定式的转化**

| 未定式 | 常用处理方法 |
| --- | --- |
| $0\cdot\infty$ | 将其中一个因子取倒数后移至分母 |
| $\infty-\infty$ | 通分、有理化、提取公因式 |
| $0^0$ | 取对数 |
| $1^\infty$ | 取对数或利用第二重要极限 |
| $\infty^0$ | 取对数 |

对于幂指函数，设 $y=u(x)^{v(x)}$，其中 $u(x)>0$。两边取自然对数，

$$
\ln y=v(x)\ln u(x).
$$

若 $\lim v(x)\ln u(x)=A$，由指数函数的连续性可得

$$
\boxed{\lim u(x)^{v(x)}=e^A}
$$

**使用注意事项**

1. 每次使用洛必达法则前，均须重新检查未定式类型及适用条件。
2. 分子与分母分别求导，不能直接对整个商求导。
3. 导数之比的极限不存在时，原函数之比的极限仍可能存在。

例如，

$$
\lim_{x\to+\infty}\frac{x+\sin x}{x}
=\lim_{x\to+\infty}\left(1+\frac{\sin x}{x}\right)=1.
$$

但分子与分母分别求导后，

$$
\frac{1+\cos x}{1}=1+\cos x
$$

的极限不存在。因此，导数之比有极限是上述条件下原商有极限的充分条件，并非必要条件。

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
