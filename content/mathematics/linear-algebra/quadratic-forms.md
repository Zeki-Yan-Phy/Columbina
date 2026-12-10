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

**正交变换法**　当需要保留长度、角度或找主轴时，取 $A$ 的一组单位正交特征向量作为 $P$ 的列。由实对称矩阵的正交对角化，作 $\mathbf{x}=P\mathbf{y}$ 后得到

$$
\boxed{q(P\mathbf{y})=\lambda_1y_1^2+\cdots+\lambda_ny_n^2.}
$$

对 $q(x,y)=2x^2+2xy+2y^2$，矩阵的两个特征值是 $3,1$，对应的单位特征向量是 $\tfrac1{\sqrt2}(1,1)^{\mathsf T}$ 与 $\tfrac1{\sqrt2}(1,-1)^{\mathsf T}$。因此令 $u=(x+y)/\sqrt2,\ v=(x-y)/\sqrt2$，得到 $q=3u^2+v^2$。

**拉格朗日配方法**　当目标是消去交叉项时，可以直接在多项式中逐次配方。

1. 若有非零平方项，选取其变量。设所选平方项为 $ax_1^2$，把所有含 $x_1$ 的项集中起来，写成 $ax_1^2+2x_1L+R$，其中 $L$ 是其余变量的线性式，$R$ 只含其余变量。由于 $a\ne0$，

   $$
   ax_1^2+2x_1L+R=a\left(x_1+\frac{L}{a}\right)^2+\left(R-\frac{L^2}{a}\right).
   $$

   令 $y_1=x_1+L/a$，其余变量暂时不动。这个换元可逆，再对括号中的剩余二次型重复操作。

2. 若剩余部分没有平方项，但有非零交叉项 $2b x_ix_j$，令 $x_i=u+v,\ x_j=u-v$，则该项变为 $2bu^2-2bv^2$。原来涉及其他变量的项在这次换元后仍只贡献交叉项，因此可以用新产生的平方项继续配方。若剩余部分恒为零，配方结束。

**例**　对同一个二次型直接配方得

$$
2x^2+2xy+2y^2=2\left(x+\frac y2\right)^2+\frac32y^2.
$$

令 $s=x+y/2,\ t=y$，得到 $2s^2+\tfrac32t^2$。这里的系数 $2,\tfrac32$ 与正交变换所得的 $3,1$ 不同，因为配方法允许一般可逆换元。

**例（只有交叉项）**　对 $2xy+2xz$，令 $x=u+v,\ y=u-v$，保留 $z$，先得到两个平方项，再分别对 $u$ 和 $v$ 配方。

$$
\begin{aligned}
2xy+2xz &= 2u^2-2v^2+2uz+2vz\\
        &= 2\left(u+\frac z2\right)^2-2\left(v-\frac z2\right)^2.
\end{aligned}
$$

令 $s=u+z/2,\ t=v-z/2$，保留 $z$，就得到标准形 $2s^2-2t^2$。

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
