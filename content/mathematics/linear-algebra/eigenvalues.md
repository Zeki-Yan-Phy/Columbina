---
title: "特征值与特征向量"
cssclasses:
  - columbina-note
modified: 2026-12-08
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 865
---

本节默认允许在复数域中求全部特征值（包括实矩阵的复特征值）；讨论实数域上的对角化时，会明确要求实特征值和实基。实矩阵不一定有实特征值。

## 特征值、特征向量与特征方程

**特征值与特征向量的定义**

对 $n$ 阶方阵 $A$，若存在数 $\lambda$ 与非零向量 $\boldsymbol{\xi}$ 使

$$
\boxed{A\boldsymbol{\xi}=\lambda\boldsymbol{\xi}\quad(\boldsymbol{\xi}\ne\mathbf{0})}
$$

则称 $\lambda$ 为 $A$ 的**特征值**，$\boldsymbol{\xi}$ 为 $A$ 的属于（对应）$\lambda$ 的**特征向量**。等价写法 $(\lambda I-A)\boldsymbol{\xi}=\mathbf{0}$。在实数情形中，$\lambda>0$ 时方向不变，$\lambda<0$ 时反向，$\lambda=0$ 时变为零向量。非零要求是定义的一部分：$\boldsymbol{\xi}=\mathbf{0}$ 对任何 $\lambda$ 都成立，不能用来确定特征值。

**特征多项式与特征方程**

$\lambda$ 是特征值 $\iff$ $(\lambda I-A)\mathbf{x}=\mathbf{0}$ 有非零解 $\iff$

$$
\boxed{\det(\lambda I-A)=0\quad(\text{特征方程}),\qquad f(\lambda)=|\lambda I-A|\quad(\text{特征多项式})}
$$

$f(\lambda)$ 是 $\lambda$ 的 $n$ 次多项式，首项 $\lambda^n$，$\lambda^{n-1}$ 的系数为 $-\operatorname{tr}A$，$\lambda$ 的系数为 $(-1)^{n-1}\operatorname{tr}A^*$，常数项为 $(-1)^n|A|$。在复数范围内恰有 $n$ 个根（计重数），它们就是全部特征值；求特征值即解此方程。三角（含对角）矩阵的特征值就是主对角元。

## 哈密顿–凯莱定理

Cayley–Hamilton Theorem（哈密顿–凯莱定理）　设 $A$ 为 $n$ 阶方阵，其特征多项式为

$$
f(\lambda)=|\lambda I-A|
=\lambda^n+a_{n-1}\lambda^{n-1}+\cdots+a_1\lambda+a_0.
$$

则矩阵 $A$ 满足自身的特征方程，即

$$
\boxed{f(A)=A^n+\sum_{j=0}^{n-1}a_jA^j=O}.
$$

特征方程 $f(\lambda)=0$ 的根是 $A$ 的特征值。定理进一步说明，将 $A$ 本身代入**展开后的多项式**，所得结果为 $n$ 阶零矩阵 $O$。这一结论对任意方阵成立，无需要求 $A$ 可逆或可对角化。

**证明**　一阶矩阵 $A=(a)$ 的特征多项式为 $\lambda-a$，显然 $A-aI=O$。以下设 $n\ge 2$。由伴随矩阵恒等式

$$
(\lambda I-A)(\lambda I-A)^*=f(\lambda)I.
$$

伴随矩阵的每个元素都是代数余子式，由 $n-1$ 阶行列式计算得到。行列式展开后，每项至多含有 $n-1$ 个一次因子，故关于 $\lambda$ 的次数不超过 $n-1$。将同次幂的系数排成矩阵，得

$$
(\lambda I-A)^*=B_{n-1}\lambda^{n-1}+\cdots+B_1\lambda+B_0,
$$

其中 $B_0,\ldots,B_{n-1}$ 均为与 $\lambda$ 无关的 $n$ 阶矩阵。代入伴随矩阵恒等式，展开左端得

$$
\begin{aligned}
&(\lambda I-A)(\lambda I-A)^*\\
={}&B_{n-1}\lambda^n\\
&+\sum_{j=1}^{n-1}(B_{j-1}-AB_j)\lambda^j-AB_0.
\end{aligned}
$$

右端为 $f(\lambda)I$。等式对任意 $\lambda$ 成立，比较同次幂的系数，得到

$$
\begin{cases}
B_{n-1}=I,\\
B_{j-1}-AB_j=a_jI,\quad 1\le j\le n-1,\\
-AB_0=a_0I.
\end{cases}
$$

将 $\lambda^j$ 对应的等式两边都左乘 $A^j$，从最高次项到常数项依次得到

$$
\begin{aligned}
A^nB_{n-1}&=A^n,\\
A^jB_{j-1}-A^{j+1}B_j&=a_jA^j,\quad 1\le j\le n-1,\\
-AB_0&=a_0I.
\end{aligned}
$$

各式相加时，每个 $A^{j+1}B_j$ 都出现两次，符号相反，故左端全部抵消，右端恰为 $f(A)$，定理得证。

**<span id="矩阵高次幂降阶">矩阵高次幂的降阶</span>**　由 $f(A)=O$，移项得

$$
A^n=-\sum_{j=0}^{n-1}a_jA^j.
$$

对任意整数 $k\ge n$，两边同乘 $A^{k-n}$，得到递推关系

$$
\boxed{A^k=-\sum_{j=0}^{n-1}a_jA^{k-n+j}}.
$$

反复使用该关系，即可将高次幂表示为 $I,A,\ldots,A^{n-1}$ 的线性组合。

也可以用多项式除法直接降阶。用 $\lambda^k$ 除以 $f(\lambda)$，得到商式 $q(\lambda)$ 和余式 $r(\lambda)$，满足

$$
\lambda^k=q(\lambda)f(\lambda)+r(\lambda),
$$

其中余式的次数低于 $n$，或余式为零。将 $A$ 代入，由 $f(A)=O$ 得

$$
\boxed{A^k=q(A)f(A)+r(A)=r(A)}.
$$

**重根插值法（Hermite 插值）**　已知特征多项式的根和各根的重数时，可以直接确定余式，无需求出商式。记 $g(\lambda)=\lambda^k$，设

$$
r(\lambda)=c_0+c_1\lambda+\cdots+c_{n-1}\lambda^{n-1}.
$$

由 $g-r=qf$，对每个特征根 $\alpha$ 都有 $r(\alpha)=g(\alpha)$。余式有 $n$ 个待定系数。若 $f$ 有 $n$ 个不同的根，分别代入便得到 $n$ 个方程。若有重根，重复代入同一个根只会得到相同的方程，此时不同的函数值条件少于 $n$ 个，无法唯一确定这些系数。

以二重根 $\alpha$ 为例，额外的条件可以通过求导得到。因为 $f(\lambda)$ 含有因子 $(\lambda-\alpha)^2$，把其余因子与商式合并为多项式 $h(\lambda)$，得

$$
g(\lambda)-r(\lambda)=(\lambda-\alpha)^2h(\lambda).
$$

两边对 $\lambda$ 求导，得

$$
\begin{aligned}
g'(\lambda)-r'(\lambda)
&=2(\lambda-\alpha)h(\lambda)\\
&\quad+(\lambda-\alpha)^2h'(\lambda).
\end{aligned}
$$

右端每一项仍含有因子 $\lambda-\alpha$，故 $r'(\alpha)=g'(\alpha)$。可见，二重根处两多项式的函数值和一阶导数都相等。

一般地，若 $\alpha$ 是 $m$ 重根，则 $g-r$ 含有因子 $(\lambda-\alpha)^m$。由乘积求导法则，每求导一次，这个因子的指数至多减少 $1$。因此，当 $0\le j<m$ 时，求导 $j$ 次后的各项都含有因子 $(\lambda-\alpha)^{m-j}$。由于 $m-j\ge 1$，令 $\lambda=\alpha$ 后各项均为零，故

$$
\boxed{r^{(j)}(\alpha)=g^{(j)}(\alpha),\quad j=0,1,\ldots,m-1}.
$$

这里 $j=0$ 表示取函数值。用指定点处的函数值及各阶导数值来确定多项式的方法称为 Hermite 插值法。

**余式的唯一性**　在复数范围内，设 $f$ 的不同根为 $\alpha_1,\ldots,\alpha_s$，对应重数为 $m_1,\ldots,m_s$。由于 $\sum_{i=1}^s m_i=n$，共得到 $n$ 个关于 $c_0,\ldots,c_{n-1}$ 的线性方程。多项式除法所得的余式满足这些方程，故解存在。

设有两个次数低于 $n$ 的多项式都满足上述条件，记它们的差为 $d$。对 $f$ 的任一重数为 $m$ 的根 $\alpha$，两多项式在该点的函数值及直到 $m-1$ 阶的导数值分别相等，故 $d^{(j)}(\alpha)=0$（$0\le j<m$）。在 $d(\lambda)$ 中把 $\lambda$ 写成 $(\lambda-\alpha)+\alpha$，用二项式定理展开并合并同类项，得

$$
d(\lambda)=\sum_{\ell=0}^{n-1}b_\ell(\lambda-\alpha)^\ell.
$$

求导 $j$ 次再令 $\lambda=\alpha$，低于 $j$ 次的项已被求导消去，高于 $j$ 次的项代入后为零，故 $j!b_j=d^{(j)}(\alpha)=0$。于是前 $m$ 个系数全为零，即 $(\lambda-\alpha)^m$ 整除 $d$。

若 $d$ 非零，因子 $(\lambda-\alpha_i)^{m_i}$ 整除 $d$，说明在 $d$ 的因式分解中，$\lambda-\alpha_i$ 至少出现 $m_i$ 次。各根互不相同，这些一次因子可以分别计数，故 $d$ 含有它们的乘积

$$
\prod_{i=1}^s(\lambda-\alpha_i)^{m_i}=f(\lambda).
$$

于是 $d$ 的次数至少为 $n$，但两个次数低于 $n$ 的多项式相减，所得非零多项式的次数至多为 $n-1$，矛盾。因此 $d=0$，余式唯一。

**二阶矩阵的求幂**　设 $k\ge 2$，余式为 $r(\lambda)=a\lambda+b$，则 $A^k=aA+bI$。

若 $f(\lambda)=(\lambda-1)(\lambda-2)$，在两个不同的根处分别取函数值，得

$$
\begin{cases}
a+b=1,\\
2a+b=2^k.
\end{cases}
$$

两式相减得 $a=2^k-1$，代回第一式得 $b=2-2^k$，故

$$
A^k=(2^k-1)A+(2-2^k)I.
$$

若 $f(\lambda)=(\lambda-1)^2$，则在二重根 $1$ 处分别取函数值和一阶导数。由 $r'(\lambda)=a$ 和 $g'(\lambda)=k\lambda^{k-1}$，得

$$
\begin{cases}
a+b=1,\\
a=k.
\end{cases}
$$

于是 $b=1-k$，故

$$
A^k=kA+(1-k)I=I+k(A-I).
$$

两个例子都需要确定两个系数。两个单根各提供一个函数值条件，一个二重根则同时提供一个函数值条件和一个一阶导数条件。

**利用特征多项式求逆矩阵**　若 $A$ 可逆，则特征多项式的常数项 $a_0=(-1)^n|A|\ne0$。将常数项移至右端，并提取公因子 $A$，得

$$
A\left(A^{n-1}+\sum_{j=1}^{n-1}a_jA^{j-1}\right)=-a_0I.
$$

两边同除以 $-a_0$，根据逆矩阵的定义，得到

$$
\boxed{A^{-1}=-\frac1{a_0}\left(A^{n-1}+\sum_{j=1}^{n-1}a_jA^{j-1}\right)}.
$$

其中 $A^0=I$，空和为零，因此公式也适用于一阶矩阵。任意可逆矩阵的逆都可以表示为该矩阵的次数不超过 $n-1$ 的多项式。

**二阶矩阵的特殊形式**　设 $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$，其特征多项式为

$$
\begin{aligned}
f(\lambda)&=\begin{vmatrix}\lambda-a&-b\\-c&\lambda-d\end{vmatrix}\\
&=\lambda^2-(a+d)\lambda+ad-bc\\
&=\lambda^2-(\operatorname{tr}A)\lambda+|A|.
\end{aligned}
$$

由哈密顿–凯莱定理

$$
\boxed{A^2-(\operatorname{tr}A)A+|A|I=O}.
$$

移项并同乘 $A^{k-2}$ 得

$$
\boxed{A^k=(\operatorname{tr}A)A^{k-1}-|A|A^{k-2},\quad k\ge2}.
$$

若 $|A|\ne0$，则由 $A[(\operatorname{tr}A)I-A]=|A|I$ 得

$$
\boxed{A^{-1}=\frac{(\operatorname{tr}A)I-A}{|A|}}.
$$

## 特征值与特征向量的性质

**特征值的性质**

设 $\lambda_1,\dots,\lambda_n$ 为全部特征值（计重数），则

$$
\boxed{\sum_{i=1}^{n}\lambda_i=\operatorname{tr}A,\qquad \prod_{i=1}^{n}\lambda_i=|A|}
$$

其余对应关系（$\boldsymbol{\xi}$ 不变，即同一特征向量）：

1. 若 $A\boldsymbol{\xi}=\lambda\boldsymbol{\xi}$、$\boldsymbol{\xi}\ne\mathbf0$，则对多项式 $f(t)=a_0+a_1t+\cdots+a_mt^m$，

   $$
   \boxed{f(A)\boldsymbol{\xi}=f(\lambda)\boldsymbol{\xi}}.
   $$

   因此 $f(\lambda)$ 是 $f(A)$ 的特征值，$\boldsymbol{\xi}$ 是对应的特征向量；特别地，$A^k$ 对应特征值 $\lambda^k$。
   **推导**：由 $A\boldsymbol{\xi}=\lambda\boldsymbol{\xi}$ 反复作用得 $A^k\boldsymbol{\xi}=\lambda^k\boldsymbol{\xi}$，故

   $$
   f(A)\boldsymbol{\xi}=\sum_{k=0}^m a_kA^k\boldsymbol{\xi}
   =\left(\sum_{k=0}^m a_k\lambda^k\right)\boldsymbol{\xi}
   =f(\lambda)\boldsymbol{\xi}.
   $$

   若 $A$ 可逆，则 $\lambda\ne0$；对负整数 $k$，同样有 $A^k\boldsymbol{\xi}=\lambda^k\boldsymbol{\xi}$。
1. $A$ 可逆当且仅当它的**所有**特征值都非零。若 $A$ 可逆，则 $A^{-1}$ 的特征值为 $1/\lambda$，$A^*$ 的特征值为 $|A|/\lambda$。

在复数域上，若 $\lambda_1,\dots,\lambda_n$ 为 $A$ 的全部特征值（计代数重数），则 $f(A)$ 的全部特征值为

$$
f(\lambda_1),\dots,f(\lambda_n)\quad\text{（计重数）}.
$$

**特征向量的求法与性质**

求属于 $\lambda_0$ 的特征向量即解齐次方程组

$$
(\lambda_0 I-A)\mathbf{x}=\mathbf{0},
$$

其基础解系就是该特征值的一组线性无关特征向量，全部特征向量为该解空间的非零向量。性质：属于同一 $\lambda_0$ 的特征向量的一切非零线性组合仍是特征向量；**互异特征值的特征向量线性无关**；一个非零向量只能属于一个特征值。

## 特征子空间与两种重数

$V_{\lambda_0}=\mathrm{Null}(\lambda_0I-A)=\{\mathbf{x}:(\lambda_0I-A)\mathbf{x}=\mathbf{0}\}$ 称为属于 $\lambda_0$ 的**特征子空间**，其维数即**几何重数**：

$$
\dim V_{\lambda_0}=n-r(\lambda_0I-A);
$$

$\lambda_0$ 在特征方程中的重数称**代数重数** $m_{\lambda_0}$。在复数域计入全部特征值时，

$$
\boxed{1\le\dim V_{\lambda_0}\le m_{\lambda_0},\qquad \sum_{\lambda}m_\lambda=n.}
$$

在所讨论的数域中，先要求特征多项式能完全分解为一次因子；在此条件下，存在某个特征值的几何重数不足代数重数，才是不能对角化的原因。实数域中还可能因存在非实特征值而无法实对角化。

## 特殊矩阵与秩亏矩阵的特征值

**特殊矩阵的特征值**

1. **幂等** $A^2=A$：特征值只能是 $0$ 或 $1$。设 $A\boldsymbol{\xi}=\lambda\boldsymbol{\xi}$（$\boldsymbol{\xi}\ne\mathbf{0}$），两边左乘 $A$ 得 $\lambda^2\boldsymbol{\xi}=A^2\boldsymbol{\xi}=A\boldsymbol{\xi}=\lambda\boldsymbol{\xi}$，即 $(\lambda^2-\lambda)\boldsymbol{\xi}=\mathbf{0}$，由 $\boldsymbol{\xi}\ne\mathbf{0}$ 得 $\lambda^2=\lambda$。$A=I$ 时全为 $1$、$A=O$ 时全为 $0$，故两个值都能取到。

1. **对合** $A^2=I$：同样对 $\lambda^2\boldsymbol{\xi}=A^2\boldsymbol{\xi}=\boldsymbol{\xi}$ 比较系数得 $\lambda^2=1$，即 $\lambda=\pm1$（$A=I$ 全为 $1$，$A=-I$ 全为 $-1$，两个值都能取到）。

1. **幂零**（存在 $k$ 使 $A^k=O$）：若 $A\boldsymbol{\xi}=\lambda\boldsymbol{\xi}$，则 $\lambda^k\boldsymbol{\xi}=A^k\boldsymbol{\xi}=\mathbf{0}$，故 $\lambda=0$。特征值全为零，从而必有 $\operatorname{tr}A=0$、$|A|=0$；但各自都不足以推出幂零：$\mathrm{diag}(1,-1)$ 的迹为零却非幂零，$\mathrm{diag}(1,0)$ 的行列式为零却非幂零。

1. **秩 $1$ 矩阵** $A=\boldsymbol{\alpha}\boldsymbol{\beta}^{T}$（$\boldsymbol{\alpha},\boldsymbol{\beta}\ne\mathbf{0}$）：

   $$
   A\boldsymbol{\alpha}=\boldsymbol{\alpha}\boldsymbol{\beta}^{T}\boldsymbol{\alpha}=(\boldsymbol{\beta}^{T}\boldsymbol{\alpha})\,\boldsymbol{\alpha},
   $$

   即 $\boldsymbol{\beta}^{T}\boldsymbol{\alpha}$ 是一个特征值，$\boldsymbol{\alpha}$ 是对应特征向量。$n\ge2$ 时 $\dim V_0=n-1$，这是零特征值的**几何重数**。计代数重数，全部特征值为

   $$
   \boxed{\boldsymbol{\beta}^{T}\boldsymbol{\alpha},\underbrace{0,\dots,0}_{n-1\text{ 个}}}.
   $$

   这是因为零特征值的代数重数至少为 $n-1$，而全部特征值之和等于 $\operatorname{tr}A=\boldsymbol{\beta}^{T}\boldsymbol{\alpha}$。若 $\boldsymbol{\beta}^{T}\boldsymbol{\alpha}\ne0$，零特征值代数重数为 $n-1$；若它等于零，零特征值代数重数为 $n$，但几何重数仍为 $n-1$。

1. **三角矩阵**（含对角矩阵）：特征值即主对角元 $a_{11},\dots,a_{nn}$。因 $\lambda I-A$ 仍是三角行列式，$|\lambda I-A|=\prod_{i=1}^{n}(\lambda-a_{ii})$，根即诸 $a_{ii}$。

1. **正交矩阵** $Q^{T}Q=I$：特征值满足 $|\lambda|=1$。由 $Q\boldsymbol{\xi}=\lambda\boldsymbol{\xi}$ 取长度：$\|Q\boldsymbol{\xi}\|=\|\boldsymbol{\xi}\|$（正交变换保长度），而 $\|Q\boldsymbol{\xi}\|=|\lambda|\,\|\boldsymbol{\xi}\|$，$\boldsymbol{\xi}\ne\mathbf{0}$ 故 $|\lambda|=1$。据此实特征值只能是 $\pm1$，非实特征值成共轭对出现。

**厄米矩阵的特征值** 厄米矩阵的所有特征值都是实数。

设 $A\xi=\lambda\xi$，其中 $\xi\ne0$。左乘 $\xi^H$，得 $\xi^HA\xi=\lambda\,\xi^H\xi$。另一方面，对 $A\xi=\lambda\xi$ 取共轭转置，得

$$
\xi^HA^H=\overline\lambda\,\xi^H.
$$

由 $A^H=A$，右乘 $\xi$ 得 $\xi^HA\xi=\overline\lambda\,\xi^H\xi$。两式相减有 $(\lambda-\overline\lambda)\xi^H\xi=0$。由于 $\xi^H\xi>0$，所以 $\lambda=\overline\lambda$，即 $\lambda\in\mathbb R$。实对称矩阵满足 $A^H=A^T=A$，其特征值也都是实数。

**瑞利商与特征值的关系** 若 $Ax=\lambda x$，则 $x^HAx=\lambda x^Hx$，所以 $R_A(x)=\lambda$。反过来，即使 $R_A(x)$ 恰好等于 $A$ 的某个特征值，正交余量 $y$ 也可能非零。由“正交投影与正交补”中的分解 $Ax=R_A(x)x+y$，$x$ 是特征向量当且仅当 $y=0$。

**秩亏矩阵的特征值**

$A$ 为 $n$ 阶方阵、$r(A)<n$ 称为秩亏。此时

$$
\boxed{r(A)<n\iff |A|=0\iff \lambda=0\text{ 是 }A\text{ 的特征值}}
$$

零特征值的几何重数就是零空间的维数：$\dim V_0=n-r(A)$；代数重数 $m_0\ge n-r(A)$，故 $A$ 至少有 $n-r(A)$ 个零特征值（计重数），非零特征值的个数（计重数）$\le r(A)$，$A$ 可对角化时恰等于 $r(A)$。

**其伴随矩阵的特征值**：$r(A)<n$ 时 $AA^*=|A|\,I=O$，$A^*$ 与 $A$ 的关系由秩的结论决定：

1. $r(A)=n-1$：$r(A^*)=1$，故 $A^*$ 的特征值为

   $$
   \boxed{\operatorname{tr}A^*,\,0,\dots,0\ (\text{共 }n-1\text{ 个 }0)}
   $$

   其中 $\operatorname{tr}A^*=\sum_{i=1}^{n}M_{ii}$，即主对角元 $a_{ii}$ 各余子式（也即 $(n-1)$ 阶主子式）之和，即 $(n-1)$ 个特征值之积的和 $\sum_{i}\prod_{j\ne i}\lambda_j$（逐次漏掉一个 $\lambda_i$ 把余下 $n-1$ 个相乘，再全部相加）；从特征多项式看，它就是 $|\lambda I-A|$ 中 $\lambda$ 的一次项除 $(-1)^{n-1}$ 后的系数（见“特征多项式与特征方程”条）。若零特征值的代数重数为 $1$，则此非零特征值等于 $\lambda_1\cdots\lambda_{n-1}$（非零特征值之积）；若零特征值重数大于 $1$，求和式中每项都含一个零因子，$\operatorname{tr}A^*=0$，特征值全为 $0$。
1. $r(A)\le n-2$：$A^*=O$，特征值全为 $0$。

## 相似矩阵与相似不变量

**相似矩阵的定义**　设 $A,B$ 为同一数域上的两个 $n$ 阶方阵。若存在可逆矩阵 $P$ 使 $B=P^{-1}AP$，则称 $A$ 与 $B$ **相似**，记作 $A\sim B$，称 $P$ 为相似变换矩阵。

**相似关系的三条性质**　取 $P=I$ 得 $A\sim A$，这就是自反性。若 $B=P^{-1}AP$，则 $A=PBP^{-1}$，所以 $B\sim A$，这就是对称性。若还有 $C=Q^{-1}BQ$，则

$$
C=Q^{-1}P^{-1}APQ=(PQ)^{-1}A(PQ).
$$

由于 $PQ$ 可逆，故 $A\sim C$，这就是传递性。具备这三条性质的关系称为等价关系。

**相似矩阵的本质**　同一个线性变换在不同基下可以具有不同的矩阵表示，这些矩阵之间具有相似关系。

设线性变换 $T$ 在旧基 $\mathcal E$ 下由矩阵 $A$ 表示，在新基 $\mathcal H$ 下由矩阵 $B$ 表示。这意味着，若输入向量在旧基下的坐标为 $\mathbf x$，则输出向量在旧基下的坐标为 $A\mathbf x$。同样，若输入向量在新基下的坐标为 $\mathbf y$，则输出向量在新基下的坐标为 $B\mathbf y$。

设两组基之间的[过渡矩阵](./vector-spaces.md#过渡矩阵定义)为 $P$，即 $\mathcal H=\mathcal E P$。从新坐标 $\mathbf y$ 出发，也可以借助旧基下的矩阵 $A$ 计算变换结果。

1. 先把输入向量的坐标从新基换到旧基，得到 $\mathbf x=P\mathbf y$。
2. 在旧基下施加线性变换，得到输出向量的旧坐标 $A\mathbf x=AP\mathbf y$。
3. 再把输出向量的坐标换回新基，得到 $P^{-1}AP\mathbf y$。

$$
\boxed{\mathbf y\xrightarrow{P}P\mathbf y
\xrightarrow{A}AP\mathbf y
\xrightarrow{P^{-1}}P^{-1}AP\mathbf y}
$$

两种方法得到的都是同一个输出向量在新基下的坐标，故 $B\mathbf y=P^{-1}AP\mathbf y$。该等式对任意 $\mathbf y$ 都成立。依次令 $\mathbf y$ 取各个标准基向量，就得到两个矩阵的对应列分别相等，因此

$$
\boxed{B=P^{-1}AP}
$$

**相似不变量**　在相似变换下保持不变的量称为相似不变量。设 $B=P^{-1}AP$。

1. 特征多项式与特征值。由 $P^{-1}IP=I$ 和行列式的乘法性质，

   $$
   \begin{aligned}
   \det(\lambda I-B)
   &=\det[P^{-1}(\lambda I-A)P]\\
   &=\det(P^{-1})\det(\lambda I-A)\det P\\
   &=\det(\lambda I-A).
   \end{aligned}
   $$

   相似矩阵的特征多项式相同，故特征值及其代数重数相同。

2. 行列式。由于 $\det(P^{-1})\det P=1$，有

   $$
   \det B=\det(P^{-1})\det A\det P=\det A.
   $$

3. 迹。矩阵的迹是主对角线上元素之和。对同阶方阵 $X,Y$，将乘积的对角元展开，再交换有限求和的顺序，得

   $$
   \operatorname{tr}(XY)=\sum_i\sum_j x_{ij}y_{ji}
   =\sum_j\sum_i y_{ji}x_{ij}=\operatorname{tr}(YX).
   $$

   取 $X=P^{-1}$、$Y=AP$，就有

   $$
   \operatorname{tr}(B)=\operatorname{tr}(P^{-1}AP)
   =\operatorname{tr}(APP^{-1})=\operatorname{tr}(A).
   $$

4. 秩。由于左乘或右乘可逆矩阵均不改变矩阵的秩，

   $$
   \boxed{r(B)=r(P^{-1}AP)=r(A)}
   $$

5. 特征值的几何重数。由 $\lambda I-B=P^{-1}(\lambda I-A)P$，得

   $$
   r(\lambda I-B)=r(\lambda I-A).
   $$

   对应于特征值 $\lambda$ 的特征子空间是 $\lambda I-A$ 的零空间，维数为 $n-r(\lambda I-A)$。因此相似矩阵对应特征值的几何重数相同。

**相似矩阵的幂与多项式**　由 $B=P^{-1}AP$，有

$$
\begin{aligned}
B^2&=(P^{-1}AP)(P^{-1}AP)\\
&=P^{-1}A(PP^{-1})AP\\
&=P^{-1}A^2P.
\end{aligned}
$$

每多乘一次 $B$，中间就有一对 $PP^{-1}$ 化为单位矩阵。因此对任意正整数 $k$，

$$
\boxed{B^k=P^{-1}A^kP}
$$

对于任意多项式 $f(x)=a_0+a_1x+\cdots+a_mx^m$，利用 $I=P^{-1}IP$，有

$$
\begin{aligned}
f(B)&=a_0I+a_1B+\cdots+a_mB^m\\
&=P^{-1}(a_0I+a_1A+\cdots+a_mA^m)P.
\end{aligned}
$$

因此 $\boxed{f(B)=P^{-1}f(A)P}$，即 $A\sim B\Longrightarrow f(A)\sim f(B)$。

**相似矩阵的判定**　相似矩阵一定具有相同的特征多项式，但特征多项式相同的矩阵未必相似。例如

$$
A=\begin{bmatrix}0&0\\0&0\end{bmatrix},
\qquad B=\begin{bmatrix}0&1\\0&0\end{bmatrix}.
$$

两者的特征多项式均为 $\det(\lambda I-A)=\det(\lambda I-B)=\lambda^2$，但 $r(A)=0$，$r(B)=1$。由于秩是相似不变量，$A,B$ 不相似。这个例子也说明，仅凭特征多项式相同无法推出秩相同。

若两个矩阵在同一数域内都可对角化，且特征多项式相同，则将特征值按相同顺序排列后，两者都相似于同一个对角矩阵。由相似关系的对称性和传递性可知它们相似。

若只有一个矩阵可对角化，两者必不相似，否则另一个矩阵也相似于对角矩阵。若两者都不可对角化，单凭特征多项式和能否对角化仍无法判定。以复数域为例，还要逐个特征值比较 [Jordan 块](../calculus/ordinary-differential-equations-2.md#jordan-block)的大小和个数。一个 $k$ 阶 Jordan 块的主对角元都是同一特征值，紧邻主对角线上方的一条对角线上的元素都是 $1$，其余元素为零。两矩阵相似当且仅当各特征值对应的块完全匹配，排列顺序可以不同。

## 可对角化的充要条件

固定讨论的数域。$A$ 可在该数域对角化（即 $A\sim\Lambda$，$\Lambda$ 为该数域上的对角阵）当且仅当下列任一条成立（第三条对该数域内所有不同的特征值求和）：

1. $A$ 有 $n$ 个线性无关的特征向量；
1. 特征多项式在该数域完全分解为一次因子，且每个特征值都满足 $\dim V_\lambda=m_\lambda$（几何重数 $=$ 代数重数）；
1. 全部特征子空间的维数之和 $=n$，即 $\sum_{\lambda}\bigl(n-r(\lambda I-A)\bigr)=n$。

充分条件：$A$ 在所讨论数域中有 $n$ 个互不相同的特征值。反之，可对角化的矩阵可以有重特征值。

## 对角化的步骤与 $A^n$

1. 解 $|\lambda I-A|=0$ 得全部特征值；
1. 对每个 $\lambda_i$ 解 $(\lambda_i I-A)\mathbf{x}=\mathbf{0}$，取基础解系；
1. 把各特征向量按列拼成 $P$，对角元按同一顺序排成 $\Lambda$，则

   $$
   \boxed{P^{-1}AP=\Lambda,\qquad A=P\Lambda P^{-1},\qquad A^n=P\Lambda^nP^{-1}}
   $$

   其中 $\Lambda^n=\mathrm{diag}(\lambda_1^n,\dots,\lambda_n^n)$。

$P$ 的列必须是特征向量，且与 $\Lambda$ 的对角元一一对应；$P$ 不唯一（特征向量可任意倍乘、重特征值的基础解系可换）。此即第二版块“求 $A^n$ 的对角化法”的依据。

## 正交化与实对称矩阵的对角化

**Schmidt 正交化**

在有限维实或复内积空间中，把一组线性无关向量 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_r$ 改造为标准正交组：

$$
\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1,\quad
\boldsymbol{\beta}_k=\boldsymbol{\alpha}_k-\sum_{i=1}^{k-1}\frac{\langle\boldsymbol{\beta}_i,\boldsymbol{\alpha}_k\rangle}{\langle\boldsymbol{\beta}_i,\boldsymbol{\beta}_i\rangle}\boldsymbol{\beta}_i
$$

这里把已有的正交向量放在内积左边，与前面的投影公式一致。再单位化 $\boldsymbol{e}_i=\boldsymbol{\beta}_i/\|\boldsymbol{\beta}_i\|$。

Schmidt 正交化的第 $k$ 步，是从原向量中减去它在前 $k-1$ 个已正交化方向上的投影。公式中的求和项就是 $\operatorname{proj}_{W_{k-1}}\boldsymbol{\alpha}_k$，其中 $W_{k-1}=\operatorname{span}\{\boldsymbol{\beta}_1,\ldots,\boldsymbol{\beta}_{k-1}\}$，见[正交投影与正交补](./vector-spaces.md#正交投影与正交补)。减去的部分属于前 $k-1$ 个向量张成的空间，所以新向量组与原向量组张成同一空间，同时新得到的向量与前面各向量正交。

**实对称矩阵的对角化**

**正交换基** 设正交矩阵 $Q=[e_1\ \cdots\ e_n]$ 的列向量是新基。若向量 $v$ 在新基下的坐标为 $c$，则 $v=Qc$。由于 $Q^{-1}=Q^T$，所以 $c=Q^Tv$。对线性变换 $v\mapsto Av$，其在新基下的矩阵就是 $Q^TAQ$。

**正交对角化** 若能选取一组标准正交特征向量，使它们排成的矩阵 $Q$ 满足 $Q^TAQ=\Lambda$，其中 $\Lambda$ 为对角矩阵，就称 $A$ 可以正交对角化。普通对角化只要求有一组特征向量构成的基，正交对角化还要求这组基标准正交。

$$
\boxed{\text{实方阵 }A\text{ 可正交对角化}\iff A^T=A}.
$$

**必要性** 若 $Q^TAQ=\Lambda$，则 $A=Q\Lambda Q^T$。因为 $\Lambda^T=\Lambda$，转置后仍得 $A^T=Q\Lambda Q^T=A$。

**充分性** 实对称矩阵的特征值为实数。取一个单位特征向量 $e$，满足 $Ae=\lambda e$。对任意 $v\perp e$，有

$$
\langle Av,e\rangle=\langle v,Ae\rangle
=\lambda\langle v,e\rangle=0.
$$

所以 $A$ 把 $e^\perp$ 中的向量仍映到 $e^\perp$，而且限制在这个子空间上的变换仍然对称。以同样的方式在维数更低的子空间中继续选取单位特征向量，就得到一组标准正交特征基。

**重特征值的处理** 不同特征值对应的特征向量已正交。若 $Au=\lambda u,\ Av=\mu v$，则由对称性得

$$
(\lambda-\mu)\langle u,v\rangle=0.
$$

当 $\lambda\ne\mu$ 时，必有 $\langle u,v\rangle=0$。因此，做 Schmidt 正交化时只需在同一个特征子空间内进行。该子空间内的线性组合仍属于同一特征子空间，所以正交化后仍是对应的特征向量。

步骤：求特征值 $\to$ 求各特征子空间的基础解系 $\to$ 重特征值的那组先用 Schmidt 正交化 $\to$ 全部单位化 $\to$ 按列拼 $Q$。

**酉对角化** 实数域中的正交对角化写作 $Q^TAQ=D$。在复数域中，若存在酉矩阵 $U$，使 $U^HAU=D$ 为对角矩阵，则称 $A$ 可以酉对角化。

## 奇异值分解

**（一）奇异值的定义** 设 $A\in\mathbb R^{m\times n}$。$A^TA$ 是 $n$ 阶实对称矩阵，可以正交对角化。若 $A^TAv=\lambda v$ 且 $v\ne0$，则

$$
\lambda\|v\|^2=v^TA^TAv=\|Av\|^2\ge0.
$$

由 $\|v\|^2>0$ 得 $\lambda\ge0$。将 $A^TA$ 的特征值按 $\lambda_1\ge\cdots\ge\lambda_n\ge0$ 排列，记 $p=\min(m,n)$，定义 $A$ 的奇异值为

$$
\boxed{\sigma_i=\sqrt{\lambda_i},\qquad i=1,\ldots,p}.
$$

若 $m<n$，则 $\operatorname{rank}(A^TA)\le\operatorname{rank}(A)\le m$。由于 $A^TA$ 可对角化，非零特征值按重数计至多有 $m$ 个。

**（二）奇异值分解定理** 任意实矩阵 $A\in\mathbb R^{m\times n}$ 都可以写成

$$
\boxed{A=U\Sigma V^T},
$$

其中 $U\in\mathbb R^{m\times m}$ 和 $V\in\mathbb R^{n\times n}$ 是正交矩阵，$\Sigma\in\mathbb R^{m\times n}$ 的主对角线上依次为 $\sigma_1,\ldots,\sigma_p$，其余位置为零。这种分解称为奇异值分解，简称 SVD。

**（三）构造过程** 取 $A^TA$ 的一组标准正交特征向量 $v_1,\ldots,v_n$，按对应特征值的顺序排列，令 $V=[v_1\ \cdots\ v_n]$。设共有 $r$ 个正奇异值。对于 $1\le i\le r$，定义 $u_i=Av_i/\sigma_i$，于是 $Av_i=\sigma_i u_i$。由 $A^TAv_j=\lambda_jv_j$ 得

$$
u_i^Tu_j
=\frac{v_i^TA^TAv_j}{\sigma_i\sigma_j}
=\frac{\lambda_j}{\sigma_i\sigma_j}v_i^Tv_j
\qquad (1\le i,j\le r).
$$

当 $i\ne j$ 时，$v_i^Tv_j=0$。当 $i=j$ 时，$\lambda_i=\sigma_i^2$，故 $u_i^Tu_i=1$。将标准正交组 $u_1,\ldots,u_r$ 补成 $\mathbb R^m$ 的一组标准正交基，按列组成 $U$。若 $r=0$，取任意一组标准正交基组成 $U$。

对于 $i>r$，有 $\|Av_i\|^2=\lambda_i\|v_i\|^2=0$，故 $Av_i=0$。逐列比较可得

$$
AV=[\,\sigma_1u_1\ \cdots\ \sigma_ru_r\ 0\ \cdots\ 0\,]=U\Sigma.
$$

利用 $V^{-1}=V^T$，得到 $A=U\Sigma V^T$。

**（四）奇异值与秩** 左乘或右乘可逆矩阵保持秩，且 $\Sigma$ 的秩等于其非零对角元的个数，因此

$$
\boxed{\operatorname{rank}(A)=\operatorname{rank}(\Sigma)=\text{非零奇异值的个数}}.
$$

## 相关知识

- [齐次方程组与高斯消元](./linear-systems.md)
- [初等矩阵与矩阵的秩](./elementary-matrices-and-rank.md)
- [向量空间](./vector-spaces.md)

- [线性变换与矩阵分解的几何意义](./linear-geometry.md)
