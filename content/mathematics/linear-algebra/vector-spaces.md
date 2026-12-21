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

这里的 $a_1,\ldots,a_n$ 称为向量的分量，其排列顺序也属于向量的信息。列向量还可以写成行向量的转置 $\boldsymbol{\alpha}=(a_1,\ldots,a_n)^T$。若各分量允许取复数，全体这样的向量构成 $\mathbb C^n$。

二维、三维实向量可以分别用平面和空间中的有向线段表示。对于更高维的向量，仍可通过各分量进行代数运算。

**零向量与负向量**　所有分量均为零的向量称为零向量，记为 $\mathbf0=(0,\ldots,0)^T$。将每个分量取相反数，就得到负向量 $-\boldsymbol{\alpha}=(-a_1,\ldots,-a_n)^T$。

**向量相等**　两个向量相等的充要条件是维数相同，且对应分量分别相等。

## 线性运算

加法（对应分量相加）、数乘（每个分量乘数），满足交换律、结合律、分配律等八条运算律。

设 $\boldsymbol{\alpha}=(a_1,\ldots,a_n)^T$，$\boldsymbol{\beta}=(b_1,\ldots,b_n)^T$。

**向量加法**　将两个同维向量的对应分量分别相加，得到

$$
\boxed{\boldsymbol{\alpha}+\boldsymbol{\beta}
=\begin{pmatrix}a_1+b_1\\a_2+b_2\\\vdots\\a_n+b_n\end{pmatrix}}
$$

减去一个向量等于加上它的负向量，即 $\boldsymbol{\alpha}-\boldsymbol{\beta}=\boldsymbol{\alpha}+(-\boldsymbol{\beta})$。

**向量数乘**　将数 $k$ 与向量的每个分量分别相乘，得到

$$
\boxed{k\boldsymbol{\alpha}=\begin{pmatrix}ka_1\\ka_2\\\vdots\\ka_n\end{pmatrix}}
$$

对于非零实向量和实数 $k$，当 $k>0$ 时方向不变，当 $k<0$ 时方向反向，当 $k=0$ 时得到零向量。数乘后向量的长度变为原来的 $|k|$ 倍。

加法和数乘统称为线性运算。先将各个向量分别数乘，再把所得向量相加，就得到了线性组合。

## 线性表示、张成空间与向量组等价

**线性组合与线性表示**

对同一空间中的向量 $\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m$，任选一组数 $k_1,\ldots,k_m$，称

$$
\boxed{k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m}
$$

为这组向量的一个线性组合，$k_i$ 为组合系数。反过来，给定一个目标向量，也可以问能否选出一组系数，使线性组合恰好等于它。

给定向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 和向量 $\boldsymbol{\beta}$，若存在数 $k_1,\dots,k_m$ 使

$$
\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m
$$

则称 $\boldsymbol{\beta}$ 可由该向量组**线性表示**。

将各向量按列排成矩阵 $A=[\boldsymbol{\alpha}_1\ \cdots\ \boldsymbol{\alpha}_m]$，令 $\mathbf k=(k_1,\ldots,k_m)^T$。按列理解矩阵乘法，$A\mathbf k$ 就是以 $k_i$ 为系数的列向量线性组合。因此要找出表示系数，只需求解

$$
\boxed{A\mathbf k=\boldsymbol{\beta}}
$$

由线性方程组的秩判据，$\boldsymbol{\beta}$ 可以由该向量组线性表示，当且仅当系数矩阵与增广矩阵同秩，即

$$
\boxed{r(A)=r(A,\boldsymbol{\beta})}
$$

**张成空间（span）**

向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 的所有线性组合构成的集合

$$
\boxed{\mathrm{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m\}
=\{k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m\mid k_i\in\mathbb{R}\}}
$$

它本身是一个向量子空间。

在三维实空间中，一个非零向量张成一条过原点的直线，两个不共线的向量张成一个过原点的平面，三个不共面的向量张成整个三维空间。

若一个新向量已经能够由原向量组线性表示，则在任何用到它的线性组合中，都可以代入它的表示式。因此加入这个向量不会扩大原有的张成空间。

**向量组等价**

若向量组 $A$ 中每个向量都可由 $B$ 线性表示，反之亦然，则称两向量组**等价**。等价的向量组张成同一个空间。

反过来，若两组向量的张成空间相同，则每组中的任意向量都属于另一组的张成空间，因而可以由另一组线性表示。于是

$$
\boxed{A\text{ 与 }B\text{ 等价}\iff\operatorname{span}(A)=\operatorname{span}(B)}
$$

等价的向量组所含向量的个数可以不同。

## 线性相关与线性无关

对 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$，若存在不全为零的数 $k_1,\dots,k_m$ 使

$$
k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m=\mathbf{0}
$$

则称**线性相关**；若不线性相关（即上式仅当 $k_1=\cdots=k_m=0$ 时成立），则称**线性无关**。

把所有系数取为零，总能得到零向量。判断线性相关性时，关键是能否让至少一个系数非零，仍使各项相加得到零向量。

**与线性表示的关系**　设向量组至少含两个向量。若它们线性相关，则上式中至少有一个系数非零。调整编号使 $k_m\ne0$，移项并除以 $k_m$，得到

$$
\boxed{\boldsymbol{\alpha}_m=-\sum_{i=1}^{m-1}\frac{k_i}{k_m}\boldsymbol{\alpha}_i}
$$

反之，若某个向量可以由其余向量线性表示，将所有项移到等式同一侧，就得到了一个等于零向量的线性组合，其中被表示的向量的系数为 $1$。因此向量组线性相关。

从张成空间的角度看，这说明向量组中存在冗余向量，去掉其中某个向量后，张成空间仍保持不变。

**矩阵判定方法**　令 $A=[\boldsymbol{\alpha}_1\ \cdots\ \boldsymbol{\alpha}_m]$，则上述方程写成 $A\mathbf k=\mathbf0$。它有 $m$ 个未知量、$m-r(A)$ 个自由未知量，因此

$$
\boxed{\begin{aligned}
\text{线性无关}&\iff A\mathbf k=\mathbf0\text{ 只有零解}\iff r(A)=m,\\
\text{线性相关}&\iff A\mathbf k=\mathbf0\text{ 有非零解}\iff r(A)<m.
\end{aligned}}
$$

特别地，若有 $m$ 个 $n$ 维向量且 $m>n$，则 $r(A)\le n<m$，故向量组必线性相关。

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

**子空间判定定理**　设 $V$ 是数域 $F$ 上的向量空间，$W$ 是 $V$ 的非空子集。要判断 $W$ 在原有运算下是否构成子空间，只需检查加法和数乘的封闭性。两项条件可合并为

$$
\boxed{\forall\,\boldsymbol{\alpha},\boldsymbol{\beta}\in W,\quad
\forall\,k,l\in F,\quad k\boldsymbol{\alpha}+l\boldsymbol{\beta}\in W}
$$

**推导**　若 $W$ 是子空间，上式自然成立。反之，取 $k=l=1$ 得到加法封闭性，取 $l=0$ 得到数乘封闭性。由于 $W$ 非空，可任取 $\boldsymbol{\alpha}\in W$，于是

$$
0\boldsymbol{\alpha}=\mathbf0\in W,\qquad
(-1)\boldsymbol{\alpha}=-\boldsymbol{\alpha}\in W.
$$

因此零向量与任意向量的负向量都属于 $W$。其余运算律直接由 $V$ 继承，故 $W$ 构成向量空间。

在三维实空间中，经过原点的直线和平面对加法和数乘均封闭，因而是子空间。不经过原点的直线或平面不包含零向量，因而不构成子空间。

**张成空间与子空间的关系**　设 $W=\operatorname{span}\{\boldsymbol{\alpha}_1,\ldots,\boldsymbol{\alpha}_m\}$。将系数全取为零可知 $\mathbf0\in W$。若 $\mathbf u,\mathbf v\in W$，则存在系数使

$$
\mathbf u=\sum_{i=1}^m a_i\boldsymbol{\alpha}_i,\qquad
\mathbf v=\sum_{i=1}^m b_i\boldsymbol{\alpha}_i.
$$

于是对任意 $k,l\in F$，有

$$
k\mathbf u+l\mathbf v=\sum_{i=1}^m(ka_i+lb_i)\boldsymbol{\alpha}_i\in W.
$$

故张成空间是子空间。任何包含这组向量的子空间都必须包含它们的全部线性组合，所以张成空间是包含这组向量的最小子空间。

## 基、维数与坐标变换

**基、维数、坐标**

以下讨论有限维向量空间。基的两个条件分别回答两个问题：能否表示空间中的任意向量，以及表示它的系数是否唯一。

1. $V$ 中一组线性无关且能张成 $V$ 的向量 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r$ 称为 $V$ 的一组**基**；
1. **维数** $\dim V=r$，即基中向量个数；
1. 任一 $\boldsymbol{\alpha}\in V$ 在基下可唯一表示为

   $$
   \boldsymbol{\alpha}=x_1\boldsymbol{\varepsilon}_1+\cdots+x_r\boldsymbol{\varepsilon}_r
   $$

   有序数组 $(x_1,\dots,x_r)$ 称为 $\boldsymbol{\alpha}$ 在该基下的**坐标**。

**坐标的唯一性**　记这组有序的基为 $\mathcal E=(\boldsymbol{\varepsilon}_1,\ldots,\boldsymbol{\varepsilon}_r)$，其中每个向量称为基向量。由于这组基能张成 $V$，表示式一定存在。固定基向量的顺序后，通常将系数排成坐标列向量

$$
\boxed{[\boldsymbol{\alpha}]_{\mathcal E}=(x_1,\ldots,x_r)^T}
$$

若同一向量还可以写成 $\boldsymbol{\alpha}=\sum_{i=1}^r y_i\boldsymbol{\varepsilon}_i$，将两种表示相减，得到

$$
\sum_{i=1}^r(x_i-y_i)\boldsymbol{\varepsilon}_i=\mathbf0.
$$

由于基向量线性无关，所有系数 $x_i-y_i$ 必须为零。因此对每个 $i$ 都有 $x_i=y_i$，坐标表示唯一。

**维数与基的选择**　有限维向量空间的任意两组基所含向量的个数相同。只有零向量的空间 $\{\mathbf0\}$ 的维数规定为 $0$。

设同一空间有两组基，第一组含 $m$ 个向量，第二组含 $n$ 个向量。将第二组基向量在第一组基下的坐标按列排成 $m\times n$ 矩阵 $C$。若 $C\mathbf k=\mathbf0$，就表示用 $\mathbf k$ 的分量作系数，将第二组基向量线性组合后，所得向量在第一组基下的坐标全为零。

只有零向量的坐标全为零，而第二组基向量线性无关，故 $\mathbf k=\mathbf0$。

因此 $C$ 的 $n$ 列线性无关，$n=r(C)\le m$。交换两组基的地位，又得 $m\le n$，所以 $m=n$。

**标准基**　在 $\mathbb R^n$ 中，取

$$
\mathbf e_1=\begin{pmatrix}1\\0\\\vdots\\0\end{pmatrix},\quad
\mathbf e_2=\begin{pmatrix}0\\1\\\vdots\\0\end{pmatrix},\quad\ldots,\quad
\mathbf e_n=\begin{pmatrix}0\\0\\\vdots\\1\end{pmatrix}.
$$

其中 $\mathbf e_i$ 的第 $i$ 个分量为 $1$，其余分量均为 $0$。任意向量 $\boldsymbol{\alpha}=(a_1,\ldots,a_n)^T$ 都能写成

$$
\boldsymbol{\alpha}=a_1\mathbf e_1+\cdots+a_n\mathbf e_n.
$$

若这个线性组合等于零向量，逐个比较分量就得到所有 $a_i=0$。因此这组向量线性无关且能够张成 $\mathbb R^n$，称为标准基。将它们按列排列，恰好得到单位矩阵 $[\mathbf e_1\ \cdots\ \mathbf e_n]=I_n$。

**<span id="过渡矩阵定义">过渡矩阵</span>**　设旧基为 $\mathcal E=(\boldsymbol{\varepsilon}_1,\ldots,\boldsymbol{\varepsilon}_r)$，新基为 $\mathcal H=(\boldsymbol{\eta}_1,\ldots,\boldsymbol{\eta}_r)$。每个新基向量都能由旧基唯一表示。对于第 $j$ 个新基向量，写成

$$
\boldsymbol{\eta}_j=p_{1j}\boldsymbol{\varepsilon}_1+\cdots+p_{rj}\boldsymbol{\varepsilon}_r.
$$

这里 $p_{ij}$ 是表示第 $j$ 个新基向量时，第 $i$ 个旧基向量前的系数。依次将这些坐标列从左到右排列，得到从旧基到新基的过渡矩阵

$$
\boxed{P=\begin{bmatrix}
p_{11}&p_{12}&\cdots&p_{1r}\\
p_{21}&p_{22}&\cdots&p_{2r}\\
\vdots&\vdots&\ddots&\vdots\\
p_{r1}&p_{r2}&\cdots&p_{rr}
\end{bmatrix}}
$$

因此，$P$ 的第 $j$ 列就是 $[\boldsymbol{\eta}_j]_{\mathcal E}$。新基向量线性无关，所以它们在旧基下的坐标列也线性无关。$P$ 是一个有 $r$ 个线性无关列的 $r$ 阶方阵，因而可逆。

**基变换与坐标变换**

设旧基 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r$ 到新基 $\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_r$ 的过渡矩阵为 $P$，即

$$
(\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_r)=(\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r)P
$$

则同一向量在旧基下坐标 $\mathbf{x}$、新基下坐标 $\mathbf{y}$ 满足

$$
\boxed{\mathbf{x}=P\mathbf{y}\quad\text{即}\quad \mathbf{y}=P^{-1}\mathbf{x}}
$$

**推导**　用 $\mathcal E\mathbf x$ 表示以 $\mathbf x$ 的各分量为系数，对旧基向量作线性组合。按照坐标的定义，同一向量在两组基下的表示满足

$$
\boldsymbol{\alpha}=\mathcal E\mathbf x=\mathcal H\mathbf y.
$$

将 $\mathcal H=\mathcal E P$ 代入，得到 $\mathcal E\mathbf x=\mathcal E(P\mathbf y)$。等式两边都是同一向量在旧基下的表示，由坐标的唯一性，$\mathbf x=P\mathbf y$。两边左乘 $P^{-1}$，就得到 $\mathbf y=P^{-1}\mathbf x$。

| 变换方向 | 公式 |
| --- | --- |
| 旧基变为新基 | $\mathcal H=\mathcal E P$ |
| 新基变回旧基 | $\mathcal E=\mathcal H P^{-1}$ |
| 旧坐标变为新坐标 | $\mathbf y=P^{-1}\mathbf x$ |
| 新坐标变回旧坐标 | $\mathbf x=P\mathbf y$ |

换基时向量本身保持不变，改变的是描述它所用的坐标。由于 $P$ 的各列已经用旧基表示，拿新坐标作为系数组合这些列，得到的正是旧坐标。这就解释了为什么从旧坐标求新坐标要用 $P^{-1}$。

**过渡矩阵的求法**　对于 $\mathbb R^n$ 中的两组基，若已知各基向量在标准基下的坐标，将它们分别按列排列成矩阵

$$
E=[\boldsymbol{\varepsilon}_1\ \cdots\ \boldsymbol{\varepsilon}_n],\qquad
H=[\boldsymbol{\eta}_1\ \cdots\ \boldsymbol{\eta}_n].
$$

由 $H=EP$，两边左乘 $E^{-1}$ 得

$$
\boxed{P=E^{-1}H}
$$

特别地，若旧基为标准基，则 $E=I$，此时 $P=H$。将新基向量在标准基下的坐标直接按列排列，就得到了过渡矩阵。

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

初等行变换不改变列向量之间的线性关系。行阶梯形的主元列线性无关，其余列都能由它们表示，因此按主元列的位置从原矩阵中选列，就得到原向量组的一个极大线性无关组。

一般的行阶梯形已经足以确定主元列的位置。若要直接读出表示系数，还要把每个主元化为 $1$，并把主元所在列的其他元素消为零。此时主元列的非零部分组成单位矩阵，非主元列在各主元行上的分量就是所求系数。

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

**维数关系的推导**　记 $r=r(A)$。行空间由矩阵的行向量张成，列空间由列向量张成。分别从中取一个极大线性无关组，便得到相应空间的一组基。由于行秩与列秩相等，行空间和列空间的维数均为 $r$。

齐次方程组 $A\mathbf x=\mathbf0$ 有 $n$ 个未知量和 $r$ 个主元，故有 $n-r$ 个自由未知量。按[基础解系的求法](./linear-systems.md#线性方程组的解结构-基础解系的求法)，每个自由未知量对应一个基向量，故零空间的维数为 $n-r$。没有自由未知量时，零空间只含零向量，维数为 $0$。

同理，$A^T$ 有 $m$ 列，且 $r(A^T)=r$，所以 $A^T\mathbf y=\mathbf0$ 有 $m-r$ 个自由未知量。

| 子空间 | 所在空间 | 维数 |
| --- | --- | --- |
| 行空间 $\operatorname{Row}(A)$ | $\mathbb R^n$ | $r$ |
| 零空间 $\operatorname{Null}(A)$ | $\mathbb R^n$ | $n-r$ |
| 列空间 $\operatorname{Col}(A)$ | $\mathbb R^m$ | $r$ |
| 左零空间 $\operatorname{Null}(A^T)$ | $\mathbb R^m$ | $m-r$ |

特别地，列空间与零空间的维数之和等于矩阵的列数，即矩阵形式的秩—零度定理：

$$
\boxed{\dim\operatorname{Col}(A)+\dim\operatorname{Null}(A)=n}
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

**最小二乘解**　对实线性方程组 $A\mathbf x=\mathbf b$，设 $A$ 为 $m\times n$ 矩阵，记残差向量为 $\mathbf r=\mathbf b-A\mathbf x$。使残差长度 $\|\mathbf r\|$ 最小的 $\mathbf x$ 称为最小二乘解，记为 $\hat{\mathbf x}$。长度非负，最小化它等价于最小化它的平方

$$
\|\mathbf r\|^2=\sum_{i=1}^m\left(b_i-\sum_{j=1}^n a_{ij}x_j\right)^2.
$$

记 $W=\operatorname{Col}(A)$。由于 $A\mathbf x$ 是 $A$ 的各列的线性组合，当 $\mathbf x$ 取遍 $\mathbb R^n$ 时，$A\mathbf x$ 恰好取遍 $W$。因此，求最小二乘解等价于在列空间中寻找距离 $\mathbf b$ 最近的向量。

由正交投影定理，令 $\mathbf p=\operatorname{proj}_W\mathbf b$，则 $\mathbf b-\mathbf p\in W^\perp$。任取 $\mathbf y\in W$，由于 $\mathbf p-\mathbf y\in W$，故 $\mathbf b-\mathbf p$ 与 $\mathbf p-\mathbf y$ 正交。由勾股定理

$$
\begin{aligned}
\|\mathbf b-\mathbf y\|^2
&=\|(\mathbf b-\mathbf p)+(\mathbf p-\mathbf y)\|^2\\
&=\|\mathbf b-\mathbf p\|^2+\|\mathbf p-\mathbf y\|^2\\
&\geqslant\|\mathbf b-\mathbf p\|^2.
\end{aligned}
$$

等号成立当且仅当 $\mathbf y=\mathbf p$。因此，$\mathbf p$ 是列空间中距离 $\mathbf b$ 最近的唯一向量。又因 $\mathbf p\in\operatorname{Col}(A)$，必有 $\hat{\mathbf x}$ 使 $A\hat{\mathbf x}=\mathbf p$。所以最小二乘解总是存在，且恰好是下列方程的解

$$
\boxed{A\hat{\mathbf x}=\operatorname{proj}_W\mathbf b.}
$$

若原方程组有解，则 $\mathbf b\in W$，其正交投影就是自身，此时最小二乘解就是原方程组的解。

由 $\operatorname{Col}(A)^\perp=\operatorname{Null}(A^{\mathsf T})$，残差 $\mathbf b-A\hat{\mathbf x}$ 与列空间正交，等价于它属于 $A^{\mathsf T}$ 的零空间，即

$$
A^{\mathsf T}(\mathbf b-A\hat{\mathbf x})=\mathbf 0.
$$

展开并移项，得到**正规方程**

$$
\boxed{A^{\mathsf T}A\hat{\mathbf x}=A^{\mathsf T}\mathbf b.}
$$

反过来，若 $\hat{\mathbf x}$ 满足正规方程，则残差与列空间正交，而 $A\hat{\mathbf x}\in W$，故 $A\hat{\mathbf x}$ 正是 $\mathbf b$ 在 $W$ 上的正交投影。因此，正规方程的解恰好是原方程组的全部最小二乘解。

若 $A$ 列满秩，即 $r(A)=n$，则对任意非零向量 $\mathbf z$，都有 $A\mathbf z\ne\mathbf 0$，从而

$$
\begin{aligned}
\mathbf z^{\mathsf T}A^{\mathsf T}A\mathbf z
&=(A\mathbf z)^{\mathsf T}(A\mathbf z)\\
&=\|A\mathbf z\|^2>0.
\end{aligned}
$$

因此齐次方程 $A^{\mathsf T}A\mathbf z=\mathbf 0$ 只有零解，故 $A^{\mathsf T}A$ 可逆，最小二乘解唯一，且

$$
\boxed{\hat{\mathbf x}=(A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf b.}
$$

将其代入 $A\hat{\mathbf x}$，便得到

$$
\operatorname{proj}_W\mathbf b
=A(A^{\mathsf T}A)^{-1}A^{\mathsf T}\mathbf b.
$$

对任意 $\mathbf b$，若 $P\mathbf b=\operatorname{proj}_W\mathbf b$，则称 $P$ 为到 $W$ 上的**正交投影矩阵**。当 $A$ 列满秩时，

$$
\boxed{P=A(A^{\mathsf T}A)^{-1}A^{\mathsf T}.}
$$

若 $A$ 不列满秩，投影 $\mathbf p$ 仍然唯一，但方程 $A\mathbf x=\mathbf p$ 有解且 $r(A)<n$，故最小二乘解有无穷多个。若 $A\ne\mathbf 0$，可从 $A$ 中选取极大线性无关列组构成矩阵 $B$。由于 $B$ 列满秩且 $\operatorname{Col}(B)=W$，可在投影矩阵公式中用 $B$ 代替 $A$，先求出 $\mathbf p=P\mathbf b$，再解 $A\mathbf x=\mathbf p$。若 $A=\mathbf 0$，则 $P=\mathbf 0$，任意 $\mathbf x\in\mathbb R^n$ 都是最小二乘解。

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
