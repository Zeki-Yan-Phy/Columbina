---
title: "矩阵及其运算"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 112
---

## 矩阵的定义

由 $m\times n$ 个数 $a_{ij}$ 排成 $m$ 行 $n$ 列的数表

$$
A=(a_{ij})_{m\times n}=\begin{bmatrix}a_{11}&\cdots&a_{1n}\\\vdots&&\vdots\\a_{m1}&\cdots&a_{mn}\end{bmatrix}
$$

行数等于列数时称为**方阵**。

## 常见特殊矩阵

1. **零矩阵** $O$：所有元素均为 $0$ 的矩阵。
1. **单位矩阵** $I_n$：主对角线元素全为 $1$、其余全为 $0$ 的 $n$ 阶方阵：

   $$
   I_n=\begin{bmatrix}1&&\\&\ddots&\\&&1\end{bmatrix}
   $$

   满足 $AI=IA=A$。
1. **对角矩阵**：主对角线以外元素全为 $0$：

   $$
   \Lambda=\mathrm{diag}(\lambda_1,\dots,\lambda_n)=\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}
   $$

1. **上三角矩阵**：主对角线以下元素全为 $0$；**下三角矩阵**：主对角线以上元素全为 $0$。
1. **对称矩阵**：满足 $A^T=A$，即 $a_{ij}=a_{ji}$。
1. **反对称矩阵**：满足 $A^T=-A$，即 $a_{ij}=-a_{ji}$（主对角线必全为 $0$）。
1. **正交矩阵**：满足 $Q^TQ=QQ^T=I$ 的实方阵，其列（行）向量组为标准正交组。

**常用性质**：

1. **对角矩阵**：$\Lambda^k=\mathrm{diag}(\lambda_1^k,\dots,\lambda_n^k)$；两个同阶对角矩阵相乘可交换；$\Lambda$ 可逆 $\Longleftrightarrow$ 所有 $\lambda_i\ne0$，且 $\Lambda^{-1}=\mathrm{diag}(1/\lambda_1,\dots,1/\lambda_n)$。
1. **三角矩阵**：两个上（下）三角矩阵之积仍为上（下）三角；其逆仍为同型三角矩阵；行列式等于主对角线元素之积。
1. **对称矩阵**：$A$ 对称 $\Rightarrow$ $A^k$ 仍对称；$A$ 可逆时 $A^{-1}$ 也对称。实对称矩阵其特征值全为实数，且可用正交矩阵对角化。
1. **反对称矩阵**：奇数阶反对称矩阵行列式为 $0$；对任意列向量 $\mathbf{x}$，$\mathbf{x}^T A\mathbf{x}=0$。
1. **正交矩阵**：$Q^{-1}=Q^T$；$|Q|=\pm1$；两个正交矩阵之积仍正交；正交变换保内积、保长度、保夹角，即 $(Q\boldsymbol{\alpha},Q\boldsymbol{\beta})=(\boldsymbol{\alpha},\boldsymbol{\beta})$。

## 矩阵的运算

各运算公式都要求对应矩阵的维数匹配。

1. 加法 $A+B$（同型矩阵对应元素相加）；
1. 数乘 $kA$；
1. 乘法 $(AB)_{ij}=\sum_k a_{ik}b_{kj}$（$A$ 列数 $= B$ 行数）；
1. 转置 $(A^T)_{ij}=a_{ji}$；
1. 逆矩阵：若存在 $B$ 使 $AB=BA=I$，则

   $$
   \boxed{A^{-1}=B}
   $$

   $A$ 可逆当且仅当 $|A|\ne 0$。$n$ 阶方阵 $A$ 可逆时，称 $A$ 为**非奇异**（nonsingular）矩阵；$r(A)=n$ 时称**满秩**。
1. **运算律**：加法与数乘满足交换、结合、分配（$A+B=B+A$，$(A+B)+C=A+(B+C)$，$k(A+B)=kA+kB$）；乘法满足结合、分配（$(AB)C=A(BC)$，$A(B+C)=AB+AC$，$(A+B)C=AC+BC$），但

   $$
   \boxed{AB\ne BA\ \text{（一般不交换）}}
   $$

   且消去律不成立：$AB=AC\not\Rightarrow B=C$（$A$ 可逆时除外）；$(AB)^T=B^TA^T$，$A,B$ 均可逆时 $(AB)^{-1}=B^{-1}A^{-1}$、$(A^T)^{-1}=(A^{-1})^T$。

## 分块矩阵

1. 分块乘法：$A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}$，$B=\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix}$，当分块行列匹配时

   $$
   AB=\begin{bmatrix}A_{11}B_{11}+A_{12}B_{21}&A_{11}B_{12}+A_{12}B_{22}\\A_{21}B_{11}+A_{22}B_{21}&A_{21}B_{12}+A_{22}B_{22}\end{bmatrix}
   $$

1. 分块对角矩阵求逆（$A,B$ 均为可逆方阵）：

   $$
   \boxed{\begin{bmatrix}A&O\\O&B\end{bmatrix}^{-1}=\begin{bmatrix}A^{-1}&O\\O&B^{-1}\end{bmatrix}}
   $$

1. 分块上三角求逆（$A,B$ 均为可逆方阵，$C$ 的尺寸与分块相容）：

   $$
   \boxed{\begin{bmatrix}A&C\\O&B\end{bmatrix}^{-1}=\begin{bmatrix}A^{-1}&-A^{-1}CB^{-1}\\O&B^{-1}\end{bmatrix}}
   $$

1. 分块副对角（反对角）矩阵求逆（$A,B$ 均为可逆方阵）：

   $$
   \boxed{\begin{bmatrix}O&A\\B&O\end{bmatrix}^{-1}=\begin{bmatrix}O&B^{-1}\\A^{-1}&O\end{bmatrix}}
   $$

   （即两个对角块位置互换，分别取逆。）

## 方阵的幂与多项式

$A^k=\underbrace{AA\cdots A}_{k\text{ 个}}\ (k\ge1)$，规定 $A^0=I$；同一个 $A$ 的各次幂可合并，且彼此可交换：

$$
A^kA^l=A^{k+l},\qquad A^kA^l=A^lA^k .
$$

**矩阵多项式的定义**：给定多项式 $f(x)=a_mx^m+a_{m-1}x^{m-1}+\cdots+a_1x+a_0$（$a_m\ne0$），把 $x$ 换成 $A$、常数项换成 $a_0I$，所得同阶方阵

$$
\boxed{f(A)=a_mA^m+a_{m-1}A^{m-1}+\cdots+a_1A+a_0I}
$$

称为 $f$ 在 $A$ 处的值。常数项必须写成 $a_0I$：$a_0$ 是数、其余各项是矩阵，数与矩阵不能相加，$I$ 充当“矩阵里的 $1$”。

## 求逆的三种方法

1. **初等行变换法**：$n$ 阶可逆方阵通用。对增广矩阵 $(A\mid I)$ 做行变换，把左半 $A$ 化成 $I$，右半即为 $A^{-1}$：$(A\mid I)\xrightarrow{\text{行变}}(I\mid A^{-1})$。计算量小、最常用。
1. **伴随矩阵法**：$A^{-1}=\dfrac{1}{|A|}A^*$。需计算 $n^2$ 个代数余子式，适合 $n\le 3$ 或抽象矩阵题；$n\ge 4$ 时代价大。
1. **定义法/凑因子法**：适合抽象矩阵，利用已知等式（如 $A^2-3A+2I=O$）凑出 $(A-\lambda I)\cdot(\cdots)=I$ 的形式，直接读出逆。

**补充：Sherman--Morrison 公式（秩一修正求逆）**：设 $B$ 为 $n$ 阶可逆矩阵，$\mathbf{u},\mathbf{v}$ 为 $n$ 维列向量，令 $A=B+\mathbf{u}\mathbf{v}^T$。当 $\gamma=1+\mathbf{v}^TB^{-1}\mathbf{u}\ne0$ 时，

$$
\boxed{A^{-1}=B^{-1}-\frac{1}{\gamma}B^{-1}\mathbf{u}\mathbf{v}^TB^{-1}}
$$

（证明思路：直接验证 $A\cdot\left(B^{-1}-\frac1\gamma B^{-1}\mathbf{u}\mathbf{v}^TB^{-1}\right)=I$，展开后利用 $\mathbf{v}^TB^{-1}\mathbf{u}$ 是数、可提出括号化简。）

## 求 $A^n$ 的常用方法

1. **归纳法**：适合小矩阵、规律明显时。先算 $A^2,A^3$ 观察规律，猜出 $A^n$ 的通项表达式，再用数学归纳法证明。
1. **对角化法**：适合可对角化矩阵（有 $n$ 个线性无关特征向量）。步骤：求特征值 $\lambda_i$ 与特征向量 $P$，凑出 $A=P\Lambda P^{-1}$，则

   $$
   \boxed{A^n=P\Lambda^n P^{-1},\quad \Lambda^n=\mathrm{diag}(\lambda_1^n,\dots,\lambda_n^n)}
   $$

1. **分解法（二项式展开）**：适合 $A$ 能写成 $\lambda I+B$ 且 $B$ 幂零（$B^k=O$，$k$ 较小）。此时高次项自动截断：

   $$
   \boxed{A^n=(\lambda I+B)^n=\sum_{i=0}^{\min(n,k-1)}\binom{n}{i}\lambda^{n-i}B^i}
   $$

1. **秩一分解**：适合 $r(A)=1$ 的矩阵。把 $A$ 拆成列向量 $\alpha$ 乘行向量 $\beta^T$，利用 $\beta^T\alpha$ 是数的性质：

   $$
   \boxed{A=\alpha\beta^T\ \Longrightarrow\ A^n=(\beta^T\alpha)^{n-1}A}
   $$

1. **哈密顿--凯莱法**：适合一般矩阵且不便对角化时。由特征多项式 $\varphi(\lambda)=|\lambda I-A|$ 给出的 $\varphi(A)=O$ 把 $A^n$ 降幂表为 $a_0I+a_1A+\cdots+a_{n-1}A^{n-1}$，再用插值/递推定系数。

## 相关知识

- [特征值与特征向量](./eigenvalues.md)
