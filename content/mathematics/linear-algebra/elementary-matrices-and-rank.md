---
title: "初等矩阵与矩阵的秩"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 242
---

## 初等矩阵

由单位矩阵 $I$ 经过一次初等变换得到的矩阵，记为 $E(i,j)$、$E(i(k))$、$E(i,j(k))$。

## 左乘与右乘规则

$$
\boxed{\text{对 }A\text{ 做一次行变换}\Longleftrightarrow \text{左乘相应初等矩阵};\quad
\text{列变换}\Longleftrightarrow \text{右乘相应初等矩阵}}
$$

## 等价与标准形

若 $A$ 经有限次行、列初等变换化为 $B$，称二者等价，记 $A\cong B$；等价也可写成 $B=PAQ$（$P,Q$ 可逆且尺寸匹配）。它不同于方阵的相似 $B=P^{-1}AP$，相似使用同一个可逆矩阵及其逆，详见“相似矩阵”。任一 $m\times n$ 矩阵都可化为标准形

$$
\boxed{\begin{bmatrix} I_r & O\\ O & O\end{bmatrix}}
$$

其中 $r$ 为秩。

## 秩的定义

以下三种等价定义：

1. **子式**：在 $A$ 中任取 $k$ 行 $k$ 列，交叉处元素按原次序排成的 $k$ 阶行列式；$A$ 中最高阶非零子式的阶数即为 $r(A)$；
1. 行阶梯形中非零行的个数；
1. 主元的个数：行阶梯形矩阵中每个非零行的首非零元（即主元）的个数。

记为 $r(A)$。初等变换不改变秩：

$$
\boxed{A\xrightarrow{\text{初等变换}}B\Longrightarrow r(A)=r(B)}
$$

## 矩阵秩的性质

（分三层：取值范围、运算规律、与方程组的关系）：

**（1）取值范围与判定**

1. $0\le r(A)\le\min\{m,n\}$，其中 $A$ 为 $m\times n$ 矩阵。
1. $r(A)=0\iff A=O$。
1. $n$ 阶方阵：$r(A)=n\iff|A|\ne0\iff A$ 可逆，此时称 $A$ **满秩**；$r(A)<n$ 时称**降秩**（奇异）。

**（2）运算规律**

1. 转置与数乘：$r(A^T)=r(A)$；$r(kA)=r(A)\ (k\ne0)$。
1. 初等变换不改变秩：$A\xrightarrow{\text{初等变换}}B\Longrightarrow r(A)=r(B)$；一般地，$P,Q$ 可逆时 $r(PAQ)=r(A)$。
1. 与转置相乘：$r(A)=r(A^TA)=r(AA^T)$（对实矩阵成立，是"$A^TA$ 可逆与列满秩等价"的来源）。
1. 加法：

   $$
   \boxed{r(A+B)\le r(A)+r(B),\qquad r(A+B)\ge\bigl|r(A)-r(B)\bigr|}
   $$

   （上式由 $r(A)=r\bigl((A+B)+(-B)\bigr)\le r(A+B)+r(B)$ 得到）
1. 乘法：

   $$
   \boxed{r(AB)\le\min\{r(A),\,r(B)\}}
   $$

   更精细的界（Sylvester 不等式，$A$ 为 $m\times n$、$B$ 为 $n\times s$ 时）：

   $$
   \boxed{r(AB)\ge r(A)+r(B)-n}
   $$

1. 零乘积：

   $$
   \boxed{AB=O\ \Longrightarrow\ r(A)+r(B)\le n\quad(A\text{ 为 }m\times n,\ B\text{ 为 }n\times s)}
   $$

   （证明：$B$ 的每一列都是 $AX=0$ 的解，故 $r(B)\le n-r(A)$）
1. 拼接：$\max\{r(A),r(B)\}\le r(A,B)\le r(A)+r(B)$，其中 $(A,B)$ 表示把两矩阵按列拼接。
1. 分块：

   $$
   \boxed{r\begin{bmatrix}A&O\\O&B\end{bmatrix}=r(A)+r(B),\qquad r\begin{bmatrix}A&C\\O&B\end{bmatrix}\ge r(A)+r(B)}
   $$

1. 秩分解：若 $r(A)=r$，则存在 $m\times r$ 的 $B$ 与 $r\times n$ 的 $C$，使 $A=BC$（$B$ 列满秩、$C$ 行满秩）。
1. 伴随矩阵（$A$ 为 $n$ 阶方阵）：

   $$
   \boxed{r(A^*)=
   \begin{cases}
   n,& r(A)=n\\
   1,& r(A)=n-1\\
   0,& r(A)<n-1
   \end{cases}}
   $$

**（3）与线性方程组的关系**（$A$ 为 $m\times n$，$n$ 为未知量个数）

1. $Ax=b$ 有解 $\iff r(A)=r(A,b)$（系数矩阵与增广矩阵同秩）。
1. 有解时：$r(A)=n\iff$ 解唯一；$r(A)<n\iff$ 有无穷多解（自由未知量个数 $=n-r(A)$）。
1. 齐次 $Ax=0$：$r(A)=n\iff$ 只有零解；$r(A)<n\iff$ 有非零解，解空间维数为 $n-r(A)$。

### 标准操作步骤

1. 求逆：$(A\mid I)\xrightarrow{\text{行变}}(I\mid A^{-1})$。若左半化不出 $I$（出现零行），说明 $A$ 不可逆。
1. 解矩阵方程 $AX=B$：$(A\mid B)\xrightarrow{\text{行变}}(I\mid X)$，右半即 $X=A^{-1}B$；注意 $XA=B$ 要改用列变换或转置处理。
1. 求秩：初等行变换化行阶梯形，非零行数即为 $r(A)$；行列变换混用不影响秩。
1. 化标准形：行变换化 RREF 后，再做列变换把非主元列清零，最终至 $\begin{bmatrix}I_r&O\\O&O\end{bmatrix}$。
