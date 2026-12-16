---
title: "线性方程组与高斯消元"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 19
---

## 线性方程组的矩阵表示

**线性方程组**

$m$ 个方程、$n$ 个未知量的线性方程组一般形式为

$$
\begin{cases}
a_{11}x_1+\cdots+a_{1n}x_n=b_1\\
\cdots\cdots\cdots\cdots\cdots\cdots\cdots\\
a_{m1}x_1+\cdots+a_{mn}x_n=b_m
\end{cases}
$$

写成矩阵形式 $A\mathbf{x}=\mathbf{b}$。若 $\mathbf{b}=\mathbf{0}$，称其为**齐次线性方程组**；若 $\mathbf{b}\ne\mathbf{0}$，称其为**非齐次线性方程组**。使方程组成立的一组数 $x_1,\dots,x_n$ 称为方程组的**解**。

**系数矩阵与增广矩阵**

系数矩阵 $A=(a_{ij})_{m\times n}$，未知量列向量 $\mathbf{x}=(x_1,\dots,x_n)^T$，右端常数列 $\mathbf{b}=(b_1,\dots,b_m)^T$；增广矩阵 $\bar A=(A\mid \mathbf{b})$。

## 初等行变换与高斯消元

**初等行变换**

（三种）：

1. 交换两行；
1. 某行乘非零常数 $k$；
1. 某行的 $k$ 倍加到另一行。

**行阶梯形与行最简形**

1. 行阶梯形（REF）：零行在下方；每个非零行首非零元严格位于上一行首非零元右侧。
1. 行最简形（RREF）：在 REF 基础上，首非零元全为 $1$，且其所在列其余元素全为 $0$。

**主元与自由未知量**

先判断方程组是否有解。系数矩阵的主元列对应**主元变量**，其余对应**自由未知量**；增广列出现的主元不对应未知量，而表示无解。自由未知量个数为 $n-r(A)$，其中秩 $r(A)$ 可理解为系数矩阵行阶梯形中非零行的个数，详见“矩阵的秩”。

**高斯消元五步**

1. 写出增广矩阵 $\bar A$；
1. 用初等行变换化为行阶梯形；
1. 判断是否有解（看秩条件）；
1. 继续化为行最简形；
1. 回写方程组，以自由未知量表示主元变量，写出通解。

## 解的判定与方程组的类型

**解的判定（秩条件）**

$$
\boxed{
\begin{cases}
r(A) < r(\bar A) &\Longleftrightarrow \text{无解}\\[2pt]
r(A) = r(\bar A) = n &\Longleftrightarrow \text{唯一解}\\[2pt]
r(A) = r(\bar A) < n &\Longleftrightarrow \text{无穷多解，自由未知量 } n-r \text{ 个}
\end{cases}}
$$

**超定与亚定方程组**

1. **超定方程组**（$m>n$，方程数多于未知量）：一般无解；若有解，解集维数为 $n-r(A)$：$r(A)=n$ 时唯一，$r(A)<n$ 时有无穷多解。无解时通常退而求**最小二乘解**：使 $\|A\mathbf{x}-\mathbf{b}\|$ 最小，由 $A^TA\mathbf{x}=A^T\mathbf{b}$ 求解。
1. **亚定方程组**（$m<n$，方程数少于未知量）：$r(A)\le m<n$，故不可能唯一解；要么无解，要么有无穷多解。

## 线性方程组的解结构

**齐次方程组的解结构**

齐次方程组 $A\mathbf{x}=\mathbf{0}$ 的全体解构成一个向量空间（解空间），其一组基称为**基础解系**：它由线性无关的解组成，所有解都能由它们线性表示，基与维数详见“向量空间”。

1. 解空间维数（基础解系所含向量个数）：

   $$
   \boxed{\dim\mathrm{Null}(A)=n-r(A)}
   $$

1. 若 $\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_{n-r}$ 为基础解系，则通解

   $$
   \boxed{\mathbf{x}=k_1\boldsymbol{\xi}_1+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}}
   $$

**非齐次方程组的解结构**

满足 $A\mathbf{x}=\mathbf{b}$ 的任一解 $\boldsymbol{\eta}^*$ 称为**特解**；若 $\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_{n-r}$ 为对应齐次方程组基础解系，则通解

$$
\boxed{\mathbf{x}=\boldsymbol{\eta}^*+k_1\boldsymbol{\xi}_1+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}}
$$

即**特解 $+$ 对应齐次通解**。

## 克莱姆法则

行列式是方阵对应的一个数，详细定义和计算见“行列式”。当系数行列式 $|A|\ne 0$（即 $A$ 为 $n$ 阶可逆方阵）时，方程组 $A\mathbf{x}=\mathbf{b}$ 有唯一解

$$
\boxed{x_j=\frac{|A_j|}{|A|}}
$$

其中 $|A_j|$ 为把 $A$ 第 $j$ 列换成常数列 $\mathbf{b}$ 所得行列式。推论：$A\mathbf{x}=\mathbf{0}$ 有非零解 $\Longleftrightarrow |A|=0$。
