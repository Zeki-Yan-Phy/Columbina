---
title: "初等矩阵与矩阵的秩"
cssclasses:
  - columbina-note
modified: 2026-12-08
tags:
  - 数学/线性代数
source: linear_algebra_notes.tex
source_start_line: 265
---

## 初等矩阵及其乘法规则

**初等矩阵**

对单位矩阵 $I$ 施行一次初等行变换所得到的矩阵称为初等矩阵。与三种初等行变换相对应，初等矩阵分为以下三类。

**交换矩阵**　交换单位矩阵的第 $i$ 行和第 $j$ 行，得到交换矩阵 $E(i,j)$。例如

$$
E(1,2)=\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}.
$$

左乘该矩阵，相当于交换原矩阵的第一行和第二行。连续交换两次可以恢复原矩阵，因此

$$
\boxed{E(i,j)^{-1}=E(i,j)}
$$

**倍乘矩阵**　将单位矩阵第 $i$ 行乘以非零常数 $k$，得到倍乘矩阵 $E(i(k))$。例如

$$
E(2(k))=\begin{bmatrix}1&0&0\\0&k&0\\0&0&1\end{bmatrix}.
$$

左乘该矩阵，相当于将原矩阵第二行乘以 $k$。再将同一行乘以 $1/k$ 即可恢复，因此

$$
\boxed{E(i(k))^{-1}=E\left(i\left(\frac1k\right)\right)}
$$

**倍加矩阵**　将单位矩阵的第 $j$ 行乘以 $k$ 后加到第 $i$ 行，其中 $i\ne j$，得到倍加矩阵，记为 $E(i,j(k))$。该矩阵在单位矩阵的第 $i$ 行第 $j$ 列位置增加了元素 $k$。例如

$$
E(1,2(k))=\begin{bmatrix}1&k&0\\0&1&0\\0&0&1\end{bmatrix}.
$$

记第 $i$ 行为 $R_i$，则左乘该矩阵相当于 $R_1\leftarrow R_1+kR_2$。再将第二行的 $-k$ 倍加到第一行即可恢复，因此

$$
\boxed{E(i,j(k))^{-1}=E(i,j(-k))}
$$

三类初等变换均可逆，因此初等矩阵均为可逆矩阵，且其逆矩阵仍为同类初等矩阵。

**左乘与右乘规则**

令 $E=E(1,2(k))$ 为上面的三阶倍加矩阵。将一个三行矩阵 $A$ 按行分块，用 $\boldsymbol\alpha_i$ 表示第 $i$ 个行向量。左乘 $E$，得到

$$
\begin{aligned}
EA&=\begin{bmatrix}1&k&0\\0&1&0\\0&0&1\end{bmatrix}
\begin{bmatrix}\boldsymbol\alpha_1\\\boldsymbol\alpha_2\\\boldsymbol\alpha_3\end{bmatrix}\\
&=\begin{bmatrix}\boldsymbol\alpha_1+k\boldsymbol\alpha_2\\
\boldsymbol\alpha_2\\\boldsymbol\alpha_3\end{bmatrix}.
\end{aligned}
$$

可见，左乘初等矩阵对原矩阵的行进行变换。

再考虑一个三列矩阵 $B=[\boldsymbol\beta_1\ \boldsymbol\beta_2\ \boldsymbol\beta_3]$，其中 $\boldsymbol\beta_j$ 表示第 $j$ 个列向量。右乘同一个倍加矩阵，得到

$$
\begin{aligned}
BE&=[\boldsymbol\beta_1\ \boldsymbol\beta_2\ \boldsymbol\beta_3]
\begin{bmatrix}1&k&0\\0&1&0\\0&0&1\end{bmatrix}\\
&=[\boldsymbol\beta_1\quad k\boldsymbol\beta_1+\boldsymbol\beta_2\quad\boldsymbol\beta_3].
\end{aligned}
$$

可见，右乘时改变的是第二列。一般地，对于 $m\times n$ 矩阵 $A$，左乘的初等矩阵为 $m$ 阶，右乘的初等矩阵为 $n$ 阶。

$$
\boxed{\begin{aligned}
E_m A&\longleftrightarrow\text{初等行变换},\\
A E_n&\longleftrightarrow\text{初等列变换}.
\end{aligned}}
$$

记第 $j$ 列为 $C_j$。特别注意，倍加矩阵左右乘时，源行与目标行、源列与目标列的下标顺序有所不同。

| 初等矩阵 | 左乘 | 右乘 |
| --- | --- | --- |
| $E(i,j)$ | $R_i\leftrightarrow R_j$ | $C_i\leftrightarrow C_j$ |
| $E(i(k))$ | $R_i\leftarrow kR_i$ | $C_i\leftarrow kC_i$ |
| $E(i,j(k))$ | $R_i\leftarrow R_i+kR_j$ | $C_j\leftarrow C_j+kC_i$ |

## 矩阵秩的定义与性质

**秩的定义**

非零矩阵的秩有以下三种等价定义。零矩阵的秩规定为 $0$。

1. **子式**：在 $A$ 中任取 $k$ 行 $k$ 列，交叉处元素按原次序排成的 $k$ 阶行列式；$A$ 中最高阶非零子式的阶数即为 $r(A)$；
1. 行阶梯形中非零行的个数；
1. 主元的个数：行阶梯形矩阵中每个非零行的首非零元（即主元）的个数。

记为 $r(A)$。初等变换不改变秩：

$$
\boxed{A\xrightarrow{\text{初等变换}}B\Longrightarrow r(A)=r(B)}
$$

**矩阵秩的性质**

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

## 矩阵等价与标准形

**矩阵等价**　若矩阵 $A$ 可以经过有限次初等行变换和初等列变换化为矩阵 $B$，则称 $A$ 与 $B$ 等价，记为 $A\cong B$。

由于每次初等行变换相当于左乘一个初等矩阵，每次初等列变换相当于右乘一个初等矩阵，因此经过有限次初等变换后，

$$
B=E_s\cdots E_2E_1AF_1F_2\cdots F_t.
$$

令 $P=E_s\cdots E_2E_1$，$Q=F_1F_2\cdots F_t$。由于初等矩阵均可逆，其乘积也可逆，故 $B=PAQ$，其中 $P,Q$ 可逆。

反过来，任意可逆矩阵 $P$ 都能通过初等行变换化为单位矩阵。若 $E_s\cdots E_1P=I$，则 $P=E_1^{-1}\cdots E_s^{-1}$。每个逆矩阵仍为初等矩阵，所以 $P$ 可以表示为若干初等矩阵的乘积。对 $Q$ 同理。将这些乘积代入 $B=PAQ$，就得到从 $A$ 到 $B$ 的一系列初等变换。

由此得到矩阵等价的充要条件

$$
\boxed{A\cong B\iff \exists\,P,Q\text{ 可逆，使 }B=PAQ}
$$

其中 $A,B$ 为同型矩阵，$P,Q$ 的阶数分别等于 $A$ 的行数和列数。

**矩阵的标准形**　任意 $m\times n$ 矩阵都可以通过有限次初等行变换和列变换化为

$$
\boxed{\begin{bmatrix}I_r&O\\O&O\end{bmatrix}_{m\times n}}
$$

其中 $r=r(A)$。这个矩阵称为 $A$ 的等价标准形。若 $r=0$，标准形就是零矩阵。

**化简过程**

1. 若矩阵中存在非零元素，通过行、列交换将其移动至第一行第一列。
2. 将第一行乘以左上角元素的倒数，使该元素变为 $1$。
3. 通过初等行变换，将第一列其余元素全部消为零。
4. 通过初等列变换，将第一行其余元素全部消为零。此时第一列除首项外均为零，故用它消去第一行其余元素时不会改变下面各行。

此时矩阵具有形式

$$
\begin{bmatrix}1&O\\O&A_1\end{bmatrix}.
$$

对剩余子矩阵 $A_1$ 重复上述过程，直到剩余子矩阵为零矩阵，或者已经没有剩余行或列。

每次化简得到一个独立的主元。由于初等变换不改变矩阵的秩，最终得到的单位矩阵的阶数就是原矩阵的秩。

**矩阵等价与秩的关系**　两个同型矩阵若具有相同的秩，则可以化为相同的等价标准形。又由于初等变换均可逆，因此它们可以相互转化。

反之，等价矩阵经过初等变换相互得到，其秩必然相同。故对于同型矩阵，

$$
\boxed{A\cong B\iff r(A)=r(B)}
$$

**矩阵等价与矩阵相似的区别**

| 比较项 | 矩阵等价 | 矩阵相似 |
| --- | --- | --- |
| 关系式 | $B=PAQ$ | $B=P^{-1}AP$ |
| 矩阵要求 | 同型矩阵 | 同阶方阵 |
| 变换矩阵 | $P,Q$ 可独立选取 | 使用同一矩阵及其逆 |
| 保持不变的量 | 秩 | 秩、特征值、迹、行列式等 |

相似关系中的左右乘矩阵 $P^{-1}$ 和 $P$ 均可逆，因此相似矩阵一定等价。等价只要求同型且同秩，未必相似。

## 标准操作步骤

1. 求逆：$(A\mid I)\xrightarrow{\text{行变}}(I\mid A^{-1})$。若左半化不出 $I$（出现零行），说明 $A$ 不可逆。
1. 解矩阵方程 $AX=B$：$(A\mid B)\xrightarrow{\text{行变}}(I\mid X)$，右半即 $X=A^{-1}B$；注意 $XA=B$ 要改用列变换或转置处理。
1. 求秩：初等行变换化行阶梯形，非零行数即为 $r(A)$；行列变换混用不影响秩。
1. 化标准形：用行变换化为行最简形后，用列变换把非主元列清零，再交换列使主元列排在前面，最终得到 $\begin{bmatrix}I_r&O\\O&O\end{bmatrix}$。
