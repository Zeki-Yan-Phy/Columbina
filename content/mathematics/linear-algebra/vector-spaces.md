---
title: "向量空间"
cssclasses:
  - castorice-note
modified: 2026-12-01
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 545
---

### 线性表示与线性相关

## $n$ 维向量

$n$ 个数 $a_1,\dots,a_n$ 组成的有序数组，记为列向量

$$
\boldsymbol{\alpha}=\begin{pmatrix}a_1\\\vdots\\a_n\end{pmatrix}
$$

全体 $n$ 维实向量构成的集合记 $\mathbb{R}^n$。

## 线性运算

加法（对应分量相加）、数乘（每个分量乘数），满足交换律、结合律、分配律等八条运算律。

## 线性组合与线性表示

给定向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 和向量 $\boldsymbol{\beta}$，若存在数 $k_1,\dots,k_m$ 使

$$
\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m
$$

则称 $\boldsymbol{\beta}$ 可由该向量组**线性表示**。

## 张成空间（span）

向量组 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m$ 的所有线性组合构成的集合

$$
\boxed{\mathrm{span}\{\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_m\}
=\{k_1\boldsymbol{\alpha}_1+\cdots+k_m\boldsymbol{\alpha}_m\mid k_i\in\mathbb{R}\}}
$$

它本身是一个向量子空间。

## 向量组等价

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

### 向量空间、基与坐标

## 向量空间（线性空间）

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

## 子空间

$V$ 的子集 $W$ 若自身也是向量空间，则称 $W$ 是 $V$ 的子空间。

## 基、维数、坐标

1. $V$ 中一组线性无关且能张成 $V$ 的向量 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r$ 称为 $V$ 的一组**基**；
1. **维数** $\dim V=r$，即基中向量个数；
1. 任一 $\boldsymbol{\alpha}\in V$ 在基下可唯一表示为

   $$
   \boldsymbol{\alpha}=x_1\boldsymbol{\varepsilon}_1+\cdots+x_r\boldsymbol{\varepsilon}_r
   $$

   有序数组 $(x_1,\dots,x_r)$ 称为 $\boldsymbol{\alpha}$ 在该基下的**坐标**。

## 基变换与坐标变换

设旧基 $\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r$ 到新基 $\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_r$ 的过渡矩阵为 $P$，即

$$
(\boldsymbol{\eta}_1,\dots,\boldsymbol{\eta}_r)=(\boldsymbol{\varepsilon}_1,\dots,\boldsymbol{\varepsilon}_r)P
$$

则同一向量在旧基下坐标 $\mathbf{x}$、新基下坐标 $\mathbf{y}$ 满足

$$
\boxed{\mathbf{x}=P\mathbf{y}\quad\text{即}\quad \mathbf{y}=P^{-1}\mathbf{x}}
$$

## 极大线性无关组与向量组的秩

向量组中选出的一个线性无关子集，若再加入组内任一向量就相关，则称其为**极大线性无关组**，其向量个数称为**向量组的秩**。

$$
\boxed{\text{矩阵的秩 } r(A)=\text{行秩}=\text{列秩}}
$$

## 定理：初等行变换不改变列向量组的线性关系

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

### 四个基本子空间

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

且 $\mathrm{Row}(A)$ 与 $\mathrm{Null}(A)$ 在 $\mathbb{R}^n$ 中互为正交补；$\mathrm{Col}(A)$ 与 $\mathrm{Null}(A^T)$ 在 $\mathbb{R}^m$ 中互为正交补。

### 内积与正交化

## 内积、长度与正交

$\mathbb{R}^n$ 中

$$
(\boldsymbol{\alpha},\boldsymbol{\beta})=\boldsymbol{\alpha}^T\boldsymbol{\beta}=\sum_{i=1}^n a_i b_i
$$

长度 $\|\boldsymbol{\alpha}\|=\sqrt{(\boldsymbol{\alpha},\boldsymbol{\alpha})}$；$(\boldsymbol{\alpha},\boldsymbol{\beta})=0$ 时称两向量正交。

## 正交向量组与标准正交基

两两正交且均为单位向量的向量组称为**标准正交组**；若它构成空间的基，则称**标准正交基**。

## Schmidt 正交化

把一组线性无关向量 $\boldsymbol{\alpha}_1,\dots,\boldsymbol{\alpha}_r$ 改造为标准正交组：

$$
\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1,\quad
\boldsymbol{\beta}_k=\boldsymbol{\alpha}_k-\sum_{i=1}^{k-1}\frac{(\boldsymbol{\alpha}_k,\boldsymbol{\beta}_i)}{(\boldsymbol{\beta}_i,\boldsymbol{\beta}_i)}\boldsymbol{\beta}_i
$$

再单位化 $\boldsymbol{e}_i=\boldsymbol{\beta}_i/\|\boldsymbol{\beta}_i\|$。
