---
title: 常微分方程Ⅰ
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 数学/微积分
source: calculus_notes.tex
source_start_line: 1253
---

## 基本概念

含有未知函数及其导数的方程称为**微分方程**；使方程成为恒等式的函数称为它的**解**。

1. **阶**：方程中出现过的最高阶导数的阶数，如 $y''+y=x$ 是二阶。
1. **通解**：含 $n$ 个（$n$ 为阶数）相互独立的任意常数的解族；**特解**：不含任意常数、由附加条件确定的解。
1. **初始条件**：给出 $y(x_0),y'(x_0),\dots,y^{(n-1)}(x_0)$ 的值；与通解联立定出特解的过程称**定解问题**。
1. **线性**：未知函数 $y$ 及其各阶导数在方程中都只以一次方出现、且系数只含自变量 $x$，如 $y'+P(x)y=Q(x)$；否则为**非线性**。线性方程中，若右端项为零称**齐次**，不为零称**非齐次**（与"齐次方程 $\frac{dy}{dx}=\varphi(\frac yx)$"同名而含义不同）。
1. **积分曲线**：解 $y=\varphi(x)$ 的图形。

## 一阶方程的变量分离与换元

**一阶·可分离变量方程**

形如

$$
\boxed{\frac{dy}{dx}=f(x)g(y)}
$$

**适用场景**：右端可拆成"只含 $x$"与"只含 $y$"两部分之积。做法是分离变量后两边积分：

$$
\int\frac{dy}{g(y)}=\int f(x)\,dx+C
$$

> [!warning] 易漏之处
> 若 $g(y_0)=0$，则 $y\equiv y_0$ 也是解，它在分离时被除掉，须单独补上。

**一阶·齐次方程**

形如 $\frac{dy}{dx}=\varphi\!\left(\frac yx\right)$，即右端只依赖比值 $y/x$。

**识别方法**　若方程右端只依赖 $y/x$，可令 $u=y/x$。一种常见情形是右端含有同次数的齐次多项式之比 $P(x,y)/Q(x,y)$。设 $P,Q$ 都是 $k$ 次齐次多项式，则在 $x\ne0$、$Q(x,y)\ne0$ 的区域内，

$$
\frac{P(x,y)}{Q(x,y)}
=\frac{x^kP(1,y/x)}{x^kQ(1,y/x)}
=\frac{P(1,y/x)}{Q(1,y/x)}.
$$

因此该比值只依赖 $y/x$。

令 $u=\frac yx$，则 $y=ux$，

$$
\frac{dy}{dx}=u+x\frac{du}{dx}\Longrightarrow x\frac{du}{dx}+u=\varphi(u)
$$

在 $x\ne0$ 且 $\varphi(u)-u\ne0$ 的区间整理得 $\dfrac{du}{\varphi(u)-u}=\dfrac{dx}{x}$；积分后把 $u=y/x$ 代回。若 $\varphi(u_0)=u_0$，则 $y=u_0x$ 也可能是解，应单独代回检查。

**一阶·可化为可分离变量方程的换元**

对于一阶方程 $y'=F(x,y)$，若右端的 $x,y$ 以某个固定组合反复出现，可尝试把这个组合作为新变量 $u=\varphi(x,y)$。沿解曲线 $y=y(x)$，由链式法则，

$$
\boxed{\frac{du}{dx}=\varphi_x(x,y)+\varphi_y(x,y)F(x,y)}.
$$

若换元后能将右端写成 $A(x)B(u)$，就得到了可分离变量方程。选换元时，先找右端的变量组合，再算这个组合的导数，检查原来的 $y$ 能否消去。

**（一）线性组合型**

若方程为 $y'=f(ax+by+c)$，其中 $a,b,c$ 为常数，可令 $u=ax+by+c$。当 $b\ne0$ 时，$y=(u-ax-c)/b$，且

$$
u'=a+by'=a+bf(u).
$$

在 $a+bf(u)\ne0$ 的区间内分离变量，得

$$
\boxed{\frac{du}{a+bf(u)}=dx}.
$$

若 $a+bf(u_0)=0$，还要检验常值解 $u\equiv u_0$ 对应的直线 $y=(u_0-ax-c)/b$。若 $b=0$，原式为 $y'=f(ax+c)$，可直接对 $x$ 积分。

**（二）一次式比值型**

设

$$
y'=f\!\left(\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}\right).
$$

当分子、分母的一次式各自的零点构成直线时，可按两条直线的位置关系选择换元。

1. **相交**　设交点为 $(x_0,y_0)$，令 $X=x-x_0,\ Y=y-y_0$。由于两个一次式在交点都为零，平移后常数项消失，且 $dY/dX=dy/dx$，故

   $$
   \frac{dY}{dX}
   =f\!\left(\frac{a_1X+b_1Y}{a_2X+b_2Y}\right).
   $$

   在 $X\ne0$ 的区间内，分子、分母同除以 $X$，右端只依赖 $Y/X$，所以可按齐次型处理。
1. **平行且不重合**　设 $(a_1,b_1)=\lambda(a_2,b_2)$，令 $u=a_2x+b_2y$，则比值化为 $(\lambda u+c_1)/(u+c_2)$。原方程右端只依赖这个线性组合，按上一类处理。
1. **重合**　两个一次式整体成比例，比值在分母非零处为常数。若该常数在 $f$ 的定义域内，则 $y'$ 为常数，可直接积分。

还原后要保留原方程的定义域限制。尤其是分子、分母约去公因式后，原分母为零的点仍须排除。

**（三）乘积组合型**

若右端为 $y/x$ 与 $xy$ 的函数之积，即

$$
y'=\frac{y}{x}f(xy),
$$

可在 $x\ne0$ 的区间内令 $u=xy$，于是 $y=u/x$。用乘积求导公式得

$$
u'=y+xy'=y[1+f(u)],
\qquad xu'=u[1+f(u)].
$$

在 $u[1+f(u)]\ne0$ 的区间内，

$$
\boxed{\frac{du}{u[1+f(u)]}=\frac{dx}{x}}.
$$

分离前分别检查 $u=0$ 与 $1+f(u)=0$。若 $f(0)$ 有定义，则 $u\equiv0$ 对应 $y\equiv0$。若 $f(u_0)=-1$，则 $u\equiv u_0$ 对应 $y=u_0/x$。

**（四）广义齐次型**

若对某个常数 $m$，方程可写成

$$
\boxed{y'=x^{m-1}f\!\left(\frac{y}{x^m}\right)},
$$

可在 $x^m$ 有定义、可微且非零的区间内令 $u=y/x^m$。由 $y=x^mu$ 得

$$
y'=mx^{m-1}u+x^mu'
\quad\Longrightarrow\quad
xu'=f(u)-mu.
$$

在 $f(u)-mu\ne0$ 的区间内，

$$
\boxed{\frac{du}{f(u)-mu}=\frac{dx}{x}}.
$$

若 $f(u_0)=mu_0$，应单独检查 $u\equiv u_0$ 对应的解 $y=u_0x^m$。

| $m$ 的取值 | 换元 | 对应情形 |
| --- | --- | --- |
| $1$ | $u=y/x$ | 普通齐次型 |
| $-1$ | $u=xy$ | 包含乘积组合型 |
| $0$ | $u=y$ | $y'=f(y)/x$，可直接分离变量 |

乘积组合型对应 $m=-1$，因为

$$
\frac yx f(xy)=x^{-2}\underbrace{(xy)f(xy)}_{G(xy)},
\qquad G(u)=uf(u).
$$

**换元速查**

| 右端的识别形式 | 换元 | 求导关系 |
| --- | --- | --- |
| $f(y/x)$ | $u=y/x$ | $y'=u+xu'$ |
| $f(ax+by+c)$ | $u=ax+by+c$ | $u'=a+by'$ |
| 两个一次式之比的函数 | 平移到交点，或取共同的线性组合 | 平移时 $dY/dX=y'$ |
| $(y/x)f(xy)$ | $u=xy$ | $u'=y+xy'$ |
| $x^{m-1}f(y/x^m)$ | $u=y/x^m$ | $y'=mx^{m-1}u+x^mu'$ |

> [!warning] 换元与漏解检查
> 先确定原方程的定义域，并在讨论的区间内检查能否由 $u$ 还原 $y$。若反解有多个分支，应逐支检查。得到 $u'=A(x)B(u)$ 后，先在未相除的方程中检查 $B(u_0)=0$ 对应的常值解 $u\equiv u_0$，再在 $B(u)\ne0$ 的区间内分离变量。**新变量的常值解还原后未必是 $y$ 的常值解**，例如普通齐次型中的 $u\equiv u_0$ 对应 $y=u_0x$。最后将所得解代回原方程，核对定义域和初始条件。

## 一阶线性方程与伯努利方程

**一阶·线性方程**

形如

$$
\boxed{y'+P(x)y=Q(x)}
$$

**推导（积分因子法）**：取 $\mu(x)=e^{\int P(x)dx}$（$\int P\,dx$ 取任一原函数即可），两边同乘 $\mu$，左端恰为乘积的导数：

$$
\left(e^{\int P dx}y\right)'=Q(x)e^{\int P dx}
$$

两边积分即得通解

$$
\boxed{y=e^{-\int P(x)dx}\left(\int Q(x)e^{\int P(x)dx}\,dx+C\right)}
$$

$Q(x)\equiv0$（齐次情形）时退化为 $y=Ce^{-\int P dx}$。

**伯努利方程**

$y'+P(x)y=Q(x)y^n$，要求 $n\ne0,1$（$n=0,1$ 时已是线性方程）。令 $z=y^{1-n}$，则 $z'=(1-n)y^{-n}y'$，方程两边乘 $(1-n)y^{-n}$ 化为线性方程

$$
\boxed{z'+(1-n)P(x)\,z=(1-n)Q(x)}
$$

在该幂和代换有定义、且所除的 $y$ 不为零的区间内求解，再代回原变量。代换可能漏掉 $y\equiv0$，若原方程在该解上有定义，应单独检验。

## 全微分方程

形如

$$
M(x,y)\,dx+N(x,y)\,dy=0
$$

若存在二元函数 $u(x,y)$，使它的全微分为 $du=M\,dx+N\,dy$（即 $\frac{\partial u}{\partial x}=M$、$\frac{\partial u}{\partial y}=N$），则称该方程为**全微分方程**（恰当方程）。此时沿任一解有 $du=0$，故解为隐式形式 $u(x,y)=C$。

**判据**：若 $M,N$ 有连续一阶偏导，下式是存在势函数的必要条件；在单连通区域上也是充分条件。

$$
\boxed{\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}}
$$

**推导（必要性）**：若 $u$ 存在且二阶偏导连续，则

$$
\frac{\partial M}{\partial y}=\frac{\partial}{\partial y}\left(\frac{\partial u}{\partial x}\right)=\frac{\partial^2 u}{\partial x\partial y}
=\frac{\partial^2 u}{\partial y\partial x}=\frac{\partial}{\partial x}\left(\frac{\partial u}{\partial y}\right)=\frac{\partial N}{\partial x}
$$

即两个混合偏导相等，这正是判据。

**推导（充分性，并给出 $u$ 的构造）**：先在包含 $(x_0,y_0)$ 和 $(x,y)$ 的矩形区域上讨论，设 $M,N$ 有连续一阶偏导。矩形保证下式中的两段路径都在定义域内。令

$$
u(x,y)=\int_{x_0}^{x}M(t,y)\,dt+\int_{y_0}^{y}N(x_0,s)\,ds
$$

先对 $x$ 求偏导：$\frac{\partial u}{\partial x}=M(x,y)$，第一项求导直接得到、第二项与 $x$ 无关。再对 $y$ 求偏导：

$$
\frac{\partial u}{\partial y}=\int_{x_0}^{x}\frac{\partial M}{\partial y}(t,y)\,dt+N(x_0,y)
=\int_{x_0}^{x}\frac{\partial N}{\partial x}(t,y)\,dt+N(x_0,y)
$$

其中用了判据 $\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}$；再把对 $x$ 的积分算出：

$$
\int_{x_0}^{x}\frac{\partial N}{\partial x}(t,y)\,dt=N(x,y)-N(x_0,y)
$$

代回得 $\frac{\partial u}{\partial y}=N(x,y)$。于是 $du=M\,dx+N\,dy$，$u$ 确实存在，解为 $u(x,y)=C$。更一般地，在单连通区域内且 $M,N$ 有连续一阶偏导时，该判据也充分；此时可沿区域内的路径积分构造 $u$，不必要求上述特定折线留在区域内。

**积分因子**：判据不成立时，可乘一个函数 $\mu(x,y)$ 使其变成全微分方程，条件是

$$
\frac{\partial(\mu M)}{\partial y}=\frac{\partial(\mu N)}{\partial x}
$$

展开即

$$
M\frac{\partial\mu}{\partial y}-N\frac{\partial\mu}{\partial x}
=\left(\frac{\partial N}{\partial x}-\frac{\partial M}{\partial y}\right)\mu
$$

这是关于 $\mu$ 的一阶偏微分方程，一般不好解，但两种特殊情形可解：

1. 若 $\dfrac{1}{N}\left(\dfrac{\partial M}{\partial y}-\dfrac{\partial N}{\partial x}\right)$ 只含 $x$，记为 $\phi(x)$，则取 $\mu=\mu(x)=e^{\int\phi(x)dx}$；
1. 若 $-\dfrac{1}{M}\left(\dfrac{\partial M}{\partial y}-\dfrac{\partial N}{\partial x}\right)$ 只含 $y$，记为 $\psi(y)$，则取 $\mu=\mu(y)=e^{\int\psi(y)dy}$。

求出 $\mu$ 后用判据检验 $\mu M\,dx+\mu N\,dy$，再按上面构造 $u$。

## 可降阶的高阶方程

三种典型形式。

1. $y^{(n)}=f(x)$：逐次积分 $n$ 次即得通解，含 $n$ 个任意常数。
1. $y''=f(x,y')$（缺 $y$）：令 $p=y'$，则 $y''=p'$，方程降为关于 $p$ 的**一阶**方程 $p'=f(x,p)$，解出 $p$ 后再积分一次得 $y$。
1. $y''=f(y,y')$（缺 $x$）：令 $p=y'$，并把 $y$ 视为自变量，由链式法则 $y''=\dfrac{dp}{dx}=\dfrac{dp}{dy}\dfrac{dy}{dx}=p\dfrac{dp}{dy}$，方程降为一阶

   $$
   \boxed{p\frac{dp}{dy}=f(y,p)}
   $$

## 二阶线性方程解的结构

以 $y''+p(x)y'+q(x)y=f(x)$ 为例，设 $p,q,f$ 在讨论区间上连续（$f$ 为非齐次项）。

1. **齐次**（$f=0$）：若 $y_1,y_2$ 是该齐次方程的两个**线性无关**的解，即不存在不全为零的常数 $c_1,c_2$ 使 $c_1y_1+c_2y_2\equiv0$，则通解为下式。它们的朗斯基行列式 $W=y_1y_2'-y_1'y_2$ 在区间某一点非零即可判断线性无关：

   $$
   \boxed{y=C_1y_1+C_2y_2}
   $$

1. **非齐次**：通解 = 对应齐次方程的通解 $+$ 非齐次方程的任一特解

   $$
   \boxed{y=C_1y_1+C_2y_2+y^*}
   $$

   两特解之差必是齐次方程的解，这就是上式成立的道理。
1. **叠加原理**：若 $y_1^*$ 是自由项 $f_1$ 的特解、$y_2^*$ 是 $f_2$ 的特解，则 $y_1^*+y_2^*$ 是自由项 $f_1+f_2$ 的特解。

## 二阶常系数线性方程

**二阶常系数齐次方程**

$y''+py'+qy=0$（$p,q$ 为常数）。**推导**：试设 $y=e^{rx}$，代入得 $(r^2+pr+q)e^{rx}=0$，因 $e^{rx}\ne0$，故 $r$ 应满足**特征方程**

$$
\boxed{r^2+pr+q=0}
$$

按特征根分三种情形（每种都给两个线性无关的特解）：

1. 两个不同实根 $r_1\ne r_2$：$e^{r_1x},e^{r_2x}$，通解

   $$
   \boxed{y=C_1e^{r_1x}+C_2e^{r_2x}}
   $$

1. 二重实根 $r_1=r_2=r$：$e^{rx}$ 与 $xe^{rx}$（后者由"对参数求导取极限"得到），通解

   $$
   \boxed{y=(C_1+C_2x)e^{rx}}
   $$

1. 共轭复根 $r=\alpha\pm i\beta$：由欧拉公式 $e^{(\alpha+i\beta)x}=e^{\alpha x}(\cos\beta x+i\sin\beta x)$，取实部与虚部得 $\cos$、$\sin$ 两个实解，通解

   $$
   \boxed{y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)}
   $$

**二阶常系数非齐次方程：待定系数法**

$y''+py'+qy=f(x)$。先求齐次通解，再按 $f$ 的形状设特解的形状，代入比较系数定出待定系数。

1. $f(x)=P_m(x)e^{\lambda x}$（$P_m$ 为 $m$ 次多项式）：特解设为

   $$
   \boxed{y^*=x^kQ_m(x)e^{\lambda x}}
   $$

   其中 $Q_m$ 是与 $P_m$ 同次的待定多项式，

   $$
   k=\begin{cases}
   0, & \lambda\text{ 不是特征根}\\
   1, & \lambda\text{ 是特征方程的单根}\\
   2, & \lambda\text{ 是特征方程的重根}
   \end{cases}
   $$

1. $f(x)=e^{\alpha x}\bigl[P_l(x)\cos\beta x+P_n(x)\sin\beta x\bigr]$：特解设为

   $$
   \boxed{y^*=x^ke^{\alpha x}\bigl[R_m^{(1)}(x)\cos\beta x+R_m^{(2)}(x)\sin\beta x\bigr]}
   $$

   其中 $m=\max\{l,n\}$，$R_m^{(1)},R_m^{(2)}$ 为两个 $m$ 次待定多项式；若 $\alpha\pm i\beta$ 是特征根则 $k=1$，否则 $k=0$。

自由项为若干项之和时，用叠加原理分别求特解再相加。

## 二阶变系数方程与解法

**二阶变系数线性微分方程**

**标准形式**　考虑 $a(x)y''+b(x)y'+c(x)y=g(x)$。在 $a(x)$ 处处非零的区间上，两边同除以 $a(x)$，得到

$$
\boxed{y''+p(x)y'+q(x)y=f(x),}
$$

其中 $p=b/a$，$q=c/a$，$f=g/a$。若 $p,q$ 中至少有一个随 $x$ 变化，就称它为变系数方程。以下假设 $p,q,f$ 在所讨论的区间上连续。

**怎样选择解法**　先看对应的齐次方程。试取 $y=e^{rx}$ 后，要求常数 $r$ 对整个区间上的每个 $x$ 都满足 $r^2+p(x)r+q(x)=0$。当系数变化时，通常找不到这样的常数。若已知一条非零齐次解，可以用降阶法求第二条解。若方程具有欧拉方程的形式，可通过换元化成常系数方程。得到两条线性无关的齐次解后，就能用常数变易法求非齐次特解。

**已知一个齐次解时的降阶法**　设 $y_1$ 满足 $y_1''+py_1'+qy_1=0$。在 $y_1(x)\ne0$ 的区间内，令 $y=u(x)y_1(x)$。由乘积求导法则，

$$
y'=u'y_1+uy_1',\qquad
y''=u''y_1+2u'y_1'+uy_1''.
$$

代入齐次方程，含 $u$ 的项合并为 $u(y_1''+py_1'+qy_1)=0$，只剩

$$
y_1u''+(2y_1'+py_1)u'=0.
$$

令 $v=u'$，方程的阶数就从二阶降到一阶。两边除以 $y_1$，得到

$$
v'+\left(2\frac{y_1'}{y_1}+p\right)v=0.
$$

记 $P(x)$ 为 $p(x)$ 的一个原函数。由于 $2y_1'/y_1$ 的原函数为 $2\ln|y_1|$，可取 $v=e^{-P}/y_1^2$。再积分求出 $u$，得到第二条齐次解

$$
\boxed{y_2(x)=y_1(x)\int_{x_0}^x
\frac{e^{-P(s)}}{y_1(s)^2}\,\mathrm ds.}
$$

这里 $x_0$ 是区间内任意固定的一点。积分时若另加常数，乘回 $y_1$ 后只会多出 $y_1$ 的常数倍。由 $y_2=uy_1$ 可得朗斯基行列式 $W=y_1y_2'-y_1'y_2=y_1^2u'=e^{-P}\ne0$，所以这两条解线性无关。

**例**　考虑 $x>0$ 上的方程

$$
x^2y''-2xy'+2y=x^2.
$$

先令右端为零。可直接验证 $y_1=x$ 是齐次解。把方程除以 $x^2$，有 $p=-2/x$，故可取 $P=-2\ln x$。降阶公式中 $e^{-P}/y_1^2=x^2/x^2=1$，取原函数 $u=x$，就得到 $y_2=x^2$。于是齐次通解为 $C_1x+C_2x^2$。

**常数变易法**

**适用条件**　对 $y''+p(x)y'+q(x)y=f(x)$，若已知对应齐次方程的两条线性无关解 $y_1,y_2$，就可以用常数变易法求特解。常系数和变系数两种情形都适用。若原方程中 $y''$ 的系数为 $a(x)$，公式里的 $f(x)$ 应取原右端除以 $a(x)$ 后的结果。

**为什么可以附加一个条件**　齐次通解为 $C_1y_1+C_2y_2$。现在将两个常数换成函数 $u_1,u_2$，要求它们同时表示所求的解及其导数：

$$
\begin{aligned}
y&=u_1y_1+u_2y_2,\\
y'&=u_1y_1'+u_2y_2'.
\end{aligned}
$$

把 $y,y'$ 看作已知量时，这是一组关于 $u_1,u_2$ 的线性方程。系数行列式 $W=y_1y_2'-y_1'y_2$ 处处非零，因此任意一对 $y,y'$ 都能这样表示。对第一式求导，再与第二式比较，便得到 $u_1'y_1+u_2'y_2=0$。

**求两个待定函数**　对 $y'=u_1y_1'+u_2y_2'$ 求导，得到

$$
y''=u_1'y_1'+u_2'y_2'+u_1y_1''+u_2y_2''.
$$

代入非齐次方程，含 $u_1,u_2$ 的项分别因 $y_1,y_2$ 满足齐次方程而消失。结合刚才由求导得到的条件，有

$$
\begin{cases}
y_1u_1'+y_2u_2'=0,\\
y_1'u_1'+y_2'u_2'=f.
\end{cases}
$$

第一式乘 $y_2'$ 再减去第二式乘 $y_2$，可消去 $u_2'$。同理消去 $u_1'$，得到

$$
\boxed{u_1'=-\frac{y_2f}{W},\qquad u_2'=\frac{y_1f}{W}.}
$$

分别积分并代回 $y=u_1y_1+u_2y_2$。取同一个积分下限 $x_0$，就得到一条特解

$$
\boxed{\begin{aligned}
y_p(x)={}&-y_1(x)\int_{x_0}^{x}\frac{y_2(s)f(s)}{W(s)}\,\mathrm ds\\
&+y_2(x)\int_{x_0}^{x}\frac{y_1(s)f(s)}{W(s)}\,\mathrm ds.
\end{aligned}}
$$

若用不定积分，两个积分常数乘回 $y_1,y_2$ 后，恰好给出齐次通解。因此原方程的通解为 $y=C_1y_1+C_2y_2+y_p$。

**例**　求 $x^2y''-2xy'+2y=x^2$ 在 $x>0$ 上的通解。除以 $x^2$ 后，右端为 $f=1$。取齐次解 $y_1=x,\ y_2=x^2$，得 $W=x\cdot2x-1\cdot x^2=x^2$，于是

$$
u_1'=-1,\qquad u_2'=\frac1x.
$$

取 $u_1=-x,\ u_2=\ln x$，得到特解 $-x^2+x^2\ln x$。其中 $-x^2$ 已是齐次解，可以并入 $C_2x^2$。故通解为

$$
\boxed{y=C_1x+C_2x^2+x^2\ln x.}
$$

**欧拉方程**

**定义**　形如 $x^2y''+pxy'+qy=g(x)$ 的方程称为二阶欧拉方程，其中 $p,q$ 是常数。二阶导数乘 $x^2$，一阶导数乘 $x$。这种搭配使对数换元可以消去导数前随 $x$ 变化的系数。由于 $x=0$ 处最高阶导数的系数为零，下面分别在 $x>0$ 和 $x<0$ 上讨论。

**对数换元**　先取 $x>0$，令 $t=\ln x$，记 $Y(t)=y(e^t)$。用 $Y',Y''$ 表示对 $t$ 求导，用 $y',y''$ 表示对 $x$ 求导。由 $\mathrm dx/\mathrm dt=x$ 和链式法则，

$$
\begin{aligned}
Y'&=xy',\\
Y''&=\frac{\mathrm d}{\mathrm dt}(xy')
=x\frac{\mathrm d}{\mathrm dx}(xy')
=xy'+x^2y''.
\end{aligned}
$$

因此 $xy'=Y'$，$x^2y''=Y''-Y'$。代入原方程，得到常系数方程

$$
\boxed{Y''+(p-1)Y'+qY=g(e^t).}
$$

若 $x<0$，令 $t=\ln|x|$，此时 $x=-e^t$，仍有 $\mathrm dx/\mathrm dt=x$，所以左端的变换相同，右端改为 $g(-e^t)$。

**齐次通解**　变换后齐次方程的特征方程为

$$
\boxed{r^2+(p-1)r+q=0.}
$$

由 $t=\ln|x|$ 可得 $e^{rt}=|x|^r$。将常系数方程的三类解分别换回原变量，就得到欧拉方程的齐次通解。

- 两个不同实根 $r_1,r_2$ 对应 $y_h=C_1|x|^{r_1}+C_2|x|^{r_2}$。
- 二重实根 $r$ 对应 $y_h=|x|^r(C_1+C_2\ln|x|)$。其中对数因子来自变换后的第二条解 $te^{rt}$。
- 共轭复根 $\alpha\pm i\beta$（$\beta\ne0$）对应
  $$
  y_h=|x|^\alpha\bigl[C_1\cos(\beta\ln|x|)+C_2\sin(\beta\ln|x|)\bigr].
  $$

正、负两个区间上的积分常数可以分别选取。

**非齐次方程**　先在变量 $t$ 下用待定系数法或常数变易法求出特解 $Y_p$，再把 $Y_p(\ln|x|)$ 加到齐次通解上。

**例**　对 $x^2y''-2xy'+2y=x^2$，取 $x>0$，令 $t=\ln x$，得到

$$
Y''-3Y'+2Y=e^{2t}.
$$

特征方程为 $(r-1)(r-2)=0$，故 $Y_h=C_1e^t+C_2e^{2t}$。右端 $e^{2t}$ 已是齐次解，直接试取 $Ae^{2t}$ 会使左端恒为零。由于 $2$ 是单根，改取 $Y_p=Ate^{2t}$。求导得

$$
Y_p'=A(1+2t)e^{2t},\qquad
Y_p''=A(4+4t)e^{2t}.
$$

代入后左端为 $Ae^{2t}$，所以 $A=1$。将 $Y=C_1e^t+C_2e^{2t}+te^{2t}$ 中的 $t$ 换回 $\ln x$，得到

$$
\boxed{y=C_1x+C_2x^2+x^2\ln x.}
$$

两种方法得到相同的通解。常数变易法里的 $\ln x$ 来自对 $1/x$ 积分，欧拉换元法里的 $\ln x$ 来自将 $te^{2t}$ 换回原变量。


## 相关知识

- [一元微分学](./differential-calculus.md)
- [不定积分](./indefinite-integral.md)
- [定积分](./integral-calculus.md)
- [向量空间](../linear-algebra/vector-spaces.md)
