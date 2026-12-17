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

**列向量表示**　将 $A$ 的第 $j$ 列记为 $\boldsymbol\alpha_j$。矩阵乘法中，$x_j$ 乘在第 $j$ 列的每个元素上，因此 $A\mathbf x=\mathbf b$ 等价于

$$
\boxed{x_1\boldsymbol\alpha_1+\cdots+x_n\boldsymbol\alpha_n=\mathbf b}
$$

各列分别乘以常数后相加，所得向量称为这些列向量的线性组合。方程组有解，恰好意味着 $\mathbf b$ 能写成这样的线性组合。

## 初等行变换与高斯消元

**初等行变换**

（三种）：

1. 交换两行；
1. 某行乘非零常数 $k$；
1. 某行的 $k$ 倍加到另一行。

对增广矩阵作行变换时，等号两边同时进行相应运算。三种操作都可逆，分别可用再次交换、乘以 $1/k$、加上原来那一行的 $-k$ 倍来还原。因此变换前后的方程组互相推出，解集相同。

**行阶梯形与行最简形**

1. 行阶梯形（REF）：零行在下方；每个非零行首非零元严格位于上一行首非零元右侧。
1. 行最简形（RREF）：在 REF 基础上，首非零元全为 $1$，且其所在列其余元素全为 $0$。

**主元与自由未知量**

行阶梯形中，每个非零行的首个非零元素称为主元，其所在列称为主元列。

先判断方程组是否有解。系数矩阵的主元列对应**主元变量**，其余对应**自由未知量**；增广列出现的主元不对应未知量，而表示无解。自由未知量个数为 $n-r(A)$，其中秩 $r(A)$ 可理解为系数矩阵行阶梯形中非零行的个数，详见“矩阵的秩”。

**高斯消元五步**

消元时，记 $R_i$ 为第 $i$ 行。若选定的主元 $a_{kj}\ne0$，为消去其下方第 $i$ 行的元素 $a_{ij}$，作

$$
\boxed{R_i\leftarrow R_i-\frac{a_{ij}}{a_{kj}}R_k}
$$

第 $i$ 行第 $j$ 列随即变为 $a_{ij}-(a_{ij}/a_{kj})a_{kj}=0$。若候选位置为零，可从下方换入该列元素非零的一行。若该列从候选位置往下全为零，则转到下一列。

1. 写出增广矩阵 $\bar A$；
1. 用初等行变换化为行阶梯形；
1. 判断是否有解（看秩条件）；
1. 继续化为行最简形；
1. 回写方程组，以自由未知量表示主元变量，写出通解。

第 4 步也可用**回代法**代替。对有解的行阶梯形方程组，先给自由未知量赋参数值，再从最后一个非零方程开始，逐行向上解出主元变量。若按第 4 步将主元化为 $1$ 并消去主元上方的元素，则称为 Gauss–Jordan 消元法。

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

增广矩阵只多出一列，至多增加一个主元。若秩增加，新增主元只能出现在增广列，对应的方程为 $0=c$（$c\ne0$），产生矛盾。若两秩相等，记公共的秩为 $r$，则不存在矛盾行。每给定一组自由未知量的值，回代就能唯一确定其余 $r$ 个未知量。这解释了为什么 $r=n$ 时只有一个解，而 $r<n$ 时有无穷多解。

**超定与亚定方程组**

1. **超定方程组**（$m>n$，方程数多于未知量）一般无解。若 $r(A)=n$，称 $A$ **列满秩**。在方程组有解的前提下，解集维数为 $n-r(A)$，故列满秩时解唯一，$r(A)<n$ 时有无穷多解。无解时，常用最小二乘法寻找使各方程误差的平方和最小的近似解。
1. **亚定方程组**（$m<n$，方程数少于未知量）：$r(A)\le m<n$，故不可能唯一解；要么无解，要么有无穷多解。

**最小二乘解**　对实线性方程组，记残差向量为 $\mathbf r=\mathbf b-A\mathbf x$。使残差长度 $\|\mathbf r\|$ 最小的 $\mathbf x$ 称为最小二乘解。长度非负，最小化它等价于最小化它的平方

$$
\|\mathbf r\|^2=\sum_{i=1}^m\left(b_i-\sum_{j=1}^n a_{ij}x_j\right)^2.
$$

设 $\boldsymbol\alpha_j$ 是 $A$ 的第 $j$ 列。固定其余未知量，只把 $x_j$ 增加 $t$，残差变为 $\mathbf r-t\boldsymbol\alpha_j$。用 $\|\mathbf u\|^2=\mathbf u^{\mathsf T}\mathbf u$ 展开得

$$
\|\mathbf r-t\boldsymbol\alpha_j\|^2
=\|\mathbf r\|^2-2t\boldsymbol\alpha_j^{\mathsf T}\mathbf r
+t^2\|\boldsymbol\alpha_j\|^2.
$$

若原来的平方和最小，右端关于 $t$ 的导数在 $t=0$ 处为零。因此每一列都满足 $\boldsymbol\alpha_j^{\mathsf T}\mathbf r=0$。将这些等式合写为 $A^{\mathsf T}(\mathbf b-A\mathbf x)=\mathbf0$，移项得**正规方程**

$$
\boxed{A^{\mathsf T}A\mathbf x=A^{\mathsf T}\mathbf b}.
$$

为什么满足正规方程就能使误差最小？$A$ 的各列的全部线性组合构成它的**列空间**。对实列向量，$\mathbf u^{\mathsf T}\mathbf v=0$ 表示两者正交。残差与每一列正交，因而也与列空间中的任意向量 $A\mathbf h$ 正交。若把解 $\mathbf x$ 改为 $\mathbf x+\mathbf h$，由勾股定理

$$
\|\mathbf r-A\mathbf h\|^2=\|\mathbf r\|^2+\|A\mathbf h\|^2\geq\|\mathbf r\|^2.
$$

所以 $A\mathbf x$ 是列空间中离 $\mathbf b$ 最近的点，称为 $\mathbf b$ 在列空间上的**正交投影**。不同的 $\mathbf x$ 可能给出同一个投影。

若 $A$ 列满秩，即 $r(A)=n$，则对任意非零向量 $\mathbf z$，有 $\mathbf z^{\mathsf T}A^{\mathsf T}A\mathbf z=\|A\mathbf z\|^2>0$。因此 $A^{\mathsf T}A$ 的齐次方程只有零解，正规方程的解唯一。

## 线性方程组的解结构

**齐次方程组的解结构**

设 $\boldsymbol\xi_1,\boldsymbol\xi_2$ 均为齐次方程组的解。对任意常数 $k_1,k_2$，有

$$
A(k_1\boldsymbol\xi_1+k_2\boldsymbol\xi_2)
=k_1A\boldsymbol\xi_1+k_2A\boldsymbol\xi_2=\mathbf0.
$$

因此齐次方程组的解可以叠加，任意有限个解的线性组合仍是解。

齐次方程组 $A\mathbf{x}=\mathbf{0}$ 的全体解构成一个向量空间（解空间），其一组基称为**基础解系**：它由线性无关的解组成，所有解都能由它们线性表示，基与维数详见“向量空间”。

1. 解空间维数（基础解系所含向量个数）：

   $$
   \boxed{\dim\mathrm{Null}(A)=n-r(A)}
   $$

1. 若 $\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_{n-r}$ 为基础解系，则通解

   $$
   \boxed{\mathbf{x}=k_1\boldsymbol{\xi}_1+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}}
   $$

**基础解系的求法**　记 $r=r(A)$。若有 $n-r>0$ 个自由未知量，依次令其中一个取 $1$、其余取 $0$，分别回代，得到 $n-r$ 个解向量。它们在自由未知量对应的位置上恰好排成单位矩阵。

将这些向量作线性组合时，第 $j$ 个自由未知量的值恰好等于第 $j$ 个组合系数。要得到零向量，所有系数都必须为零，故这些向量线性无关。对任意一个解，取它的各自由未知量为组合系数，回代的唯一性保证主元变量也全部吻合，故这些向量能表示所有解。

**非齐次方程组的解结构**

满足 $A\mathbf{x}=\mathbf{b}$ 的任一解 $\boldsymbol{\eta}^*$ 称为**特解**；若 $\boldsymbol{\xi}_1,\dots,\boldsymbol{\xi}_{n-r}$ 为对应齐次方程组基础解系，则通解

$$
\boxed{\mathbf{x}=\boldsymbol{\eta}^*+k_1\boldsymbol{\xi}_1+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}}
$$

即**特解 $+$ 对应齐次通解**。

这是因为任意解 $\mathbf x$ 与特解之差满足

$$
A(\mathbf x-\boldsymbol\eta^*)=\mathbf b-\mathbf b=\mathbf0.
$$

反过来，任取齐次解 $\boldsymbol\xi$，都有 $A(\boldsymbol\eta^*+\boldsymbol\xi)=\mathbf b+\mathbf0=\mathbf b$。前者保证没有遗漏非齐次解，后者保证所得向量都是解。

## 克莱姆法则

行列式是方阵对应的一个数，详细定义和计算见“行列式”。当系数行列式 $|A|\ne 0$（即 $A$ 为 $n$ 阶可逆方阵）时，方程组 $A\mathbf{x}=\mathbf{b}$ 有唯一解

$$
\boxed{x_j=\frac{|A_j|}{|A|}}
$$

其中 $|A_j|$ 为把 $A$ 第 $j$ 列换成常数列 $\mathbf{b}$ 所得行列式。推论：$A\mathbf{x}=\mathbf{0}$ 有非零解 $\Longleftrightarrow |A|=0$。

**推导**　把替换进去的列写成 $\mathbf b=\sum_{i=1}^n x_i\boldsymbol\alpha_i$。记 $D_{ji}$ 为将 $A$ 的第 $j$ 列换成第 $i$ 列所得的行列式。利用行列式对第 $j$ 列的线性性质，有

$$
|A_j|=\sum_{i=1}^n x_iD_{ji}.
$$

当 $i\ne j$ 时，第 $i$ 列与第 $j$ 列相同，故 $D_{ji}=0$。当 $i=j$ 时，列没有改变，$D_{jj}=|A|$。于是 $|A_j|=x_j|A|$，两边同除以非零的 $|A|$ 即得结论。
