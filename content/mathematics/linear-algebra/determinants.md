---
title: "行列式"
cssclasses:
  - columbina-note
modified: 2026-12-08
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 371
---

## 逆序数与行列式定义

$\tau(j_1j_2\cdots j_n)$ 为排列逆序总数；$n$ 阶行列式

$$
\boxed{|A|=\sum_{j_1\cdots j_n}(-1)^{\tau(j_1\cdots j_n)}a_{1j_1}a_{2j_2}\cdots a_{nj_n}}
$$

## 余子式与代数余子式

$M_{ij}$ 为划去第 $i$ 行第 $j$ 列后的 $n-1$ 阶行列式，

$$
\boxed{A_{ij}=(-1)^{i+j}M_{ij}}
$$

## 伴随矩阵

本笔记中 $A^*$ 表示代数余子式组成的伴随矩阵；共轭转置记作 $A^H$。

$$
\boxed{A^*=(A_{ji})_{n\times n}}
\qquad\Longrightarrow\qquad
AA^*=A^*A=|A|I
$$

## 七条性质

1. $|A^T|=|A|$；
1. 某行（列）公因子可提出；某行全为零则行列式为 $0$；
1. 两行（列）互换，行列式变号；
1. 两行（列）成比例，行列式为 $0$；
1. 某行的 $k$ 倍加到另一行，行列式值不变；
1. 单行可加性：某行为两行之和时可拆成两个行列式之和；
1. $|AB|=|A||B|$，$|kA|=k^n|A|$。

## 异乘变零定理

$$
\boxed{\sum_{j=1}^n a_{ij}A_{kj}=
\begin{cases}
|A|,& i=k\\[2pt]
0,& i\ne k
\end{cases}}
$$

即"某行的元素乘另一行对应元素的代数余子式，求和为零"。

**推导**：$\sum_{j=1}^n a_{ij}A_{kj}$ 恰好是把 $A$ 的第 $k$ 行整体换成第 $i$ 行后，所得矩阵按第 $k$ 行展开的结果。当 $i\ne k$ 时该矩阵有两行相同（第 $i$ 行与第 $k$ 行），行列式为 $0$；当 $i=k$ 时没有替换，就是 $|A|$ 按第 $k$ 行展开本身。

**推论**：

1. 某行代数余子式之和 $\sum_{j=1}^n A_{ij}$，等于把第 $i$ 行整体换成 $(1,1,\dots,1)$ 后的行列式；
1. 更一般地，对任意 $k_1,\dots,k_n$，$\sum_{j=1}^n k_jA_{ij}$ 等于把第 $i$ 行换成 $(k_1,\dots,k_n)$ 后的行列式——求"代数余子式的线性组合"时不必逐个算；
1. 与展开式合并即 $\sum_{j=1}^n a_{ij}A_{kj}=\delta_{ik}|A|$（这里 $\delta_{ik}=1$ 若 $i=k$，$\delta_{ik}=0$ 若 $i\ne k$，即单位矩阵第 $i$ 行第 $k$ 列的元素）。

**推出伴随矩阵**：$AA^*$ 第 $i$ 行第 $k$ 列的元素为 $\sum_{j=1}^n a_{ij}(A^*)_{jk}=\sum_{j=1}^n a_{ij}A_{kj}=\delta_{ik}|A|$，故

$$
\boxed{AA^*=A^*A=|A|\,I}
$$

进而：$|A|\ne0$ 时由 $A\cdot\frac{A^*}{|A|}=I$ 得

$$
\boxed{A^{-1}=\frac{1}{|A|}A^*}
$$

对 $AA^*=|A|I$ 两边取行列式，$|A|\,|A^*|=|A|^n$，$|A|\ne0$ 时约去得

$$
\boxed{|A^*|=|A|^{n-1}}
$$

（$|A|=0$ 时该式也成立，需另用 $r(A)$ 分情形验证。）

## 分块行列式

设 $A$ 为 $m$ 阶、$B$ 为 $s$ 阶方阵，

$$
\boxed{\begin{vmatrix}A&O\\C&B\end{vmatrix}=\begin{vmatrix}A&C\\O&B\end{vmatrix}=|A|\,|B|}
$$

副对角块的情形（注意符号）：

$$
\boxed{\begin{vmatrix}O&A\\B&O\end{vmatrix}=(-1)^{ms}|A|\,|B|}
$$

（指数 $ms$：把上面 $m$ 行逐行下移到主对角位置，每行需越过下面 $s$ 行，共 $ms$ 次交换。）对一般分块矩阵，若 $A$ 可逆，

$$
\boxed{\begin{vmatrix}A&C\\B&D\end{vmatrix}=|A|\,\bigl|D-BA^{-1}C\bigr|}
$$

若 $D$ 可逆，则另有

$$
\boxed{\begin{vmatrix}A&C\\B&D\end{vmatrix}=|D|\,\bigl|A-CD^{-1}B\bigr|}.
$$

两式同时写成连等式时，须 $A,D$ 均可逆。

## 按某一行（列）展开

（代数余子式展开定理）：

$$
\boxed{|A|=a_{i1}A_{i1}+a_{i2}A_{i2}+\cdots+a_{in}A_{in}=\sum_{j=1}^n a_{ij}A_{ij}\quad(\text{固定第 }i\text{ 行})}
$$

$$
\boxed{|A|=\sum_{i=1}^n a_{ij}A_{ij}\quad(\text{固定第 }j\text{ 列})}
$$

即行列式等于任一行（列）各元素与其代数余子式乘积之和，与展开哪一行无关。注意代数余子式带符号 $(-1)^{i+j}$，漏符号是最常见的错。

配套结论：若把第 $i$ 行元素全换成 $1$，得到的行列式就是 $\sum_j A_{ij}$（即该行代数余子式之和），这是上面异乘变零定理的直接应用。

## 行列式与可逆、秩的关系

$$
\boxed{|A|=0\iff A\text{ 奇异}\iff r(A)<n\iff Ax=0\text{ 有非零解}}
$$

常用推论：$|A^{-1}|=|A|^{-1}$；$|A^TA|=|A|^2$；$|kA|=k^n|A|$。

## 计算方法

1. **高斯消元法（化上三角）**：最通用，和方程组消元用同一套初等行变换。用行变换把主对角线下方元素消成 $0$ 化为上三角，注意每换行一次行列式变号、某行乘 $k$ 则行列式乘 $k$（即公因子可提出）；最终主对角线元素乘积即为行列式值。
1. **按行（列）展开**：先用行变换把某行（列）尽量多造零，再按该行（列）展开降阶（公式见上条定理），避免直接展开 $n$ 阶行列式。
1. **递推法**：适合三对角等"带状"行列式。按某行（列）展开后得到递推关系 $D_n=pD_{n-1}+qD_{n-2}$，再用特征方程法求解。例如三对角行列式

   $$
   D_n=\begin{vmatrix}
   a&b&&&\\
   c&a&b&&\\
   &c&a&\ddots&\\
   &&\ddots&\ddots&b\\
   &&&c&a
   \end{vmatrix}
   \quad\Longrightarrow\quad
   \boxed{D_n=aD_{n-1}-bc\,D_{n-2}}
   $$

   解此二阶递推（特征方程 $r^2-ar+bc=0$）即得通项；无显式特征根时可先算前几项猜规律再归纳。

## 行列式为零的常用判据

$$
\boxed{n\text{ 阶方阵 }A\text{ 中零元素多于 }n^2-n\text{ 个}\ \Longrightarrow\ |A|=0}
$$

理由：非零元素少于 $n$ 个，而行列式展开的每一项需要取自不同行不同列的 $n$ 个元素相乘；非零元素不够 $n$ 个，任何一种取法必含零元素，故每一项都为 $0$。

## 常见特殊行列式

（公式与推导）：

1. **对角/三角行列式**：等于主对角线元素之积。

   $$
   \boxed{\begin{vmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{vmatrix}=\lambda_1\lambda_2\cdots\lambda_n}
   $$

   （推导：展开式中唯一非零项即对角线乘积。）

1. **副对角行列式**：

   $$
   \boxed{\begin{vmatrix}&&\lambda_1\\&\mathinner{\mkern1mu\raisebox{0.1em}{$.$}\mkern2mu\raisebox{0.4em}{$.$}\mkern2mu\raisebox{0.7em}{$.$}\mkern1mu}&\\\lambda_n&&\end{vmatrix}=(-1)^{\frac{n(n-1)}{2}}\lambda_1\lambda_2\cdots\lambda_n}
   $$

   （推导：将副对角线逐行交换至主对角线，共需 $\frac{n(n-1)}2$ 次交换。）

1. **范德蒙德行列式**：

   $$
   \boxed{V_n=\begin{vmatrix}1&1&\cdots&1\\x_1&x_2&\cdots&x_n\\x_1^2&x_2^2&\cdots&x_n^2\\\vdots&\vdots&&\vdots\\x_1^{n-1}&x_2^{n-1}&\cdots&x_n^{n-1}\end{vmatrix}=\prod_{1\le i<j\le n}(x_j-x_i)}
   $$

   （推导：从末行起每行减去上一行的 $x_1$ 倍，按第一列展开后递推。）

1. **箭形（爪形）行列式**：形如

   $$
   D_n=\begin{vmatrix}
   a_1 & b_2 & b_3 & \cdots & b_n\\
   c_2 & a_2 & 0 & \cdots & 0\\
   c_3 & 0 & a_3 & \ddots & \vdots\\
   \vdots & \vdots & \ddots & \ddots & 0\\
   c_n & 0 & \cdots & 0 & a_n
   \end{vmatrix}
   $$

   当 $a_2,\dots,a_n\ne 0$ 时，用第 $i$ 列的 $-\dfrac{c_i}{a_i}$ 倍加到第一列，消去第一列的 $c_i$，化为上三角：

   $$
   \boxed{D_n=a_2a_3\cdots a_n\left(a_1-\sum_{i=2}^n\frac{b_ic_i}{a_i}\right)}
   $$

1. **三对角行列式**（主对角线及其相邻两条对角线非零）：

   $$
   D_n=\begin{vmatrix}
   a_1&b_1&&&\\
   c_1&a_2&b_2&&\\
   &c_2&a_3&\ddots&\\
   &&\ddots&\ddots&b_{n-1}\\
   &&&c_{n-1}&a_n
   \end{vmatrix}
   $$

   按最后一行（列）展开即得递推：

   $$
   \boxed{D_n=a_nD_{n-1}-b_{n-1}c_{n-1}D_{n-2}}
   $$

   若各对角线元素为常数（$a_i=a,b_i=b,c_i=c$），则

   $$
   D_n=aD_{n-1}-bc\,D_{n-2}
   $$

   由特征方程 $r^2-ar+bc=0$ 求通项；$D_1=a_1$，$D_2=a_1a_2-b_1c_1$ 为初值。

1. **两行和列和相等行列式**：把其余各列全加到第一列，提出公因子后再化三角。
