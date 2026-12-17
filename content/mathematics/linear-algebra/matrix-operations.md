---
title: "矩阵及其运算"
cssclasses:
  - columbina-note
modified: 2026-12-08
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 112
---

## 矩阵的定义

**矩阵**　由 $m\times n$ 个数 $a_{ij}$ 排成的 $m$ 行 $n$ 列的矩形数表称为 $m\times n$ 矩阵，记为

$$
\boxed{A=(a_{ij})_{m\times n}
=\begin{bmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
a_{21}&a_{22}&\cdots&a_{2n}\\
\vdots&\vdots&\ddots&\vdots\\
a_{m1}&a_{m2}&\cdots&a_{mn}
\end{bmatrix}}
$$

其中 $a_{ij}$ 称为矩阵的元素，下标 $i$ 表示所在行，下标 $j$ 表示所在列。矩阵的尺寸由行数和列数共同决定，通常记为 $m\times n$。

若所有元素均为实数，则称为实矩阵，记作 $A\in\mathbb R^{m\times n}$。若允许元素取复数，则称为复矩阵，记作 $A\in\mathbb C^{m\times n}$。

**行矩阵与列矩阵**　只有一行的矩阵称为行矩阵，也称行向量。只有一列的矩阵称为列矩阵，也称列向量。二者分别写作

$$
A=\begin{bmatrix}a_1&a_2&\cdots&a_n\end{bmatrix},
\qquad B=\begin{bmatrix}b_1\\b_2\\\vdots\\b_m\end{bmatrix}.
$$

**方阵**　行数与列数相等的矩阵称为方阵。具有 $n$ 行 $n$ 列的方阵称为 $n$ 阶方阵。

从左上角到右下角的元素 $a_{11},a_{22},\ldots,a_{nn}$ 构成主对角线。从右上角到左下角的元素 $a_{1n},a_{2,n-1},\ldots,a_{n1}$ 构成副对角线。

**矩阵相等**　两个矩阵相等的充要条件是它们的尺寸相同，且所有对应位置的元素分别相等。对同为 $m\times n$ 的矩阵 $A,B$，有

$$
\boxed{A=B\iff a_{ij}=b_{ij},\quad\forall i,j}
$$

**矩阵与行列式的区别**

| 比较项 | 矩阵 | 行列式 |
| --- | --- | --- |
| 表示形式 | $A=[a_{ij}]$ | $\det A$ 或 $\lvert A\rvert$ |
| 含义 | 按行列排列的数表 | 由方阵确定的一个数 |
| 形状要求 | 可以是任意矩形 | 必须对应方阵 |
| 数乘 | 每个元素均乘以常数 $k$ | $n$ 阶方阵满足 $\det(kA)=k^n\det A$ |

## 矩阵的运算

矩阵运算要先检查维数。加法要求两个矩阵同型，乘法要求左边矩阵的列数等于右边矩阵的行数。

**1. 加法与数乘**

设 $A=(a_{ij})$、$B=(b_{ij})$ 是同型矩阵，$\alpha$ 是标量。矩阵加法按对应元素相加，数乘把每个元素乘以同一个标量：

$$
(A+B)_{ij}=a_{ij}+b_{ij},\qquad
(\alpha A)_{ij}=\alpha a_{ij}.
$$

加法满足交换律和结合律。若 $O$ 是与 $A$ 同型的零矩阵，则 $A+O=A$、$A+(-A)=O$。数乘满足：

$$
\begin{aligned}
A+B&=B+A, & (A+B)+C&=A+(B+C),\\
\alpha(A+B)&=\alpha A+\alpha B, &
(\alpha+\beta)A&=\alpha A+\beta A,\\
\alpha(\beta A)&=(\alpha\beta)A, & 1A&=A.
\end{aligned}
$$

例如，$\alpha(A+B)$ 的第 $i,j$ 个元素为 $\alpha(a_{ij}+b_{ij})=\alpha a_{ij}+\alpha b_{ij}$，这就是数乘对矩阵加法的分配律。

**2. 矩阵乘法**

设 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times p$ 矩阵。乘积 $AB$ 是 $m\times p$ 矩阵，第 $i,j$ 个元素由 $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列对应相乘后求和：

$$
\boxed{(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}.}
$$

在各式的维数相容时，乘法满足结合律、左右分配律，并可将标量移到任一因子上：

$$
\begin{aligned}
(AB)C&=A(BC),\\
A(B+C)&=AB+AC,\qquad (A+B)C=AC+BC,\\
(\alpha A)B&=A(\alpha B)=\alpha(AB).
\end{aligned}
$$

结合律两边的第 $i,j$ 个元素都是 $\sum_{k,\ell}a_{ik}b_{k\ell}c_{\ell j}$。单位矩阵的阶数由所乘的一侧决定。对 $m\times n$ 矩阵 $A$，有 $I_mA=AI_n=A$。

**乘法一般不交换，也不能随意消去。** 即使 $AB$ 和 $BA$ 都有定义，结果的尺寸也可能不同。即使尺寸相同，也未必相等。例如

$$
A=\begin{bmatrix}1&0\\0&0\end{bmatrix},\qquad
B=\begin{bmatrix}0&1\\0&0\end{bmatrix},
$$

则 $AB=B$、$BA=O$。这里两个因子都非零，但乘积 $BA$ 是零矩阵。由于 $BA=BO$ 而 $A\ne O$，不能直接消去公共左因子 $B$。若公共左因子是可逆方阵，就可以左乘它的逆矩阵。公共右因子可逆时同理。

**3. 转置**

把矩阵的行与列互换，得到转置矩阵 $A^T$。若 $A$ 是 $m\times n$ 矩阵，则 $A^T$ 是 $n\times m$ 矩阵，且 $(A^T)_{ij}=a_{ji}$。

转置两次得到原矩阵。转置在实数域和复数域上都是线性运算，乘积转置时因子反序：

$$
(A^T)^T=A,\qquad
(\alpha A+\beta B)^T=\alpha A^T+\beta B^T,\qquad
\boxed{(AB)^T=B^TA^T.}
$$

反序可以从元素公式看出：$((AB)^T)_{ij}=(AB)_{ji}=\sum_k a_{jk}b_{ki}=(B^TA^T)_{ij}$。

**4. 共轭转置**

对复矩阵 $A\in\mathbb C^{m\times n}$ 的每个元素取复共轭，再转置，得到共轭转置 $A^H=\overline A^{\,T}\in\mathbb C^{n\times m}$，即 $(A^H)_{ij}=\overline{a_{ji}}$。若 $A$ 是实矩阵，则 $A^H=A^T$。本笔记用 $A^H$ 表示共轭转置，用 $A^*$ 表示由代数余子式构成的伴随矩阵。

共轭转置两次得到原矩阵。它对加法可分配，但标量要取共轭，因而在复数域上是**共轭线性**的：

$$
(A^H)^H=A,\qquad
(\alpha A+\beta B)^H=\overline\alpha A^H+\overline\beta B^H,\qquad
\boxed{(AB)^H=B^HA^H.}
$$

最后一式由 $\overline{AB}=\overline A\,\overline B$ 再取转置得到。当标量限于实数时，共轭转置对实标量仍是线性的。

**5. 逆矩阵**

设 $A$ 是 $n$ 阶方阵。若存在同阶矩阵 $B$，使 $AB=BA=I_n$，则称 $A$ 可逆，并记 $B=A^{-1}$。逆矩阵唯一，因为若 $B,C$ 都是 $A$ 的逆，则 $B=B(AC)=(BA)C=C$。

可逆方阵也称非奇异矩阵。对 $n$ 阶方阵，有

$$
\boxed{A\text{ 可逆}\iff \det A\ne0\iff r(A)=n.}
$$

若 $A,B$ 是同阶可逆方阵，则

$$
\boxed{(AB)^{-1}=B^{-1}A^{-1}.}
$$

因为 $AB$ 与 $B^{-1}A^{-1}$ 无论从左还是从右相乘，都得到单位矩阵。对 $AA^{-1}=A^{-1}A=I_n$ 取共轭转置，由乘积反序得到

$$
(A^{-1})^HA^H=A^H(A^{-1})^H=I_n.
$$

因此 $(A^{-1})^H$ 是 $A^H$ 的逆矩阵。对原等式取普通转置也同理，故

$$
(A^T)^{-1}=(A^{-1})^T,\qquad
(A^H)^{-1}=(A^{-1})^H.
$$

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
1. **厄米矩阵**：满足 $A^H=A$ 的复方阵称为厄米矩阵。$A$ 为实矩阵时，此条件即 $A^T=A$。
1. **反对称矩阵**：满足 $A^T=-A$，即 $a_{ij}=-a_{ji}$（主对角线必全为 $0$）。
1. **反厄米矩阵（斜厄米矩阵）**：满足 $A^H=-A$ 的复方阵称为反厄米矩阵。按元素写就是 $a_{ji}=-\overline{a_{ij}}$，所以对角元是纯虚数或零。当 $A$ 为实矩阵时，这个条件就是 $A^T=-A$。
1. **正交矩阵**：满足 $Q^TQ=QQ^T=I$ 的实方阵，其列（行）向量组为标准正交组。
1. **酉矩阵**：满足 $U^HU=I$ 的复方阵称为酉矩阵，此时 $U^{-1}=U^H$。$U$ 为实矩阵时，此条件即 $U^TU=I$。

**常用性质**：

1. **对角矩阵**：$\Lambda^k=\mathrm{diag}(\lambda_1^k,\dots,\lambda_n^k)$；两个同阶对角矩阵相乘可交换；$\Lambda$ 可逆 $\Longleftrightarrow$ 所有 $\lambda_i\ne0$，且 $\Lambda^{-1}=\mathrm{diag}(1/\lambda_1,\dots,1/\lambda_n)$。
1. **三角矩阵**：两个上（下）三角矩阵之积仍为上（下）三角；其逆仍为同型三角矩阵；行列式等于主对角线元素之积。
1. **对称矩阵**：$A$ 对称 $\Rightarrow$ $A^k$ 仍对称；$A$ 可逆时 $A^{-1}$ 也对称。实对称矩阵其特征值全为实数，且可用正交矩阵对角化。
1. **厄米矩阵**：$A$ 为厄米矩阵时，$A^k$（$k$ 为正整数）仍为厄米矩阵。若 $A$ 可逆，则 $A^{-1}$ 也为厄米矩阵。厄米矩阵的特征值全为实数，且可用酉矩阵对角化。
1. **反对称矩阵**：奇数阶反对称矩阵行列式为 $0$；对任意列向量 $\mathbf{x}$，$\mathbf{x}^T A\mathbf{x}=0$。
1. **反厄米矩阵**：偶数阶时行列式为实数，奇数阶时行列式为纯虚数或零。对任意复列向量 $x$，$x^HAx$ 为纯虚数或零。反厄米矩阵可酉对角化，特征值都在虚轴上。若 $A$ 可逆，则 $A^{-1}$ 仍为反厄米矩阵。
1. **正交矩阵**：$Q^{-1}=Q^T$；$|Q|=\pm1$；两个正交矩阵之积仍正交；正交变换保内积、保长度、保夹角，即 $(Q\boldsymbol{\alpha},Q\boldsymbol{\beta})=(\boldsymbol{\alpha},\boldsymbol{\beta})$。
1. **酉矩阵**：$U^{-1}=U^H$，且 $|\det U|=1$。两个同阶酉矩阵之积仍为酉矩阵。酉变换保持复内积和长度，即 $\langle Ux,Uy\rangle=\langle x,y\rangle$，从而保持正交性。

## 分块矩阵

**分块矩阵的定义**　用若干条横线和竖线将一个矩阵划分成较小的矩阵，每个小矩阵称为一个子块。把各子块作为整体来表示原矩阵，就得到分块矩阵。

例如

$$
A=\left[\begin{array}{cc|cc}
a_{11}&a_{12}&a_{13}&a_{14}\\
a_{21}&a_{22}&a_{23}&a_{24}\\ \hline
a_{31}&a_{32}&a_{33}&a_{34}
\end{array}\right]
=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}.
$$

其中 $A_{11},A_{12}$ 为 $2\times2$ 矩阵，$A_{21},A_{22}$ 为 $1\times2$ 矩阵。分块不改变原矩阵的元素及其排列顺序，其作用是利用矩阵内部的结构简化运算。

**分块矩阵的加法与数乘**　若同型矩阵 $A,B$ 采用相同的分块方式，则可对相应子块分别进行运算。

$$
A+B=\begin{bmatrix}
A_{11}+B_{11}&A_{12}+B_{12}\\
A_{21}+B_{21}&A_{22}+B_{22}
\end{bmatrix},
\qquad
kA=\begin{bmatrix}
kA_{11}&kA_{12}\\kA_{21}&kA_{22}
\end{bmatrix}.
$$

**分块矩阵的乘法**　设

$$
A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix},
\qquad B=\begin{bmatrix}B_{11}&B_{12}\\B_{21}&B_{22}\end{bmatrix}.
$$

若 $A$ 的各列块的列数分别等于 $B$ 对应行块的行数，则

$$
\boxed{AB=\begin{bmatrix}
A_{11}B_{11}+A_{12}B_{21}&A_{11}B_{12}+A_{12}B_{22}\\
A_{21}B_{11}+A_{22}B_{21}&A_{21}B_{12}+A_{22}B_{22}
\end{bmatrix}}
$$

分块乘法与普通矩阵乘法具有相同的行乘列形式。由于每个子块本身都是矩阵，计算时必须保持乘法次序。

**分块矩阵的转置**　转置时需要同时交换子块的位置，并对每个子块进行转置。

$$
\boxed{\begin{bmatrix}A&B\\C&D\end{bmatrix}^{T}
=\begin{bmatrix}A^T&C^T\\B^T&D^T\end{bmatrix}}
$$

**分块矩阵的求逆**　设 $A,B$ 均为可逆方阵，其他子块的尺寸与之相容。$O$ 表示相应大小的零矩阵。

1. 分块对角矩阵

   $$
   \boxed{\begin{bmatrix}A&O\\O&B\end{bmatrix}^{-1}
   =\begin{bmatrix}A^{-1}&O\\O&B^{-1}\end{bmatrix}}
   $$

2. 分块上三角矩阵

   $$
   \boxed{\begin{bmatrix}A&C\\O&B\end{bmatrix}^{-1}
   =\begin{bmatrix}A^{-1}&-A^{-1}CB^{-1}\\O&B^{-1}\end{bmatrix}}
   $$

   **推导**　将待求逆矩阵记为 $X$，由逆矩阵的定义，

   $$
   \begin{bmatrix}A&C\\O&B\end{bmatrix}
   \begin{bmatrix}X_{11}&X_{12}\\X_{21}&X_{22}\end{bmatrix}
   =\begin{bmatrix}I&O\\O&I\end{bmatrix}.
   $$

   比较对应子块，得到

   $$
   \begin{cases}
   AX_{11}+CX_{21}=I,\\
   AX_{12}+CX_{22}=O,\\
   BX_{21}=O,\\
   BX_{22}=I.
   \end{cases}
   $$

   由于 $B$ 可逆，后两式给出 $X_{21}=O$、$X_{22}=B^{-1}$。代入前两式，得到 $AX_{11}=I$ 和 $AX_{12}=-CB^{-1}$。分别左乘 $A^{-1}$，得

   $$
   X_{11}=A^{-1},\qquad X_{12}=-A^{-1}CB^{-1}.
   $$

   将四个子块代回即可得到上述公式。

3. 分块下三角矩阵

   $$
   \boxed{\begin{bmatrix}A&O\\C&B\end{bmatrix}^{-1}
   =\begin{bmatrix}A^{-1}&O\\-B^{-1}CA^{-1}&B^{-1}\end{bmatrix}}
   $$

4. 分块副对角矩阵

   $$
   \boxed{\begin{bmatrix}O&A\\B&O\end{bmatrix}^{-1}
   =\begin{bmatrix}O&B^{-1}\\A^{-1}&O\end{bmatrix}}
   $$

   即两个副对角块交换位置后分别取逆。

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
1. **对角化法**：若 $A=P\Lambda P^{-1}$，其中 $\Lambda$ 为对角矩阵，则 $A^n=P\Lambda^nP^{-1}$。判定条件和求法见后文“对角化的步骤与 $A^n$”。
1. **分解法（二项式展开）**：适合 $A$ 能写成 $\lambda I+B$ 且 $B$ 幂零（$B^k=O$，$k$ 较小）。此时高次项自动截断：

   $$
   \boxed{A^n=(\lambda I+B)^n=\sum_{i=0}^{\min(n,k-1)}\binom{n}{i}\lambda^{n-i}B^i}
   $$

1. **秩一分解**：适合 $r(A)=1$ 的矩阵。把 $A$ 拆成列向量 $\alpha$ 乘行向量 $\beta^T$，利用 $\beta^T\alpha$ 是数的性质：

   $$
   \boxed{A=\alpha\beta^T\ \Longrightarrow\ A^n=(\beta^T\alpha)^{n-1}A}
   $$

1. **[哈密顿–凯莱法](./eigenvalues.md#哈密顿–凯莱定理)**：适合一般矩阵且不便对角化时。由特征多项式 $\varphi(\lambda)=|\lambda I-A|$ 给出的 $\varphi(A)=O$ 把 $A^n$ 降幂表为 $a_0I+a_1A+\cdots+a_{n-1}A^{n-1}$，再用多项式除法或递推定系数。若采用插值法，重根还需计入相应的导数条件。

## 相关知识

- [特征值与特征向量](./eigenvalues.md)
