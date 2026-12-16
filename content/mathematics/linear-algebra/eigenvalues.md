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

若存在可逆 $P$ 使 $B=P^{-1}AP$，称 $A$ 与 $B$ **相似**，记 $A\sim B$。相似是等价关系，且

$$
|\lambda I-B|=|P^{-1}(\lambda I-A)P|=|\lambda I-A|,
$$

故相似矩阵**特征多项式相同**，从而特征值、迹、行列式、秩都相同，$f(A)\sim f(B)$ 亦然。反之不成立：特征多项式相同未必相似（还要看能否对角化）。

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
