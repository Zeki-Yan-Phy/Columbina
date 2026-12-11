---
title: "映射与线性映射"
cssclasses:
  - columbina-note
modified: 2026-12-11
tags:
  - 数学/线性代数
---

## 映射、单射与满射

**映射** 设 $X,Y$ 是两个集合。若按照某个规则，对 $X$ 中每个元素 $x$，都有 $Y$ 中唯一确定的元素 $y$ 与之对应，则称该规则为从 $X$ 到 $Y$ 的**映射**，记作

$$
\boxed{f:X\longrightarrow Y,\qquad y=f(x).}
$$

其中 $X$ 称为**定义域**，$Y$ 称为**陪域**；$f(x)$ 称为 $x$ 在 $f$ 下的**像**。

对 $y\in Y$，若 $f(x)=y$，则称 $x$ 是 $y$ 的一个**原像**。陪域中的元素可以没有原像，也可以有多个原像。

定义域中所有元素的像组成的集合称为 $f$ 的**像集**：

$$
\boxed{f(X)=\{f(x):x\in X\}\subseteq Y.}
$$

陪域是预先指定的输出所属集合；像集是实际得到的输出集合，因此像集不一定等于陪域。

**单射** 若不同的输入总对应不同的输出，则称 $f$ 为**单射**。等价地，

$$
\boxed{f(x_1)=f(x_2)\quad\Longrightarrow\quad x_1=x_2.}
$$

单射的陪域中，每个元素**至多有一个原像**。

**满射** 若陪域中的每个元素都至少有一个原像，则称 $f$ 为**满射**：

$$
\boxed{\forall y\in Y,\ \exists x\in X,\quad f(x)=y
\quad\Longleftrightarrow\quad f(X)=Y.}
$$

**双射与逆映射** 同时是单射和满射的映射称为**双射**。此时陪域中每个元素恰有一个原像，因而可以定义反向对应 $f^{-1}:Y\to X$，称为 $f$ 的**逆映射**：

$$
\boxed{f^{-1}(f(x))=x\quad(x\in X),\qquad
f(f^{-1}(y))=y\quad(y\in Y).}
$$

映射 $f:X\to Y$ 存在从 $Y$ 到 $X$ 的逆映射，当且仅当 $f$ 是双射。

**例** 设 $f:\mathbb R\to\mathbb R$，$f(x)=x^2$。因为 $f(1)=f(-1)$，所以 $f$ 不是单射；因为负数没有原像，所以它也不是满射。其像集为 $[0,+\infty)$。

若将定义域和陪域都改为 $[0,+\infty)$，则 $f(x)=x^2$ 成为双射，逆映射为 $f^{-1}(y)=\sqrt y$。因此判断单射、满射或双射时，要同时看清**对应规则、定义域和陪域**。

## 线性映射

**定义** 设 $V,W$ 是同一数域 $F$ 上的向量空间。若映射 $T:V\to W$ 对任意 $u,v\in V$ 和 $a,b\in F$ 满足

$$
\boxed{T(au+bv)=aT(u)+bT(v),}
$$

则称 $T$ 为从 $V$ 到 $W$ 的**线性映射**。

线性映射保持向量的线性组合。特别地，$T(0_V)=0_W$，且 $T(-v)=-T(v)$。

当定义域和陪域都是同一个空间 $V$ 时，线性映射 $T:V\to V$ 称为 **$V$ 上的线性变换**。因此，线性变换是线性映射的特例，其几何意义见[线性变换与矩阵分解的几何意义](./linear-geometry.md)。

**矩阵确定的线性映射** 对任意 $A\in\mathbb R^{m\times n}$，规则

$$
\boxed{T_A:\mathbb R^n\longrightarrow\mathbb R^m,\qquad T_A(x)=Ax}
$$

定义了一个线性映射，因为矩阵乘法满足 $A(au+bv)=aAu+bAv$。当 $m\ne n$ 时，输入与输出属于不同维数的空间；当 $m=n$ 且定义域、陪域均取 $\mathbb R^n$ 时，它是 $\mathbb R^n$ 上的线性变换。

**核与像空间** 线性映射 $T:V\to W$ 的**核**是被映为零向量的输入所构成的集合；它的**像空间**是所有实际输出构成的集合：

$$
\boxed{\ker T=\{v\in V:T(v)=0_W\},\qquad
\operatorname{Im}T=\{T(v):v\in V\}.}
$$

核是 $V$ 的子空间，像空间是 $W$ 的子空间。例如，若 $u,v\in\ker T$，则

$$
T(au+bv)=aT(u)+bT(v)=0,
$$

因此 $au+bv\in\ker T$。像空间对线性组合封闭，也可由线性性质类似地验证。核表示被映射“消去”的向量；像空间表示所有可以到达的输出。

对矩阵映射 $T_A(x)=Ax$，核就是 $A$ 的零空间，像空间就是 $A$ 的列空间：

$$
\boxed{\ker T_A=\operatorname{Null}(A),\qquad
\operatorname{Im}T_A=\operatorname{Col}(A).}
$$

这两个空间的具体定义与计算见[矩阵的四个基本子空间](./vector-spaces.md#矩阵的四个基本子空间)。

**单射与满射判据** 对线性映射 $T:V\to W$，有

$$
\boxed{\begin{aligned}
T\text{ 是单射}&\Longleftrightarrow \ker T=\{0_V\},\\
T\text{ 是满射}&\Longleftrightarrow \operatorname{Im}T=W.
\end{aligned}}
$$

第一条的理由是：$T(u)=T(v)$ 等价于 $T(u-v)=0_W$。若核中只有零向量，就有 $u-v=0_V$，即 $u=v$；反过来，单射也保证只有零向量被映为零。第二条直接来自满射的定义。

对于 $T_A:\mathbb R^n\to\mathbb R^m$，上述判据写成

$$
\boxed{\begin{aligned}
T_A\text{ 是单射}&\Longleftrightarrow r(A)=n &&\text{（列满秩）},\\
T_A\text{ 是满射}&\Longleftrightarrow r(A)=m &&\text{（行满秩）}.
\end{aligned}}
$$

例如，$m<n$ 时不可能列满秩，因此 $T_A:\mathbb R^n\to\mathbb R^m$ 不可能是单射；$m>n$ 时不可能行满秩，因此它不可能是满射。

**秩与零度** 若定义域 $V$ 有限维，称 $\dim\operatorname{Im}T$ 为映射的**秩**，称 $\dim\ker T$ 为映射的**零度**。二者满足

$$
\boxed{\dim V=\dim\ker T+\dim\operatorname{Im}T.}
$$

这就是**秩—零度定理**。对矩阵映射，它对应[矩阵的四个基本子空间](./vector-spaces.md#矩阵的四个基本子空间)中已有的 $\dim\operatorname{Null}(A)=n-r(A)$。

**例** 设 $T:\mathbb R^3\to\mathbb R^2$ 为

$$
T(x,y,z)=(x+y,\ y+z).
$$

令 $T(x,y,z)=(0,0)$，得 $x=-y,\ z=-y$，因此

$$
\ker T=\{t(-1,1,-1):t\in\mathbb R\}.
$$

核中存在非零向量，所以 $T$ 不是单射。另一方面，

$$
T(1,0,0)=(1,0),\qquad T(0,0,1)=(0,1).
$$

由于像空间包含 $\mathbb R^2$ 的一组基，故 $\operatorname{Im}T=\mathbb R^2$，所以 $T$ 是满射。本例的核维数为 $1$，像空间维数为 $2$，两者之和等于定义域维数 $3$。
