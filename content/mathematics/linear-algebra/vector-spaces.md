---
title: "向量空间"
cssclasses:
  - columbina-note
modified: 2026-12-08
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 568
---

## $n$ 维向量

$n$ 个数 $a_1,\dots,a_n$ 组成的有序数组，记为列向量

$$
\boldsymbol{\alpha}=\begin{pmatrix}a_1\\\vdots\\a_n\end{pmatrix}
$$

全体 $n$ 维实向量构成的集合记 $\mathbb{R}^n$。

## 线性运算

加法（对应分量相加）、数乘（每个分量乘数），满足交换律、结合律、分配律等八条运算律。

## 线性表示、张成空间与向量组等价

**线性组合与线性表示**

给定向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 和向量 $\boldsymbol{\beta}$，若存在数 $k_1,\dots,k_m$ 使

$$
\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m
$$

则称 $\boldsymbol{\beta}$ 可由该向量组**线性表示**。

**张成空间（span）**

向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 的所有线性组合构成的集合

$$
\boxed{\mathrm{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m\}
=\{k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m\mid k_i\in\mathbb{R}\}}
$$

它本身是一个向量子空间。

**向量组等价**

若向量组 $A$ 中每个向量都可由 $B$ 线性表示，反之亦然，则称两向量组**等价**。等价的向量组张成同一个空间。

## 线性相关与线性无关

对 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$，若存在不全为零的数 $k_1,\dots,k_m$ 使

$$
k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\mathbf{0}
$$

则称**线性相关**；若不线性相关（即上式仅当 $k_1=\cdots=k_m=0$ 时成立），则称**线性无关**。

常用结论：

1. 向量个数 $>$ 维数时，向量组必线性相关；
1. 部分相关 $\Rightarrow$ 整体相关；整体无关 $\Rightarrow$ 部分无关；
1. 无关组延长分量仍无关；相关组缩短分量仍相关；
1. $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 相关 $\Longleftrightarrow$ 其中至少一个可由其余线性表示。

## 向量空间与子空间

**向量空间（线性空间）**

设 $V$ 是一个非空集合，$F$ 是数域（通常取 $\mathbb{R}$）。在 $V$ 上定义两种运算：

- **加法**：$\boldsymbol{\alpha},\boldsymbol{\beta}\in V \Rightarrow \boldsymbol{\alpha}+\boldsymbol{\beta}\in V$；
- **数乘**：$\boldsymbol{\alpha}\in V,\,k\in F \Rightarrow k\boldsymbol{\alpha}\in V$。

且满足以下八条公理：

1. $\boldsymbol{\alpha}+\boldsymbol{\beta}=\boldsymbol{\beta}+\boldsymbol{\alpha}$（交换律）；
1. $(\boldsymbol{\alpha}+\boldsymbol{\beta})+\boldsymbol{\gamma}=\boldsymbol{\alpha}+(\boldsymbol{\beta}+\boldsymbol{\gamma})$（结合律）；
1. 存在零向量 $\mathbf{0}\in V$，使 $\boldsymbol{\alpha}+\mathbf{0}=\boldsymbol{\alpha}$；
1. 对每个 $\boldsymbol{\alpha}$，存在负向量 $-\boldsymbol{\alpha}$，使 $\boldsymbol{\alpha}+(-\boldsymbol{\alpha})=\mathbf{0}$；
1. $k(\boldsymbol{\alpha}+\boldsymbol{\beta})=k\boldsymbol{\alpha}+k\boldsymbol{\beta}$（数乘分配律）；
1. $(k+l)\boldsymbol{\alpha}=k\boldsymbol{\alpha}+l\boldsymbol{\alpha}$（数乘对数加法分配律）；
1. $k(l\boldsymbol{\alpha})=(kl)\boldsymbol{\alpha}$（数乘结合律）；
1. $1\cdot\boldsymbol{\alpha}=\boldsymbol{\alpha}$（单位元）。

则称 $V$ 为数域 $F$ 上的向量空间。在 $\mathbb{R}^n$ 中，非空子集若对加法和数乘封闭，就自动继承其余公理，因而是子空间。$\mathbb{R}^n$ 本身、$\{0\}$、$\mathrm{span}\{\cdot\}$ 都是例子。

**子空间**

$V$ 的子集 $W$ 若自身也是向量空间，则称 $W$ 是 $V$ 的子空间。

## 基、维数与坐标变换

**基、维数、坐标**

1. $V$ 中一组线性无关且能张成 $V$ 的向量 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r$ 称为 $V$ 的一组**基**；
1. **维数** $\dim V=r$，即基中向量个数；
1. 任一 $\boldsymbol{\alpha}\in V$ 在基下可唯一表示为

   $$
   \boldsymbol{\alpha}=x_1\boldsymbol{\varepsilon}_1+\cdots+x_r\boldsymbol{\varepsilon}_r
   $$

   有序数组 $(x_1,\dots,x_r)$ 称为 $\boldsymbol{\alpha}$ 在该基下的**坐标**。

**基变换与坐标变换**

设旧基 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r$ 到新基 $\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_r$ 的过渡矩阵为 $P$，即

$$
(\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_r)=(\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r)P
$$

则同一向量在旧基下坐标 $\mathbf{x}$、新基下坐标 $\mathbf{y}$ 满足

$$
\boxed{\mathbf{x}=P\mathbf{y}\quad\text{即}\quad \mathbf{y}=P^{-1}\mathbf{x}}
$$

## 向量组的秩与初等行变换

**极大线性无关组与向量组的秩**

向量组中选出的一个线性无关子集，若再加入组内任一向量就相关，则称其为**极大线性无关组**，其向量个数称为**向量组的秩**。

$$
\boxed{\text{矩阵的秩 } r(A)=\text{行秩}=\text{列秩}}
$$

**定理：初等行变换不改变列向量组的线性关系**

设 $n\times m$ 矩阵 $A=(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\dots,\boldsymbol{\alpha}_m)$ 经过一系列初等行变换化为 $B=(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\dots,\boldsymbol{\beta}_m)$，则：

1. $\boldsymbol{\alpha}_{j_1},\boldsymbol{\alpha}_{j_2},\dots,\boldsymbol{\alpha}_{j_k}$ 线性无关 $\Longleftrightarrow$ $\boldsymbol{\beta}_{j_1},\boldsymbol{\beta}_{j_2},\dots,\boldsymbol{\beta}_{j_k}$ 线性无关；
1. $\boldsymbol{\alpha}_l=y_1\boldsymbol{\alpha}_{j_1}+y_2\boldsymbol{\alpha}_{j_2}+\cdots+y_k\boldsymbol{\alpha}_{j_k}$ $\Longleftrightarrow$ $\boldsymbol{\beta}_l=y_1\boldsymbol{\beta}_{j_1}+y_2\boldsymbol{\beta}_{j_2}+\cdots+y_k\boldsymbol{\beta}_{j_k}$。

即初等行变换保持列向量之间的线性相关性和线性表示系数完全不变。

**求极大无关组的方法**：把向量组按列排成矩阵 $A=(\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m)$，用初等**行**变换化行阶梯形；

$$
\boxed{\text{行阶梯形中主元列对应的原列向量 } \Longrightarrow \text{ 即原向量组的一个极大线性无关组}}
$$

原理：由上述定理，行阶梯形中主元列线性无关、非主元列可由主元列线性表示（系数直接读出），对应回原向量组即得极大无关组及坐标。

**例**：$A=\begin{bmatrix}1&2\\1&2\end{bmatrix}$ 经行变换得到 $R=\begin{bmatrix}1&2\\0&0\end{bmatrix}$。两矩阵都满足“第二列等于第一列的两倍”，但 $A$ 的列空间在 $\mathbb R^2$ 中由 $(1,1)^T$ 张成，而 $R$ 的列空间由 $(1,0)^T$ 张成。因此求原矩阵列空间的基，应取 $A$ 的第一列，而不是 $R$ 的第一列。

## 矩阵的四个基本子空间

设 $A$ 为实 $m\times n$ 矩阵：

1. **零空间** $\mathrm{Null}(A)\subset\mathbb{R}^n$：齐次方程组 $A\mathbf{x}=\mathbf{0}$ 的全体解构成的子空间。基础解系就是 $\mathrm{Null}(A)$ 的一组基。
1. **列空间** $\mathrm{Col}(A)\subset\mathbb{R}^m$：$A$ 的列向量张成的子空间，即 $A\mathbf{x}=\mathbf{b}$ 有解时 $\mathbf{b}$ 的集合。将 $A$ 行化简后，主元列位置对应的**原矩阵 $A$ 的列**组成其一组基；一般不能直接用化简后的列代替。
1. **行空间** $\mathrm{Row}(A)\subset\mathbb{R}^n$：$A$ 的行向量张成的子空间，等于 $A^T$ 的列空间 $\mathrm{Col}(A^T)$。
1. **左零空间** $\mathrm{Null}(A^T)\subset\mathbb{R}^m$：$A^T\mathbf{y}=\mathbf{0}$ 的全体解，即满足 $\mathbf{y}^T A=\mathbf{0}$ 的 $\mathbf{y}$ 的集合。

维数关系：

$$
\boxed{\dim\mathrm{Col}(A)=\dim\mathrm{Row}(A)=r(A),\quad
\dim\mathrm{Null}(A)=n-r(A),\quad
\dim\mathrm{Null}(A^T)=m-r(A)}
$$

## 实内积与度量

**内积与欧几里得空间**

设 $V$ 是实向量空间。内积是把两个向量 $u,v$ 对应到一个实数 $\langle u,v\rangle$ 的运算，满足

1. **线性**：$\langle au+bv,w\rangle=a\langle u,w\rangle+b\langle v,w\rangle$。
1. **对称性**：$\langle u,v\rangle=\langle v,u\rangle$。由此和线性可知，内积对第二个变量也线性。
1. **正定性**：$\langle u,u\rangle\ge0$，且等号当且仅当 $u=0$ 时成立。

配备内积的有限维实向量空间称为**欧几里得空间**。在 $\mathbb R^n$ 上，标准内积为

$$
\langle u,v\rangle=u^Tv=\sum_{i=1}^n u_iv_i.
$$

**长度、距离与夹角**

向量的长度和两向量端点之间的距离定义为

$$
\|u\|=\sqrt{\langle u,u\rangle},\qquad d(u,v)=\|u-v\|.
$$

当 $v\ne0$ 时，由 $\|u-tv\|^2\ge0$，取 $t=\langle u,v\rangle/\|v\|^2$，得

$$
0\le\|u\|^2-\frac{\langle u,v\rangle^2}{\|v\|^2},
\qquad \boxed{|\langle u,v\rangle|\le\|u\|\,\|v\|}.
$$

这就是**柯西--施瓦茨不等式**。当 $v=0$ 时它也成立。等号成立当且仅当 $u,v$ 线性相关。因此对两个非零向量，下面的比值属于 $[-1,1]$，可用它定义夹角 $\theta\in[0,\pi]$：

$$
\boxed{\cos\theta=\frac{\langle u,v\rangle}{\|u\|\,\|v\|}}.
$$

若 $\langle u,v\rangle=0$，称两向量正交。对两个非零向量，这等价于夹角为 $\pi/2$。

## 复内积空间

**（一）复内积** 设 $V$ 为复向量空间。满足下列性质的映射 $\langle\cdot,\cdot\rangle:V\times V\to\mathbb C$ 称为复内积。配备了复内积的复向量空间称为复内积空间。

1. 正定性：$\langle x,x\rangle\ge0$，且等号当且仅当 $x=0$。
1. 共轭对称性：$\langle x,y\rangle=\overline{\langle y,x\rangle}$。
1. 第一变量共轭线性：$\langle \alpha x+\beta y,z\rangle=\overline\alpha\langle x,z\rangle+\overline\beta\langle y,z\rangle$。
1. 第二变量线性：$\langle x,\alpha y+\beta z\rangle=\alpha\langle x,y\rangle+\beta\langle x,z\rangle$。

在 $\mathbb C^n$ 中，标准复内积定义为

$$
\boxed{\langle x,y\rangle=x^Hy=\sum_{j=1}^{n}\overline{x_j}y_j}.
$$

若直接使用 $z^Tz$，其中的平方项 $z_j^2$ 可能为负数或带虚部。引入共轭后，$z^Hz=\sum_{j=1}^{n}|z_j|^2$ 是非负实数，且只有所有分量都为零时才等于零。

**（二）模长、距离与正交** 复内积诱导的范数定义为 $\|z\|=\sqrt{\langle z,z\rangle}$。在标准复内积下，

$$
\boxed{\|z\|=\sqrt{z^Hz}=\sqrt{\sum_{j=1}^{n}|z_j|^2}}.
$$

令 $z=x+iy$，其中 $x,y\in\mathbb R^n$，则

$$
\|z\|^2=\sum_{j=1}^{n}(x_j-iy_j)(x_j+iy_j)
=\sum_{j=1}^{n}(x_j^2+y_j^2)=\|x\|^2+\|y\|^2.
$$

向量 $z,w$ 的距离定义为 $d(z,w)=\|z-w\|$。若 $\langle z,w\rangle=0$，就称 $z,w$ 正交。

**（三）从实数域到复数域**

| 实数域 | 复数域 |
| --- | --- |
| 实向量空间 | 复向量空间 |
| 普通转置 $A^T$ | 共轭转置 $A^H$ |
| 标准实内积 $x^Ty$ | 标准复内积 $x^Hy$ |
| 实对称矩阵 | 厄米矩阵 |
| 正交矩阵 | 酉矩阵 |

对于酉矩阵 $U$，$U^HU$ 的第 $(i,j)$ 个元素是 $U$ 的第 $i$ 列与第 $j$ 列的标准复内积，因此 $U$ 的列向量构成一组标准正交基。

## 三维向量的叉积与混合积

本条的叉积与标量混合积均在三维右手直角坐标系中定义。

**叉积（向量积）** 设 $\mathbf a=(a_1,a_2,a_3)$、$\mathbf b=(b_1,b_2,b_3)$，它们的叉积定义为

$$
\boxed{\mathbf a\times\mathbf b
=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)}.
$$

对非零向量 $\mathbf a,\mathbf b$，设夹角为 $\theta$，则 $\|\mathbf a\times\mathbf b\|=\|\mathbf a\|\,\|\mathbf b\|\sin\theta$，等于两向量张成的平行四边形面积。叉积非零时，它垂直于两向量，方向由右手定则确定：右手四指从 $\mathbf a$ 转向 $\mathbf b$，拇指指向 $\mathbf a\times\mathbf b$。交换两向量，叉积变号。叉积为零当且仅当两向量线性相关。

**混合积** 三维向量 $\mathbf a,\mathbf b,\mathbf c$ 的标量混合积为

$$
\boxed{\mathbf a\cdot(\mathbf b\times\mathbf c)
=\det[\mathbf a\ \mathbf b\ \mathbf c]}.
$$

把三个向量作为列写入行列式，按第一列展开即可得到左式。由行列式的性质，**循环换位不变，交换任意两个向量变号**。混合积等于三向量张成的平行六面体的有向体积，绝对值等于体积。混合积为零当且仅当三个向量线性相关，即把它们的起点放在一起时，三个向量共面。

## 正交基、正交投影与正交补

**正交向量组与正交基**

由非零向量组成、且两两正交的向量组称为正交向量组。若 $\sum_i c_i u_i=0$，两边与 $u_j$ 取内积，得 $c_j\|u_j\|^2=0$，因此每个 $c_j=0$。所以正交向量组必线性无关。

由正交向量组构成的基称为**正交基**。将各基向量除以各自的长度，就得到**标准正交基**。若 $e_1,\ldots,e_n$ 是标准正交基，对 $v=\sum_i c_i e_i$ 两边与 $e_j$ 取内积，得 $c_j=\langle v,e_j\rangle$。因此

$$
\boxed{v=\sum_{i=1}^n\langle v,e_i\rangle e_i}.
$$

**正交投影与正交补**

**正交补** 设 $V$ 是有限维内积空间，$W$ 是 $V$ 的子空间。$V$ 中与 $W$ 内所有向量均正交的向量构成 $W$ 的正交补，记为

$$
W^\perp=\{q\in V:\langle w,q\rangle=0,\ \forall w\in W\}.
$$

下面计算投影系数时，将基向量写在内积的左边，使实内积与前面定义的复内积可以使用同一公式。

**正交投影** 若 $p\in W$ 且 $x-p\in W^\perp$，就称 $p$ 为 $x$ 在 $W$ 上的正交投影，记为 $\operatorname{proj}_W x$，其中 $\operatorname{proj}$ 是 projection 的缩写。

**正交投影定理** 任意 $x\in V$ 都可以唯一分解为

$$
\boxed{x=p+q,\qquad p\in W,\quad q\in W^\perp}.
$$

因此 $\operatorname{proj}_W x=p$。若有两组分解 $x=p+q=p'+q'$，则 $p-p'=q'-q$ 同时属于 $W$ 和 $W^\perp$，因而与自身正交，只能为零。这就证明了唯一性。下面的投影公式构造出满足条件的 $p$，证明了存在性。

**投影到一维子空间** 记 $\mathbb F$ 为实数域 $\mathbb R$ 或复数域 $\mathbb C$，$\operatorname{span}$ 表示向量组张成的子空间。对非零向量 $\beta$，令 $W=\operatorname{span}\{\beta\}=\{k\beta:k\in\mathbb F\}$。将投影向量写作 $p=k\beta$，其中标量 $k$ 称为相对于 $\beta$ 的投影系数。由 $\langle\beta,x-k\beta\rangle=0$，得

$$
\boxed{k=\frac{\langle\beta,x\rangle}{\langle\beta,\beta\rangle}},
\qquad
\boxed{\operatorname{proj}_W x=\frac{\langle\beta,x\rangle}{\langle\beta,\beta\rangle}\beta}.
$$

在标准实内积下，$k=\beta^Tx/\beta^T\beta$。在标准复内积下，$k=\beta^Hx/\beta^H\beta$，其中上标 $H$ 表示共轭转置。

**投影到一般子空间** 设 $\beta_1,\ldots,\beta_m$ 是 $W$ 的一组正交基。令 $p=\sum_{i=1}^m k_i\beta_i$。由基向量两两正交，对每个 $j$ 有

$$
\langle\beta_j,x-p\rangle
=\langle\beta_j,x\rangle-k_j\langle\beta_j,\beta_j\rangle.
$$

令上式为零，即可确定各 $k_j$。此时 $x-p$ 与每个基向量都正交，因而 $x-p\in W^\perp$。故

$$
\boxed{\operatorname{proj}_W x=\sum_{i=1}^m
\frac{\langle\beta_i,x\rangle}{\langle\beta_i,\beta_i\rangle}\beta_i}.
$$

若 $e_1,\ldots,e_m$ 是 $W$ 的一组标准正交基，各分母均为 $1$，于是

$$
\boxed{\operatorname{proj}_W x=\sum_{i=1}^m\langle e_i,x\rangle e_i}.
$$

若 $W=\{0\}$，则取 $p=0$、$q=x$。

**四个基本子空间的正交关系** 对实矩阵 $A$，$\mathrm{Row}(A)$ 与 $\mathrm{Null}(A)$ 在 $\mathbb{R}^n$ 中互为正交补；$\mathrm{Col}(A)$ 与 $\mathrm{Null}(A^T)$ 在 $\mathbb{R}^m$ 中互为正交补。

**瑞利商** 设 $A$ 是 $n$ 阶矩阵，$x$ 是 $n$ 维非零列向量。定义 $A$ 关于 $x$ 的瑞利商（Rayleigh quotient）为

$$
\boxed{R_A(x)=\frac{x^HAx}{x^Hx}}.
$$

当 $A,x$ 都是实的，公式写为 $R_A(x)=x^TAx/(x^Tx)$。若 $A$ 是厄米矩阵，则 $\overline{x^HAx}=x^HA^Hx=x^HAx$，因此 $R_A(x)$ 是实数。

**瑞利商的几何意义** 设 $W=\operatorname{span}\{x\}$。应用一维子空间上的正交投影公式，得

$$
\operatorname{proj}_W(Ax)=\frac{x^HAx}{x^Hx}x=R_A(x)x.
$$

因此，$R_A(x)$ 是 $Ax$ 在 $W$ 上相对于基向量 $x$ 的投影系数，$R_A(x)x$ 是对应的投影向量。由正交投影定理，

$$
\boxed{Ax=R_A(x)x+y,\qquad y\perp x},
$$

其中 $y=Ax-R_A(x)x$ 是唯一确定的正交余量。

参见[施密特正交化](./eigenvalues.md#schmidt-正交化)，了解怎样用正交投影把一组线性无关向量变成标准正交组。
