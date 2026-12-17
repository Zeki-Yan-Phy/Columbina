---
title: 常微分方程Ⅱ
cssclasses:
  - columbina-note
modified: 2026-12-12
tags:
  - 数学/微积分
---

## 线性微分方程组

**状态向量**　设 $x_1(t),\ldots,x_n(t)$ 是随时间 $t$ 变化的实函数。把它们在同一时刻的值排成一列，称为系统在该时刻的状态向量。对每个分量分别求导，就得到状态的变化率。

$$
\mathbf x(t)=\begin{bmatrix}x_1(t)\\ \vdots\\x_n(t)\end{bmatrix},
\qquad
\mathbf x'(t)=\begin{bmatrix}x_1'(t)\\ \vdots\\x_n'(t)\end{bmatrix}.
$$

**一阶线性微分方程组**　若每个未知函数的一阶导数都能写成

$$
x_i'=a_{i1}(t)x_1+\cdots+a_{in}(t)x_n+f_i(t),
\qquad i=1,\ldots,n,
$$

其中各系数 $a_{ij}(t)$ 和各项 $f_i(t)$ 都是给定的时间函数，就称这组方程为一阶线性微分方程组。把各行合写为

$$
\boxed{\mathbf x'=A(t)\mathbf x+\mathbf f(t).}
$$

**系数矩阵**　$A(t)=(a_{ij}(t))$ 的第 $i$ 行来自 $x_i'$ 的方程，第 $j$ 列填入右边 $x_j$ 的系数。没有出现的变量，其系数填 $0$。与未知量无关的各项依次排成列向量 $\mathbf f(t)$，称为非齐次项。

**齐次与非齐次**　若 $\mathbf f(t)$ 在整个讨论区间上恒为零，称为齐次系统。否则称为非齐次系统。去掉非齐次项，得到原系统对应的齐次系统 $\mathbf x'=A(t)\mathbf x$。

**常系数与变系数**　若 $A(t)$ 的所有元素都是常数，称为常系数系统。若其中至少一个元素随 $t$ 变化，称为变系数系统。即使 $\mathbf f(t)$ 随时间变化，只要 $A$ 是常矩阵，系统仍属于常系数系统。

**初值问题**　同时满足各行方程的一组可导函数构成系统的一条解。这里的**系统初值**是同一时刻全部分量的值组成的向量 $\mathbf x_0=(x_1(t_0),\ldots,x_n(t_0))^{\mathsf T}$。只给一个分量的值，通常还不能确定整条解。给定初始时刻 $t_0$ 和状态 $\mathbf x_0$，求满足 $\mathbf x(t_0)=\mathbf x_0$ 的解，称为求解初值问题。

**存在唯一性定理**　若 $A(t)$ 和 $\mathbf f(t)$ 的每个分量在区间 $J$ 上连续，则对任意 $t_0\in J$ 和任意 $\mathbf x_0\in\mathbb R^n$，初值问题在 $J$ 上都有唯一解。存在性意味着每个初值都能实现，唯一性意味着两条解只要在同一时刻取值相同，就在整个区间上相同。

**首一多项式**　最高次项系数为 $1$ 的多项式称为首一多项式。设

$$
p(r)=r^n+a_{n-1}r^{n-1}+\cdots+a_1r+a_0.
$$

**Frobenius 伴随矩阵**　这里的伴随矩阵特指 Frobenius 伴随矩阵。按下式把 $p(r)$ 的系数排成一个 $n$ 阶方阵，其中前 $n-1$ 行只在第 $i$ 行第 $i+1$ 列填 $1$，最后一行按次数从低到高填入各系数的相反数。

$$
\boxed{A=\begin{bmatrix}
0&1&0&\cdots&0\\
0&0&1&\cdots&0\\
\vdots&\vdots&\ddots&\ddots&\vdots\\
0&0&\cdots&0&1\\
-a_0&-a_1&\cdots&-a_{n-2}&-a_{n-1}
\end{bmatrix}.}
$$

**特征多项式**　对于方阵 $A$，称 $\det(rI-A)$ 为它的特征多项式，$I$ 表示同阶单位矩阵。对首一多项式 $p(r)$ 的 Frobenius 伴随矩阵 $A$，沿 $rI-A$ 的最后一行展开，前 $n-1$ 项依次为 $a_0,a_1r,\ldots,a_{n-2}r^{n-2}$，最后一项为 $(r+a_{n-1})r^{n-1}$。相加便得到 $\det(rI-A)=p(r)$。

**高阶方程化为一阶系统**　先考虑常系数线性微分方程。将方程两边同除以最高阶导数的非零系数，得到

$$
y^{(n)}+a_{n-1}y^{(n-1)}+\cdots+a_1y'+a_0y=g(t).
$$

**从方程得到多项式**　令右边的 $g(t)$ 为零，得到对应的齐次方程。试取 $y=e^{rt}$，则 $y^{(k)}=r^ke^{rt}$。代入齐次方程并约去非零因子 $e^{rt}$，得到

$$
p(r)=r^n+a_{n-1}r^{n-1}+\cdots+a_1r+a_0=0.
$$

这里的 $p(r)$ 称为对应齐次方程的**特征多项式**。由于最高阶导数的系数已化为 $1$，$p(r)$ 是首一多项式，其系数 $a_0,\ldots,a_{n-1}$ 决定了伴随矩阵的最后一行。

**从方程得到矩阵**　回到含有 $g(t)$ 的原方程。取 $x_1=y,\ x_2=y',\ldots,x_n=y^{(n-1)}$。前 $n-1$ 个分量直接求导，最后一个分量的导数由原方程移项得到。

$$
\begin{aligned}
x_i'&=x_{i+1},\qquad 1\le i<n,\\
x_n'&=-a_0x_1-a_1x_2-\cdots-a_{n-1}x_n+g(t).
\end{aligned}
$$

按 $x_1,\ldots,x_n$ 的顺序逐行读取系数。前 $n-1$ 行中，第 $i$ 行只在第 $i+1$ 列有一个 $1$。最后一行是 $(-a_0,-a_1,\ldots,-a_{n-1})$，恰好是 $p(r)$ 除首项外各项系数按次数从低到高排列后取负。因此，系统的系数矩阵 $A$ 正是 $p(r)$ 的 Frobenius 伴随矩阵。

$$
\boxed{\mathbf x'=A\mathbf x+
\begin{bmatrix}0\\ \vdots\\0\\g(t)\end{bmatrix}.}
$$

右边的 $g(t)$ 只进入最后一条方程。反过来，前 $n-1$ 行保证 $x_i=x_1^{(i-1)}$，代入最后一行就能恢复原方程。

**例**　把 $y''+3y'+2y=g(t)$ 改写成一阶系统。取 $x_1=y,\ x_2=y'$，就有 $x_1'=x_2$ 和 $x_2'=-2x_1-3x_2+g(t)$，即

$$
\begin{bmatrix}x_1'\\x_2'\end{bmatrix}
=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}
\begin{bmatrix}x_1\\x_2\end{bmatrix}
+\begin{bmatrix}0\\g(t)\end{bmatrix}.
$$

原方程的两个初值 $y(t_0),y'(t_0)$ 正好给出系统初值向量的两个分量。

**变系数的情形**　若系数随时间变化，在最高阶导数系数处处非零的区间上，仍可先把这个系数化为 $1$，再取 $x_i=y^{(i-1)}$（$i=1,\ldots,n$）。矩阵的最后一行随之变为 $(-a_0(t),\ldots,-a_{n-1}(t))$。此时把 $y=e^{rt}$ 代入齐次方程，约去指数因子后，所得等式通常仍含 $t$，一般无法用一个固定的特征方程求出全部解。

## 齐次线性微分方程组的解空间

以下讨论 $n$ 维齐次系统 $\mathbf x'=A(t)\mathbf x$，设 $A(t)$ 在区间 $J$ 上连续。我们要确定，知道多少条解，就能写出这个系统的全部解。

**向量函数的线性组合**　设 $\mathbf u_1(t),\ldots,\mathbf u_m(t)$ 是定义在同一区间上的向量函数。分别乘以常数 $c_1,\ldots,c_m$ 再相加，所得函数

$$
\mathbf u(t)=c_1\mathbf u_1(t)+\cdots+c_m\mathbf u_m(t)
$$

称为这些向量函数的线性组合。这里每个 $c_j$ 在整个区间上取同一个值。

**叠加原理**　若上述每个 $\mathbf u_j$ 都是同一齐次系统的解，则它们的任意线性组合仍是解。因为常数可以直接提出导数符号，所以

$$
\mathbf u'=\sum_{j=1}^m c_j\mathbf u_j'
=\sum_{j=1}^m c_j A(t)\mathbf u_j
=A(t)\mathbf u.
$$

**线性相关与线性无关**　考虑等式

$$
c_1\mathbf u_1(t)+\cdots+c_m\mathbf u_m(t)=\mathbf 0
\qquad\text{对所有 }t\in J\text{ 成立}.
$$

若只有 $c_1=\cdots=c_m=0$ 才能使等式成立，就称这组函数**线性无关**。若存在一组不全为零的常数使等式成立，就称它们**线性相关**。此时选一个非零系数，把对应的函数移到等式一边，再除以该系数，就能把这条函数写成其余函数的线性组合。

**为什么只检查一个时刻就够了**　对同一齐次系统的解，选定任意 $t_0\in J$。如果某个线性组合在 $t_0$ 恰好等于零向量，叠加原理保证它也是系统的解。恒为零的函数同样是解，而且初值相同。由唯一性，这个组合在整个区间上恒为零。反过来，恒为零的组合在 $t_0$ 当然也为零。因此

$$
\boxed{
\begin{aligned}
&\mathbf u_1(t),\ldots,\mathbf u_m(t)\text{ 在 }J\text{ 上线性无关}\\
&\iff \mathbf u_1(t_0),\ldots,\mathbf u_m(t_0)\text{ 线性无关}.
\end{aligned}}
$$

用一个时刻的取值判定线性无关，依赖于这些向量函数满足同一个齐次系统。对任意向量函数，仅凭某一时刻的取值相关，通常无法判定这些函数相关。

**朗斯基行列式**　设 $y_1,y_2$ 是同一个二阶线性齐次微分方程的两个解。取 $x_1=y,\ x_2=y'$ 将方程改写为一阶系统后，对应的两个向量解分别为

$$
\mathbf u_1(t)=\begin{bmatrix}y_1(t)\\y_1'(t)\end{bmatrix},
\qquad
\mathbf u_2(t)=\begin{bmatrix}y_2(t)\\y_2'(t)\end{bmatrix}.
$$

将这两个向量解按列排成方阵，取行列式，就得到这两个解的朗斯基行列式

$$
W(t)=\begin{vmatrix}
y_1(t)&y_2(t)\\
y_1'(t)&y_2'(t)
\end{vmatrix}
=y_1(t)y_2'(t)-y_2(t)y_1'(t).
$$

同样地，对 $n$ 维齐次线性系统，取 $n$ 条向量解 $\mathbf u_1,\ldots,\mathbf u_n$，每条解占一列。所得 $n$ 阶方阵的行列式称为这组解的朗斯基行列式，记为

$$
W(t)=\det\begin{bmatrix}\mathbf u_1(t)&\cdots&\mathbf u_n(t)\end{bmatrix}.
$$

方阵的各列线性无关，当且仅当行列式非零。因此只要在一个时刻算得 $W(t_0)\ne0$，就能断定这 $n$ 条解线性无关，且 $W(t)$ 在整个区间上处处非零。若某一时刻 $W(t_0)=0$，则这组解线性相关，$W(t)$ 恒为零。

**解空间**　齐次系统的全部解构成一个集合。它包含零解，且由叠加原理，集合中的解相加或乘以常数后仍属于这个集合。具有这些运算性质的解的集合构成向量空间，称为齐次系统的解空间。这里空间中的每个元素都是一整条解函数。

**基与维数**　若一组解线性无关，并且它们的线性组合能表示空间中的每一条解，就称这组解为解空间的一组**基**。一组基中所含解的个数称为解空间的**维数**。线性无关保证表示方式唯一，因为若有两种表示，两式相减就会得到一个恒为零的线性组合，因而对应系数必须逐一相等。

**为什么解空间的维数是 $n$**　固定 $t_0$，取 $n$ 个初值向量 $\mathbf e_1,\ldots,\mathbf e_n$，其中 $\mathbf e_j$ 的第 $j$ 个分量是 $1$，其余分量都是 $0$。每个 $\mathbf e_j$ 都给出了全部 $n$ 个分量的初值。现在对同一方程组分别指定这 $n$ 组初始条件。第 $j$ 次求解的是

$$
\mathbf x'=A(t)\mathbf x,\qquad \mathbf x(t_0)=\mathbf e_j.
$$

由存在唯一性定理，这个问题恰有一条解，把它记为 $\mathbf u_j(t)$。下标 $j$ 标明选用的是哪一组初始条件。每条 $\mathbf u_j$ 自身都有 $n$ 个分量，且按初始条件满足 $\mathbf u_j(t_0)=\mathbf e_j$。

1. **这 $n$ 条解线性无关。** 它们在 $t_0$ 排成的矩阵是单位矩阵，所以 $W(t_0)=1$。
2. **这 $n$ 条解能表示所有解。** 任取一条解 $\mathbf x$，把它的初值记为 $(c_1,\ldots,c_n)^{\mathsf T}$。组合 $c_1\mathbf u_1+\cdots+c_n\mathbf u_n$ 也是解，且在 $t_0$ 的值恰好等于 $\mathbf x(t_0)$。由唯一性，这个组合在整个区间上都等于 $\mathbf x$。

这就构造出了一组含 $n$ 条解的基，所以解空间的维数为 $n$。

**基本解组与齐次通解**　解空间的一组基也称为**基本解组**。由于解空间是 $n$ 维的，任意 $n$ 条线性无关的解都能组成基本解组。它们的所有线性组合给出齐次系统的全部解，称为齐次通解。

$$
\boxed{\mathbf x_h(t)=c_1\mathbf u_1(t)+\cdots+c_n\mathbf u_n(t).}
$$

给定初值 $\mathbf x_h(t_0)=\mathbf x_0$ 后，只需求解关于 $c_1,\ldots,c_n$ 的线性方程组
$$
c_1\mathbf u_1(t_0)+\cdots+c_n\mathbf u_n(t_0)=\mathbf x_0.
$$
基本解组在 $t_0$ 的朗斯基行列式非零，所以这组常数唯一确定。若基本解组满足 $\mathbf u_j(t_0)=\mathbf e_j$，即第 $j$ 条解以单位矩阵的第 $j$ 列为初值，$c_j$ 恰好就是初值的第 $j$ 个分量。


## 基本解矩阵与非齐次解的结构

设 $A(t)$ 是 $n$ 阶实矩阵，$A(t)$ 和 $\mathbf f(t)$ 的各分量在区间 $J$ 上连续。先讨论齐次系统 $\mathbf x'=A(t)\mathbf x$，再看加入 $\mathbf f(t)$ 后，通解发生了什么变化。

**基本解矩阵**　将齐次系统的一组基本解 $\mathbf u_1,\ldots,\mathbf u_n$ 依次排成列，得到的方阵称为基本解矩阵，记作

$$
\Phi(t)=\begin{bmatrix}\mathbf u_1(t)&\cdots&\mathbf u_n(t)\end{bmatrix}.
$$

对矩阵求导，就是对每个元素求导。由于每一列都满足齐次系统，且各列的朗斯基行列式处处非零，所以

$$
\boxed{\Phi'(t)=A(t)\Phi(t),\qquad \det\Phi(t)\ne0.}
$$

矩阵方程 $\Phi'=A(t)\Phi$ 保证每一列都是齐次解。由朗斯基行列式判据，只需在某个时刻 $t_0$ 验证 $\det\Phi(t_0)\ne0$，就能确定各列线性无关，从而判定 $\Phi$ 是基本解矩阵。

**齐次通解与初值**　把齐次通解中各条基解的系数排成列向量 $\mathbf c=(c_1,\ldots,c_n)^{\mathsf T}$。按列展开矩阵乘法，就得到

$$
\mathbf x_h(t)=\Phi(t)\mathbf c
=\sum_{j=1}^n c_j\mathbf u_j(t).
$$

若指定 $\mathbf x_h(t_0)=\mathbf x_0$，则 $\Phi(t_0)\mathbf c=\mathbf x_0$。由于 $\Phi(t_0)$ 可逆，先求出 $\mathbf c=\Phi(t_0)^{-1}\mathbf x_0$，再代回通解，得到

$$
\boxed{\mathbf x_h(t)=\Phi(t)\Phi(t_0)^{-1}\mathbf x_0.}
$$

**主基本解矩阵**　以 $t_0$ 为初始时刻，满足 $\Phi_0(t_0)=I$ 的基本解矩阵称为在 $t_0$ 处归一化的基本解矩阵，也称主基本解矩阵。它的第 $j$ 列就是从单位矩阵第 $j$ 列出发的解。由初值问题的唯一性，固定 $t_0$ 后，这个矩阵唯一确定。

从任意基本解矩阵 $\Phi$ 出发，取 $\Phi_0(t)=\Phi(t)\Phi(t_0)^{-1}$ 即可。右边乘的是常矩阵，所以 $\Phi_0'=A(t)\Phi_0$，并且 $\Phi_0(t_0)=I$。此时通解中的常数向量正好是初值向量。

**非齐次特解**　满足 $\mathbf x'=A(t)\mathbf x+\mathbf f(t)$ 的一条具体解称为这个系统的一个特解，记为 $\mathbf x_p$。先固定这样一条解，再考察其余解与它的关系。

**非齐次通解的结构**　若 $\mathbf x$ 是同一非齐次系统的任意解，将 $\mathbf x'=A(t)\mathbf x+\mathbf f(t)$ 减去 $\mathbf x_p'=A(t)\mathbf x_p+\mathbf f(t)$，非齐次项抵消，得到

$$
(\mathbf x-\mathbf x_p)'=A(t)(\mathbf x-\mathbf x_p).
$$

因此两条解的差一定是齐次解，可以写成 $\Phi(t)\mathbf c$。反过来，任取常数向量 $\mathbf c$，都有

$$
\begin{aligned}
(\mathbf x_p+\Phi\mathbf c)'
&=A(t)\mathbf x_p+\mathbf f(t)+A(t)\Phi\mathbf c\\
&=A(t)(\mathbf x_p+\Phi\mathbf c)+\mathbf f(t).
\end{aligned}
$$

这说明给固定的特解加上任意齐次解，恰好能得到非齐次系统的全部解。

$$
\boxed{\mathbf x(t)=\mathbf x_p(t)+\Phi(t)\mathbf c.}
$$

若另给初值 $\mathbf x(t_0)=\mathbf x_0$，齐次部分的初值就应为 $\mathbf x_0-\mathbf x_p(t_0)$，于是

$$
\mathbf x(t)=\mathbf x_p(t)+\Phi_0(t)
\bigl[\mathbf x_0-\mathbf x_p(t_0)\bigr].
$$

即使换一条特解，通解所包含的解也完全相同。因为两条特解的差本身就是齐次解，换特解时只需相应调整常数向量。

## 常系数齐次线性微分方程组的求解

设 $\mathbf x'=A\mathbf x$，其中 $A$ 是 $n$ 阶实常矩阵。由于齐次解空间的维数为 $n$，只要求出 $n$ 条线性无关的实解，就能写出齐次通解。下面从最简单的指数函数出发构造这些解。

**指数形式的解**　标量方程 $y'=\lambda y$ 的解为 $y=ce^{\lambda t}$。类似地，在方程组中试取 $\mathbf x(t)=e^{\lambda t}\mathbf v$，其中 $\mathbf v$ 是非零常向量。代入得

$$
\lambda e^{\lambda t}\mathbf v=e^{\lambda t}A\mathbf v
\quad\Longleftrightarrow\quad A\mathbf v=\lambda\mathbf v.
$$

**特征值与特征向量**　使 $A\mathbf v=\lambda\mathbf v$ 对某个非零向量 $\mathbf v$ 成立的数 $\lambda$ 称为 $A$ 的特征值，对应的非零向量 $\mathbf v$ 称为特征向量。要使 $(\lambda I-A)\mathbf v=\mathbf 0$ 有非零解，系数矩阵必须不可逆，因而得到**特征方程**

$$
\boxed{\det(\lambda I-A)=0.}
$$

求解时先解特征方程，再把每个根代入 $(\lambda I-A)\mathbf v=\mathbf 0$ 求特征向量。对实特征值和实特征向量，$e^{\lambda t}\mathbf v$ 就是一条实解。它在 $t=0$ 时等于 $\mathbf v$，所以线性无关的特征向量给出的解也线性无关。

**换基与解耦**　换基是用另一组基向量表示同一个状态。若能找到 $n$ 个线性无关的实特征向量，记它们组成的矩阵为 $P$，把对应特征值按相同次序排在对角线上得到 $D$。由 $AP=PD$ 可得 $P^{-1}AP=D$，这称为将 $A$ 对角化。

令 $\mathbf x=P\mathbf z$。由于 $P$ 不随时间变化，$P\mathbf z'=AP\mathbf z$。两边左乘 $P^{-1}$ 得

$$
\mathbf z'=D\mathbf z
\quad\Longleftrightarrow\quad
z_j'=\lambda_j z_j,\qquad j=1,\ldots,n.
$$

每条方程只含一个未知函数，可以分别求解，这称为**解耦**。由 $z_j=c_je^{\lambda_jt}$ 换回原坐标，得到

$$
\boxed{\mathbf x(t)=\sum_{j=1}^n c_je^{\lambda_jt}\mathbf v_j.}
$$

**互异实特征值**　不同特征值对应的特征向量线性无关。要看出原因，假设这些向量的某个线性组合等于零。用 $A-\lambda_j I$ 左乘等式两边，第 $j$ 项就消失了，因为 $(A-\lambda_j I)\mathbf v_j=\mathbf0$。其余第 $k$ 项只会乘上非零的 $\lambda_k-\lambda_j$。依次消去除第一项以外的所有项，剩下的是第一项乘以一个非零数，因此第一项的系数只能为零。同理，每个系数都为零。因此当 $A$ 有 $n$ 个互不相同的实特征值时，每个特征值取一个特征向量就够了。

**例**　求 $x_1'=x_2,\ x_2'=x_1$ 的通解。系数矩阵为 $A=\begin{bmatrix}0&1\\1&0\end{bmatrix}$，特征方程为 $\lambda^2-1=0$。当 $\lambda=1$ 时，两个分量相等；当 $\lambda=-1$ 时，两个分量互为相反数。因此可取

$$
\mathbf v_1=\begin{bmatrix}1\\1\end{bmatrix},
\qquad
\mathbf v_2=\begin{bmatrix}1\\-1\end{bmatrix}.
$$

将两条指数解线性组合，按分量写出通解，就得到

$$
\begin{aligned}
x_1(t)&=c_1e^t+c_2e^{-t},\\
x_2(t)&=c_1e^t-c_2e^{-t}.
\end{aligned}
$$

分别求导可验证 $x_1'=x_2$、$x_2'=x_1$。若初值为 $x_1(0)=a,\ x_2(0)=b$，由 $c_1+c_2=a,\ c_1-c_2=b$ 得 $c_1=(a+b)/2,\ c_2=(a-b)/2$。

**共轭复特征值**　实矩阵的非实特征值成对出现。设其中一个是 $\lambda=\alpha+i\beta$，其中 $i^2=-1$，$\beta\ne0$，另一个就是 $\alpha-i\beta$。设 $\alpha+i\beta$ 对应的特征向量为 $\mathbf p+i\mathbf q$，其中 $\mathbf p,\mathbf q$ 是实向量。

若把复解写成 $\mathbf u+i\mathbf w$，由 $A$ 为实矩阵，比较方程两边的实部和虚部可得 $\mathbf u'=A\mathbf u$、$\mathbf w'=A\mathbf w$。因此一条复解可以拆出两条实解。由欧拉公式 $e^{i\beta t}=\cos(\beta t)+i\sin(\beta t)$，把实部和虚部分别收集起来。展开 $e^{(\alpha+i\beta)t}(\mathbf p+i\mathbf q)$，得到

$$
\begin{aligned}
\mathbf u(t)&=e^{\alpha t}(\mathbf p\cos\beta t-\mathbf q\sin\beta t),\\
\mathbf w(t)&=e^{\alpha t}(\mathbf p\sin\beta t+\mathbf q\cos\beta t).
\end{aligned}
$$

这两条解在 $t=0$ 时分别取值 $\mathbf p,\mathbf q$。若这两个向量线性相关，原特征向量就能写成某个非零实向量的复数倍。这会使实矩阵把一个非零实向量映成非实向量，与 $A$ 为实矩阵矛盾。因此两条实解线性无关。共轭的特征向量给出相同的实部和互为相反数的虚部，因此每对共轭解只需处理其中一条。

**重特征值**　若特征多项式含有因子 $(r-\lambda)^m$，且除去这个因子后所得多项式在 $\lambda$ 处不为零，就称 $m$ 为该特征值的**代数重数**。当 $m>1$ 时，称 $\lambda$ 为重特征值。对应特征向量中最多能选出的线性无关向量个数，称为**几何重数**。

**矩阵不能对角化时，怎样补足独立解？**　求 $n$ 维系统 $\mathbf x'=A\mathbf x$ 的通解，需要 $n$ 条线性无关的解。用特征向量法求解时，每个特征向量 $\mathbf v$ 给出一条指数解 $e^{\lambda t}\mathbf v$。要靠这种形式凑齐一组基本解，就需要 $n$ 个线性无关的特征向量，恰好可以将它们排成可逆矩阵 $P$，使 $P^{-1}AP$ 成为对角矩阵。

在复数范围内，若每个特征值的几何重数都等于代数重数，即使有重根，矩阵也能对角化。若某个特征值的几何重数小于代数重数，就找不齐 $n$ 个独立特征向量，矩阵无法对角化。此时解空间仍有 $n$ 维，缺少的是特征向量法尚未构造出的那些解。

**从缺少一条解的情形入手**　设二阶矩阵 $A$ 有二重实特征值 $\lambda$，但只有一个独立的特征方向。取对应的特征向量 $\mathbf v_1$，已得到第一条解 $\mathbf u_1=e^{\lambda t}\mathbf v_1$。同一方向上的其他特征向量只会给出它的常数倍。

为了找第二条解，保留指数因子，允许乘在它后面的向量随时间变化。令 $\mathbf x=e^{\lambda t}\mathbf z(t)$，代入原方程并约去指数因子，得到

$$
\lambda\mathbf z+\mathbf z'=A\mathbf z,
\qquad
\mathbf z'=(A-\lambda I)\mathbf z.
$$

常向量只能给出原来的特征向量解。再试最简单的非常值形式 $\mathbf z(t)=\mathbf v_2+t\mathbf v_1$。左边求导得到 $\mathbf v_1$，右边含 $t$ 的项因 $(A-\lambda I)\mathbf v_1=\mathbf0$ 而消失。因此只需求解

$$
\boxed{(A-\lambda I)\mathbf v_2=\mathbf v_1.}
$$

**广义特征向量与 Jordan 链**　对刚求得的 $\mathbf v_2$ 再作用一次 $A-\lambda I$，便有 $(A-\lambda I)^2\mathbf v_2=(A-\lambda I)\mathbf v_1=\mathbf0$。一般地，若非零向量 $\mathbf v$ 满足 $(A-\lambda I)^k\mathbf v=\mathbf0$，其中 $k$ 为某个正整数，就称它为 $\lambda$ 对应的广义特征向量。取 $k=1$ 时得到普通特征向量。

由构造可知，第二条解为 $\mathbf u_2=e^{\lambda t}(\mathbf v_2+t\mathbf v_1)$。若 $\mathbf v_2$ 是 $\mathbf v_1$ 的常数倍，则 $(A-\lambda I)\mathbf v_2$ 应为零，与它等于非零向量 $\mathbf v_1$ 矛盾。因此两条解在 $t=0$ 时的取值 $\mathbf v_1,\mathbf v_2$ 线性无关，正好组成一组基本解。通解为

$$
\boxed{\mathbf x(t)=c_1e^{\lambda t}\mathbf v_1+
c_2e^{\lambda t}(\mathbf v_2+t\mathbf v_1).}
$$

高维系统可能还缺少更多独立解。为此，可以把求 $\mathbf v_2$ 的步骤继续下去，逐次寻找能被 $A-\lambda I$ 映到前一个向量的广义特征向量。


从普通特征向量 $\mathbf v_1$ 出发，若后续向量依次满足 $(A-\lambda I)\mathbf v_j=\mathbf v_{j-1}$，就称这组向量为一条 **Jordan 链**。若当前链的末向量是 $\mathbf v_j$，只需检验 $(A-\lambda I)\mathbf w=\mathbf v_j$ 是否有解。有解时可取 $\mathbf v_{j+1}=\mathbf w$。若无解，说明当前选取的链到此为止。

沿着这条链，怎样继续构造独立解？先看链中第三个向量。由 $(A-\lambda I)\mathbf v_3=\mathbf v_2$，我们需要在 $\mathbf v_3$ 后加上 $t\mathbf v_2$。但 $A$ 作用在 $t\mathbf v_2$ 上又会多出 $t\mathbf v_1$，所以还要补上一个求导后等于 $t\mathbf v_1$ 的项，即 $\tfrac12t^2\mathbf v_1$。于是第三条解为

$$
\mathbf u_3(t)=e^{\lambda t}
\left(\mathbf v_3+t\mathbf v_2+\frac{t^2}{2}\mathbf v_1\right).
$$

从 $\mathbf v_j$ 依次写到 $\mathbf v_{j-1},\mathbf v_{j-2},\ldots$ 时，每个新系数都是前一个系数从 $0$ 到 $t$ 的积分，依次得到 $1,t,t^2/2!,t^3/3!,\ldots$。对链中第 $j$ 个向量，相应的解为

$$
\mathbf u_j(t)=e^{\lambda t}\sum_{k=0}^{j-1}\frac{t^k}{k!}\mathbf v_{j-k}.
$$

逐项求导时，$t^k/k!$ 的导数为 $t^{k-1}/(k-1)!$（$k\ge1$），恰好对应链中向前移动一位。下文介绍的 Jordan 标准型定理保证，在复数范围内，总能用若干条 Jordan 链组成一组基。若一条链不够，就选取多条链，使所有链向量合在一起线性无关并构成一组基。对非实特征值的链，仍按共轭配对取实部和虚部，最终得到 $n$ 条线性无关的实解。

**重根次数与链长**　链长是指一条 Jordan 链中的向量个数。把矩阵化为下文介绍的 Jordan 标准型后，每个 Jordan 块对应一条链。设特征值 $\lambda$ 对应的各条链长为 $k_1,\ldots,k_g$。每个 $k_j$ 阶块给特征多项式贡献因子 $(r-\lambda)^{k_j}$，又各自提供一个独立的普通特征向量。因此

$$
\boxed{\text{代数重数}=k_1+\cdots+k_g,\qquad
\text{几何重数}=g.}
$$

例如，三重根可以对应一条长度为 $3$ 的链，也可以对应长度为 $2$ 和 $1$ 的两条链，或三条长度为 $1$ 的链。只有几何重数为 $1$ 时，全部三个向量才在同一条链上。


**Jordan 标准型**　在复数范围内，对任意 $n$ 阶矩阵 $A$，都可以找到一个可逆矩阵 $P$，使得

$$
\boxed{P^{-1}AP=J=
\begin{bmatrix}
J_{m_1}(\lambda_1)&&0\\
&\ddots&\\
0&&J_{m_s}(\lambda_s)
\end{bmatrix}.}
$$

这里 $J$ 称为 $A$ 的 Jordan 标准型。它由 $s$ 个小方阵沿主对角线排列而成，各块以外的元素都是零。第 $k$ 块的阶数是 $m_k$，各块阶数之和为 $n$。不同块可以对应同一个特征值。

从换基的角度来看，矩阵 $P$ 的各列构成一组新基。当 $A$ 可以对角化时，可以选取普通特征向量构成一组基。当线性无关的普通特征向量不足 $n$ 个时，就需要借助广义特征向量。此时可以选取若干条 Jordan 链，使它们的全部向量恰好构成一组基。把各条链依次排好，每条链内的向量按链的顺序排列，就得到矩阵 $P$ 的各列。

**<span id="jordan-block">Jordan 块</span>**　每个小方阵 $J_m(\lambda)$ 的主对角线都是 $\lambda$，紧邻主对角线上方的一排元素都是 $1$，其余元素为 $0$。例如

$$
J_1(\lambda)=[\lambda],\qquad
J_3(\lambda)=
\begin{bmatrix}
\lambda&1&0\\
0&\lambda&1\\
0&0&\lambda
\end{bmatrix}.
$$

当每个块都只有一阶时，$J$ 就是对角矩阵。

**为什么一条链对应一个块**　为了说明 Jordan 链如何决定矩阵 $J$ 的结构，先考察换基后矩阵的每一列表示什么。由 $P^{-1}AP=J$ 可得 $AP=PJ$。左边是把 $A$ 分别作用到每个基向量上。右边是用 $J$ 的各列作为系数，对 $P$ 的列向量作线性组合。因此，**新矩阵的第 $j$ 列就是第 $j$ 个基向量经过 $A$ 作用后，在新基下的坐标**。

取一条长度为 $m$ 的Jordan 链 $\mathbf v_1,\ldots,\mathbf v_m$，把它们按链的顺序放在 $P$ 的前 $m$ 列。由链的定义，

$$
\begin{aligned}
(A-\lambda I)\mathbf v_1&=\mathbf0,\\
(A-\lambda I)\mathbf v_j&=\mathbf v_{j-1},\qquad 2\le j\le m.
\end{aligned}
$$

第一式给出 $A\mathbf v_1=\lambda\mathbf v_1$，所以第一列只有第一行的系数为 $\lambda$，其余系数都为零。第二式移项得到

$$
\boxed{A\mathbf v_j=1\cdot\mathbf v_{j-1}+\lambda\mathbf v_j.}
$$

按基向量的排列顺序读出系数，$\mathbf v_{j-1}$ 的系数 $1$ 填在第 $j$ 列的第 $j-1$ 行，$\mathbf v_j$ 的系数 $\lambda$ 填在第 $j$ 行。其余基向量都没有出现，对应位置填 $0$。由于第 $j-1$ 行恰好在第 $j$ 行上方，这些 $1$ 就排在主对角线的正上方。

以长度为三的链为例，在这三个向量张成的空间中，依次写出三个像的坐标：

$$
\begin{aligned}
A\mathbf v_1&=\lambda\mathbf v_1
&&\longrightarrow \begin{bmatrix}\lambda\\0\\0\end{bmatrix},\\
A\mathbf v_2&=\mathbf v_1+\lambda\mathbf v_2
&&\longrightarrow \begin{bmatrix}1\\\lambda\\0\end{bmatrix},\\
A\mathbf v_3&=\mathbf v_2+\lambda\mathbf v_3
&&\longrightarrow \begin{bmatrix}0\\1\\\lambda\end{bmatrix}.
\end{aligned}
$$

把这三列并排，就得到 $J_3(\lambda)$。每条链中的向量经过 $A$ 作用后，只用本链的向量就能表示，所以不同链之间的系数都是零。把各条链依次排成一组基，就得到由各个Jordan 块组成的 $J$。

**换基与分块求解**　令 $\mathbf x=P\mathbf z$，则 $\mathbf x'=A\mathbf x$ 化为 $\mathbf z'=J\mathbf z$。不同块之间的系数为零，因此可以分块求解。例如对三阶块 $J_3(\lambda)$，方程组为

$$
\begin{cases}
z_1'=\lambda z_1+z_2,\\
z_2'=\lambda z_2+z_3,\\
z_3'=\lambda z_3.
\end{cases}
$$

从最后一式解出 $z_3$，再依次代回求 $z_2$ 和 $z_1$。主对角线上方的两个 $1$，正好对应前两条方程中多出的 $z_2$ 和 $z_3$。

## 矩阵指数

对常系数齐次系统 $\mathbf x'=A\mathbf x$，我们希望找到一个矩阵，将初始状态 $\mathbf x_0$ 直接变成 $\mathbf x(t)$。

**定义**　设 $A$ 是 $n$ 阶常矩阵，$s$ 是实数。普通指数函数可以展开成 $e^z=1+z+z^2/2!+\cdots$。这种按变量的幂次排列的无穷和称为幂级数。把 $z$ 换成 $sA$，常数 $1$ 换成单位矩阵 $I$，就得到矩阵指数的定义

$$
\boxed{e^{sA}=\sum_{k=0}^{\infty}\frac{s^k A^k}{k!}
=I+sA+\frac{s^2}{2!}A^2+\cdots.}
$$

这里 $A^0=I$，$A^2=AA$，各次幂都用矩阵乘法计算。为什么能像普通指数函数那样逐项求导？设 $M$ 是 $A$ 中各元素绝对值的最大值。矩阵乘法每次要把 $n$ 项相加，因此 $A^k$ 的每个元素的绝对值至多为 $(nM)^k$。于是每个位置上的级数逐项取绝对值后，都由 $e^{nM|s|}$ 的相应各项控制。它们对所有实数 $s$ 都收敛，按幂级数的求导法则可以分别逐项求导。

**矩阵指数与初值问题**　对 $s$ 逐项求导，常数项 $I$ 消失，其余各项都能提出一个 $A$，于是

$$
\frac{\mathrm d}{\mathrm ds}e^{sA}
=\sum_{k=1}^{\infty}\frac{s^{k-1}A^k}{(k-1)!}
=Ae^{sA}.
$$

令 $s=t-t_0$，则矩阵 $E(t)=e^{(t-t_0)A}$ 满足 $E'=AE$ 和 $E(t_0)=I$。它的各列分别是以单位矩阵各列为初始状态向量的解，所以 $E$ 正是系统 $\mathbf x'=A\mathbf x$ 在 $t_0$ 处的主基本解矩阵。给定 $\mathbf x(t_0)=\mathbf x_0$，便有

$$
\boxed{\mathbf x(t)=e^{(t-t_0)A}\mathbf x_0.}
$$

**时间相加与逆矩阵**　先经过时长 $s$，再经过时长 $r$，与直接经过时长 $s+r$ 得到同一状态。由于这个关系对所有初始状态都成立，

$$
e^{rA}e^{sA}=e^{(r+s)A},\qquad (e^{sA})^{-1}=e^{-sA}.
$$

第二式由取 $r=-s$ 得到。更一般地，若两个方阵满足 $BC=CB$，就称它们**可交换**。此时可以按二项式公式展开 $(B+C)^k$，将级数按次数合并可得 $e^{B+C}=e^Be^C$。一般矩阵乘法与顺序有关，使用这个拆分公式前应先检查可交换条件。

**用对角化计算**　若 $A=PDP^{-1}$，则 $A^k=PD^kP^{-1}$。代入级数，得到 $e^{sA}=Pe^{sD}P^{-1}$。当 $D$ 是对角矩阵时，各次幂只需对角线上各元素分别乘方，因此

$$
D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)
\quad\Longrightarrow\quad
e^{sD}=\operatorname{diag}(e^{s\lambda_1},\ldots,e^{s\lambda_n}).
$$

**用 Jordan 块计算**　若 $A=PJP^{-1}$，同样有 $e^{sA}=Pe^{sJ}P^{-1}$。当 $J$ 由若干 Jordan 块沿对角线排列而成时，各块可以分别计算。对一个 $m$ 阶块，写成 $J_m(\lambda)=\lambda I+N$。其中 $N$ 仅在主对角线紧上方有一排 $1$，每乘一次 $N$，非零元素就向右移动一列，所以 $N^m=0$。

由于 $\lambda I$ 与 $N$ 可交换，指数可以拆开，而 $N$ 的高次幂全部为零，于是

$$
e^{sJ_m(\lambda)}
=e^{s\lambda}\sum_{k=0}^{m-1}\frac{s^k}{k!}N^k.
$$

特别地，二阶块满足 $e^{sJ_2(\lambda)}=e^{s\lambda}\begin{bmatrix}1&s\\0&1\end{bmatrix}$。取 $s=t-t_0$，将这个矩阵乘以初始状态向量 $(a,b)^{\mathsf T}$，得到 $x_1(t)=(a+sb)e^{s\lambda}$ 和 $x_2(t)=be^{s\lambda}$。

## 非齐次线性微分方程组的求解

设 $A(t)$ 和 $\mathbf f(t)$ 在区间 $J$ 上连续。对于 $\mathbf x'=A(t)\mathbf x+\mathbf f(t)$，已知对应齐次系统的基本解矩阵 $\Phi(t)$ 后，还需找出一条非齐次特解。

**常数变易法**　齐次通解为 $\Phi(t)\mathbf c$。现在把常数向量换成待求的向量函数，写成 $\mathbf x(t)=\Phi(t)\mathbf c(t)$。由于 $\Phi(t)$ 处处可逆，任意解都能这样表示，只需取 $\mathbf c(t)=\Phi(t)^{-1}\mathbf x(t)$。

对乘积求导，再代入原方程，得到

$$
\Phi'(t)\mathbf c(t)+\Phi(t)\mathbf c'(t)
=A(t)\Phi(t)\mathbf c(t)+\mathbf f(t).
$$

由 $\Phi'=A(t)\Phi$，两边第一项抵消。左乘 $\Phi(t)^{-1}$，得到

$$
\boxed{\mathbf c'(t)=\Phi(t)^{-1}\mathbf f(t).}
$$

右边已经是已知的向量函数。对每个分量从 $t_0$ 积分到 $t$，用 $\tau$ 表示积分变量，得到

$$
\mathbf c(t)=\mathbf c(t_0)+
\int_{t_0}^{t}\Phi(\tau)^{-1}\mathbf f(\tau)\,\mathrm d\tau.
$$

**特解与通解**　取 $\mathbf c(t_0)=\mathbf0$，再乘回 $\Phi(t)$，就得到一条在 $t_0$ 取零向量的特解

$$
\boxed{\mathbf x_p(t)=\Phi(t)
\int_{t_0}^{t}\Phi(\tau)^{-1}\mathbf f(\tau)\,\mathrm d\tau.}
$$

让 $\mathbf c(t_0)$ 取遍所有常数向量，就得到通解 $\mathbf x(t)=\Phi(t)\mathbf c(t_0)+\mathbf x_p(t)$。

**给定初始状态时的解**　若 $\mathbf x(t_0)=\mathbf x_0$，则 $\mathbf c(t_0)=\Phi(t_0)^{-1}\mathbf x_0$。代回后，将与积分变量无关的 $\Phi(t)$ 移入积分号，得到

$$
\boxed{\begin{aligned}
\mathbf x(t)={}&\Phi(t)\Phi(t_0)^{-1}\mathbf x_0\\
&+\int_{t_0}^{t}\Phi(t)\Phi(\tau)^{-1}\mathbf f(\tau)\,\mathrm d\tau.
\end{aligned}}
$$

第一项是从给定初始状态出发的齐次解。第二项在 $t=t_0$ 时为零，表示非齐次项对解的贡献。

**常系数情形**　若 $A$ 是常矩阵，可取 $\Phi(t)=e^{tA}$。由矩阵指数的乘法公式，$\Phi(t)\Phi(\tau)^{-1}=e^{(t-\tau)A}$，所以

$$
\boxed{\begin{aligned}
\mathbf x(t)={}&e^{(t-t_0)A}\mathbf x_0\\
&+\int_{t_0}^{t}e^{(t-\tau)A}\mathbf f(\tau)\,\mathrm d\tau.
\end{aligned}}
$$

**待定系数法**　当 $A$ 为常矩阵，且非齐次项由多项式、指数函数、正弦和余弦的有限次乘积与求和构成时，可以根据求导后会出现的函数选取特解形式，再代回原方程比较系数。例如 $\mathbf f(t)=e^{\mu t}\mathbf b$，其中 $\mu$ 是常数，$\mathbf b$ 是常向量。试取 $\mathbf x_p=e^{\mu t}\mathbf v$，便得到

$$
(\mu I-A)\mathbf v=\mathbf b.
$$

若 $\mu$ 不是 $A$ 的特征值，直接解出 $\mathbf v$ 即可。若 $\mu$ 是特征值，先检查这个方程是否有解。无解时，先试取 $\mathbf x_p=e^{\mu t}(\mathbf v_0+t\mathbf v_1)$。求导会多出一项 $e^{\mu t}\mathbf v_1$。代入并约去指数因子，分别比较 $t$ 的系数和常数项，得到

$$
(\mu I-A)\mathbf v_1=\mathbf0,\qquad
(\mu I-A)\mathbf v_0+\mathbf v_1=\mathbf b.
$$

若这两式仍无法同时满足，可把 $\mathbf v$ 换成关于 $t$ 的向量多项式，从二次开始逐步提高次数，代回比较各次幂的系数。

**例**　求 $x_1'=-x_1+1,\ x_2'=x_1-2x_2$ 满足 $\mathbf x(0)=\mathbf0$ 的解。

1. 对应齐次系统的矩阵为 $\begin{bmatrix}-1&0\\1&-2\end{bmatrix}$。特征值 $-1,-2$ 分别对应特征向量 $(1,1)^{\mathsf T}$ 和 $(0,1)^{\mathsf T}$，因此齐次通解为
   $$
   \mathbf x_h=c_1 e^{-t}\begin{bmatrix}1\\1\end{bmatrix}
   +c_2 e^{-2t}\begin{bmatrix}0\\1\end{bmatrix}.
   $$
2. 非齐次项是常向量，试取常值特解 $(a,b)^{\mathsf T}$。令导数为零，得到 $-a+1=0$ 和 $a-2b=0$，所以 $\mathbf x_p=(1,1/2)^{\mathsf T}$。
3. 将两部分相加，代入初值得 $1+c_1=0$ 和 $1/2+c_1+c_2=0$，故 $c_1=-1,\ c_2=1/2$。所求解为
   $$
   \boxed{x_1=1-e^{-t},\qquad x_2=\tfrac12(1-e^{-t})^2.}
   $$

在 $t=0$ 时两个分量均为零。分别求导得 $x_1'=e^{-t}=1-x_1$、$x_2'=e^{-t}(1-e^{-t})=x_1-2x_2$，与原方程一致。

## 变系数线性微分方程组的求解

仍假设 $A(t)$ 和 $\mathbf f(t)$ 的各分量在区间 $J$ 上连续。推导常数变易公式时只用到了 $\Phi'=A(t)\Phi$ 和 $\Phi$ 可逆，因此当 $A(t)$ 随时间变化时，公式依然适用。求解的主要困难在于怎样得到齐次系统的基本解矩阵。若方程可以逐个求解，直接代回往往更简便。

**三角形方程组**　若系数矩阵主对角线下方的元素全为零，就称它为上三角矩阵。此时最后一条方程只含最后一个未知函数，解出它后，倒数第二条方程也只剩一个未知函数。依次向上代回，就把系统化成一系列一阶线性方程。下三角系统则从第一条开始，依次向下求解。

**例**　求系统 $x_1'=tx_1+x_2,\ x_2'=1$ 满足 $\mathbf x(0)=(a,b)^{\mathsf T}$ 的解。先由第二式得到 $x_2=b+t$，代入第一式得

$$
x_1'-tx_1=b+t.
$$

为了把左边合成 $(m x_1)'=mx_1'+m'x_1$，乘上的函数 $m$ 要满足 $m'=-tm$。积分得到一个可用的积分因子 $m=e^{-t^2/2}$。两边乘以它，得到 $(e^{-t^2/2}x_1)'=(b+t)e^{-t^2/2}$。从 $0$ 积分到 $t$ 并代入初值，得到

$$
\boxed{\begin{aligned}
x_2(t)&=b+t,\\
x_1(t)&=e^{t^2/2}\left[a+\int_0^t(b+\tau)e^{-\tau^2/2}\,\mathrm d\tau\right].
\end{aligned}}
$$

**由齐次解构造基本解矩阵**　从系统 $x_1'=tx_1+x_2,\ x_2'=1$ 中去掉非齐次项，第二式变成 $x_2'=0$，所以 $x_2=b$。第一式 $x_1'-tx_1=b$ 仍乘以积分因子 $e^{-t^2/2}$，得到

$$
x_1=e^{t^2/2}\left(a+b\int_0^t e^{-\tau^2/2}\,\mathrm d\tau\right).
$$

分别取 $(a,b)=(1,0)$ 和 $(0,1)$。第一组初始状态给出第一列，此时 $x_2=0$。第二组给出第二列，此时 $x_2=1$。把这两条向量解并排，就得到在 $0$ 处归一化的基本解矩阵。记 $E(t)=e^{t^2/2}$、$F(t)=\int_0^t e^{-\tau^2/2}\,\mathrm d\tau$，则

$$
\Phi_0(t)=\begin{bmatrix}E(t)&E(t)F(t)\\0&1\end{bmatrix},
\qquad
\Phi_0(t)^{-1}=\begin{bmatrix}1/E(t)&-F(t)\\0&1\end{bmatrix}.
$$

**用常数变易法核对**　原系统的非齐次项为 $(0,1)^{\mathsf T}$，左乘 $\Phi_0(t)^{-1}$ 后得到 $(-F(t),1)^{\mathsf T}$。于是常数变易法给出

$$
\mathbf x(t)=\Phi_0(t)
\begin{bmatrix}a-\int_0^t F(\tau)\,\mathrm d\tau\\ b+t\end{bmatrix}.
$$

第二分量为 $b+t$。第一分量为 $E(t)[a+bF(t)+tF(t)-\int_0^t F(\tau)\,\mathrm d\tau]$。再用分部积分公式将 $tF(t)-\int_0^t F(\tau)\,\mathrm d\tau$ 化为 $\int_0^t \tau e^{-\tau^2/2}\,\mathrm d\tau$，就得到逐个求解时的结果。

**什么时候可以直接用矩阵指数**　设 $B(t)=\int_{t_0}^t A(\tau)\,\mathrm d\tau$。要使 $e^{B(t)}$ 成为主基本解矩阵，需要它满足 $(e^{B(t)})'=A(t)e^{B(t)}$。困难从平方项就开始出现。由乘积求导法则，

$$
\frac{\mathrm d}{\mathrm dt}B(t)^2=A(t)B(t)+B(t)A(t).
$$

只有在 $A(t)$ 与 $B(t)$ 可交换时，右边才等于 $2A(t)B(t)$。若对每个 $t$ 都有 $A(t)B(t)=B(t)A(t)$，同理可得 $(B^k)'=kA(t)B^{k-1}$，于是逐项求导便得到所需等式。又因 $B(t_0)=0$，所以在这个条件下

$$
\boxed{\Phi_0(t)=\exp\left(\int_{t_0}^t A(\tau)\,\mathrm d\tau\right).}
$$

一个便于检查的充分条件是任意两个时刻的系数矩阵都可交换。例如 $A(t)=a(t)C$，其中 $C$ 是常矩阵，则任意两个时刻的矩阵乘积都是 $C^2$ 的数倍，交换次序后结果相同。

**一般情形**　若无法直接写出基本解矩阵，仍可逐列求解以单位矩阵各列为初始状态的齐次系统。若只关心某个给定初值对应的解，也可以直接对原系统做数值计算，按时间步长逐步近似各时刻的状态。


## 二维相图与稳定性

考虑二维常系数齐次系统
$$
\mathbf x'=A\mathbf x,\qquad
A=\begin{bmatrix}a&b\\c&d\end{bmatrix},\qquad
\mathbf x(t)=\begin{bmatrix}x_1(t)\\x_2(t)\end{bmatrix}.
$$
以下设 $A$ 为实矩阵，讨论时间向前增加时解的变化。

**相平面**　以 $x_1$ 为横坐标、$x_2$ 为纵坐标的平面称为相平面。平面上的一个点表示系统在某一时刻的完整状态。例如，高阶方程改写为 $x_1=y,\ x_2=y'$ 后，点的两个坐标分别给出函数值和导数值。

**相轨迹**　给定初始状态后，点 $(x_1(t),x_2(t))$ 随时间走过的路径称为一条相轨迹。经过点 $(x_1,x_2)$ 时，两个分量的变化率组成向量
$$
\mathbf x'=(ax_1+bx_2,\ cx_1+dx_2)^{\mathsf T}.
$$
只要这个向量非零，它就沿着轨迹的切线指向时间增加的方向。若 $x_1'\ne0$，还可用 $\mathrm dx_2/\mathrm dx_1=x_2'/x_1'$ 求轨迹的斜率。斜率给出切线的倾斜程度，箭头的朝向则由两个导数的符号确定。

**相图**　在同一相平面内画出一组有代表性的轨迹并标上时间方向，就得到相图。由于系统的右端只取决于当前状态，同一点出发的后续运动由唯一性定理确定，所以不同轨迹不会交叉。

**平衡点**　若从某个状态 $\mathbf x_*$ 出发，解始终保持在该状态，就称它为平衡点。将常值解代入方程可得
$$
\boxed{A\mathbf x_*=\mathbf0.}
$$
原点一定是平衡点。若 $\det A\ne0$，原点是唯一的平衡点。若 $\det A=0$，还存在非零平衡点。

**特征方向**　若 $A\mathbf v=\lambda\mathbf v$，其中 $\lambda$ 为实数，$\mathbf v$ 为非零实向量，则从 $\mathbf x(0)=k\mathbf v$ 出发的解为 $\mathbf x(t)=ke^{\lambda t}\mathbf v$。因此沿 $\mathbf v$ 的直线上的点始终留在这条直线上。画图时可以先画出这些直线。$\lambda<0$ 时箭头指向原点，$\lambda>0$ 时箭头背离原点，$\lambda=0$ 时整条直线上的点都是平衡点。

**稳定**　以原点为例。先任选一个以原点为圆心、半径为 $\varepsilon>0$ 的圆。如果总能找到一个半径 $\delta>0$，使从半径 $\delta$ 的圆内出发的所有轨迹，今后始终留在半径 $\varepsilon$ 的圆内，就称原点稳定。用 $\|\mathbf x\|=\sqrt{x_1^2+x_2^2}$ 表示点到原点的距离，定义可以写成
$$
\boxed{\begin{gathered}
\forall\varepsilon>0,\quad\exists\delta>0,\\
\|\mathbf x(0)\|<\delta\ \Longrightarrow\
\|\mathbf x(t)\|<\varepsilon\quad(t\ge0).
\end{gathered}}
$$

**渐近稳定**　若原点稳定，并且从原点附近某个圆内出发的所有解都满足 $\lim_{t\to+\infty}\mathbf x(t)=\mathbf0$，就称原点渐近稳定。稳定要求轨迹始终留在指定范围内，渐近稳定还要求到原点的距离最终趋于零。

**不稳定**　若存在一个固定的圆，无论把初始范围缩得多小，总能找到一条从该范围内出发并在某一时刻到达或越过圆周的轨迹，就称原点不稳定。

**鞍点**　两个实特征值一正一负时，原点称为鞍点。沿负特征值对应的方向，轨迹趋向原点。沿正特征值对应的方向，任意靠近原点的非零初始状态都会远离原点，因此鞍点不稳定。

取 $A=\operatorname{diag}(1,-1)$，则 $x_1=c_1e^t,\ x_2=c_2e^{-t}$。两式相乘得 $x_1x_2=c_1c_2$。当两个初始分量均非零时，轨迹是双曲线的一支，沿箭头方向 $|x_1|$ 增大、$|x_2|$ 减小。

<div style="text-align:center"><img src="./phase-portraits/saddle.svg" alt="鞍点相图" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**结点**　两个实特征值同号且不同，原点为结点。两个特征方向上的解同时衰减或同时增长。取 $A=\operatorname{diag}(-1,-2)$，有 $x_1=c_1e^{-t},\ x_2=c_2e^{-2t}$。若 $c_1\ne0$，消去 $t$ 得
$$
x_2=\frac{c_2}{c_1^2}x_1^2.
$$
第二分量衰减得更快，因此这类轨迹接近原点时与横轴相切。若 $c_1=0$，轨迹始终在纵轴上。所有解都趋向原点，原点是渐近稳定的结点。

<div style="text-align:center"><img src="./phase-portraits/sink.svg" alt="稳定结点相图" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

将矩阵换成 $A=\operatorname{diag}(1,2)$，相当于把原系统的变化率向量全部反向。轨迹形状相同，箭头方向相反，原点成为不稳定结点。

<div style="text-align:center"><img src="./phase-portraits/source.svg" alt="不稳定结点相图" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**中心与螺旋点**　当特征值为 $\alpha\pm i\beta$（$\beta\ne0$）时，解中同时含有振荡因子和指数因子。为了看清两者各自的作用，先取
$$
A=\begin{bmatrix}\alpha&-\beta\\\beta&\alpha\end{bmatrix}.
$$
在原点以外，用极坐标 $x_1=r\cos\theta,\ x_2=r\sin\theta$ 表示状态。这里 $r$ 是到原点的距离，$\theta$ 是从横轴正向逆时针量起的角。由 $r^2=x_1^2+x_2^2$ 求导可得 $2rr'=2x_1x_1'+2x_2x_2'$。要算角速度，先对两个坐标分别求导，

$$
\begin{aligned}
x_1'&=r'\cos\theta-r\theta'\sin\theta,\\
x_2'&=r'\sin\theta+r\theta'\cos\theta.
\end{aligned}
$$

用第二式乘 $x_1$，减去第一式乘 $x_2$，含 $r'$ 的项恰好抵消，剩下 $x_1x_2'-x_2x_1'=r^2\theta'$。再把原方程 $x_1'=\alpha x_1-\beta x_2$ 和 $x_2'=\beta x_1+\alpha x_2$ 代入，得到
$$
\begin{aligned}
r'&=\frac{x_1x_1'+x_2x_2'}r=\alpha r,\\
\theta'&=\frac{x_1x_2'-x_2x_1'}{r^2}=\beta.
\end{aligned}
$$
所以 $r(t)=r(0)e^{\alpha t}$，$\theta(t)=\theta(0)+\beta t$。对这里的矩阵，$\beta>0$ 时逆时针转动，$\beta<0$ 时顺时针转动。

**中心**　若平衡点附近的非平衡轨迹都是围绕它的闭合曲线，就称它为中心。取 $\alpha=0,\ \beta=1$，则 $A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$。半径始终等于初始半径，所以原点稳定，但不渐近稳定。

<div style="text-align:center"><img src="./phase-portraits/center.svg" alt="中心相图" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**稳定螺旋点**　轨迹绕平衡点旋转并逐渐向它靠拢时，称该点为稳定螺旋点。取 $\alpha=-1,\ \beta=3$，即 $A=\begin{bmatrix}-1&-3\\3&-1\end{bmatrix}$。半径按 $e^{-t}$ 衰减，原点渐近稳定。

<div style="text-align:center"><img src="./phase-portraits/spiral-in.svg" alt="稳定螺旋点相图" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**不稳定螺旋点**　轨迹一边旋转一边远离平衡点时，称该点为不稳定螺旋点。取 $\alpha=1,\ \beta=3$，即 $A=\begin{bmatrix}1&-3\\3&1\end{bmatrix}$。半径按 $e^t$ 增长，由 $\theta'=3>0$ 可知轨迹逆时针旋转。

<div style="text-align:center"><img src="./phase-portraits/spiral-out.svg" alt="不稳定螺旋点相图" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**一般坐标下的轨迹**　对具有一对非实特征值的实矩阵，可以用复特征向量的实部和虚部构造一组实基。具体地，若 $A(\mathbf p+i\mathbf q)=(\alpha+i\beta)(\mathbf p+i\mathbf q)$，比较实部和虚部，得到 $A\mathbf p=\alpha\mathbf p-\beta\mathbf q$ 和 $A\mathbf q=\beta\mathbf p+\alpha\mathbf q$。因此 $A\mathbf p$ 在基 $(\mathbf p,-\mathbf q)$ 下的坐标是 $(\alpha,\beta)^{\mathsf T}$，而 $A(-\mathbf q)$ 的坐标是 $(-\beta,\alpha)^{\mathsf T}$。把这两个坐标排成列，取 $P=[\mathbf p,-\mathbf q]$ 就有
$$
P^{-1}AP=\begin{bmatrix}\alpha&-\beta\\\beta&\alpha\end{bmatrix}.
$$
换回原坐标后，圆可能变成椭圆，旋转方向也可能反转。可逆线性换元保持轨迹的闭合性和原点的稳定性。因此可以用特征值判断类型，画箭头时再代入原方程确定方向。

**重特征值**　若两个特征值同为实数 $\lambda\ne0$，还要看有几个独立特征方向。有两个独立特征向量时，$A=\lambda I$，所有非零轨迹都是沿射线运动。只有一个独立特征向量时，在 Jordan 基下解的分量为 $(c_1+c_2t)e^{\lambda t}$ 和 $c_2e^{\lambda t}$，轨迹通常会弯曲。两种情形都属于结点。$\lambda<0$ 时，$te^{\lambda t}$ 也趋于零，原点渐近稳定。$\lambda>0$ 时，原点不稳定。

**零特征值**　若一个特征值为零，另一个为非零实数 $\lambda$，在特征向量组成的基下，两个分量分别为 $c_1$ 和 $c_2e^{\lambda t}$。当 $\lambda<0$ 时，轨迹趋向平衡点所在的直线，原点稳定但不渐近稳定。当 $\lambda>0$ 时，原点不稳定。

若两个特征值都是零，需要区分以下两种情况。

- 当 $A=0$ 时，每个状态都是平衡点，原点稳定但不渐近稳定。
- 当 $A\ne0$ 时，换基后可写成 $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$。由 $x_2'=0,\ x_1'=x_2$ 得 $x_2=c_2,\ x_1=c_1+c_2t$。只要 $c_2\ne0$，无论它多小，$|x_1|$ 最终都会任意大，所以原点不稳定。

<div style="text-align:center"><img src="./phase-portraits/shear.svg" alt="零特征值剪切系统相图" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**用迹与行列式判别**　矩阵的迹是主对角线上各元素之和。记 $T=\operatorname{tr}A=a+d$，$D=\det A=ad-bc$。展开特征方程得
$$
\det(\lambda I-A)=\lambda^2-T\lambda+D=0.
$$
因此 $T=\lambda_1+\lambda_2$，$D=\lambda_1\lambda_2$。记判别式为 $\Delta=T^2-4D$，则 $\Delta$ 的符号决定根是两个不同实根、重实根还是一对共轭复根。先看 $D$，再看 $\Delta$ 和 $T$，就能判断原点的类型。

| 条件 | 原点的类型与稳定性 |
| --- | --- |
| $D<0$ | 鞍点，不稳定 |
| $D>0,\ \Delta>0$ | 结点。$T<0$ 时渐近稳定，$T>0$ 时不稳定 |
| $D>0,\ \Delta=0$ | 重根结点。$T<0$ 时渐近稳定，$T>0$ 时不稳定。轨迹形状还取决于独立特征向量的个数 |
| $D>0,\ \Delta<0$ | $T=0$ 时为中心。$T<0$ 时为稳定螺旋点，$T>0$ 时为不稳定螺旋点 |
| $D=0,\ T\ne0$ | 一条直线上的点都是平衡点。$T<0$ 时原点稳定但不渐近稳定，$T>0$ 时不稳定 |
| $D=0,\ T=0$ | $A=0$ 时原点稳定但不渐近稳定，$A\ne0$ 时原点不稳定 |

**稳定性判据**　对任意维实常系数齐次线性系统，Jordan 块给出的每一项都由指数因子乘以时间的多项式组成。特征值实部为负时，指数衰减使这些项都趋于零。实部为零时，指数因子的模恒为 $1$，此时二阶及以上的 Jordan 块会产生随时间增长的项。由此得到

- 所有特征值的实部都小于零，当且仅当原点渐近稳定。
- 原点稳定，当且仅当所有特征值的实部都不大于零，且实部为零的特征值对应的 Jordan 块全为一阶。
- 若存在实部为正的特征值，或实部为零的特征值对应二阶及以上的 Jordan 块，则原点不稳定。

对二维系统，若两根为实数，$D>0$ 保证它们同号，再由 $T<0$ 知两根都为负。若两根为共轭非实数，则 $D$ 等于其中一根的模的平方，必为正，而 $T$ 是其实部的两倍。反过来，两根实部都为负时也必有 $D>0$ 和 $T<0$。因此
$$
\boxed{\text{原点渐近稳定}\iff T<0\ \text{且}\ D>0.}
$$
