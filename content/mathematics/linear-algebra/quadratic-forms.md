---
title: "二次型"
cssclasses:
  - columbina-note
---

## 二次型及其矩阵表示

**定义**　实二次型是关于实变量 $x_1,\ldots,x_n$ 的二次齐次多项式，即每一项的总次数都是二次。记 $\mathbf{x}=(x_1,\ldots,x_n)^{\mathsf T}$，则任意实二次型都可以唯一写成

$$
\boxed{q(\mathbf{x})=\mathbf{x}^{\mathsf T}A\mathbf{x},\qquad A=A^{\mathsf T}.}
$$

**系数对应**　平方项 $x_i^2$ 的系数为 $a_{ii}$。当 $i<j$ 时，交叉项 $x_ix_j$ 的系数为 $a_{ij}+a_{ji}=2a_{ij}$。因此，写对称矩阵时，要把交叉项的系数各分一半给 $a_{ij}$ 和 $a_{ji}$。这也说明了对称矩阵表示的唯一性。

**例**　$2x^2+2xy+2y^2$ 对应的对称矩阵为

$$
A=\begin{bmatrix}2&1\\1&2\end{bmatrix}.
$$

## 线性换元与矩阵合同

设 $P$ 可逆，作线性换元 $\mathbf{x}=P\mathbf{y}$。代入可得

$$
q(P\mathbf{y})=\mathbf{y}^{\mathsf T}(P^{\mathsf T}AP)\mathbf{y}.
$$

**定义**　若存在可逆矩阵 $P$ 使 $B=P^{\mathsf T}AP$，则称 $A$ 与 $B$ **合同**。二次型换元前后的矩阵合同，且由于左右所乘的矩阵都可逆，$\operatorname{rank}B=\operatorname{rank}A$。

相似变换用 $P^{-1}AP$，描述同一个线性变换在不同基下的矩阵。合同变换用 $P^{\mathsf T}AP$，来自二次型的变量替换。例如在 $q(x)=x^2$ 中令 $x=2y$，矩阵由 $[1]$ 变成 $[4]$，说明合同一般会改变特征值。若 $P$ 正交，则 $P^{\mathsf T}=P^{-1}$，两种变换的矩阵表达式相同。

## 二次型的标准形

**定义**　经可逆线性换元消去交叉项后，得到二次型的标准形 $d_1y_1^2+\cdots+d_ny_n^2$。非零系数的个数等于原矩阵的秩。

**正交变换法**　由实对称矩阵的正交对角化定理，二次型对应的 $n$ 阶实对称矩阵 $A$ 有一组两两正交的单位特征向量 $\mathbf e_1,\ldots,\mathbf e_n$，对应的特征值分别为 $\lambda_1,\ldots,\lambda_n$。将这些向量按列排列，构成正交矩阵

$$
P=(\mathbf e_1,\mathbf e_2,\ldots,\mathbf e_n).
$$

由于 $A\mathbf e_i=\lambda_i\mathbf e_i$，左乘 $A$ 相当于将 $P$ 的每一列乘以对应的特征值。这也正是右乘对角矩阵的作用，故

$$
\begin{aligned}
AP&=(A\mathbf e_1,\ldots,A\mathbf e_n)\\
&=(\lambda_1\mathbf e_1,\ldots,\lambda_n\mathbf e_n)\\
&=P\operatorname{diag}(\lambda_1,\ldots,\lambda_n).
\end{aligned}
$$

等式两边左乘 $P^{\mathsf T}$，由 $P^{\mathsf T}P=I$ 得

$$
\boxed{P^{\mathsf T}AP=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)}.
$$

作正交变换 $\mathbf x=P\mathbf y$，代入前面的线性换元公式，得

$$
\begin{aligned}
q(P\mathbf y)&=\mathbf y^{\mathsf T}(P^{\mathsf T}AP)\mathbf y\\
&=\mathbf y^{\mathsf T}\operatorname{diag}(\lambda_1,\ldots,\lambda_n)\mathbf y.
\end{aligned}
$$

对角矩阵的非对角元均为零，所有交叉项随之消失，各平方项的系数恰好是 $A$ 的特征值。展开得到标准形

$$
\boxed{q(P\mathbf y)=\lambda_1y_1^2+\cdots+\lambda_ny_n^2}.
$$

正交变换保持向量的长度和夹角，因此适用于研究二次型的几何性质及确定主轴方向。

**例**　用正交变换法将下列二次型化为标准形。

$$
\begin{aligned}
q(\mathbf x)={}&4x_1^2+x_2^2+x_3^2\\
&+4x_1x_2+4x_1x_3+10x_2x_3.
\end{aligned}
$$

对应的矩阵及特征多项式为

$$
\begin{aligned}
A&=\begin{bmatrix}4&2&2\\2&1&5\\2&5&1\end{bmatrix},\\
\det(\lambda I-A)&=(\lambda-8)(\lambda-2)(\lambda+4).
\end{aligned}
$$

分别对特征值 $8,2,-4$ 解 $(A-\lambda I)\mathbf v=\mathbf 0$，将所得特征向量按列排列并单位化，得

$$
P=\begin{bmatrix}
\frac1{\sqrt3}&-\frac2{\sqrt6}&0\\
\frac1{\sqrt3}&\frac1{\sqrt6}&\frac1{\sqrt2}\\
\frac1{\sqrt3}&\frac1{\sqrt6}&-\frac1{\sqrt2}
\end{bmatrix}.
$$

由实对称矩阵的正交对角化，得

$$
P^{\mathsf T}AP=\operatorname{diag}(8,2,-4).
$$

作换元 $\mathbf x=P\mathbf y$，得到标准形

$$
\boxed{q=8y_1^2+2y_2^2-4y_3^2}.
$$

**拉格朗日配方法**　当目标是消去交叉项时，可以直接在多项式中逐次配方。

1. 若有非零平方项，选取其变量。设所选平方项为 $ax_1^2$，把所有含 $x_1$ 的项集中起来，写成 $ax_1^2+2x_1L+R$，其中 $L$ 是其余变量的线性式，$R$ 只含其余变量。由于 $a\ne0$，

   $$
   ax_1^2+2x_1L+R=a\left(x_1+\frac{L}{a}\right)^2+\left(R-\frac{L^2}{a}\right).
   $$

   令 $y_1=x_1+L/a$，其余变量暂时不动。这个换元可逆，再对括号中的剩余二次型重复操作。

2. 若剩余部分没有平方项，但有非零交叉项 $2b x_ix_j$，令 $x_i=u+v,\ x_j=u-v$，则该项变为 $2bu^2-2bv^2$。原来涉及其他变量的项在这次换元后仍只贡献交叉项，因此可以用新产生的平方项继续配方。若剩余部分恒为零，配方结束。

**例**　用拉格朗日配方法将下列二次型化为标准形。

$$
\begin{aligned}
q(\mathbf x)={}&4x_1^2+x_2^2+x_3^2\\
&+4x_1x_2+4x_1x_3+10x_2x_3.
\end{aligned}
$$

先对 $x_1$ 配方，再将剩余的交叉项写成平方差。

$$
\begin{aligned}
q&=(2x_1+x_2+x_3)^2+8x_2x_3\\
&=4\left(x_1+\frac{x_2+x_3}{2}\right)^2\\
&\quad+2(x_2+x_3)^2-2(x_3-x_2)^2.
\end{aligned}
$$

令 $y_2=(x_2+x_3)/2$，$y_3=(x_3-x_2)/2$，$y_1=x_1+y_2$，得

$$
\boxed{q=4y_1^2+8y_2^2-8y_3^2}.
$$

配方法允许一般可逆换元，因此所得平方项系数不一定等于原矩阵的特征值。

**初等合同变换法**　任意可逆矩阵都能写成有限个初等矩阵的乘积，因此可以逐次进行初等合同变换，将实对称矩阵 $A$ 化为对角矩阵。

设 $E$ 为初等矩阵。对 $A$ 作一次初等列变换，再作下标和系数相同的行变换，称为一次初等合同变换。

$$
A\longrightarrow AE\longrightarrow E^{\mathsf T}AE.
$$

由于 $E$ 可逆，变换前后的矩阵合同。由 $(E^{\mathsf T}AE)^{\mathsf T}=E^{\mathsf T}A^{\mathsf T}E=E^{\mathsf T}AE$ 可知，变换后的矩阵仍然对称。

记 $C_i$ 为第 $i$ 列，$R_i$ 为第 $i$ 行。交换和倍加时取 $i\ne j$。

| 类型 | 列变换 | 对应的行变换 |
|---|---|---|
| 交换 | $C_i\leftrightarrow C_j$ | $R_i\leftrightarrow R_j$ |
| 倍乘（$k\ne0$） | $C_i\leftarrow kC_i$ | $R_i\leftarrow kR_i$ |
| 倍加 | $C_j\leftarrow C_j+kC_i$ | $R_j\leftarrow R_j+kR_i$ |

若 $a_{11}\ne0$，取它为主元，对 $j=2,\ldots,n$ 依次进行

$$
\boxed{\begin{aligned}
C_j&\leftarrow C_j-\frac{a_{1j}}{a_{11}}C_1,\\
R_j&\leftarrow R_j-\frac{a_{1j}}{a_{11}}R_1.
\end{aligned}}
$$

列变换使 $a_{1j}$ 变为 $a_{1j}-(a_{1j}/a_{11})a_{11}=0$。由对称性，相应的行变换也将 $a_{j1}$ 消为零，最终得到

$$
A\longrightarrow
\begin{bmatrix}a_{11}&\mathbf 0^{\mathsf T}\\ \mathbf 0&B\end{bmatrix}.
$$

只需对 $n-1$ 阶实对称矩阵 $B$ 重复上述操作。若当前左上角为零而其他对角元不全为零，则同时交换相应的行和列，将非零对角元移至左上角。

若剩余矩阵的对角元全部为零，而矩阵本身非零，则必存在非零的非对角元 $a_{ij}=a_{ji}$。此时作 $C_i\leftarrow C_i+C_j$ 和 $R_i\leftarrow R_i+R_j$，相应的二阶子矩阵变为

$$
\begin{aligned}
\begin{bmatrix}0&a_{ij}\\a_{ij}&0\end{bmatrix}
&\longrightarrow\begin{bmatrix}a_{ij}&a_{ij}\\a_{ij}&0\end{bmatrix}\\
&\longrightarrow\begin{bmatrix}2a_{ij}&a_{ij}\\a_{ij}&0\end{bmatrix}.
\end{aligned}
$$

由于 $2a_{ij}\ne0$，可将它作为主元继续消元。每处理完一个主元，剩余矩阵的阶数就降低一阶，直至得到对角矩阵或剩余矩阵为零。

在将矩阵化为对角矩阵的同时，还可以求出相应的换元矩阵。设各次列变换依次对应初等矩阵 $E_1,\ldots,E_k$，则经过 $k$ 次初等合同变换后，

$$
\begin{aligned}
A_k&=E_k^{\mathsf T}\cdots E_1^{\mathsf T}AE_1\cdots E_k\\
&=(E_1\cdots E_k)^{\mathsf T}A(E_1\cdots E_k).
\end{aligned}
$$

因此换元矩阵为 $\boxed{P=E_1E_2\cdots E_k}$。在 $A$ 下方添上同阶单位矩阵 $I$，列变换作用于整个分块矩阵，行变换仅作用于上半部分。下半部分只经历列变换，最终为 $IE_1\cdots E_k=P$，故

$$
\boxed{\begin{bmatrix}A\\ \hline I\end{bmatrix}
\longrightarrow
\begin{bmatrix}P^{\mathsf T}AP\\ \hline P\end{bmatrix}}.
$$

当上半部分化为对角矩阵时，下半部分即为线性换元 $\mathbf x=P\mathbf y$ 所需的换元矩阵。

**例**　用初等合同变换法将下列二次型化为标准形。

$$
\begin{aligned}
q(\mathbf x)={}&4x_1^2+x_2^2+x_3^2\\
&+4x_1x_2+4x_1x_3+10x_2x_3.
\end{aligned}
$$

以下列出列变换，上半部分同时做对应的行变换。对 $j=2,3$ 依次做 $C_j\leftarrow C_j-\tfrac12C_1$，得

$$
\begin{bmatrix}
4&2&2\\2&1&5\\2&5&1\\ \hline
1&0&0\\0&1&0\\0&0&1
\end{bmatrix}
\longrightarrow
\begin{bmatrix}
4&0&0\\0&0&4\\0&4&0\\ \hline
1&-\frac12&-\frac12\\0&1&0\\0&0&1
\end{bmatrix}.
$$

剩余的两个对角元均为零。先做 $C_2\leftarrow C_2+C_3$ 得到主元 $8$，再依次做 $C_3\leftarrow C_3-\tfrac12C_2$ 和 $C_3\leftarrow 2C_3$，得

$$
\begin{bmatrix}
4&0&0\\0&8&4\\0&4&0\\ \hline
1&-1&-\frac12\\0&1&0\\0&1&1
\end{bmatrix}
\longrightarrow
\begin{bmatrix}
4&0&0\\0&8&0\\0&0&-8\\ \hline
1&-1&0\\0&1&-1\\0&1&1
\end{bmatrix}.
$$

由下半部分读出换元矩阵，作换元

$$
\mathbf x=P\mathbf y,\qquad
P=\begin{bmatrix}1&-1&0\\0&1&-1\\0&1&1\end{bmatrix}.
$$

由上半部分得到标准形

$$
\boxed{q=4y_1^2+8y_2^2-8y_3^2}.
$$

## 规范形与惯性定理

**定义**　对标准形中的每个非零系数，用 $z_i=\sqrt{|d_i|}\,y_i$ 吸收其绝对值，再适当交换变量，就得到规范形

$$
\boxed{q=z_1^2+\cdots+z_p^2-z_{p+1}^2-\cdots-z_{p+m}^2.}
$$

其中 $p$ 和 $m$ 分别为**正惯性指数**和**负惯性指数**，其余 $n-p-m$ 个变量对应零系数。标准形的具体系数可以随换元改变，规范形只保留系数的符号及个数。

**西尔维斯特惯性定理**　实二次型在任意可逆线性换元下，正、负、零系数的个数分别保持不变。同阶实对称矩阵合同，当且仅当它们的正、负惯性指数分别相同。矩阵的秩为 $p+m$。

**理由**　在规范形中，前 $p$ 个坐标张成的子空间上，任一非零向量都使 $q>0$。而任何维数大于 $p$ 的子空间，都与由剩余坐标张成的子空间有非零交向量，该向量使 $q\le0$。所以 $p$ 等于使 $q$ 在非零向量上恒正的子空间的最大维数。可逆换元保持这个最大维数。对 $-q$ 同理可得 $m$ 不变。

## 二次型的定性与判别

设 $A$ 是二次型的实对称矩阵。把 $q$ 正交对角化后，按各平方项系数的符号判别。这里半正定包括正定，半负定包括负定。

| 类型 | 按二次型的取值判别 | 按 $A$ 的特征值判别 |
| --- | --- | --- |
| 正定 | 对任意 $\mathbf{x}\ne\mathbf{0}$，有 $q(\mathbf{x})>0$ | 全部为正 |
| 负定 | 对任意 $\mathbf{x}\ne\mathbf{0}$，有 $q(\mathbf{x})<0$ | 全部为负 |
| 半正定 | 对任意 $\mathbf{x}$，有 $q(\mathbf{x})\ge0$ | 全部非负 |
| 半负定 | 对任意 $\mathbf{x}$，有 $q(\mathbf{x})\le0$ | 全部非正 |
| 不定 | $q$ 能取到正值和负值 | 同时有正、负特征值 |

例如二元二次型 $q(x,y)=x^2$ 是半正定的，取 $(x,y)=(0,1)$ 时等于零。

**顺序主子式判据**　令 $\Delta_k$ 为矩阵左上角 $k$ 阶子矩阵的行列式。则

$$
\boxed{
\begin{aligned}
A\text{ 正定}&\iff \Delta_k>0\quad(k=1,\ldots,n),\\
A\text{ 负定}&\iff (-1)^k\Delta_k>0\quad(k=1,\ldots,n).
\end{aligned}}
$$

若所有 $\Delta_k>0$，就可以按变量顺序配方。设前 $k-1$ 次已得到非零平方项系数 $d_1,\ldots,d_{k-1}$。只保留前 $k$ 个变量时，这些配方仍给出相同的系数，每次只给一个变量加上其后变量的线性组合，换元矩阵的行列式均为 $1$。因此配方前后的行列式相等，有 $\Delta_k=d_1\cdots d_{k-1}d_k$，其中 $d_k$ 是剩下的平方项系数。由此逐步得到 $d_k=\Delta_k/\Delta_{k-1}>0$（约定 $\Delta_0=1$），所以二次型正定。反过来，若 $A$ 正定，把其余坐标置零可知每个左上角子矩阵也正定，行列式是正特征值之积。负定判据由对 $-A$ 应用正定判据得到。

**半正定判据**　同时选取同一组行与列得到主子矩阵，其行列式称为主子式。$A$ 半正定当且仅当它的**全部主子式**非负。必要性来自每个主子矩阵也半正定。充分性可由 $A+\varepsilon I$ 得到。当 $\varepsilon>0$ 时，它的各个顺序主子式展开为原主子式乘以相应的 $\varepsilon$ 幂之和，并包含严格为正的项 $\varepsilon^k$，故 $A+\varepsilon I$ 正定。令 $\varepsilon$ 趋于零，得到 $\mathbf{x}^{\mathsf T}A\mathbf{x}\ge0$。

例如 $A=\operatorname{diag}(0,-1)$ 的两个顺序主子式都是零，但对应的二次型 $q(x,y)=-y^2$ 能取负值。

## 二次型的几何意义

在平面上，正交换元给出沿单位特征向量方向的坐标 $(u,v)$。于是等值线 $q=c$ 写成 $\lambda_1u^2+\lambda_2v^2=c$，两个特征向量方向就是对应的主轴方向。

- **正定**　若 $\lambda_1,\lambda_2>0$ 且 $c>0$，等值线为椭圆，两个半轴长分别为 $\sqrt{c/\lambda_1}$ 与 $\sqrt{c/\lambda_2}$。两个特征值相等时，等值线是圆，主轴可沿任意一组正交方向。前面例子的 $q=1$ 化为 $3u^2+v^2=1$，短轴沿 $(1,1)$ 方向，长轴沿 $(1,-1)$ 方向。$c=0$ 时只有原点，$c<0$ 时无实点。

   <div style="text-align:center"><img src="./quadratic-forms-images/ellipse.svg" alt="椭圆的主轴与半轴长度" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

- **不定**　若 $\lambda_1>0>\lambda_2$，$c\ne0$ 时是双曲线。$c=0$ 时分解为两条直线 $v=\pm\sqrt{\lambda_1/(-\lambda_2)}\,u$。

   <div style="text-align:center"><img src="./quadratic-forms-images/hyperbola.svg" alt="双曲线与渐近线" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

- **秩为一**　若等式化为 $\lambda_1u^2=c$ 且 $\lambda_1\ne0$，$c/\lambda_1>0$ 时是两条平行直线。$c=0$ 时是一条直线，$c/\lambda_1<0$ 时无实点。

   <div style="text-align:center"><img src="./quadratic-forms-images/parallel-lines.svg" alt="平行线与自由变量方向" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>


**抛物线与一次项**　纯二次型的等值线关于原点中心对称，因此不能得到一条非退化的抛物线。若二次部分的秩为一，且零特征值对应的方向上有非零一次项，则曲线为抛物线。沿正交特征向量取坐标 $(u,v)$，使二次部分为 $\lambda u^2$（$\lambda\ne0$）。若还有含 $u$ 的一次项，可通过配方平移 $u$，把方程化为
$$
\lambda u^2+av+b=0\quad(a\ne0)
\qquad\Longleftrightarrow\qquad
v=-\frac{\lambda u^2+b}{a}.
$$

在 $y=x^2$ 中，写成 $x^2-y=0$ 后，二次项为 $x^2$，一次项为 $-y$。如果删去 $-y$，就只剩 $x^2=0$，表示直线 $x=0$。

<div style="text-align:center"><img src="./quadratic-forms-images/parabola.svg" alt="抛物线与对称轴" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>
