---
title: 常微分方程Ⅲ
cssclasses:
  - columbina-note
modified: 2026-12-18
tags:
  - 数学/微积分
---

## 微分算子及其运算性质

[常微分方程Ⅰ](./ordinary-differential-equations.md) 中的特征方程法把求导问题转化为多项式求根问题。要理解这种转化为什么成立，先把求导本身看作一种运算。

**算子的定义与相等**　把一个函数映射为另一个函数的映射称为算子。若算子 $T$ 将 $f$ 映射为 $g$，记作 $T[f]=g$，也简写为 $Tf=g$。允许作为输入的全部函数组成算子的定义域。

两个算子在同一函数空间上相等，是指对其中每一个函数 $f$ 都有 $Af=Bf$。下文比较和复合算子时，均限定在相关运算都有定义的函数范围内。

**微分算子**　记对自变量 $x$ 求导的算子为 $D$。连续求导 $k$ 次就是把 $D$ 作用 $k$ 次，即

$$
\boxed{D=\frac{\mathrm d}{\mathrm dx},\qquad
D^kf=\frac{\mathrm d^kf}{\mathrm dx^k}=f^{(k)}}.
$$

$D$ 要求函数可导，$D^k$ 要求函数具有 $k$ 阶导数。规定 $D^0=I$，其中 $I$ 称为恒等算子，满足 $If=f$。

**算子的运算**　设 $A,B$ 为算子，$c$ 为常数。算子的加法、数乘和乘法分别定义为

$$
\begin{aligned}
(A+B)f&=Af+Bf,\\
(cA)f&=c(Af),\\
(AB)f&=A(Bf).
\end{aligned}
$$

乘法表示复合，作用顺序从右向左，先施加 $B$，再对结果施加 $A$。由于 $D^jD^kf=D^j(f^{(k)})=f^{(j+k)}$，故

$$
\boxed{D^jD^k=D^{j+k}}.
$$

**线性算子**　若对任意允许的函数 $f,g$ 及常数 $\alpha,\beta$，都有

$$
\boxed{T(\alpha f+\beta g)=\alpha Tf+\beta Tg},
$$

则称 $T$ 为线性算子。由导数的线性运算法则，

$$
D(\alpha f+\beta g)=(\alpha f+\beta g)'
=\alpha f'+\beta g'.
$$

因此 $D$ 是线性算子。反复应用这一等式可知，$D^k$ 以及各阶微分算子的常系数线性组合也都是线性算子。

**线性算子的运算律**　对线性算子 $A,B,C$，加法满足交换律和结合律，乘法满足结合律及对加法的分配律。

$$
\begin{aligned}
A+B&=B+A,\\
(A+B)+C&=A+(B+C),\\
(AB)C&=A(BC),\\
A(B+C)&=AB+AC,\\
(A+B)C&=AC+BC.
\end{aligned}
$$

其中 $A(B+C)f=A(Bf+Cf)=A(Bf)+A(Cf)$ 用到了 $A$ 的线性性。线性本身不能保证 $AB=BA$。

**常系数微分算子的交换律**　设

$$
A(D)=\sum_{j=0}^{p}a_jD^j,\qquad
B(D)=\sum_{k=0}^{q}b_kD^k.
$$

由于各系数都是常数，可以提出微分号，又有 $D^jD^k=D^kD^j$，故

$$
\begin{aligned}
A(D)B(D)
&=\sum_{j=0}^{p}\sum_{k=0}^{q}a_jb_kD^{j+k}\\
&=\sum_{k=0}^{q}\sum_{j=0}^{p}b_ka_jD^{k+j}\\
&=B(D)A(D).
\end{aligned}
$$

**微分算子与变系数的关系**　设 $a(x)$ 可导，记乘法算子 $M_a$ 的作用为 $M_af=a(x)f(x)$。由乘积求导法则，

$$
\begin{aligned}
D(M_af)&=a(x)f'(x)+a'(x)f(x)\\
&=M_aDf+M_{a'}f.
\end{aligned}
$$

因此 $DM_a=M_aD+M_{a'}$。当 $a(x)=x$ 时，将乘以 $x$ 的算子简记为 $x$，得到

$$
\boxed{Dx=xD+I}.
$$

等式左端作用于 $f$ 得到 $(xf)'$，右端得到 $xf'+f$。在一个区间上，只有 $a'(x)$ 恒为零时，$D$ 与 $M_a$ 才对所有可导函数都能交换。

## 微分算子与特征多项式

**算子多项式**　设 $P(\lambda)=\sum_{k=0}^{n}a_k\lambda^k$，其中各系数为常数，$a_n\ne0$。将变量 $\lambda$ 换成微分算子 $D$，得到

$$
\boxed{P(D)=a_nD^n+\cdots+a_1D+a_0I}.
$$

通常省略常数项中的 $I$。$P(a)$ 是把数 $a$ 代入多项式得到的数，$P(D)$ 是算子，$P(D)y$ 则是该算子作用于 $y$ 后得到的函数。

**微分方程的算子表示**　由于

$$
P(D)y=a_ny^{(n)}+\cdots+a_1y'+a_0y,
$$

$n$ 阶常系数线性微分方程可写成 $\boxed{P(D)y=f(x)}$。令右端恒为零，便得到对应的齐次方程 $P(D)y=0$。下文在给定区间内讨论，假设 $f$ 连续。

**算子多项式的因式分解**　常系数微分算子满足交换律和分配律，故普通多项式的乘法和因式分解同样适用。例如

$$
\begin{aligned}
(D-a)(D-b)&=D^2-bD-aD+ab\\
&=D^2-(a+b)D+ab.
\end{aligned}
$$

于是 $y''-(a+b)y'+aby=f(x)$ 可以写为 $(D-a)(D-b)y=f(x)$。一般地，在复数范围内，若

$$
P(\lambda)=a_n\prod_{j=1}^{s}(\lambda-\lambda_j)^{m_j},
$$

其中 $\lambda_j$ 互不相同，$m_j$ 为对应根的重数，$\sum_{j=1}^{s}m_j=n$，则

$$
\boxed{P(D)=a_n\prod_{j=1}^{s}(D-\lambda_j)^{m_j}}.
$$

**特征方程的来源**　指数函数每求导一次便乘以常数 $\lambda$，故 $D^ke^{\lambda x}=\lambda^ke^{\lambda x}$。逐项作用得

$$
\begin{aligned}
P(D)e^{\lambda x}
&=\sum_{k=0}^{n}a_k\lambda^ke^{\lambda x}\\
&=P(\lambda)e^{\lambda x}.
\end{aligned}
$$

由于 $e^{\lambda x}\ne0$，它是齐次方程的解当且仅当 $\boxed{P(\lambda)=0}$。这就是特征方程，$P(\lambda)$ 称为特征多项式。

## 逆微分算子

**逆算子的含义**　给定 $f$，从 $P(D)y=f$ 求出一个特解的过程记为

$$
\boxed{y_p=\frac1{P(D)}f(x)}.
$$

称 $\frac1{P(D)}$ 为逆微分算子。判断这一记号所给的结果是否成立，只需把所得函数代回原方程。

**非唯一性与选取约定**　若 $y_{p1},y_{p2}$ 都满足原方程，由线性性，

$$
P(D)(y_{p1}-y_{p2})=f-f=0.
$$

反过来，给一个特解加上任意齐次解，仍得到特解。因此求解的结果一般不唯一，通解为 $y=y_h+y_p$，其中 $y_h$ 为齐次通解。

若固定 $x_0$，并规定

$$
y(x_0)=y'(x_0)=\cdots=y^{(n-1)}(x_0)=0,
$$

则由[常微分方程Ⅱ](./ordinary-differential-equations-2.md#线性微分方程组)中的存在唯一性定理，原方程有唯一满足这些条件的解。这里把 $y,y',\ldots,y^{(n-1)}$ 依次作为一阶系统的状态分量，以上条件就是初状态向量为零。

使用固定积分下限时，各逆算子统一选取这一时刻的零初始条件。直接求特解时，等式表示一种可行的选取，所得特解未必满足零初始条件。例如 $e^x$ 和 $\int_0^x e^t\,\mathrm dt=e^x-1$ 都满足 $Dy=e^x$，两者相差一个常数。

**逆算子的线性性**　若 $P(D)y_1=f_1$，$P(D)y_2=f_2$，则

$$
P(D)(\alpha y_1+\beta y_2)=\alpha f_1+\beta f_2.
$$

所以可以选取

$$
\begin{aligned}
\frac1{P(D)}(\alpha f_1+\beta f_2)
={}&\alpha\frac1{P(D)}f_1\\
&+\beta\frac1{P(D)}f_2.
\end{aligned}
$$

若 $y_1,y_2$ 均满足同一时刻的零初始条件，它们的线性组合也满足这些条件。由唯一性，此时逆算子是确定的线性算子。

**基本逆算子**　由 $Dy=f$ 得 $y=\int f(x)\,\mathrm dx+C$。选取一个原函数即可得到特解。固定积分下限 $x_0$ 时，

$$
\boxed{\frac1D f(x)=\int_{x_0}^{x}f(t)\,\mathrm dt}.
$$

由微积分基本定理，

$$
\begin{aligned}
D\left[\frac1D f(x)\right]&=f(x),\\
\frac1D[Df(x)]&=\int_{x_0}^xf'(t)\,\mathrm dt\\
&=f(x)-f(x_0).
\end{aligned}
$$

第二式中假设 $f'$ 连续。求导会消去常数项，随后积分不能恢复原来的常数。因此 $D\frac1D=I$，而 $\frac1D D$ 一般不等于 $I$，不能任意约分。

**高阶逆算子**　求解 $D^ky=f$ 时可以连续积分 $k$ 次。当每次积分均取相同下限 $x_0$ 时，重复积分可写成一次积分，这就是柯西重复积分公式。

$$
\boxed{\frac1{D^k}f(x)=\frac1{(k-1)!}
\int_{x_0}^{x}(x-t)^{k-1}f(t)\,\mathrm dt}.
$$

记右端为 $F_k(x)$。当 $k=1$ 时，$F_1(x)=\int_{x_0}^xf(t)\,\mathrm dt$，故 $F_1'=f$。

当 $k\ge2$ 时，$x$ 同时出现在积分上限和被积函数中。上限变化产生的项含有因子 $(x-x)^{k-1}$，因而为零。对被积函数求导时把 $t$ 视为常数，得到

$$
\begin{aligned}
F_k'(x)
&=\frac{k-1}{(k-1)!}\int_{x_0}^x(x-t)^{k-2}f(t)\,\mathrm dt\\
&=\frac1{(k-2)!}\int_{x_0}^x(x-t)^{k-2}f(t)\,\mathrm dt\\
&=F_{k-1}(x).
\end{aligned}
$$

由于 $F_k(x_0)=0$，故 $F_k(x)=\int_{x_0}^x F_{k-1}(s)\,\mathrm ds$。从 $F_1$ 逐次积分，恰好得到 $F_k$，且 $F_k^{(k)}=f$。

**一阶线性因子的逆算子**　将 $(D-a)y=f(x)$ 写成 $y'-ay=f(x)$。两边同乘积分因子 $e^{-ax}$，得

$$
(e^{-ax}y)'=e^{-ax}y'-ae^{-ax}y=e^{-ax}f(x).
$$

两边积分并选取一个特解，得

$$
\boxed{\frac1{D-a}f(x)=e^{ax}\int e^{-ax}f(x)\,\mathrm dx}.
$$

当 $a=0$ 时即为基本积分公式。取固定下限 $x_0$，把外面的指数因子移入积分号，可写为

$$
\frac1{D-a}f(x)=\int_{x_0}^x e^{a(x-t)}f(t)\,\mathrm dt.
$$

**逆算子的复合**　若 $P(D)=A(D)B(D)$，令 $u=B(D)y$，则原方程化为

$$
\begin{cases}
A(D)u=f(x),\\
B(D)y=u.
\end{cases}
$$

先求 $u_p=\frac1{A(D)}f$，再解第二式，得到

$$
\boxed{y_p=\frac1{B(D)}\left[\frac1{A(D)}f\right]}.
$$

由于 $A(D)B(D)=B(D)A(D)$，也可以从 $B(D)A(D)y=f$ 出发，交换两个低阶方程的求解顺序。两种顺序都给出原方程的特解，若积分常数选取不同，结果可能相差一个齐次解。

## 指数移位定理

**一阶移位公式**　以下常数 $a$ 可以是实数或复数。对复值函数 $v=u+iw$，其中 $u,w$ 为实值函数，规定 $v'=u'+iw'$。按实部和虚部分别计算，乘积求导法则仍然成立。由 $e^{(c+ib)x}=e^{cx}(\cos bx+i\sin bx)$ 求导也可验证 $(e^{ax})'=ae^{ax}$。

由乘积求导法则，

$$
\begin{aligned}
D[e^{ax}v]&=ae^{ax}v+e^{ax}v'\\
&=e^{ax}(D+a)v.
\end{aligned}
$$

将指数因子 $e^{ax}$ 提到微分算子左侧时，$D$ 相应变为 $D+a$，称为指数移位。

**高阶移位公式**　再次求导得 $D^2[e^{ax}v]=D[e^{ax}(D+a)v]=e^{ax}(D+a)^2v$。假设公式对 $k$ 阶成立，则

$$
\begin{aligned}
D^{k+1}[e^{ax}v]
&=D[e^{ax}(D+a)^kv]\\
&=e^{ax}(D+a)^{k+1}v.
\end{aligned}
$$

由数学归纳法，并注意零阶时两边都是 $e^{ax}v$，对任意非负整数 $k$ 有

$$
\boxed{D^k[e^{ax}v]=e^{ax}(D+a)^kv}.
$$

**指数移位定理**　将高阶移位公式逐项代入算子多项式，得

$$
\begin{aligned}
P(D)[e^{ax}v]
&=\sum_{k=0}^n a_kD^k[e^{ax}v]\\
&=e^{ax}\sum_{k=0}^n a_k(D+a)^kv.
\end{aligned}
$$

因此

$$
\boxed{P(D)[e^{ax}v]=e^{ax}P(D+a)v}.
$$

$P(D+a)$ 表示将 $P(D)$ 中每一个 $D$ 都换成 $D+a$ 后得到的算子。

**重根对应的齐次解**　设 $\lambda$ 为 $m$ 重特征根，则 $P(D)=Q(D)(D-\lambda)^m$，且 $Q(\lambda)\ne0$。移位后 $D-\lambda$ 变为 $D$，故

$$
\begin{aligned}
(D-\lambda)[e^{\lambda x}v]&=e^{\lambda x}v',\\
(D-\lambda)^2[e^{\lambda x}v]&=e^{\lambda x}v'',\\
(D-\lambda)^m[e^{\lambda x}v]&=e^{\lambda x}v^{(m)}.
\end{aligned}
$$

只要 $v^{(m)}=0$，再作用 $Q(D)$ 仍得零。连续积分 $m$ 次得到 $v=C_0+C_1x+\cdots+C_{m-1}x^{m-1}$，于是得到 $m$ 个解

$$
\boxed{e^{\lambda x},xe^{\lambda x},\ldots,x^{m-1}e^{\lambda x}}.
$$

若这些解的线性组合恒为零，约去 $e^{\lambda x}$ 后得到恒为零的多项式，故所有系数均为零。这说明它们线性无关。

**不同特征根对应解的线性无关性**　设不同特征根为 $\lambda_1,\ldots,\lambda_s$，重数分别为 $m_1,\ldots,m_s$。将同一个根对应的项合并，全部解的一个线性组合恒为零可写为

$$
\sum_{j=1}^s e^{\lambda_jx}p_j(x)=0,
$$

其中 $p_j$ 为次数低于 $m_j$ 的多项式或零多项式。任取 $i$，构造只含其他根对应因子的算子

$$
L_i(D)=\prod_{j\ne i}(D-\lambda_j)^{m_j}.
$$

将它作用于等式两边。对 $j\ne i$，常系数算子可以交换，因而可先作用相应的因子，得到

$$
(D-\lambda_j)^{m_j}[e^{\lambda_jx}p_j]
=e^{\lambda_jx}D^{m_j}p_j=0.
$$

只剩第 $i$ 项。移位并约去非零指数因子，得

$$
\begin{aligned}
0&=L_i(D)[e^{\lambda_i x}p_i]\\
&=e^{\lambda_i x}L_i(D+\lambda_i)p_i,\\
L_i(D+\lambda_i)p_i&=0.
\end{aligned}
$$

移位后算子的常数项为 $L_i(\lambda_i)=\prod_{j\ne i}(\lambda_i-\lambda_j)^{m_j}\ne0$。若 $p_i$ 的最高次项为 $cx^r$，则常数项产生 $cL_i(\lambda_i)x^r$，其余各项都含有求导运算，次数降低，无法抵消这一项。故 $p_i$ 只能恒为零。

由于 $i$ 任意，所有 $p_j$ 都恒为零，因而全部解线性无关。

**常系数齐次方程的通解**　各根的重数之和为 $n$，因此已得到 $n$ 个线性无关的解。把 $n$ 阶方程化为一阶系统后，每个解由 $n$ 个初始分量唯一确定。由[齐次线性微分方程组的解空间](./ordinary-differential-equations-2.md#齐次线性微分方程组的解空间)可知，解空间的维数为 $n$。在复数范围内同理，实系数方程可将复初值的实部和虚部分别求解。因此这些解构成一组基，齐次通解为

$$
\boxed{y_h=\sum_{j=1}^{s}e^{\lambda_jx}
\sum_{k=0}^{m_j-1}C_{jk}x^k}.
$$

实系数方程的非实特征根成共轭对出现。对一对 $m$ 重根 $a\pm ib$，将相应的两个解相加后除以 $2$、相减后除以 $2i$，由欧拉公式得到

$$
x^ke^{ax}\cos bx,\qquad x^ke^{ax}\sin bx,
\quad 0\le k<m.
$$

反过来也能用这两个实值解恢复原来的一对复值解，故替换后仍保留全部独立解。

**逆算子的移位公式**　考虑 $P(D)y=e^{ax}f(x)$。令 $y=e^{ax}v$，由移位定理得 $e^{ax}P(D+a)v=e^{ax}f(x)$。约去指数因子，先解 $P(D+a)v=f(x)$，再乘回 $e^{ax}$，得到

$$
\boxed{\frac1{P(D)}[e^{ax}f(x)]
=e^{ax}\frac1{P(D+a)}f(x)}.
$$

## 指数函数型非齐次项

对 $P(D)y=e^{ax}$，移位后只需解 $P(D+a)v=1$。移位算子的常数项为 $P(a)$，它决定了能否取常数作为 $v$。

**非共振情形**　当 $P(a)\ne0$ 时，由 $P(D)e^{ax}=P(a)e^{ax}$ 和线性性，

$$
P(D)\left[\frac{e^{ax}}{P(a)}\right]
=\frac{P(D)e^{ax}}{P(a)}=e^{ax}.
$$

故 $\boxed{y_p=e^{ax}/P(a)}$。

**共振情形**　当 $P(a)=0$ 时，$e^{ax}$ 本身是齐次解，对任意常数 $C$ 都有 $P(D)[Ce^{ax}]=0$，无法得到右端的 $e^{ax}$。这种情形称为共振。对含多项式或三角函数的乘积，判断共振也要考察相应的指数参数是否为特征根，整个乘积未必是齐次解。

**单根情形**　若 $P(a)=0$ 且 $P'(a)\ne0$，写成 $P(\lambda)=(\lambda-a)Q(\lambda)$。由于 $(D-a)[xe^{ax}]=e^{ax}Dx=e^{ax}$，

$$
\begin{aligned}
P(D)[xe^{ax}]
&=Q(D)(D-a)[xe^{ax}]\\
&=Q(D)e^{ax}=Q(a)e^{ax}.
\end{aligned}
$$

对普通多项式关于 $\lambda$ 求导，得 $P'(\lambda)=Q(\lambda)+(\lambda-a)Q'(\lambda)$。令 $\lambda=a$，得到 $P'(a)=Q(a)$，故

$$
\boxed{y_p=\frac{xe^{ax}}{P'(a)}}.
$$

**重根情形**　若 $P(\lambda)=(\lambda-a)^mQ(\lambda)$，$Q(a)\ne0$，则 $(D-a)^m[e^{ax}v]=e^{ax}D^mv$。当 $v$ 为次数低于 $m$ 的多项式时，结果为零。要得到非零常数乘以 $e^{ax}$，可取 $v=x^m$。由 $D^mx^m=m!$，

$$
\begin{aligned}
P(D)[x^me^{ax}]
&=Q(D)(D-a)^m[x^me^{ax}]\\
&=m!Q(D)e^{ax}=m!Q(a)e^{ax}.
\end{aligned}
$$

为求 $m!Q(a)$，对 $P(\lambda)$ 应用高阶导数的莱布尼茨公式，

$$
P^{(m)}(\lambda)=\sum_{j=0}^m\binom mj
\left[\frac{\mathrm d^j}{\mathrm d\lambda^j}(\lambda-a)^m\right]
Q^{(m-j)}(\lambda).
$$

其中

$$
\frac{\mathrm d^j}{\mathrm d\lambda^j}(\lambda-a)^m
=\frac{m!}{(m-j)!}(\lambda-a)^{m-j}.
$$

令 $\lambda=a$ 后，$j<m$ 的项全部为零，$j=m$ 时括号内为 $m!$，故 $P^{(m)}(a)=m!Q(a)\ne0$。代回得

$$
P(D)[x^me^{ax}]=P^{(m)}(a)e^{ax}.
$$

**统一公式**　规定 $P^{(0)}=P$，取 $m$ 为从零阶开始第一个使 $P^{(m)}(a)\ne0$ 的阶数。若 $a$ 不是根，则 $m=0$；若是根，则 $m$ 为其重数。由上面的推导，

$$
\boxed{m=\min\{k\ge0\mid P^{(k)}(a)\ne0\},\qquad
y_p=\frac{x^me^{ax}}{P^{(m)}(a)}}.
$$

| 情形 | 判定条件 | 特解 |
|---|---|---|
| 非特征根 | $P(a)\ne0$ | $e^{ax}/P(a)$ |
| 单根 | $P(a)=0,\ P'(a)\ne0$ | $xe^{ax}/P'(a)$ |
| 二重根 | $P(a)=P'(a)=0,\ P''(a)\ne0$ | $x^2e^{ax}/P''(a)$ |
| $m$ 重根 | $P(a)=\cdots=P^{(m-1)}(a)=0,\ P^{(m)}(a)\ne0$ | $x^me^{ax}/P^{(m)}(a)$ |

例如，$y''-4y'+4y=e^{2x}$ 写成 $(D^2-4D+4)y=e^{2x}$。由于 $P(\lambda)=(\lambda-2)^2$，有 $P(2)=P'(2)=0$，$P''(2)=2$，故 $\boxed{y_p=\tfrac12x^2e^{2x}}$。

## 多项式型非齐次项

**多项式的微分性质**　考虑 $P(D)y=Q_r(x)$，其中 $Q_r$ 为 $r$ 次多项式。每求导一次，非恒定多项式的次数降低一次。$D^rQ_r$ 为常数，故 $\boxed{D^kQ_r=0\ (k>r)}$。

**逆算子的有限展开**　先考虑 $(I-D)y=Q_r(x)$。将有限等比求和恒等式 $(1-t)\sum_{j=0}^rt^j=1-t^{r+1}$ 中的 $t$ 换为 $D$，得到

$$
(I-D)(I+D+\cdots+D^r)=I-D^{r+1}.
$$

右端作用于 $Q_r$ 后得到 $Q_r$ 本身，故

$$
\boxed{\begin{aligned}
\frac1{1-D}Q_r
&=(I+D+\cdots+D^r)Q_r\\
&=Q_r+Q_r'+\cdots+Q_r^{(r)}.
\end{aligned}}
$$

这个截断依赖于 $D^{r+1}Q_r=0$，不涉及无穷级数的收敛性。一般函数的高阶导数未必为零，不能直接这样截断。

**常数项非零的情形**　若 $a_0=P(0)\ne0$，提出常数项，写成

$$
P(D)=a_0[I+U(D)],\qquad
U(D)=\sum_{k=1}^n\frac{a_k}{a_0}D^k.
$$

$U(D)$ 的每一项至少含一次微分，每作用一次，多项式的次数至少降低一次，或直接得到零。因此 $U^{r+1}Q_r=0$。由

$$
(I+U)\sum_{j=0}^r(-U)^j=I-(-U)^{r+1}
$$

可知左端作用于 $Q_r$ 后等于 $Q_r$，故

$$
\boxed{\frac1{P(D)}Q_r=\frac1{a_0}
\sum_{j=0}^r[-U(D)]^jQ_r}.
$$

实际展开时，所有含 $D^{r+1}$ 及更高次幂的项都可以提前舍去。

例如，求 $y''+3y'+2y=x^2$ 的一个特解。写成 $P(D)=2(I+U)$，其中 $U=\tfrac32D+\tfrac12D^2$。只需计算 $\tfrac12(I-U+U^2)x^2$。由于

$$
U^2=\frac94D^2+\frac32D^3+\frac14D^4,
$$

且 $D^3x^2=D^4x^2=0$，故

$$
\begin{aligned}
y_p&=\frac12\left(I-\frac32D-\frac12D^2+\frac94D^2\right)x^2\\
&=\frac12\left(x^2-3x+\frac72\right)\\
&=\boxed{\frac12x^2-\frac32x+\frac74}.
\end{aligned}
$$

**常数项为零的情形**　若零是 $m$ 重特征根，则 $P(D)=D^mR(D)$，其中 $R(0)\ne0$。交换算子的次序，令 $u=D^my$，原方程变为 $R(D)u=Q_r$。先用有限展开求 $u_p$，再连续积分 $m$ 次，得到

$$
\boxed{y_p=\frac1{D^m}\left[\frac1{R(D)}Q_r\right]}.
$$

取每次积分所得多项式的常数项为零，等价于从零开始积分。由柯西重复积分公式，

$$
y_p=\frac1{(m-1)!}\int_0^x(x-t)^{m-1}u_p(t)\,\mathrm dt.
$$

**特解次数与零特征根的关系**　设 $Q_r$ 的最高次项为 $b_rx^r$。有限展开中只有常数项 $1/R(0)$ 不降低次数，故 $u_p$ 的最高次项为 $b_rx^r/R(0)$。连续积分 $m$ 次后，最高次项变为

$$
\frac{b_r}{R(0)}\frac{r!}{(r+m)!}x^{r+m}.
$$

每一项的次数都提高了 $m$，故可选取

$$
\boxed{y_p=x^m(A_rx^r+\cdots+A_1x+A_0)}.
$$

例如，$y''-2y'=x$ 写成 $(D-2)Dy=x$。零为单根，令 $u=Dy$。由于 $D-2=-2(I-\tfrac12D)$ 且 $D^2x=0$，

$$
\begin{aligned}
u_p&=-\tfrac12(I+\tfrac12D)x=-\tfrac x2-\tfrac14,\\
y_p&=\int_0^xu_p(t)\,\mathrm dt
=\boxed{-\tfrac{x^2}4-\tfrac x4}.
\end{aligned}
$$

## 三角函数型非齐次项

以下设 $P(D)$ 为实常系数微分算子，$b>0$。先考虑右端为 $\cos bx$ 或 $\sin bx$ 的方程。

**三角函数的微分性质**　由 $D\sin bx=b\cos bx$、$D\cos bx=-b\sin bx$，再次求导得

$$
D^2\sin bx=-b^2\sin bx,\qquad
D^2\cos bx=-b^2\cos bx.
$$

反复使用这一关系，对任意非负整数 $k$ 有

$$
\boxed{\begin{aligned}
D^{2k}\sin bx&=(-b^2)^k\sin bx,\\
D^{2k}\cos bx&=(-b^2)^k\cos bx.
\end{aligned}}
$$

当算子作用于 $A\cos bx+B\sin bx$ 时，可以把 $D^2$ 换为 $-b^2$。若系数随 $x$ 变化，求导还会产生额外的项。例如

$$
D^2(x\sin bx)=2b\cos bx-b^2x\sin bx.
$$

**仅含偶次微分算子的情形**　若 $P(D)=F(D^2)$，其中 $F(t)=\sum_{2k\le n}a_{2k}t^k$（从 $k=0$ 起），则

$$
\begin{aligned}
F(D^2)\cos bx
&=\sum_{2k\le n}a_{2k}D^{2k}\cos bx\\
&=\sum_{2k\le n}a_{2k}(-b^2)^k\cos bx\\
&=F(-b^2)\cos bx.
\end{aligned}
$$

对正弦函数同理。当 $F(-b^2)\ne0$ 时，

$$
\boxed{\begin{aligned}
\frac1{F(D^2)}\cos bx&=\frac{\cos bx}{F(-b^2)},\\
\frac1{F(D^2)}\sin bx&=\frac{\sin bx}{F(-b^2)}.
\end{aligned}}
$$

例如，$y''+4y=\sin 3x$ 中 $D^2\sin 3x=-9\sin 3x$，故

$$
y_p=\frac1{D^2+4}\sin 3x=\frac{\sin 3x}{-9+4}
=\boxed{-\tfrac15\sin 3x}.
$$

**含奇次微分算子的情形**　把偶次项与奇次项分开，写成 $P(D)=F(D^2)+DG(D^2)$，其中 $F(t)=a_0+a_2t+\cdots$，$G(t)=a_1+a_3t+\cdots$。将 $D$ 换为 $-D$，只有奇次项改变符号。由交换律和平方差公式，

$$
\begin{aligned}
P(D)P(-D)
&=[F(D^2)+DG(D^2)]\\
&\quad\cdot[F(D^2)-DG(D^2)]\\
&=F(D^2)^2-D^2G(D^2)^2.
\end{aligned}
$$

通过相乘消去奇次幂的做法称为算子有理化。记 $A=F(-b^2)$，$B=G(-b^2)$，则

$$
P(D)P(-D)\cos bx=(A^2+b^2B^2)\cos bx.
$$

对 $\sin bx$ 同样成立。当 $A^2+b^2B^2\ne0$ 时，将 $P(-D)$ 作用于右端，再除以这一常数便得到特解。由

$$
\begin{aligned}
P(-D)\cos bx&=A\cos bx-BD\cos bx\\
&=A\cos bx+bB\sin bx,\\
P(-D)\sin bx&=A\sin bx-bB\cos bx,
\end{aligned}
$$

得到

$$
\boxed{\begin{aligned}
\frac1{P(D)}\cos bx&=\frac{A\cos bx+bB\sin bx}{A^2+b^2B^2},\\
\frac1{P(D)}\sin bx&=\frac{A\sin bx-bB\cos bx}{A^2+b^2B^2}.
\end{aligned}}
$$

**复指数法**　考虑 $P(D)z=e^{ibx}$。写 $z=u+iv$，实部为 $u=\operatorname{Re}z$，虚部为 $v=\operatorname{Im}z$。由于算子系数为实数，

$$
P(D)u+iP(D)v=\cos bx+i\sin bx.
$$

比较实部与虚部，得到 $P(D)u=\cos bx$、$P(D)v=\sin bx$。因此只需求出一个复值特解 $z_p$。若 $P(ib)\ne0$，则

$$
\boxed{\begin{aligned}
\frac1{P(D)}\cos bx&=\operatorname{Re}\frac{e^{ibx}}{P(ib)},\\
\frac1{P(D)}\sin bx&=\operatorname{Im}\frac{e^{ibx}}{P(ib)}.
\end{aligned}}
$$

用前面的 $A,B$ 表示，$P(ib)=A+ibB$，$|P(ib)|^2=A^2+b^2B^2$。分子、分母同乘 $A-ibB$，再分离实部与虚部，便得到算子有理化的两个公式。

**共振情形**　若 $P(ib)=0$，则 $P(-ib)=\overline{P(ib)}=0$。由 $P(D)e^{ibx}=0$ 分别取实部和虚部，知 $\cos bx$、$\sin bx$ 都是齐次解。设 $ib$ 是 $m$ 重根，由指数函数型非齐次项的重根公式，

$$
z_p=\frac{x^me^{ibx}}{P^{(m)}(ib)}.
$$

因此

$$
\boxed{\begin{aligned}
\frac1{P(D)}\cos bx&=\operatorname{Re}\left(\frac{x^me^{ibx}}{P^{(m)}(ib)}\right),\\
\frac1{P(D)}\sin bx&=\operatorname{Im}\left(\frac{x^me^{ibx}}{P^{(m)}(ib)}\right).
\end{aligned}}
$$

非共振时取 $m=0$ 即可。例如，求 $y''+4y=\cos 2x$ 的特解。由 $P(\lambda)=\lambda^2+4$ 得 $P(2i)=0$、$P'(2i)=4i\ne0$。对应的复值方程为 $z''+4z=e^{2ix}$，故

$$
\begin{aligned}
z_p&=\frac{xe^{2ix}}{4i}
=-\frac{ix}4(\cos 2x+i\sin 2x)\\
&=\frac x4\sin 2x-i\frac x4\cos 2x.
\end{aligned}
$$

取实部得到 $\boxed{y_p=\tfrac x4\sin 2x}$。

## 乘积型非齐次项

**指数函数与多项式的乘积**　考虑 $P(D)y=e^{ax}Q_r(x)$。令 $y=e^{ax}v$，移位并约去 $e^{ax}$，得 $P(D+a)v=Q_r$，故

$$
\boxed{y_p=e^{ax}\frac1{P(D+a)}Q_r(x)}.
$$

在 $P(D+a)$ 中令 $D=0$，得到常数项 $P(a)$。若 $P(a)\ne0$，直接对多项式使用有限展开。若 $a$ 是 $m$ 重根，写成 $P(\lambda)=(\lambda-a)^mR(\lambda)$，其中 $R(a)\ne0$，则

$$
P(D+a)=(D+a-a)^mR(D+a)=D^mR(D+a).
$$

因此

$$
\boxed{y_p=e^{ax}\frac1{D^m}
\left[\frac1{R(D+a)}Q_r(x)\right]}.
$$

先有限展开，再连续积分 $m$ 次，每次取常数项为零。由多项式特解的次数可知，$y_p=x^me^{ax}S_r(x)$，其中 $S_r$ 为 $r$ 次多项式。非共振时取 $m=0$。

例如，$y''-3y'+2y=xe^x$ 的算子为 $P(D)=(D-1)(D-2)$。移位后 $P(D+1)=D(D-1)$，故

$$
\begin{aligned}
y_p&=e^x\frac1{D(D-1)}x,\\
\frac1{D-1}x&=-\frac1{1-D}x=-(I+D)x=-x-1.
\end{aligned}
$$

再积分一次，得到

$$
y_p=e^x\int_0^x(-t-1)\,\mathrm dt
=\boxed{-e^x\left(\frac{x^2}2+x\right)}.
$$

**指数函数与三角函数的乘积**　由 $e^{(a+ib)x}=e^{ax}(\cos bx+i\sin bx)$，取 $\lambda=a+ib$，只需求解 $P(D)z=e^{\lambda x}$。共振取决于 $\lambda$ 是否为特征根。记其重数为 $m$，非特征根取 $m=0$，则

$$
\begin{aligned}
z_p&=\frac{x^me^{(a+ib)x}}{P^{(m)}(a+ib)},\\
\frac1{P(D)}[e^{ax}\cos bx]&=\operatorname{Re}z_p,\\
\frac1{P(D)}[e^{ax}\sin bx]&=\operatorname{Im}z_p.
\end{aligned}
$$

**多项式与三角函数的乘积**　将 $Q_r(x)\cos bx$ 和 $Q_r(x)\sin bx$ 看作 $Q_r(x)e^{ibx}$ 的实部和虚部。令

$$
v_p=\frac1{P(D+ib)}Q_r(x),\qquad z_p=e^{ibx}v_p.
$$

余弦项取 $\operatorname{Re}z_p$，正弦项取 $\operatorname{Im}z_p$。移位后的算子虽可能含复系数，但 $D^{r+1}Q_r=0$ 仍成立，故仍可用有限展开。若 $P(ib)=0$，先分离 $D^m$ 因子。

**一般乘积形式**　考虑

$$
P(D)y=e^{ax}[Q_r(x)\cos bx+R_s(x)\sin bx],
$$

其中 $Q_r,R_s$ 为实系数多项式。为使两个三角函数项都出现在实部，取 $H=Q_r-iR_s$。展开得

$$
\begin{aligned}
He^{ibx}
&=(Q_r-iR_s)(\cos bx+i\sin bx)\\
&=Q_r\cos bx+R_s\sin bx\\
&\quad+i(Q_r\sin bx-R_s\cos bx).
\end{aligned}
$$

记 $\lambda=a+ib$，则原方程右端等于 $\operatorname{Re}[e^{\lambda x}H(x)]$。对 $P(D)z=e^{\lambda x}H(x)$ 先移位，再取实部，得到

$$
\boxed{y_p=\operatorname{Re}\left[e^{\lambda x}
\frac1{P(D+\lambda)}H(x)\right]}.
$$

令 $N=\max\{r,s\}$，若只出现一个多项式，就取它的次数。按指数函数与多项式乘积的求法，可以选取

$$
\frac1{P(D+\lambda)}H=x^m[U(x)-iV(x)],
$$

其中 $U,V$ 为次数不超过 $N$ 的实系数多项式，$m$ 为 $\lambda$ 的重数，非共振时取零。乘回指数因子并取实部，得

$$
\boxed{y_p=x^me^{ax}[U(x)\cos bx+V(x)\sin bx]}.
$$

由于求导会使正弦与余弦相互转化，即使右端只出现一种，试探解通常也应同时保留两种。

**综合示例**　求 $y''-2y'+2y=xe^x\cos x$ 的一个特解。由 $P(\lambda)=(\lambda-1)^2+1$，知 $1+i$ 是单根。将右端写成 $\operatorname{Re}[xe^{(1+i)x}]$，令复值方程的解为 $z=e^{(1+i)x}v$，则 $P(D+1+i)v=x$，其中

$$
P(D+1+i)=(D+i)^2+1=D(D+2i).
$$

先求 $v_p=\frac1D[\frac1{D+2i}x]$。由于 $D^2x=0$，

$$
\begin{aligned}
\frac1{D+2i}x
&=\frac1{2i}\frac1{1+D/(2i)}x\\
&=\frac1{2i}\left(I-\frac D{2i}\right)x\\
&=\frac{x}{2i}-\frac1{(2i)^2}
=-\frac i2x+\frac14.
\end{aligned}
$$

积分得 $v_p=-ix^2/4+x/4$。于是

$$
z_p=\tfrac14e^x(\cos x+i\sin x)(x-ix^2).
$$

取实部，得

$$
\boxed{y_p=\tfrac14e^x(x\cos x+x^2\sin x)}.
$$

两个多项式项都含有因子 $x$，与单根共振相符。

若非齐次项由多个不同类型的函数相加构成，可以分别求特解，再由线性性将它们相加。最后加上齐次通解，得到 $y=y_h+y_p$。

## 逆微分算子的部分分式分解

对于 $\ln x$、$\tan x$ 等非齐次项，通常难以直接选取待定系数的形式。可以把高阶方程化为若干个低阶方程分别求解，再把结果相加。以下在 $f$ 连续的区间内计算。

**部分分式分解的基本原理**　把有理函数写成若干个分母次数较低的有理函数之和，称为部分分式分解。例如 $a\ne b$ 时，设

$$
\frac1{(\lambda-a)(\lambda-b)}
=\frac A{\lambda-a}+\frac B{\lambda-b}.
$$

通分得 $1=A(\lambda-b)+B(\lambda-a)$。分别令 $\lambda=a,b$，得到 $A=1/(a-b)$，$B=-1/(a-b)$，故

$$
\frac1{(\lambda-a)(\lambda-b)}
=\frac1{a-b}\left(\frac1{\lambda-a}-\frac1{\lambda-b}\right).
$$

**互异一次因子的情形**　考虑 $(D-a)(D-b)y=f$。分别取 $(D-a)u=f$、$(D-b)v=f$ 的特解，令 $w=u-v$。由 $u'=au+f$、$v'=bv+f$ 得

$$
\begin{aligned}
w'&=au-bv,\\
w''&=a^2u-b^2v+(a-b)f,\\
w''-(a+b)w'+abw&=(a-b)f.
\end{aligned}
$$

这一步只用到 $f$ 连续。若 $f$ 可导，也可直接交换算子的次序，得到 $(D-a)(D-b)(u-v)=(D-b)f-(D-a)f=(a-b)f$。因此 $y_p=w/(a-b)$，即

$$
\boxed{\frac1{(D-a)(D-b)}
=\frac1{a-b}\left(\frac1{D-a}-\frac1{D-b}\right)}.
$$

代入一阶逆算子公式得

$$
\begin{aligned}
y_p=\frac1{a-b}\bigg[&
e^{ax}\int e^{-ax}f(x)\,\mathrm dx\\
&-e^{bx}\int e^{-bx}f(x)\,\mathrm dx\bigg].
\end{aligned}
$$

算子复合需要先求出一个低阶方程的解，再用它作下一个方程的右端。这里两个一阶方程的右端都是 $f$，可以分别积分。

**多个互异一次因子**　设 $P(\lambda)=a_n\prod_{j=1}^n(\lambda-\lambda_j)$，各根互异。记 $Q_j(\lambda)=P(\lambda)/(\lambda-\lambda_j)$。对

$$
\frac1{P(\lambda)}=\sum_{j=1}^n\frac{A_j}{\lambda-\lambda_j}
$$

通分得 $1=\sum_{j=1}^n A_jQ_j(\lambda)$。令 $\lambda=\lambda_i$，除 $Q_i$ 外其余项均含因子 $\lambda-\lambda_i$，故 $1=A_iQ_i(\lambda_i)$。由指数函数型非齐次项中单根的推导，$Q_i(\lambda_i)=P'(\lambda_i)$，于是

$$
\boxed{A_i=\frac1{P'(\lambda_i)}}.
$$

取这些系数后，通分等式两边的差次数至多为 $n-1$，却在 $n$ 个不同的根处为零，所以恒为零。由下文的一般性证明，分解后可逐项求特解，

$$
\begin{aligned}
\frac1{P(D)}&=\sum_{j=1}^n\frac1{P'(\lambda_j)}\frac1{D-\lambda_j},\\
y_p&=\sum_{j=1}^n\frac{e^{\lambda_jx}}{P'(\lambda_j)}
\int_{x_0}^x e^{-\lambda_jt}f(t)\,\mathrm dt.
\end{aligned}
$$

若系数和 $f$ 均为实数，共轭根对应的两项取相同积分下限时互为共轭，其和为实数。

**重复一次因子**　若分母含有 $(\lambda-a)^m$，分解时应保留 $\sum_{k=1}^m A_k/(\lambda-a)^k$，允许某些系数为零。先求解 $(D-a)^my=f$。令 $y=e^{ax}v$，由移位公式得 $e^{ax}D^mv=f$，故

$$
\frac1{(D-a)^m}f=e^{ax}\frac1{D^m}[e^{-ax}f].
$$

代入柯西重复积分公式，合并指数因子，得

$$
\boxed{\begin{aligned}
\frac1{(D-a)^m}f(x)
&=\frac1{(m-1)!}\int_{x_0}^x
(x-t)^{m-1}e^{a(x-t)}f(t)\,\mathrm dt.
\end{aligned}}
$$

$m=1$ 时得到一阶逆算子公式，$a=0$ 时得到柯西重复积分公式。连续积分所得的 $v$ 及其前 $m-1$ 阶导数在 $x_0$ 处均为零，故由乘积求导法则，$e^{ax}v$ 也满足同样的零初始条件。

例如，设

$$
\frac1{\lambda(\lambda-1)^2}
=\frac A\lambda+\frac B{\lambda-1}+\frac C{(\lambda-1)^2}.
$$

通分得 $1=A(\lambda-1)^2+B\lambda(\lambda-1)+C\lambda$。分别令 $\lambda=0,1$，得到 $A=C=1$。比较 $\lambda^2$ 的系数得 $A+B=0$，故 $B=-1$。因此

$$
\boxed{\frac1{D(D-1)^2}=\frac1D-\frac1{D-1}+\frac1{(D-1)^2}}.
$$

**一般部分分式分解**　设 $P(\lambda)=a_n\prod_{j=1}^s(\lambda-\lambda_j)^{m_j}$，各 $\lambda_j$ 互异。作部分分式分解，

$$
\frac1{P(\lambda)}=\sum_{j=1}^s\sum_{k=1}^{m_j}
\frac{A_{jk}}{(\lambda-\lambda_j)^k}.
$$

记 $Q_{jk}(\lambda)=P(\lambda)/(\lambda-\lambda_j)^k$，这些都是次数为 $n-k$ 的多项式。通分后需使 $\sum_{j,k}A_{jk}Q_{jk}(\lambda)=1$，可比较各次幂的系数求出 $A_{jk}$。这里及下文的双重求和均沿用上式的范围。

为什么一定能这样分解？共有 $\sum_jm_j=n$ 个系数，通分后比较 $0$ 至 $n-1$ 次幂，得到 $n$ 个方程。只需验证对应齐次方程组只有零解。设 $\sum_{j,k}A_{jk}Q_{jk}=0$。代入 $\lambda=\lambda_i$，只有 $Q_{i,m_i}$ 不为零，故 $A_{i,m_i}=0$。其余各项均含 $\lambda-\lambda_i$，约去一次后再代入 $\lambda_i$，得到 $A_{i,m_i-1}=0$。重复这一过程，直到该根对应的系数全部为零。对每个根都成立，所以系数矩阵可逆，分解存在且唯一。

下面说明这一代数分解为什么能用于求解微分方程。把通分后的多项式恒等式中的 $\lambda$ 换为 $D$，得

$$
\boxed{\sum_{j,k}A_{jk}Q_{jk}(D)=I}.
$$

取 $P(D)y=f$ 满足 $y(x_0)=y'(x_0)=\cdots=y^{(n-1)}(x_0)=0$ 的唯一解。将恒等式作用于 $y$，令 $u_{jk}=Q_{jk}(D)y$，则

$$
\begin{aligned}
y&=\sum_{j,k}A_{jk}u_{jk},\\
(D-\lambda_j)^ku_{jk}
&=(D-\lambda_j)^kQ_{jk}(D)y\\
&=P(D)y=f.
\end{aligned}
$$

$Q_{jk}(D)$ 的阶数为 $n-k$，对 $u_{jk}$ 再求至多 $k-1$ 阶导数，只会用到 $y$ 的前 $(n-k)+(k-1)=n-1$ 阶导数和 $y$ 本身。因此

$$
u_{jk}^{(\ell)}(x_0)=0,\qquad 0\le\ell<k.
$$

由唯一性，$u_{jk}$ 正是低阶方程满足零初始条件的解。代回即得

$$
\boxed{y_p=\sum_{j=1}^s\sum_{k=1}^{m_j}
A_{jk}\frac1{(D-\lambda_j)^k}f(x)}.
$$

各逆算子都取相同下限时，所得结果满足原方程的零初始条件。整个证明只对解求导，无需对 $f$ 求导。

**不可约二次因子**　实系数二次多项式若在实数范围内不能分解为两个一次因子的乘积，就称为实不可约二次多项式。对首项系数为 $1$ 的二次式，若 $p^2-4q<0$，配方得

$$
\begin{aligned}
\lambda^2+p\lambda+q
&=(\lambda+p/2)^2+q-p^2/4\\
&=(\lambda-a)^2+b^2,
\end{aligned}
$$

其中 $a=-p/2$，$b=\sqrt{q-p^2/4}>0$，两个根为 $a\pm ib$。若这个二次因子重复出现，两条共轭一次因子也按相同重数出现，可分别使用重复一次因子的公式。在复数范围内，$(D-a)^2+b^2=(D-a-ib)(D-a+ib)$，故

$$
\frac1{(D-a)^2+b^2}
=\frac1{2ib}\left(\frac1{D-a-ib}-\frac1{D-a+ib}\right).
$$

代入一阶逆算子的定积分公式得

$$
y_p=\int_{x_0}^xe^{a(x-t)}
\frac{e^{ib(x-t)}-e^{-ib(x-t)}}{2ib}f(t)\,\mathrm dt.
$$

由 $(e^{i\theta}-e^{-i\theta})/(2i)=\sin\theta$，得到实数形式

$$
\boxed{\begin{aligned}
\frac1{(D-a)^2+b^2}f(x)
&=\frac1b\int_{x_0}^x e^{a(x-t)}\\
&\quad\cdot\sin[b(x-t)]f(t)\,\mathrm dt.
\end{aligned}}
$$

特别地，当 $a=0$ 时，

$$
\boxed{\frac1{D^2+b^2}f(x)=\frac1b\int_{x_0}^x
\sin[b(x-t)]f(t)\,\mathrm dt}.
$$

例如，在 $-\pi/2<x<\pi/2$ 上求 $y''+y=\sec x$ 的通解。取 $x_0=0$，利用差角公式，

$$
\begin{aligned}
y_p&=\int_0^x\sin(x-t)\sec t\,\mathrm dt\\
&=\int_0^x(\sin x-\cos x\tan t)\,\mathrm dt\\
&=x\sin x-\cos x\int_0^x\tan t\,\mathrm dt.
\end{aligned}
$$

区间内 $\cos x>0$，故 $\int_0^x\tan t\,\mathrm dt=-\ln(\cos x)$，得到 $y_p=x\sin x+\cos x\ln(\cos x)$。加上齐次通解 $C_1\cos x+C_2\sin x$，得

$$
\boxed{\begin{aligned}
y={}&C_1\cos x+C_2\sin x\\
&+x\sin x+\cos x\ln(\cos x).
\end{aligned}}
$$

## 微分算子法与待定系数法的联系

**微分运算下的封闭性**　若一类函数中的任意函数求导后仍属于这一类，就称这类函数在微分运算下封闭。例如，记次数不超过 $r$ 的多项式及零多项式组成的空间为

$$
V_r=\{c_0+c_1x+\cdots+c_rx^r\mid c_0,\ldots,c_r\in\mathbb R\}.
$$

若 $p\in V_r$，则 $Dp\in V_r$。由于 $V_r$ 对加法和数乘也封闭，实常系数算子作用后仍有 $P(D)p\in V_r$。同理，

$$
\begin{aligned}
D[e^{ax}p]&=e^{ax}(ap+p'),\\
D[A\cos bx+B\sin bx]&=bB\cos bx-bA\sin bx.
\end{aligned}
$$

第一式中 $ap+p'$ 仍属于 $V_r$，第二式中结果仍为正弦与余弦的线性组合。这说明可以固定一组函数，只把它们前面的系数作为未知量。

**待定系数法的线性代数解释**　设 $\varphi_1,\ldots,\varphi_N$ 是函数空间 $V$ 的一组基，即它们线性无关，且 $V$ 中的每个函数都能唯一写成它们的线性组合。若 $V$ 在求导下封闭，则 $P(D)$ 是 $V$ 上的线性变换。将它作用于各个基函数，得

$$
P(D)\varphi_j=\sum_{i=1}^Na_{ij}\varphi_i.
$$

把第 $j$ 个结果的系数排在第 $j$ 列，得到矩阵 $A=(a_{ij})_{N\times N}$。设 $f=\sum_i b_i\varphi_i$，选取 $y_p=\sum_jc_j\varphi_j$，由线性性，

$$
\begin{aligned}
P(D)y_p
&=\sum_{j=1}^Nc_jP(D)\varphi_j\\
&=\sum_{j=1}^Nc_j\sum_{i=1}^Na_{ij}\varphi_i\\
&=\sum_{i=1}^N\left(\sum_{j=1}^Na_{ij}c_j\right)\varphi_i.
\end{aligned}
$$

由于基函数线性无关，比较系数得 $\sum_{j=1}^Na_{ij}c_j=b_i$，$i=1,\ldots,N$。写成矩阵形式，

$$
\boxed{A\mathbf c=\mathbf b},\qquad
\mathbf c=(c_1,\ldots,c_N)^{\mathsf T},\quad
\mathbf b=(b_1,\ldots,b_N)^{\mathsf T}.
$$

这样，在选定的函数空间中求特解便转化为求解线性方程组。

**共振与矩阵的不可逆性**　若 $V$ 中只有零函数满足 $P(D)y=0$，则 $A\mathbf c=\mathbf0$ 只有零解，故 $A$ 可逆，对任意 $\mathbf b$ 均有唯一的 $\mathbf c=A^{-1}\mathbf b$。

若 $V$ 中含有非零齐次解，则 $A$ 不可逆。此时若 $\mathbf b$ 能由 $A$ 的列向量线性表示，方程组有无穷多解，否则无解。这里无解只说明在所选空间内找不到所需的特解。

例如，右端为 $e^{ax}Q_r(x)$，若 $a$ 为 $m$ 重根，移位后 $P(D+a)=D^mR(D+a)$，$R(a)\ne0$。按前面得到的次数规律，次数不超过 $r$ 的多项式经该算子作用后，非零结果的次数至多为 $r-m$，若 $m>r$ 则结果恒为零。因此原试探形式无法产生恰为 $r$ 次的 $Q_r$。改取 $y_p=x^me^{ax}S_r(x)$，既补偿了次数降低，又避开了 $e^{ax},xe^{ax},\ldots,x^{m-1}e^{ax}$ 这些齐次解。

**共振修正后待定系数的唯一性**　将 $x^mS_r(x)$ 写成 $\sum_{j=0}^r A_jx^{m+j}$。由 $D^mx^{m+j}=(m+j)!x^j/j!$ 及交换律，

$$
\begin{aligned}
P(D+a)x^{m+j}
&=R(D+a)D^mx^{m+j}\\
&=\frac{(m+j)!}{j!}R(D+a)x^j\\
&=\frac{(m+j)!}{j!}R(a)x^j
+\text{次数低于 }j\text{ 的项}.
\end{aligned}
$$

最后一步用到 $R(D+a)$ 的常数项为 $R(a)$，其余项都要对 $x^j$ 求导。当 $j=0$ 时没有低次项。

按 $x^m,x^{m+1},\ldots,x^{m+r}$ 排列输入基函数，按 $1,x,\ldots,x^r$ 排列输出基函数。第 $j+1$ 列只在前 $j+1$ 行可能非零，因而系数矩阵为上三角矩阵，其主对角元依次为

$$
\boxed{\frac{(m+j)!}{j!}R(a),\qquad j=0,1,\ldots,r}.
$$

这些数都不为零，行列式为它们的乘积，也不为零。故矩阵可逆，对任意次数不超过 $r$ 的右端多项式，都能唯一确定 $A_0,\ldots,A_r$。唯一性只限于选定的试探形式，原方程的全部解仍为 $y_h+y_p$。

**常用特解形式**　表中 $m$ 为所考察的数作为特征根的重数，非特征根取 $m=0$。$A,B$ 为待定常数，$S_r,U_N,V_N$ 为次数不超过相应下标的待定多项式。两种多项式同时出现时取 $N=\max\{r,s\}$。

| 非齐次项 | 考察的数 | 特解形式 |
|---|---|---|
| $Q_r(x)$ | $0$ | $x^mS_r(x)$ |
| $e^{ax}$ | $a$ | $Ax^me^{ax}$ |
| $e^{ax}Q_r(x)$ | $a$ | $x^me^{ax}S_r(x)$ |
| $\cos bx$ 或 $\sin bx$ | $ib$ | $x^m(A\cos bx+B\sin bx)$ |
| $e^{ax}\cos bx$ 或 $e^{ax}\sin bx$ | $a+ib$ | $x^me^{ax}(A\cos bx+B\sin bx)$ |
| $Q_r\cos bx+R_s\sin bx$ | $ib$ | $x^m(U_N\cos bx+V_N\sin bx)$ |
| $e^{ax}(Q_r\cos bx+R_s\sin bx)$ | $a+ib$ | $x^me^{ax}(U_N\cos bx+V_N\sin bx)$ |

**求解方法的选取**　待定系数法先选定函数空间，再比较系数。微分算子法利用分解、移位和逆运算直接构造特解。

| 非齐次项或方程特征 | 常用方法 |
|---|---|
| 指数函数 | 指数代入公式、重根公式 |
| 多项式 | 逆算子的有限展开 |
| 三角函数 | 偶次幂替换、算子有理化、复指数法 |
| 指数函数与多项式的乘积 | 指数移位与有限展开 |
| 指数、三角函数与多项式的乘积 | 复指数移位与有限展开 |
| 其他连续函数 | 部分分式分解、常数变易法 |
| 变系数线性微分方程 | 已知齐次方程的基本解组时可用常数变易法 |

对于一般变系数方程，微分算子与乘以变量系数的算子通常不可交换，不能直接照搬常系数情形的因式分解与逆算子运算法则。
