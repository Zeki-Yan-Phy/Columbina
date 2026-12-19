---
title: 空间解析几何与矢量代数
cssclasses:
  - columbina-note
modified: 2026-12-15
tags:
  - 数学/微积分
---

## 空间直角坐标系

**坐标轴与坐标面**　在空间中取一点 $O$，过 $O$ 作三条两两垂直的数轴，分别记为 $x$ 轴、$y$ 轴和 $z$ 轴。三条轴取相同的长度单位，公共原点为 $O$。规定右手四指从 $x$ 轴正向沿较小的角转向 $y$ 轴正向时，伸直的拇指指向 $z$ 轴正向，这样建立的坐标系称为右手空间直角坐标系。

每两条坐标轴确定一个坐标面，分别记为 $xOy$、$yOz$ 和 $zOx$。

**空间点的坐标**　从点 $P$ 向三条坐标轴分别作垂线，垂足在各自数轴上的读数依次为 $x,y,z$。这三个有顺序的实数唯一确定点 $P$，记作 $P(x,y,z)$。反过来，过 $x$ 轴上读数为 $x$ 的点作垂直于 $x$ 轴的平面。对 $y$ 轴、$z$ 轴作同样的构造，三个平面的唯一交点就是 $P$。

三个坐标面把空间分成八个区域，称为**卦限**。每个卦限内三坐标的正负号固定，三个坐标都为正的区域称为第一卦限。坐标面上的点不属于任何卦限。

<div style="text-align:center"><img src="./space-figures/coordinates.svg" alt="点 P 在三个坐标轴和水平坐标面上的正投影" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**正投影**　从一点向直线或平面作垂线，垂足称为该点在直线或平面上的正投影。点本来就在直线或平面上时，投影就是它自身。投影到坐标面上，沿垂直于该面的方向移动，另外两个坐标不变。例如图中 $P$ 沿平行于 $z$ 轴的方向落到 $xOy$ 面上，得到 $H(x,y,0)$。

| 坐标面 | $P$ 在面上的投影 | 坐标轴 | $P$ 在轴上的投影 |
| :---: | :---: | :---: | :---: |
| $xOy$ | $(x,y,0)$ | $x$ | $(x,0,0)$ |
| $yOz$ | $(0,y,z)$ | $y$ | $(0,y,0)$ |
| $zOx$ | $(x,0,z)$ | $z$ | $(0,0,z)$ |

坐标可以为负，距离总是非负。例如 $P$ 到 $xOy$ 面的距离为 $|z|$，到 $z$ 轴的距离为 $\sqrt{x^2+y^2}$。

**两点间的距离**　设 $A(x_1,y_1,z_1)$、$B(x_2,y_2,z_2)$，记从 $A$ 到 $B$ 的三个坐标增量为

$$
\begin{aligned}
\Delta x&=x_2-x_1,\\
\Delta y&=y_2-y_1,\\
\Delta z&=z_2-z_1.
\end{aligned}
$$

取 $C(x_2,y_2,z_1)$，它是 $B$ 在过 $A$ 且平行于 $xOy$ 面的水平面上的正投影。在这个水平面内，$AC^2=(\Delta x)^2+(\Delta y)^2$。再沿竖直方向从 $C$ 到 $B$，有 $BC=|\Delta z|$。由勾股定理，$AB^2=AC^2+BC^2$，故

$$
\boxed{AB=\sqrt{(\Delta x)^2+(\Delta y)^2+(\Delta z)^2}.}
$$

**定比分点**　设 $A\ne B$，点 $M$ 在线段 $AB$ 内部，且 $AM:MB=m:n$，其中 $m,n>0$。从 $A$ 走到 $M$，走过了全程的 $t=m/(m+n)$。把 $A,M,B$ 投影到 $x$ 轴上。由于投影线彼此平行，由平行线分线段成比例可知，从 $A$ 到 $M$ 的横坐标增量也占总增量的 $t$ 倍。故

$$
x_M=x_1+t(x_2-x_1)=\frac{nx_1+mx_2}{m+n}.
$$

另外两个坐标同理。若某个坐标增量为零，该坐标沿整条线段保持不变。于是

$$
\boxed{\begin{aligned}
x_M&=\frac{nx_1+mx_2}{m+n},\\
y_M&=\frac{ny_1+my_2}{m+n},\\
z_M&=\frac{nz_1+mz_2}{m+n}.
\end{aligned}}
$$

取 $m=n$，便得到中点坐标

$$
M\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2},\frac{z_1+z_2}{2}\right).
$$

**方向角与方向余弦**　指定 $A$ 为起点、$B$ 为终点，就得到有向线段 $\overrightarrow{AB}$。当 $A\ne B$ 时，从 $A$ 分别沿三条坐标轴的正向作射线，它们与 $\overrightarrow{AB}$ 的夹角依次记为 $\alpha,\beta,\gamma$，称为这条有向线段的**方向角**，取值均在 $[0,\pi]$ 内。三个角的余弦称为**方向余弦**。

<div style="text-align:center"><img src="./space-figures/angles.svg" alt="以坐标轴正向为起始方向测量方向角，锐角与钝角分别对应正、负的坐标增量" width="480" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

设 $d=AB$。把 $\overrightarrow{AB}$ 投影到 $x$ 轴上，终点与起点的读数之差是 $\Delta x$。当 $\alpha$ 为锐角时，$\Delta x=d\cos\alpha$。当 $\alpha$ 为钝角时，投影指向负向，$\Delta x=-d\cos(\pi-\alpha)=d\cos\alpha$。这个等式对 $0,\pi/2,\pi$ 也成立。同理可得

$$
\boxed{\begin{aligned}
\cos\alpha&=\frac{\Delta x}{d},\\
\cos\beta&=\frac{\Delta y}{d},\\
\cos\gamma&=\frac{\Delta z}{d}.
\end{aligned}}
$$

将三式平方相加，分子之和恰好是两点距离的平方，因而

$$
\boxed{\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1.}
$$

交换起点和终点，距离不变，三个坐标增量同时变号，因此三个方向余弦也同时变号。

**例**　取 $A(1,2,0)$、$B(3,1,2)$，从 $A$ 到 $B$ 的坐标增量依次为 $2,-1,2$，距离为 $3$。方向余弦依次为 $\tfrac23,-\tfrac13,\tfrac23$。其中 $\cos\beta<0$，说明从 $A$ 到 $B$ 时，$y$ 坐标减小，方向角 $\beta$ 为钝角。

## 矢量及其运算

**标量与矢量**　在选定单位后，用一个实数就能表示的量称为标量，例如长度、质量和温度。位移等既有大小又有方向的量称为矢量，也称向量。用有向线段表示矢量时，线段的长度表示大小，箭头表示方向。矢量 $\mathbf a$ 的大小称为它的**模**，记为 $|\mathbf a|$。

本章讨论的矢量可以平行移动。两个非零矢量只要模相等、方向相同，就表示同一个矢量，起点可以不同。

- 模为零的矢量称为**零矢量**，记为 $\mathbf 0$，它没有确定的方向。
- 模为 $1$ 的矢量称为**单位矢量**。
- 与非零矢量 $\mathbf a$ 模相等、方向相反的矢量称为它的**相反矢量**，记为 $-\mathbf a$。规定 $-\mathbf 0=\mathbf 0$。

**加法与减法**　把 $\mathbf b$ 的起点移到 $\mathbf a$ 的终点，从 $\mathbf a$ 的起点指向 $\mathbf b$ 的终点的矢量就是 $\mathbf a+\mathbf b$。这称为三角形法则，即

$$
\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}.
$$

把两个矢量平移到同一起点后，如果它们不在同一条直线上，以它们为邻边作平行四边形，从公共起点出发的对角线就表示它们的和。沿另一组边走到同一终点，得到 $\mathbf b+\mathbf a$，由此可见加法满足交换律。若两个矢量在同一条直线上，选定一个正向后，就可以用带正负号的数表示这两个位移。交换两个数的相加次序也不会改变结果。

<div style="text-align:center"><img src="./space-figures/sum.svg" alt="左图由平行四边形的对角线表示和，右图由 b 的终点指向 a 的终点表示差" width="500" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

减去一个矢量定义为加上它的相反矢量，即 $\mathbf a-\mathbf b=\mathbf a+(-\mathbf b)$。若 $\mathbf a=\overrightarrow{OA}$、$\mathbf b=\overrightarrow{OB}$，则

$$
\boxed{\mathbf a-\mathbf b=\overrightarrow{BO}+\overrightarrow{OA}
=\overrightarrow{BA}.}
$$

因此，两个矢量共起点时，差矢量从减数的终点指向被减数的终点。

**数乘**　实数 $k$ 与矢量 $\mathbf a$ 的乘积 $k\mathbf a$ 仍是矢量，其模为 $|k|\,|\mathbf a|$。当 $\mathbf a\ne\mathbf 0$ 时，$k>0$ 保持原方向，$k<0$ 使方向反转。若 $k=0$ 或 $\mathbf a=\mathbf 0$，乘积为零矢量。加法与数乘合称为矢量的线性运算。

**运算律**　对任意矢量 $\mathbf a,\mathbf b,\mathbf c$ 和实数 $k,l$，有

$$
\begin{aligned}
\mathbf a+\mathbf b&=\mathbf b+\mathbf a,\\
(\mathbf a+\mathbf b)+\mathbf c&=\mathbf a+(\mathbf b+\mathbf c),\\
\mathbf a+\mathbf 0&=\mathbf a,\qquad \mathbf a+(-\mathbf a)=\mathbf 0,\\
k(l\mathbf a)&=(kl)\mathbf a,\\
(k+l)\mathbf a&=k\mathbf a+l\mathbf a,\\
k(\mathbf a+\mathbf b)&=k\mathbf a+k\mathbf b.
\end{aligned}
$$

加法结合律说明，连续走三段时，先合并哪两段相邻的位移都不影响总位移。最后一式可以从三角形法则看出，将三角形各边按同一比例缩放，必要时同时反向，首尾相接的关系仍然成立。

**共线与共面**　把矢量平移到同一起点后，若它们都落在同一条直线上，就称它们共线。若都落在同一个平面内，就称它们共面。两个非零矢量共线也称为平行，包括同向和反向两种情形。

给定 $\mathbf a\ne\mathbf 0$，矢量 $\mathbf b$ 与 $\mathbf a$ 共线的充要条件是存在实数 $k$，使 $\mathbf b=k\mathbf a$。事实上，两者同向时取 $k=|\mathbf b|/|\mathbf a|$，反向时取其相反数，$\mathbf b=\mathbf 0$ 时取 $k=0$。反过来，由数乘的定义，$k\mathbf a$ 总落在 $\mathbf a$ 所在的直线上。

**平面内的矢量分解**　把若干矢量分别乘以实数再相加，所得的矢量称为这些矢量的线性组合。设 $\mathbf a,\mathbf b$ 不共线，把它们的起点都放在 $O$，它们便确定一个平面。这个平面内任意矢量 $\overrightarrow{OP}$ 都能唯一地写成

$$
\overrightarrow{OP}=s\mathbf a+t\mathbf b.
$$

过 $P$ 沿 $\mathbf b$ 的方向作直线，交 $\mathbf a$ 所在的直线于 $M$。再过 $P$ 沿 $\mathbf a$ 的方向作直线，交 $\mathbf b$ 所在的直线于 $N$。由平行四边形法则，$\overrightarrow{OP}=\overrightarrow{OM}+\overrightarrow{ON}$。因为 $\overrightarrow{OM}$ 与 $\mathbf a$ 共线，$\overrightarrow{ON}$ 与 $\mathbf b$ 共线，所以它们分别可写成 $s\mathbf a$ 和 $t\mathbf b$。两个交点唯一确定，所以系数 $s,t$ 也唯一。例如，若 $P$ 落在 $\mathbf a$ 所在的直线上，则 $M=P$、$N=O$，所以 $t=0$。

**空间矢量的分解**　取三个不共面的矢量 $\mathbf a,\mathbf b,\mathbf c$，将它们的起点都放在 $O$。任意空间矢量 $\mathbf v$ 都可以唯一地表示为

$$
\boxed{\mathbf v=s\mathbf a+t\mathbf b+u\mathbf c.}
$$

设 $\mathbf v=\overrightarrow{OP}$。过 $P$ 沿 $\mathbf c$ 的方向作直线。由于 $\mathbf c$ 不在 $\mathbf a,\mathbf b$ 确定的平面内，这条直线与该平面恰有一个交点 $H$。于是

$$
\overrightarrow{OP}=\overrightarrow{OH}+\overrightarrow{HP}.
$$

<div style="text-align:center"><img src="./space-figures/basis.svg" alt="沿 c 的方向从 P 作直线交平面于 H，再把 OH 沿 a 和 b 分解" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

其中 $\overrightarrow{HP}=u\mathbf c$，而 $\overrightarrow{OH}$ 在平面内，能唯一地分解为 $s\mathbf a+t\mathbf b$。交点 $H$ 唯一，平面内的分解也唯一，故三个系数全部确定。这里三个方向不必两两垂直。

**单位坐标矢量与坐标表示**　把沿 $x,y,z$ 轴正向的单位矢量依次记为 $\mathbf i,\mathbf j,\mathbf k$。它们不共面且两两垂直，称为单位坐标矢量。按这三个方向分解 $\mathbf a$，得到

$$
\boxed{\mathbf a=a_x\mathbf i+a_y\mathbf j+a_z\mathbf k
=(a_x,a_y,a_z).}
$$

三个实数 $a_x,a_y,a_z$ 称为 $\mathbf a$ 的坐标分量，正负号表示各分量相对坐标轴正向的方向。由分解的唯一性，两个矢量相等当且仅当对应分量分别相等。

**位置矢量与两点确定的矢量**　从原点 $O$ 指向点 $P(x,y,z)$ 的矢量称为 $P$ 的位置矢量，记作 $\mathbf r=\overrightarrow{OP}=(x,y,z)$。点的坐标描述位置，矢量的分量描述从起点到终点的坐标变化。把 $A$ 和 $B$ 的位置矢量分别按 $\mathbf i,\mathbf j,\mathbf k$ 展开，相减时合并同一方向的项。由 $\overrightarrow{OA}+\overrightarrow{AB}=\overrightarrow{OB}$，得

$$
\boxed{\begin{aligned}
\overrightarrow{AB}&=\overrightarrow{OB}-\overrightarrow{OA}\\
&=(x_2-x_1,y_2-y_1,z_2-z_1).
\end{aligned}}
$$

**线性运算的坐标表示**　将 $\mathbf a,\mathbf b$ 按单位坐标矢量展开，利用分配律合并同一方向上的项，便得到

$$
\begin{aligned}
\mathbf a\pm\mathbf b&=(a_x\pm b_x,a_y\pm b_y,a_z\pm b_z),\\
k\mathbf a&=(ka_x,ka_y,ka_z).
\end{aligned}
$$

**模与单位化**　把 $\mathbf a$ 的起点移到原点，终点的坐标就是 $(a_x,a_y,a_z)$。由两点间的距离公式，

$$
|\mathbf a|=\sqrt{a_x^2+a_y^2+a_z^2}.
$$

保持非零矢量的方向不变，把它的模变为 $1$，称为**单位化**。由于数乘使模按乘数的绝对值缩放，只需将 $\mathbf a$ 乘以正数 $1/|\mathbf a|$。所得单位矢量记为 $\mathbf a^{0}$。对照方向余弦的计算公式，有

$$
\boxed{\begin{aligned}
\mathbf a^{0}
&=\frac{\mathbf a}{|\mathbf a|}\\
&=\left(\frac{a_x}{|\mathbf a|},\frac{a_y}{|\mathbf a|},\frac{a_z}{|\mathbf a|}\right)\\
&=(\cos\alpha,\cos\beta,\cos\gamma).
\end{aligned}}
$$

因此，非零矢量的三个方向余弦恰好是它单位化后的三个坐标分量。零矢量没有确定的方向，不能单位化。

回到前面的 $A(1,2,0)$ 和 $B(3,1,2)$。由两点坐标相减得 $\overrightarrow{AB}=(2,-1,2)$，模为 $3$。把三个分量都除以 $3$，得到 $\left(\tfrac23,-\tfrac13,\tfrac23\right)$，与前面用坐标增量算出的三个方向余弦一致。

## 矢量的数量积

**夹角与数量积**　将两个非零矢量 $\mathbf a,\mathbf b$ 的起点移到同一点，由它们的方向确定的夹角记为 $\theta$，规定 $0\leqslant\theta\leqslant\pi$。同向时 $\theta=0$，反向时 $\theta=\pi$。两个矢量的**数量积**也称为点积，本章所说的内积就是三维空间中的这种数量积，定义为

$$
\boxed{\mathbf a\cdot\mathbf b
=|\mathbf a||\mathbf b|\cos\theta.}
$$

数量积的结果是一个实数。若其中至少一个矢量为零，夹角没有定义，此时直接规定数量积为零。

**标量投影**　把 $\mathbf a$ 和非零矢量 $\mathbf b$ 的起点都移到 $O$，记 $\mathbf a=\overrightarrow{OA}$。以 $O$ 为原点、$\mathbf b$ 的方向为正向建立数轴。设 $H$ 是 $A$ 在这条数轴上的正投影，$H$ 的坐标称为 $\mathbf a$ 在 $\mathbf b$ 方向上的标量投影，记为 $\operatorname{prj}_{\mathbf b}\mathbf a$，图中简记为 $p$。当 $\mathbf a\ne\mathbf 0$ 时，由方向角与有向投影的关系，

$$
\boxed{\operatorname{prj}_{\mathbf b}\mathbf a=|\mathbf a|\cos\theta
=\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|}.}
$$

<div style="text-align:center"><img src="./space-figures/projection.svg" alt="以 b 的方向为正，锐角时垂足在原点右侧，钝角时垂足在原点左侧" width="520" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

因此 $\mathbf a\cdot\mathbf b=|\mathbf b|p$。锐角时 $p>0$，钝角时 $p<0$，直角时 $p=0$。线段 $OH$ 的长度是 $|p|$。当 $\mathbf a=\mathbf 0$ 时，投影也为零。

**坐标公式**　设 $\mathbf a=(a_x,a_y,a_z)$、$\mathbf b=(b_x,b_y,b_z)$。把两矢量的起点放在一起，两个终点之间的距离为 $|\mathbf a-\mathbf b|$。由余弦定理，

$$
\begin{aligned}
|\mathbf a-\mathbf b|^2
&=|\mathbf a|^2+|\mathbf b|^2\\
&\quad-2|\mathbf a||\mathbf b|\cos\theta.
\end{aligned}
$$

另一方面，按坐标计算同一个距离的平方，有

$$
\begin{aligned}
|\mathbf a-\mathbf b|^2
&=(a_x-b_x)^2+(a_y-b_y)^2\\
&\quad +(a_z-b_z)^2\\
&=|\mathbf a|^2+|\mathbf b|^2\\
&\quad-2(a_xb_x+a_yb_y+a_zb_z).
\end{aligned}
$$

比较两式，得到

$$
\boxed{\mathbf a\cdot\mathbf b=a_xb_x+a_yb_y+a_zb_z.}
$$

两矢量同向或反向时，余弦定理中的距离关系分别化为模之差的平方或模之和的平方，公式仍成立。若有零矢量，等式两边都为零。

**运算性质**　由坐标公式，逐项应用实数的交换律和分配律，对任意实数 $k$ 有

$$
\begin{aligned}
\mathbf a\cdot\mathbf b&=\mathbf b\cdot\mathbf a,\\
(k\mathbf a)\cdot\mathbf b&=k(\mathbf a\cdot\mathbf b)
=\mathbf a\cdot(k\mathbf b),\\
\mathbf a\cdot(\mathbf b+\mathbf c)
&=\mathbf a\cdot\mathbf b+\mathbf a\cdot\mathbf c.
\end{aligned}
$$

一个矢量与自身的数量积等于模的平方，因而

$$
\boxed{|\mathbf a|=\sqrt{\mathbf a\cdot\mathbf a}.}
$$

例如，把 $|\mathbf a+\mathbf b|^2$ 写成 $(\mathbf a+\mathbf b)\cdot(\mathbf a+\mathbf b)$，展开并合并两个相等的交叉项，可得

$$
|\mathbf a+\mathbf b|^2
=|\mathbf a|^2+2\mathbf a\cdot\mathbf b+|\mathbf b|^2.
$$

**夹角与垂直判定**　对两个非零矢量，由数量积的定义可求出夹角

$$
\boxed{\theta=\arccos\frac{\mathbf a\cdot\mathbf b}{|\mathbf a||\mathbf b|}.}
$$

由于 $[0,\pi]$ 内只有 $\pi/2$ 的余弦为零，故

$$
\boxed{\mathbf a\perp\mathbf b
\iff\mathbf a\cdot\mathbf b=0.}
$$

当 $\mathbf a\perp\mathbf b$ 时，展开 $|\mathbf a+\mathbf b|^2$ 所得的交叉项 $2\mathbf a\cdot\mathbf b$ 为零，于是 $|\mathbf a+\mathbf b|^2=|\mathbf a|^2+|\mathbf b|^2$，这就是勾股定理。代数上常把数量积为零的两个矢量称为**正交**，按此约定零矢量与任意矢量正交，但不能据此给零矢量指定方向。

**矢量投影与正交分解**　沿用标量投影图中的记号，$O$ 是公共起点，$H$ 是 $A$ 在 $\mathbf b$ 所在直线上的垂足。将标量投影 $p=\operatorname{prj}_{\mathbf b}\mathbf a$ 乘以单位矢量 $\mathbf b^{0}=\mathbf b/|\mathbf b|$，就得到 $\overrightarrow{OH}$。这个矢量称为 $\mathbf a$ 在 $\mathbf b$ 方向上的矢量投影，记为 $\operatorname{proj}_{\mathbf b}\mathbf a$。当 $\mathbf b\ne\mathbf 0$ 时，

$$
\boxed{\begin{aligned}
\operatorname{proj}_{\mathbf b}\mathbf a
&=(\operatorname{prj}_{\mathbf b}\mathbf a)\mathbf b^{0}\\
&=\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|^2}\mathbf b.
\end{aligned}}
$$

记 $\mathbf a_{\parallel}=\operatorname{proj}_{\mathbf b}\mathbf a$，则剩余部分 $\mathbf a_{\perp}=\overrightarrow{HA}=\mathbf a-\mathbf a_{\parallel}$ 满足

$$
\begin{aligned}
\mathbf a_{\perp}\cdot\mathbf b
&=\mathbf a\cdot\mathbf b-
\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|^2}
(\mathbf b\cdot\mathbf b)=0.
\end{aligned}
$$

<div style="text-align:center"><img src="./space-figures/orthogonal.svg" alt="从 O 到 H 是平行分量，从 H 到 A 是垂直分量，两者相加得到原矢量" width="390" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

这样就把 $\mathbf a$ 分成了沿 $\mathbf b$ 方向和与 $\mathbf b$ 正交的两部分。这个分解是唯一的。若写成 $\mathbf a=t\mathbf b+\mathbf w$，其中 $\mathbf w\cdot\mathbf b=0$，两边与 $\mathbf b$ 作数量积就得到 $t|\mathbf b|^2=\mathbf a\cdot\mathbf b$，从而 $t$ 和 $\mathbf w$ 都被唯一确定。

**柯西–施瓦茨不等式**　由 $|\cos\theta|\leqslant1$ 得

$$
\boxed{|\mathbf a\cdot\mathbf b|\leqslant|\mathbf a||\mathbf b|.}
$$

两个矢量都非零时，等号成立当且仅当它们同向或反向。有零矢量时，两边都等于零。

## 矢量的矢量积

**定义与方向**　两个不共线的矢量移到同一起点后，可以确定一个平面。垂直于这个平面的非零矢量称为它的法矢量。法矢量有两个相反的方向，为了选定其中一个，约定使用右手法则。

把右手四指从 $\mathbf a$ 沿较小的角弯向 $\mathbf b$，伸直的拇指就指向 $\mathbf a\times\mathbf b$ 的方向。沿这个方向、模为下式的矢量称为 $\mathbf a$ 与 $\mathbf b$ 的**矢量积**，也称叉积。

$$
\boxed{|\mathbf a\times\mathbf b|
=|\mathbf a||\mathbf b|\sin\theta.}
$$

两矢量共线时，规定它们的矢量积为 $\mathbf 0$，其中包括至少一个矢量为零的情况。

<div style="text-align:center"><img src="./space-figures/orientation.svg" alt="从纸面正面观察，从 a 逆时针转向 b 的叉积指向纸外，交换顺序后指向纸内" width="500" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

图中圆点表示箭头朝向读者，叉号表示箭头背向读者。交换两矢量的次序，夹角大小不变，右手四指弯曲的方向却反过来，因此

$$
\boxed{\mathbf b\times\mathbf a=-(\mathbf a\times\mathbf b).}
$$

**几何意义**　以 $\mathbf a,\mathbf b$ 为邻边作平行四边形。取 $\mathbf a$ 为底，把 $\mathbf b$ 分解为沿底边的分量和垂直于底边的分量。垂直分量的模就是高 $h$。当夹角 $\theta$ 为锐角时，由直角三角形得 $h=|\mathbf b|\sin\theta$。钝角时，底边延长线与 $\mathbf b$ 的夹角为 $\pi-\theta$，由于 $\sin(\pi-\theta)=\sin\theta$，高度公式仍成立。直角时，高就是 $|\mathbf b|$。

<div style="text-align:center"><img src="./space-figures/area.svg" alt="平行四边形的高等于 b 垂直于底边的分量的模，对角线把面积平分" width="430" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

底乘高得到平行四边形的面积，再沿对角线平分，得到以这两个矢量为邻边的三角形面积。

$$
\boxed{\begin{aligned}
S_{\text{平行四边形}}&=|\mathbf a\times\mathbf b|,\\
S_{\text{三角形}}&=\tfrac12|\mathbf a\times\mathbf b|.
\end{aligned}}
$$

**平行判定**　对两个非零矢量，叉积为零等价于 $\sin\theta=0$，即 $\theta=0$ 或 $\pi$。因此

$$
\boxed{\mathbf a\parallel\mathbf b
\iff\mathbf a\times\mathbf b=\mathbf 0.}
$$

**数乘与分配律**　把一个因子乘以实数 $k$，平行四边形的面积变为原来的 $|k|$ 倍。若 $k<0$，该因子的方向反转，叉积的方向也随之反转。因此

$$
(k\mathbf a)\times\mathbf b
=k(\mathbf a\times\mathbf b)
=\mathbf a\times(k\mathbf b).
$$

矢量积还满足分配律

$$
\boxed{\mathbf a\times(\mathbf b+\mathbf c)
=\mathbf a\times\mathbf b+\mathbf a\times\mathbf c.}
$$

为理解这一点，固定非零矢量 $\mathbf a$，把 $\mathbf b$ 正投影到过原点且垂直于 $\mathbf a$ 的平面上。当 $\mathbf b\ne\mathbf 0$ 时，记两矢量的夹角为 $\theta$，投影的长度为 $|\mathbf b|\sin\theta$。从 $\mathbf a$ 的正向一侧朝原点看，将这个投影在平面内逆时针旋转 $90^\circ$，再把长度乘以 $|\mathbf a|$，就得到 $\mathbf a\times\mathbf b$。

将这个平面上的投影记为 $P(\mathbf b)$。由正交分解，

$$
P(\mathbf b)=\mathbf b-\operatorname{proj}_{\mathbf a}\mathbf b=\mathbf b-
\frac{\mathbf b\cdot\mathbf a}{|\mathbf a|^2}\mathbf a.
$$

把 $\mathbf b$ 换成 $\mathbf b+\mathbf c$，利用数量积的分配律拆开分子，就得到 $P(\mathbf b+\mathbf c)=P(\mathbf b)+P(\mathbf c)$。把表示加法的三角形整体旋转、缩放，三条边仍然首尾相接，所以这两步也保持加法关系。这就说明了分配律。若 $\mathbf a=\mathbf 0$，等式两边都是零。再利用交换次序变号的性质，也可对第一个因子展开。

**单位坐标矢量的叉积**　在右手直角坐标系中，$\mathbf i,\mathbf j,\mathbf k$ 两两垂直且模都为 $1$。由右手法则，

$$
\boxed{\begin{aligned}
\mathbf i\times\mathbf j&=\mathbf k,\\
\mathbf j\times\mathbf k&=\mathbf i,\\
\mathbf k\times\mathbf i&=\mathbf j.
\end{aligned}}
$$

交换次序，结果变号。每个单位坐标矢量与自身的叉积都为零。

**坐标公式**　将 $\mathbf a,\mathbf b$ 分别写成三个单位坐标矢量的线性组合，利用分配律展开。九项中有三项为零。沿 $\mathbf i$ 方向的两项为

$$
\begin{aligned}
&a_yb_z(\mathbf j\times\mathbf k)
+a_zb_y(\mathbf k\times\mathbf j)\\
&\qquad=(a_yb_z-a_zb_y)\mathbf i.
\end{aligned}
$$

依次合并另外两个方向上的项，得到

$$
\boxed{\begin{aligned}
\mathbf a\times\mathbf b
&=(a_yb_z-a_zb_y)\mathbf i\\
&\quad+(a_zb_x-a_xb_z)\mathbf j\\
&\quad+(a_xb_y-a_yb_x)\mathbf k.
\end{aligned}}
$$

常用下面的行列式写法记忆这个公式。沿第一行展开时，依次划去第一行和当前列，将剩下的四个数按主对角线乘积减去副对角线乘积计算，再分别乘以 $\mathbf i,-\mathbf j,\mathbf k$ 并相加。

$$
\mathbf a\times\mathbf b=
\begin{vmatrix}
\mathbf i&\mathbf j&\mathbf k\\
a_x&a_y&a_z\\
b_x&b_y&b_z
\end{vmatrix}.
$$

**拉格朗日恒等式**　数量积含有 $\cos\theta$，矢量积的模含有 $\sin\theta$。把两者分别平方再相加，利用 $\cos^2\theta+\sin^2\theta=1$ 消去夹角，得到

$$
\boxed{|\mathbf a\times\mathbf b|^2
=|\mathbf a|^2|\mathbf b|^2-(\mathbf a\cdot\mathbf b)^2.}
$$

若有零矢量，等式仍成立。已知两边长和数量积时，利用这个关系就能直接求出面积，无需先算夹角。

## 矢量的混合积

**定义**　先把 $\mathbf a$ 与 $\mathbf b$ 作矢量积，再把所得的矢量与 $\mathbf c$ 作数量积，得到一个实数，称为这三个矢量按此次序组成的混合积，记为

$$
\boxed{[\mathbf a,\mathbf b,\mathbf c]
=(\mathbf a\times\mathbf b)\cdot\mathbf c.}
$$

**有向高度与体积**　把三个矢量的起点都移到 $O$，以它们为棱作平行六面体。先设 $\mathbf a,\mathbf b$ 不共线。它们张成的平行四边形是底面，面积为 $S=|\mathbf a\times\mathbf b|$。沿叉积方向取单位法矢量

$$
\mathbf n^{0}=\frac{\mathbf a\times\mathbf b}{|\mathbf a\times\mathbf b|}.
$$

侧棱 $\mathbf c$ 在这个方向上的标量投影 $h_s=\operatorname{prj}_{\mathbf n^{0}}\mathbf c=\mathbf c\cdot\mathbf n^{0}$ 称为有向高度。把 $\mathbf a\times\mathbf b=S\mathbf n^{0}$ 代入定义，便有

$$
[\mathbf a,\mathbf b,\mathbf c]=S h_s.
$$

<div style="text-align:center"><img src="./space-figures/volume.svg" alt="平行六面体以 a 和 b 为底边，侧棱 c 的终点 C 在底面上的垂足为 H，CH 是高" width="460" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

图中 $C$ 在单位法矢量指向的一侧，混合积为正。若 $C$ 在底面所在平面的另一侧，混合积为负。实际高度为 $|h_s|$，所以平行六面体的体积为

$$
\boxed{V=|[\mathbf a,\mathbf b,\mathbf c]|.}
$$

**行列式表示**　将叉积的三个分量分别乘以 $\mathbf c$ 的对应分量，再相加，得到

$$
\begin{aligned}
[\mathbf a,\mathbf b,\mathbf c]
&=(a_yb_z-a_zb_y)c_x\\
&\quad+(a_zb_x-a_xb_z)c_y\\
&\quad+(a_xb_y-a_yb_x)c_z.
\end{aligned}
$$

这正是下面的三阶行列式沿第三行展开的结果。计算时，三个矢量的坐标按给定次序逐行排列。

$$
\boxed{[\mathbf a,\mathbf b,\mathbf c]=
\begin{vmatrix}
a_x&a_y&a_z\\
b_x&b_y&b_z\\
c_x&c_y&c_z
\end{vmatrix}.}
$$

**运算性质**　交换前两个矢量，叉积反向，混合积变号。从坐标展开式也可以看出，交换任意两个矢量，原来带正号和负号的各项恰好互换。将第一个矢量移到末尾相当于交换两次，因此循环改变次序不改变结果。

$$
\boxed{\begin{aligned}
[\mathbf a,\mathbf b,\mathbf c]
&=[\mathbf b,\mathbf c,\mathbf a]\\
&=[\mathbf c,\mathbf a,\mathbf b]\\
&=\mathbf a\cdot(\mathbf b\times\mathbf c).
\end{aligned}}
$$

由数量积的分配律和数乘性质，固定前两个矢量时，有

$$
\begin{aligned}
&[\mathbf a,\mathbf b,s\mathbf c+t\mathbf d]\\
&\quad=s[\mathbf a,\mathbf b,\mathbf c]+t[\mathbf a,\mathbf b,\mathbf d].
\end{aligned}
$$

利用循环换序，同一性质对任意一个位置都成立。若有两个矢量相同，交换它们既不改变结果又使结果变号，故混合积为零。因此给一个矢量加上另一个矢量的任意倍数，混合积不变。几何上，给侧棱加上底边的倍数只改变顶面沿底面的偏移量，底面积与有向高度都不变。

**共面判定**　当 $\mathbf a,\mathbf b$ 不共线时，底面积非零。混合积为零当且仅当有向高度为零，即 $\mathbf c$ 也在底面所在的平面内。若 $\mathbf a,\mathbf b$ 共线，它们与任意第三个矢量都共面，此时叉积已经为零。合起来，有

$$
\boxed{\mathbf a,\mathbf b,\mathbf c\ \text{共面}
\iff [\mathbf a,\mathbf b,\mathbf c]=0.}
$$

判断四个点 $O,A,B,C$ 是否共面时，取同一个点 $O$ 为起点，检验 $\overrightarrow{OA},\overrightarrow{OB},\overrightarrow{OC}$ 的混合积即可。

**四面体的体积**　取 $\mathbf a=\overrightarrow{OA}$、$\mathbf b=\overrightarrow{OB}$、$\mathbf c=\overrightarrow{OC}$。以 $\triangle OAB$ 为底面，底面积为 $|\mathbf a\times\mathbf b|/2$。顶点 $C$ 到底面的距离与以这三条棱构成的平行六面体的高相同。由棱锥体积等于底面积乘高的三分之一，得

$$
\boxed{V_{OABC}=\frac16|[\mathbf a,\mathbf b,\mathbf c]|.}
$$

**二重矢量积**　连续做两次叉积，所得结果仍是矢量。先算 $\mathbf b\times\mathbf c$，再用 $\mathbf a$ 与它作叉积，展开公式为

$$
\boxed{\begin{aligned}
\mathbf a\times(\mathbf b\times\mathbf c)
&=(\mathbf a\cdot\mathbf c)\mathbf b\\
&\quad-(\mathbf a\cdot\mathbf b)\mathbf c.
\end{aligned}}
$$

设 $\mathbf b,\mathbf c$ 不共线，将三个矢量的起点移到 $O$。记 $\mathbf b,\mathbf c$ 确定的平面为 $\Pi$，令 $\mathbf n=\mathbf b\times\mathbf c$。则 $\mathbf n$ 垂直于 $\Pi$，其模 $S=|\mathbf n|$ 为以 $\mathbf b,\mathbf c$ 为邻边的平行四边形面积。

<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px"><img src="./space-figures/triple-projection.svg" alt="空间视图：A 在平面 Π 上的垂足为 H，绿色 OH 是矢量 a 的投影，橙色 d 为二重矢量积" width="360" style="display:block;flex:1 1 290px;min-width:0;max-width:min(100%,420px);height:auto;margin:0"><img src="./space-figures/triple-rotation.svg" alt="从法矢量正向看向 O，OH 顺时针旋转 90 度得到 OR，坐标由 (p,q) 变为 (q,−p)，再乘以面积 S 得到 d" width="360" style="display:block;flex:1 1 290px;min-width:0;max-width:min(100%,420px);height:auto;margin:0"></div>

设 $\mathbf a=\overrightarrow{OA}$，$H$ 为 $A$ 在 $\Pi$ 上的垂足。将 $\mathbf a$ 分解为平行于平面的分量 $\mathbf a_{\parallel}=\overrightarrow{OH}$ 和垂直于平面的分量 $\mathbf a_{\perp}=\overrightarrow{HA}$。由于 $\mathbf a_{\perp}\times\mathbf n=\mathbf 0$，记 $\mathbf n^0=\mathbf n/S$，则

$$
\begin{aligned}
\mathbf d&=\mathbf a\times(\mathbf b\times\mathbf c)\\
&=(\mathbf a_{\parallel}+\mathbf a_{\perp})\times\mathbf n\\
&=\mathbf a_{\parallel}\times\mathbf n\\
&=S(\mathbf a_{\parallel}\times\mathbf n^0).
\end{aligned}
$$

结果垂直于 $\mathbf n$，因而在平面 $\Pi$ 内，可以用 $\mathbf b,\mathbf c$ 线性表示。由于 $\mathbf a_{\parallel}\perp\mathbf n^0$ 且 $|\mathbf n^0|=1$，与 $\mathbf n^0$ 作叉积不改变投影的长度。结合右手定则，图中的过程可以分为三步。

1. 投影　将 $\mathbf a$ 正投影到 $\Pi$ 上，得到 $\overrightarrow{OH}$。
2. 旋转　从 $\mathbf n$ 的正向朝 $O$ 观察，将 $\overrightarrow{OH}$ 顺时针旋转 $90^\circ$，得到 $\overrightarrow{OR}$。
3. 缩放　将 $\overrightarrow{OR}$ 乘以面积 $S$，得到 $\mathbf d=S\overrightarrow{OR}$。

若 $\mathbf a$ 垂直于平面，投影为零，二重矢量积也为零。

为推导展开公式，在 $\Pi$ 内取 $\mathbf e_1=\mathbf b^0$，再取垂直于 $\mathbf e_1$ 且指向 $\mathbf c$ 所在一侧的单位矢量 $\mathbf e_2$。在这组正交单位基下，设

$$
\begin{aligned}
\mathbf b&=B\mathbf e_1,\\
\mathbf c&=u\mathbf e_1+v\mathbf e_2,\\
\mathbf a_{\parallel}&=p\mathbf e_1+q\mathbf e_2.
\end{aligned}
$$

其中 $B=|\mathbf b|$，$v>0$ 为平行四边形的高，故 $S=Bv$。顺时针旋转 $90^\circ$ 时，$\mathbf e_1$ 变为 $-\mathbf e_2$，$\mathbf e_2$ 变为 $\mathbf e_1$，因此坐标由 $(p,q)$ 变为 $(q,-p)$。再乘以 $S$，得

$$
\mathbf d=Bv(q\mathbf e_1-p\mathbf e_2).
$$

另一方面，$\mathbf a_{\perp}$ 与 $\mathbf b,\mathbf c$ 均垂直，故计算数量积时只需取 $\mathbf a_{\parallel}$，得到 $\mathbf a\cdot\mathbf b=Bp$ 和 $\mathbf a\cdot\mathbf c=up+vq$。于是

$$
\begin{aligned}
&(\mathbf a\cdot\mathbf c)\mathbf b
-(\mathbf a\cdot\mathbf b)\mathbf c\\
&=(up+vq)B\mathbf e_1-Bp(u\mathbf e_1+v\mathbf e_2)\\
&=Bv(q\mathbf e_1-p\mathbf e_2)=\mathbf d.
\end{aligned}
$$

这就证明了展开公式。若 $\mathbf b,\mathbf c$ 共线，左端叉积为零。右端在 $\mathbf b=\mathbf 0$ 时显然为零，否则代入 $\mathbf c=k\mathbf b$，两项恰好抵消。

也可用坐标验证。记 $\mathbf u=\mathbf b\times\mathbf c$，由叉积的坐标公式，$\mathbf d$ 的 $x$ 分量为

$$
\begin{aligned}
a_yu_z-a_zu_y
&=a_y(b_xc_y-b_yc_x)\\
&\quad-a_z(b_zc_x-b_xc_z)\\
&=b_x(a_yc_y+a_zc_z)\\
&\quad-c_x(a_yb_y+a_zb_z).
\end{aligned}
$$

在两个括号内分别补入 $a_xc_x$ 和 $a_xb_x$，新增的两项 $b_xa_xc_x$ 与 $-c_xa_xb_x$ 恰好抵消。于是该分量等于 $b_x(\mathbf a\cdot\mathbf c)-c_x(\mathbf a\cdot\mathbf b)$。将下标 $x,y,z$ 循环替换，就得到另外两个分量。

若改变运算顺序，先算 $\mathbf a\times\mathbf b$，再与 $\mathbf c$ 作叉积，则由反交换律和上面的展开公式，

$$
\begin{aligned}
(\mathbf a\times\mathbf b)\times\mathbf c
&=-\mathbf c\times(\mathbf a\times\mathbf b)\\
&=(\mathbf a\cdot\mathbf c)\mathbf b\\
&\quad-(\mathbf b\cdot\mathbf c)\mathbf a.
\end{aligned}
$$

两式一般不相等。例如 $\mathbf i\times(\mathbf i\times\mathbf j)=-\mathbf j$，而 $(\mathbf i\times\mathbf i)\times\mathbf j=\mathbf 0$。因此叉积不满足结合律，计算时必须保留括号。

**两个叉积的数量积**　把 $\mathbf a\times\mathbf b$ 看作一个整体，先用混合积的循环换序，再展开二重矢量积，便得到

$$
\begin{aligned}
&(\mathbf a\times\mathbf b)\cdot(\mathbf c\times\mathbf d)\\
&=\mathbf a\cdot[\mathbf b\times(\mathbf c\times\mathbf d)]\\
&=(\mathbf a\cdot\mathbf c)(\mathbf b\cdot\mathbf d)\\
&\quad-(\mathbf a\cdot\mathbf d)(\mathbf b\cdot\mathbf c).
\end{aligned}
$$

取 $\mathbf c=\mathbf a,\ \mathbf d=\mathbf b$，就得到「矢量的矢量积」中的拉格朗日恒等式。

## 平面

**法矢量与点法式**　给定一点 $P_0(x_0,y_0,z_0)$，可以有无数个平面经过它。再给定一个非零矢量 $\mathbf n=(A,B,C)$，要求平面垂直于 $\mathbf n$，就唯一确定了一个平面 $\Pi$。称 $\mathbf n$ 为这个平面的法矢量。它的任意非零倍数也都是该平面的法矢量。

点 $P(x,y,z)$ 在 $\Pi$ 上，当且仅当从 $P_0$ 到 $P$ 的位移在法矢量方向上的投影为零。因此

$$
\boxed{\mathbf n\cdot\overrightarrow{P_0P}=0.}
$$

把 $\overrightarrow{P_0P}=(x-x_0,y-y_0,z-z_0)$ 代入，得到平面的**点法式方程**

$$
\boxed{\begin{aligned}
&A(x-x_0)+B(y-y_0)\\
&\quad+C(z-z_0)=0.
\end{aligned}}
$$

**一般式**　展开点法式，记 $D=-(Ax_0+By_0+Cz_0)$，得

$$
\boxed{Ax+By+Cz+D=0,}
$$

其中 $A,B,C$ 不全为零。反过来，若 $C\ne0$，取 $x=y=0$ 就能找到平面上的点 $(0,0,-D/C)$，从而把方程写回点法式。若 $C=0$，可改用另一个非零系数求出一点。因此每个满足上述条件的一次方程都表示一个平面。

- $D=0$ 时，原点满足方程，平面经过原点。
- $C=0$ 时，改变 $z$ 不影响方程，平面包含与 $z$ 轴平行的直线。若此时 $D=0$，整个 $z$ 轴都在平面内。
- $A=B=0$ 时，方程化为 $z=-D/C$。当 $D\ne0$ 时平面与 $xOy$ 面平行，当 $D=0$ 时两者重合。

其余坐标方向可用同样的方法判断。

**截距式**　平面与一条坐标轴有唯一交点时，交点在该轴上的坐标称为截距，可以为负。若 $A,B,C,D$ 都不为零，依次令另外两个坐标为零，得到三个截距

$$
a=-\frac DA,\qquad b=-\frac DB,\qquad c=-\frac DC.
$$

将一般式移项后同除以 $-D$，得到

$$
\boxed{\frac xa+\frac yb+\frac zc=1.}
$$

<div style="text-align:center"><img src="./space-figures/intercepts.svg" alt="平面与三条坐标轴相交，三角形表示该平面在第一卦限内的部分" width="400" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

图中三个截距都为正，三角形只是平面在第一卦限内连同边界的一部分。若平面过原点，或与某条坐标轴没有唯一交点，就不能使用上述截距式。

**三点式**　给定三个不共线的点 $P_1,P_2,P_3$，记 $\mathbf u=\overrightarrow{P_1P_2}$、$\mathbf v=\overrightarrow{P_1P_3}$。由于 $\mathbf u,\mathbf v$ 不共线，$\mathbf u\times\mathbf v$ 是非零法矢量。点 $P$ 在所求平面上，当且仅当

$$
(\mathbf u\times\mathbf v)\cdot\overrightarrow{P_1P}=0.
$$

写成混合积的行列式形式，就得到三点式方程。设 $P_i=(x_i,y_i,z_i)$，则

$$
\boxed{\begin{vmatrix}
x-x_1&y-y_1&z-z_1\\
x_2-x_1&y_2-y_1&z_2-z_1\\
x_3-x_1&y_3-y_1&z_3-z_1
\end{vmatrix}=0.}
$$

若三点共线，叉积为零，上式对所有点都成立，无法唯一确定平面。

**参数方程**　在平面上取定一点 $P_0$，再取平面内两个不共线的矢量 $\mathbf u,\mathbf v$。对平面上的任意一点 $P$，位移 $\overrightarrow{P_0P}$ 可以写成 $s\mathbf u+t\mathbf v$。由平面内矢量分解的唯一性，平面上每一点都恰好对应一对实数 $(s,t)$。记 $P_0,P$ 的位置矢量分别为 $\mathbf r_0,\mathbf r$，则

$$
\boxed{\mathbf r=\mathbf r_0+s\mathbf u+t\mathbf v.}
$$

其中 $s,t$ 可以独立取遍所有实数，称为参数。按坐标写成

$$
\begin{cases}
x=x_0+su_x+tv_x,\\
y=y_0+su_y+tv_y,\\
z=z_0+su_z+tv_z.
\end{cases}
$$

已知参数方程时，取 $\mathbf n=\mathbf u\times\mathbf v$ 即可改写为点法式。反过来，若一般式中 $C\ne0$，可取 $x=s,\ y=t$，再由方程求得 $z=-(As+Bt+D)/C$。

**两平面的位置关系**　用 $i=1,2$ 区分两个平面，设它们的方程为

$$
\Pi_i:\ A_ix+B_iy+C_iz+D_i=0.
$$

相应的法矢量为 $\mathbf n_i=(A_i,B_i,C_i)$。先比较法矢量的方向，再判断平面是否重合。

- 若 $\mathbf n_1\times\mathbf n_2\ne\mathbf 0$，两平面相交。交线同时垂直于两个法矢量，所以它的方向与 $\mathbf n_1\times\mathbf n_2$ 平行。
- 若 $\mathbf n_2=k\mathbf n_1$，其中 $k\ne0$，将第一个方程乘以 $k$，两个方程的各一次项就完全相同。此时若 $D_2=kD_1$，两平面重合，否则两平面平行且没有公共点。

**两平面的夹角**　用一个垂直于交线的平面截两个相交平面，得到两条相交直线。取它们所成的锐角或直角作为两平面的夹角 $\varphi$。平行或重合时约定 $\varphi=0$。

<div style="text-align:center"><img src="./space-figures/plane-angle.svg" alt="垂直于交线的截面内，两条截线分别垂直于各自平面的法矢量" width="410" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

两个法矢量都垂直于交线，可以移到这个截面内。把两条截线同时转过 $90^\circ$，就得到两个法矢量所在的直线，夹角保持不变。由于每个法矢量都可以反向，两个法矢量的夹角可能是 $\varphi$，也可能是 $\pi-\varphi$。取余弦的绝对值即可消除这种差别。

$$
\boxed{\cos\varphi=
\frac{|\mathbf n_1\cdot\mathbf n_2|}
{|\mathbf n_1||\mathbf n_2|}.}
$$

特别地，两平面垂直当且仅当 $\mathbf n_1\cdot\mathbf n_2=0$。

**点到平面的距离**　设平面 $\Pi$ 的方程为 $Ax+By+Cz+D=0$，法矢量为 $\mathbf n=(A,B,C)$。设 $Q(x_q,y_q,z_q)$ 为已知点，$H$ 为它在平面 $\Pi$ 上的垂足。在平面上任取一点 $P_0$，把 $\overrightarrow{P_0Q}$ 分解为平面内的 $\overrightarrow{P_0H}$ 和垂直于平面的 $\overrightarrow{HQ}$。取单位法矢量 $\mathbf n^{0}=\mathbf n/|\mathbf n|$。由于 $\overrightarrow{P_0H}$ 在平面内，它与 $\mathbf n^{0}$ 的数量积为零。因此 $\overrightarrow{P_0Q}$ 沿法线方向的标量投影完全来自 $\overrightarrow{HQ}$。记这个投影为 $\delta$，则

$$
\begin{aligned}
\delta&=\operatorname{prj}_{\mathbf n}\overrightarrow{P_0Q}\\
&=\overrightarrow{P_0Q}\cdot\mathbf n^{0}\\
&=\frac{\mathbf n\cdot\overrightarrow{P_0Q}}
{|\mathbf n|}.
\end{aligned}
$$

<div style="text-align:center"><img src="./space-figures/foot.svg" alt="Q 到平面的垂足为 H，向量 HQ 沿法线，点 Q 与对称点 Q′ 到 H 等距" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

由于 $\overrightarrow{HQ}$ 沿法线方向，$\overrightarrow{HQ}=\delta\mathbf n^{0}$。单位法矢量的模为 $1$，故 $HQ=|\delta|$。称 $\delta$ 为有向距离。$\delta>0$ 时，$Q$ 在法矢量指向的一侧。$\delta<0$ 时，$Q$ 在另一侧。$\delta=0$ 时，$Q$ 就在平面上。

将 $\mathbf n\cdot\overrightarrow{P_0Q}$ 按坐标展开，利用 $Ax_0+By_0+Cz_0=-D$ 得

$$
\begin{aligned}
\mathbf n\cdot\overrightarrow{P_0Q}
&=Ax_q+By_q+Cz_q\\
&\quad-(Ax_0+By_0+Cz_0)\\
&=Ax_q+By_q+Cz_q+D.
\end{aligned}
$$

对有向距离取绝对值，得到

$$
\boxed{d(Q,\Pi)=
\frac{|Ax_q+By_q+Cz_q+D|}
{\sqrt{A^2+B^2+C^2}}.}
$$

对平面上任意一点 $R$，有 $QR^2=QH^2+HR^2$，所以 $QH$ 确实是点 $Q$ 到平面上各点距离的最小值。

**垂足与对称点**　记 $Q,H$ 及 $Q$ 关于平面的对称点 $Q'$ 的位置矢量分别为 $\mathbf q,\mathbf h,\mathbf q'$。由于 $\overrightarrow{HQ}=\delta\mathbf n^{0}$，从 $Q$ 减去这一位移到达垂足，再减去一次到达对称点。因此

$$
\boxed{\begin{aligned}
\mathbf h&=\mathbf q-\delta\mathbf n^{0},\\
\mathbf q'&=\mathbf q-2\delta\mathbf n^{0}.
\end{aligned}}
$$

这里必须保留 $\delta$ 的符号。若 $Q$ 位于法矢量指向的反侧，$\delta<0$，从 $Q$ 到垂足就应沿法矢量的正向移动。

**平行平面间的距离**　先将两个方程的一次项系数化为完全相同的形式，包括符号在内。设化简后为

$$
\begin{aligned}
\Pi_1:\ &Ax+By+Cz+D_1=0,\\
\Pi_2:\ &Ax+By+Cz+D_2=0.
\end{aligned}
$$

在 $\Pi_1$ 上任取一点 $Q$，它满足 $Ax_q+By_q+Cz_q=-D_1$。代入点到 $\Pi_2$ 的距离公式，结果与 $Q$ 的选取无关，故

$$
\boxed{d(\Pi_1,\Pi_2)=
\frac{|D_2-D_1|}{\sqrt{A^2+B^2+C^2}}.}
$$

**平面束**　经过同一条直线的所有平面构成一个平面束，这条直线称为平面束的轴。设两相交平面的方程为 $F_1=0$ 和 $F_2=0$，其中 $F_i=A_ix+B_iy+C_iz+D_i$。经过它们交线的全部平面可写成

$$
\boxed{\lambda F_1+\mu F_2=0,}
$$

其中实数 $\lambda,\mu$ 不同时为零。交线上各点同时满足 $F_1=F_2=0$，因而都满足这个方程。又因为两个法矢量不共线，$\lambda\mathbf n_1+\mu\mathbf n_2$ 不会为零，所以这个方程确实表示一个平面。

反过来，任何经过交线的平面，其法矢量都垂直于交线。把这些法矢量移到同一起点后，它们都在垂直于交线的同一个平面内。由平面内的矢量分解，所求法矢量必能写成 $\lambda\mathbf n_1+\mu\mathbf n_2$。再取交线上一点，法矢量和这一点就唯一确定了所求平面。

若 $\lambda\ne0$，将平面束方程两边同除以 $\lambda$ 并记 $t=\mu/\lambda$，便得到常用形式 $F_1+tF_2=0$。此时 $F_1$ 的系数固定为 $1$，所以无论 $t$ 取什么实数，都得不到 $F_2=0$。要表示整个平面束，还须补上这个平面。

## 空间直线

**方向矢量与矢量式**　平面可以用一点和一个垂直于它的方向确定。要确定一条直线，则可给出直线上的一点 $P_0$ 和沿直线的一个非零矢量 $\mathbf v$，称 $\mathbf v$ 为这条直线的方向矢量。换用 $\mathbf v$ 的任意非零倍数，得到的仍是同一条直线。

点 $P$ 在这条直线上，当且仅当 $\overrightarrow{P_0P}=t\mathbf v$，其中 $t$ 为实数。记 $P_0,P$ 的位置矢量分别为 $\mathbf r_0,\mathbf r$，由 $\overrightarrow{P_0P}=\mathbf r-\mathbf r_0$ 得直线的**矢量式方程**

$$
\boxed{\mathbf r=\mathbf r_0+t\mathbf v,\quad t\in\mathbb R.}
$$

$t=0$ 对应 $P_0$，$t>0$ 与 $t<0$ 分别对应从 $P_0$ 沿 $\mathbf v$ 及其反向伸出的两条射线。由于 $P_0P=|t|\,|\mathbf v|$，只有在方向矢量为单位矢量时，$|t|$ 才直接等于移动的距离。

**参数式与对称式**　设 $P_0(x_0,y_0,z_0)$，$\mathbf v=(l,m,n)$。把矢量式按三个坐标分量写开，得到直线的参数方程

$$
\boxed{\begin{cases}
x=x_0+lt,\\
y=y_0+mt,\\
z=z_0+nt.
\end{cases}}
$$

当 $l,m,n$ 都不为零时，分别从三式解出同一个参数 $t$，得到**对称式方程**，也称点向式方程

$$
\boxed{\frac{x-x_0}{l}=\frac{y-y_0}{m}=\frac{z-z_0}{n}.}
$$

若某个方向分量为零，对应坐标沿直线保持不变。例如 $l=0$ 且 $mn\ne0$ 时，应写成

$$
x=x_0,\qquad \frac{y-y_0}{m}=\frac{z-z_0}{n}.
$$

若 $l=m=0$，则 $n\ne0$，此时 $x=x_0,\ y=y_0$ 就是直线的方程，$z$ 可以取任意实数。

**两点式**　已知两个不同的点 $P_1,P_2$，取 $\mathbf v=\overrightarrow{P_1P_2}$。记两点的位置矢量为 $\mathbf r_1,\mathbf r_2$，代入矢量式后整理得

$$
\boxed{\mathbf r=(1-t)\mathbf r_1+t\mathbf r_2.}
$$

当三个坐标差都不为零时，写成对称式即

$$
\frac{x-x_1}{x_2-x_1}
=\frac{y-y_1}{y_2-y_1}
=\frac{z-z_1}{z_2-z_1}.
$$

其中 $t=0,1$ 分别对应 $P_1,P_2$。若只取 $0\leqslant t\leqslant1$，得到的恰好是线段 $P_1P_2$。取 $t=m/(m+n)$，逐个坐标展开，就得到前面的内分点公式。

**一般式**　两个相交平面的公共点组成一条直线，因此空间直线也可写成两个一次方程组成的方程组

$$
\boxed{\begin{cases}
A_1x+B_1y+C_1z+D_1=0,\\
A_2x+B_2y+C_2z+D_2=0.
\end{cases}}
$$

这里要求两个平面的法矢量 $\mathbf n_1,\mathbf n_2$ 不共线。由于交线同时垂直于两个法矢量，可取 $\mathbf v=\mathbf n_1\times\mathbf n_2$。再从方程组中求出一个公共点，就能写出参数式。反过来，从参数式中选一个方向分量非零的坐标解出 $t$，代入另外两式消去 $t$，就得到一般式。

**方程的转换**　以 $x+y+z=3$ 和 $x-y=1$ 的交线为例。两个法矢量分别为 $(1,1,1)$ 与 $(1,-1,0)$，叉积为 $(1,1,-2)$。令 $z=0$，联立解得 $x=2,y=1$，故

$$
\begin{cases}
x=2+t,\\
y=1+t,\\
z=-2t
\end{cases}
$$

由三式分别解出 $t=x-2$、$t=y-1$ 和 $t=-z/2$，消去 $t$ 得

$$
x-2=y-1=\frac{z}{-2}.
$$

这里能取 $z=0$，是因为方向矢量的第三个分量非零，直线上的 $z$ 可以取遍所有实数。若第三个分量为零，宜改选一个随参数变化的坐标。

**两直线的位置关系**　设直线 $L_1,L_2$ 分别经过点 $A,B$，方向矢量分别为 $\mathbf u,\mathbf v$。记 $\mathbf w=\overrightarrow{AB}$。先看两个方向是否平行，再看连接两条直线的矢量 $\mathbf w$。

- 若 $\mathbf u\times\mathbf v=\mathbf 0$，两直线方向平行。此时若 $\mathbf w\times\mathbf u=\mathbf 0$，则 $B$ 也在 $L_1$ 上，两直线重合。否则两直线平行且不重合。
- 若 $\mathbf u\times\mathbf v\ne\mathbf 0$，把两个方向矢量平移到同一起点，它们就确定了一个平面。当 $[\mathbf u,\mathbf v,\mathbf w]=0$ 时，两直线共面且不平行，因而相交。混合积不为零时，没有一个平面能同时包含这两条直线，称它们为**异面直线**。

相交的条件也可以直接从交点看出。若 $X$ 是公共点，设 $\overrightarrow{AX}=s\mathbf u$、$\overrightarrow{BX}=t\mathbf v$，则

$$
\mathbf w=\overrightarrow{AX}-\overrightarrow{BX}
=s\mathbf u-t\mathbf v.
$$

反过来，若能找到满足此式的 $s,t$，从 $A$ 和 $B$ 分别沿这两个位移走，终点恰好重合。两个方向不平行时，这正是 $\mathbf w$ 能在它们确定的平面内分解的条件。

**两直线的夹角**　过同一点分别作与两条直线平行的直线，取所成的锐角或直角为两直线的夹角 $\theta$。方向平行时取 $\theta=0$。方向矢量可以反向，故

$$
\boxed{\cos\theta=\frac{|\mathbf u\cdot\mathbf v|}
{|\mathbf u||\mathbf v|}.}
$$

当 $\mathbf u\cdot\mathbf v=0$ 时，两直线的方向互相垂直。在空间中，这一条件不能保证两直线相交。

**点到直线的距离**　设 $L$ 经过 $A$，方向矢量为 $\mathbf v$。从点 $Q$ 向 $L$ 作垂线，垂足为 $H$。对 $L$ 上任一点 $R$，有 $QR^2=QH^2+HR^2$，所以 $QH$ 是最短距离。

<div style="text-align:center"><img src="./space-figures/point-line.svg" alt="以方向矢量为底、AQ 为邻边作平行四边形，垂线段 QH 是高" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

以 $\mathbf v$ 和 $\overrightarrow{AQ}$ 为邻边的平行四边形，底长为 $|\mathbf v|$，高为 $QH$。将叉积的模除以底长，得到

$$
\boxed{d(Q,L)=\frac{|\mathbf v\times\overrightarrow{AQ}|}{|\mathbf v|}.}
$$

若还要求垂足，只需将 $\overrightarrow{AQ}$ 正投影到 $\mathbf v$ 的方向上，即

$$
\overrightarrow{AH}=\operatorname{proj}_{\mathbf v}\overrightarrow{AQ}=
\frac{\overrightarrow{AQ}\cdot\mathbf v}{|\mathbf v|^2}\mathbf v.
$$

**平行直线间的距离**　若 $L_1,L_2$ 平行，从 $L_2$ 上任取一点 $B$，求它到 $L_1$ 的距离即可。沿 $L_2$ 移动 $B$ 时，$\mathbf w$ 只增加 $\mathbf u$ 的一个倍数，与 $\mathbf u$ 的叉积不变。因此

$$
\boxed{d(L_1,L_2)=
\frac{|\mathbf u\times\mathbf w|}{|\mathbf u|}.}
$$

**异面直线的公垂线**　与给定的两条直线分别垂直相交的直线称为它们的公垂线。对异面直线 $L_1,L_2$，公垂线的方向可取 $\mathbf n=\mathbf u\times\mathbf v$。要确定这条直线，还需要找到它与两条原直线的交点。

<div style="text-align:center"><img src="./space-figures/skew.svg" alt="异面直线分别位于两个平行平面内，公垂线交两直线于 M 和 N，斜线段 AB 连接两条直线上的另外两点" width="460" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

设 $M$ 在 $L_1$ 上，$N$ 在 $L_2$ 上，令 $\overrightarrow{AM}=s\mathbf u$、$\overrightarrow{BN}=t\mathbf v$。沿 $M\to A\to B\to N$ 相加，得到

$$
\overrightarrow{MN}=\mathbf w+t\mathbf v-s\mathbf u.
$$

要使 $MN$ 同时垂直于两条直线，令 $\overrightarrow{MN}$ 分别与 $\mathbf u,\mathbf v$ 作数量积并令结果为零，整理得

$$
\boxed{\begin{aligned}
s|\mathbf u|^2-t(\mathbf u\cdot\mathbf v)
&=\mathbf w\cdot\mathbf u,\\
s(\mathbf u\cdot\mathbf v)-t|\mathbf v|^2
&=\mathbf w\cdot\mathbf v.
\end{aligned}}
$$

这个二元一次方程组有唯一解。事实上，将第一式乘以 $|\mathbf v|^2$，减去第二式乘以 $\mathbf u\cdot\mathbf v$，就能消去 $t$。此时 $s$ 的系数由拉格朗日恒等式化为

$$
|\mathbf u|^2|\mathbf v|^2-(\mathbf u\cdot\mathbf v)^2
=|\mathbf u\times\mathbf v|^2>0.
$$

所以 $s$ 唯一确定，代回第二式即可求出 $t$。由此得到两个垂足 $M,N$，再用两点式就能写出公垂线方程。

**异面直线间的距离**　为什么公垂线段就是连接两条直线的最短线段？对任意 $A\in L_1,B\in L_2$，有

$$
\overrightarrow{AB}=\overrightarrow{MN}
+\bigl(\overrightarrow{AM}+\overrightarrow{NB}\bigr).
$$

因为 $\overrightarrow{AM}$ 和 $\overrightarrow{NB}$ 分别沿两条原直线，二者与公垂线段 $\overrightarrow{MN}$ 的数量积均为零。由数量积的分配律，它们的和也与 $\overrightarrow{MN}$ 正交。由勾股定理， $AB^2$ 等于 $MN^2$ 加上括号内矢量的模的平方，必有 $AB\geqslant MN$。取 $A=M,B=N$ 就达到最小值。

若只求距离，取 $\mathbf w=\overrightarrow{AB}$，公垂线的方向矢量为 $\mathbf n=\mathbf u\times\mathbf v$。把 $\overrightarrow{AB}$ 投影到这个方向，$\overrightarrow{AM}$ 和 $\overrightarrow{NB}$ 的投影都为零，只剩下 $\overrightarrow{MN}$ 的投影。取其绝对值，得到

$$
\boxed{\begin{aligned}
d(L_1,L_2)&=\frac{|\mathbf w\cdot\mathbf n|}{|\mathbf n|}\\
&=\frac{|[\mathbf u,\mathbf v,\mathbf w]|}
{|\mathbf u\times\mathbf v|}.
\end{aligned}}
$$

这也就是用平行六面体的体积除以底面积求高。若两个方向平行，底面积为零，须改用平行直线间的距离公式。

## 直线与平面的位置关系

**位置判定与交点**　设直线 $L$ 经过 $P_0(x_0,y_0,z_0)$，方向矢量为 $\mathbf v=(l,m,n)$。平面 $\Pi$ 的方程为 $Ax+By+Cz+D=0$，法矢量为 $\mathbf n=(A,B,C)$。

要判断直线与平面有没有公共点，可以把直线上动点的坐标 $x=x_0+lt,\ y=y_0+mt,\ z=z_0+nt$ 代入平面方程。按参数 $t$ 整理，得到

$$
\begin{aligned}
&(Ax_0+By_0+Cz_0+D)\\
&\qquad+t(Al+Bm+Cn)=0.
\end{aligned}
$$

记 $F_0=Ax_0+By_0+Cz_0+D$。常数项 $F_0$ 是否为零说明起点是否在平面上，$t$ 的系数 $\mathbf n\cdot\mathbf v$ 则反映沿直线移动时，点在法线方向上有没有位移。

- **相交于一点**　若 $\mathbf n\cdot\mathbf v\ne0$，方程有唯一解
  $$
  \boxed{t_*=-\frac{F_0}{\mathbf n\cdot\mathbf v}.}
  $$
  把 $t_*$ 代回直线的参数方程，即得交点坐标。特别地，若 $\mathbf v$ 与 $\mathbf n$ 平行，即 $\mathbf v\times\mathbf n=\mathbf 0$，直线就垂直于平面。
- **平行且无公共点**　若 $\mathbf n\cdot\mathbf v=0$ 且 $F_0\ne0$，无论怎样改变 $t$，平面方程都不成立。
- **直线在平面内**　若 $\mathbf n\cdot\mathbf v=0$ 且 $F_0=0$，每个 $t$ 都满足方程，整条直线都在平面内。

因此，单凭 $\mathbf n\cdot\mathbf v=0$ 还不能区分后两种情形，必须再检查直线上一点的位置。

**直线与平面的夹角**　设直线 $L$ 与平面 $\Pi$ 相交于一点 $P$，且 $L$ 不垂直于 $\Pi$，这种位置关系称为斜交。在 $L$ 上取点 $Q$，使 $\overrightarrow{PQ}=\mathbf v$，从 $Q$ 向平面作垂线，垂足为 $H$。点 $P$ 本来就在平面上，投影仍是 $P$，所以线段 $PQ$ 的正投影为 $PH$。直线 $L$ 与其投影所成的锐角 $\angle QPH$ 称为直线与平面的夹角，记为 $\varphi$。

<div style="text-align:center"><img src="./space-figures/line-angle.svg" alt="斜线 PQ 与平面内投影 PH 的夹角为 φ，法线方向的高度为 QH" width="450" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

在直角三角形 $PQH$ 中，$\sin\varphi=QH/PQ$。由 $\overrightarrow{PQ}=\mathbf v$ 知 $PQ=|\mathbf v|$，而 $QH$ 等于 $\mathbf v$ 在法矢量方向上的标量投影的绝对值。因此

$$
\boxed{\sin\varphi=
\frac{|\mathbf v\cdot\mathbf n|}
{|\mathbf v||\mathbf n|}.}
$$

这里取 $0\leqslant\varphi\leqslant\pi/2$。直线与平面平行或在平面内时，规定 $\varphi=0$。直线垂直于平面时，规定 $\varphi=\pi/2$。这两种情况下公式仍成立。

两平面的夹角用两个法矢量求余弦，线面角却用方向矢量和法矢量求正弦。原因在于法线垂直于平面，直线与法线所成的较小角是线面角的余角。

**直线到平面的距离**　直线和平面有公共点时，距离为零。若直线与平面平行，直线上任一点代入平面方程左边的值都等于 $F_0$，所以各点到平面的距离相同。取 $P_0$ 代入点到平面的距离公式，得到

$$
\boxed{d(L,\Pi)=\frac{|F_0|}{|\mathbf n|}
\quad(L\parallel\Pi).}
$$

**直线在平面上的正投影**　把直线上每一点向平面作正投影，所有垂足组成的集合就是这条直线的正投影。求这个集合时，可以分别处理直线上的一个点和直线的方向。

先求 $P_0$ 的垂足 $H_0$。沿用「平面」中有向距离的记号，$P_0$ 到平面的有向距离为 $\delta_0=F_0/|\mathbf n|$。设 $P_0,H_0$ 的位置矢量分别为 $\mathbf r_0,\mathbf h_0$，把 $\mathbf n^{0}=\mathbf n/|\mathbf n|$ 代入垂足公式，得

$$
\mathbf h_0=\mathbf r_0-
\frac{F_0}{|\mathbf n|^2}\mathbf n.
$$

下图中取 $\overrightarrow{P_0P_1}=\mathbf v$，将 $P_1$ 的垂足记为 $H_1$。从方向矢量 $\mathbf v$ 中减去沿法线方向的分量，留下平面内的分量 $\overrightarrow{H_0H_1}$

$$
\boxed{\mathbf v_{\parallel}=\mathbf v-\operatorname{proj}_{\mathbf n}\mathbf v=\mathbf v-
\frac{\mathbf v\cdot\mathbf n}{|\mathbf n|^2}\mathbf n.}
$$

<div style="text-align:center"><img src="./space-figures/line-projection.svg" alt="直线上两点沿法线投影到平面，垂足间的位移等于原位移减去法线分量" width="460" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

为验证这两步，取直线上任一点 $\mathbf r(t)=\mathbf r_0+t\mathbf v$。它代入平面方程左边的值为 $F_0+t(\mathbf n\cdot\mathbf v)$。由垂足公式，投影点的位置矢量为

$$
\begin{aligned}
\mathbf h(t)
&=\mathbf r_0+t\mathbf v\\
&\quad-\frac{F_0+t(\mathbf n\cdot\mathbf v)}
{|\mathbf n|^2}\mathbf n\\
&=\mathbf h_0+t\mathbf v_{\parallel}.
\end{aligned}
$$

若 $\mathbf v_{\parallel}\ne\mathbf 0$，这就是一条经过 $H_0$、方向矢量为 $\mathbf v_{\parallel}$ 的直线。若原直线垂直于平面，$\mathbf v_{\parallel}=\mathbf 0$，所有垂足都重合于 $H_0$，投影只有一个点。

**位置关系的综合判定**　两条直线、两个平面、一条直线与一个平面，都可以先比较方向，再根据需要检查已知点。以直线

$$
x=1+t,\quad y=2-t,\quad z=1+2t
$$

和三个平面为例。直线的方向矢量为 $(1,-1,2)$，取 $t=0$ 得到直线上一点 $(1,2,1)$。

- 对平面 $x+y=3$，直线上的点始终满足 $x+y=3$，所以直线在平面内。
- 对平面 $x+y=5$，法矢量仍是 $(1,1,0)$，但直线上没有一点满足方程，所以直线与平面平行，距离为 $|3-5|/\sqrt2=\sqrt2$。
- 对平面 $x-y+2z=7$，法矢量恰好是 $(1,-1,2)$，所以直线垂直于平面。代入得 $1+6t=7$，故 $t=1$，交点为 $(2,1,3)$。

前两个平面的法矢量相同，直线与它们的位置关系却不同。第三个平面的法矢量沿直线方向，交点同时就是直线上各点在该平面上的正投影。

## 曲面及其方程

**曲面与方程**　把直线的参数方程代入平面方程，可以找出两者的公共点。这个方法也适用于曲面，关键是先把曲面上的点所满足的几何条件写成方程。

在平面上，与定点距离为 $R>0$ 的点组成一个圆。在空间中，同样的条件允许点向更多方向移动，得到的是一个球面。

设 $P(x,y,z)$ 是空间中的动点。如果曲面 $S$ 上每一点的坐标都满足方程 $F(x,y,z)=0$，而坐标满足这个方程的每一点又都在 $S$ 上，就称这个方程为曲面 $S$ 的方程。也就是说，

$$
\boxed{P\in S\iff F(x,y,z)=0.}
$$

求曲面方程时，两边的条件都要检查。例如 $z=\sqrt{x^2+y^2}$ 两边平方后得到 $z^2=x^2+y^2$，若漏掉 $z\geqslant0$，就会多出下半部分。也不能仅凭一个方程中出现了三个变量就断定它表示曲面，例如 $x^2+y^2+z^2=0$ 在实数范围内只表示原点。

**球面**　设球心为 $C(a,b,c)$，半径为 $R>0$。球面上任一点 $P$ 都满足 $CP=R$。代入两点间的距离公式并平方，得到

$$
\boxed{\begin{aligned}
&(x-a)^2+(y-b)^2\\
&\qquad +(z-c)^2=R^2.
\end{aligned}}
$$

反过来，满足方程的点到 $C$ 的距离都是 $R$，所以这个方程恰好表示整个球面。把等号换成 $\leqslant$，得到的则是包括内部和边界在内的闭球。

若给出的方程是 $x^2+y^2+z^2+Dx+Ey+Fz+G=0$，可逐项配方。例如 $x^2+Dx=(x+D/2)^2-D^2/4$。对另外两项作同样处理，得

$$
\begin{aligned}
&\left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2\\
&\quad+\left(z+\frac F2\right)^2\\
&=\frac{D^2+E^2+F^2}{4}-G.
\end{aligned}
$$

右边为正时，它就是半径的平方，球心为 $(-D/2,-E/2,-F/2)$。右边为零时只得到球心这一个点，为负时没有实数解。

**隐式、显式与参数表示**　以球心在原点、半径为 $R$ 的球面为例，同一个曲面可以用不同方式描述。

把三个坐标之间的关系写成 $F(x,y,z)=0$，称为**隐式方程**。例如

$$
x^2+y^2+z^2-R^2=0.
$$

如果用两个坐标唯一确定第三个坐标，例如写成 $z=f(x,y)$，就得到**显式方程**。对给定的 $(x,y)$，当 $x^2+y^2<R^2$ 时，球面上有两个点分别位于 $xOy$ 面的上方和下方。将原方程对 $z$ 求解，得到上、下两支。

$$
\begin{aligned}
z&=\sqrt{R^2-x^2-y^2},\\
z&=-\sqrt{R^2-x^2-y^2}.
\end{aligned}
$$

两式都要求 $x^2+y^2\leqslant R^2$。第一式表示上半球面，第二式表示下半球面，两者在赤道圆上重合。

<div style="text-align:center"><img src="./space-figures/sphere-branches.svg" alt="同一条竖直线分别在上、下半球面交于两点，两点在赤道平面上的投影相同" width="430" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

也可以引入两个参数 $u,v$，用它们同时表示点的三个坐标，称为**参数方程**。对这个球面，取 $v$ 为从赤道平面向上量的纬度角，向下取负值。点 $P$ 的高度为 $R\sin v$，它到 $z$ 轴的距离为 $R\cos v$。再用 $u$ 表示从 $x$ 轴正向绕 $z$ 轴转到水平投影方向的角度，从 $z$ 轴正向看，逆时针为正。于是

$$
\boxed{\begin{cases}
x=R\cos v\cos u,\\
y=R\cos v\sin u,\\
z=R\sin v.
\end{cases}}
$$

取 $0\leqslant u<2\pi$，$-\pi/2\leqslant v\leqslant\pi/2$。当 $-\pi/2<v<\pi/2$ 时，固定 $v$ 改变 $u$，得到一条纬线。让 $v$ 从 $-\pi/2$ 增至 $\pi/2$，这些纬线连同两极就覆盖整个球面。在两极，$R\cos v=0$，任意 $u$ 都给出同一个极点。可见参数与曲面上的点不一定一一对应。

**柱面**　一条直线沿着一条给定曲线移动，并始终平行于某个固定方向，它扫过的曲面称为柱面。这条动直线称为**母线**，引导它移动的曲线称为**准线**。先考虑准线在 $xOy$ 面内、母线平行于 $z$ 轴的情形。

设准线方程为 $f(x,y)=0,\ z=0$。在准线上取一点 $(x_0,y_0,0)$。经过该点的母线平行于 $z$ 轴，所以母线上的点都可以写成 $(x_0,y_0,t)$，其中 $t$ 可取任意实数。因此，柱面只要求前两个坐标满足准线的关系，

$$
\boxed{f(x,y)=0,\qquad z\in\mathbb R.}
$$

反过来，若 $f(x,y)=0$，则 $(x,y,0)$ 在准线上，点 $(x,y,z)$ 一定在过它的母线上。这也解释了同一个方程 $x^2+y^2=R^2$ 在平面内表示圆，在三维空间中却表示圆柱面。

<div style="text-align:center"><img src="./space-figures/cylinder.svg" alt="圆形准线上的每一点都引出一条平行于 z 轴的母线，母线向上下无限延伸" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

图中只画出圆柱面的一段。方程没有限制 $z$ 的范围，也没有包含上下两个底盘。类似地，在空间中 $y=x^2$ 表示母线平行于 $z$ 轴的抛物柱面，$y^2+z^2=R^2$ 表示母线平行于 $x$ 轴的圆柱面。

**旋转曲面**　一条平面曲线绕同一平面内的一条固定直线旋转一周，所扫过的曲面称为旋转曲面。原来的曲线称为母线，固定直线称为旋转轴。旋转时，母线上每一点沿轴的坐标和到轴的距离都保持不变。

以绕 $z$ 轴旋转为例。设母线在 $xOz$ 面内，取其上一点 $M(u,0,z)$。它到 $z$ 轴的距离为 $|u|$，旋转后得到的点 $P(x,y,z)$ 满足

$$
\boxed{x^2+y^2=u^2.}
$$

若母线在 $x\geqslant0$ 的半平面内，就可以用 $\sqrt{x^2+y^2}$ 代替母线方程中的横坐标 $u$。若母线全部位于 $x\leqslant0$ 的半平面内，就取 $u=-\sqrt{x^2+y^2}$。若母线跨过旋转轴，则把两侧分别旋转，保留各自的取值范围，再将得到的点集合并。

<div style="text-align:center"><img src="./space-figures/revolution.svg" alt="抛物线的一半绕 z 轴旋转，母线上一点在固定高度扫过一个圆" width="440" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

例如，将半条抛物线 $z=u^2,\ u\geqslant0$ 绕 $z$ 轴旋转。由 $u^2=x^2+y^2$ 消去 $u$，得到

$$
\boxed{z=x^2+y^2.}
$$

原点在旋转轴上，旋转时保持不动。其余各点扫出的圆随高度增大而变大，形成开口向上的旋转抛物面。若改绕 $x$ 轴或 $y$ 轴旋转，到轴距离的平方分别为 $y^2+z^2$ 和 $z^2+x^2$。

**锥面**　取一个定点 $V$ 和一条不经过它的准线。连接 $V$ 与准线上各点的直线扫出的曲面称为锥面，$V$ 称为顶点，这些直线称为母线。柱面的母线彼此平行，锥面的母线则通过同一个顶点。

取原点为顶点，在平面 $z=h$ 上取圆 $x^2+y^2=R^2$ 为准线，其中 $h,R>0$。设 $M(u,v,h)$ 是圆上的一点，过原点和 $M$ 的直线上任一点为

$$
(x,y,z)=(tu,tv,th),\quad t\in\mathbb R.
$$

由 $u^2+v^2=R^2$ 和 $t=z/h$ 消去参数，得到

$$
\boxed{x^2+y^2=\frac{R^2}{h^2}z^2.}
$$

<div style="text-align:center"><img src="./space-figures/cone.svg" alt="过圆形准线和顶点的母线向两侧延伸，形成上下两部分圆锥面" width="400" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

当 $z\ne0$ 时，把满足方程的点沿过原点的直线放缩到高度 $h$，得到 $(hx/z,hy/z,h)$，它恰好在准线上。$z=0$ 时，方程只给出顶点。这样就验证了方程没有引入额外的点。

由于母线取整条直线，$t>0$ 和 $t<0$ 分别给出上、下两部分。若只要从顶点到准线之间的侧面，还要加上 $0\leqslant z\leqslant h$。这个圆锥面也可以由直线 $x=(R/h)z,\ y=0$ 绕 $z$ 轴旋转一周得到。

**截痕法**　用平面去截曲面，所得的公共部分称为截痕。把截平面的条件代入曲面方程，就能求出截痕。观察一组平行截平面上的截痕如何变化，可以由平面图形推断曲面的空间形状。

仍取 $z=x^2+y^2$。用水平面 $z=k$ 去截，得到 $x^2+y^2=k$。当 $k<0$ 时没有交点，$k=0$ 时只有原点，$k>0$ 时得到半径为 $\sqrt{k}$ 的圆。再用竖直平面 $y=0$ 去截，得到抛物线 $z=x^2$。

<div style="text-align:center"><img src="./space-figures/traces.svg" alt="旋转抛物面在高度一和四的水平截痕分别为半径一和二的圆，在 y 等于零的竖直截面上是抛物线" width="540" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

左图把不同高度的圆投影到同一个 $xOy$ 面上比较。右图中水平虚线与抛物线的交点，正好给出了相应圆沿 $x$ 轴方向的直径的两个端点。高度从 $1$ 增至 $4$，圆的半径从 $1$ 增至 $2$。

**对称性的判断**　对整个曲面作镜像或旋转，若变换后的曲面与原曲面完全重合，就称曲面具有相应的对称性。例如将 $x$ 换成 $-x$，相当于关于 $yOz$ 面作镜像。若方程的解集不变，曲面就关于 $yOz$ 面对称。类似地，同时改变 $x,y$ 的符号对应绕 $z$ 轴旋转半周，三个坐标同时变号则对应关于原点对称。

对 $z=x^2+y^2$，绕 $z$ 轴任意旋转都保持 $x^2+y^2$ 和 $z$ 不变，因此它具有绕 $z$ 轴的旋转对称性。只检验 $x,y$ 分别变号还不足以得到这个结论。例如 $z=x^2+2y^2$ 也关于两个竖直坐标面对称，但它在 $z=1$ 处的截痕是椭圆，绕 $z$ 轴转过 $90^\circ$ 后就不能与原来的曲面重合。

## 常见的二次曲面

**二次曲面的一般方程**　前面讨论的球面、圆柱面、圆锥面和旋转抛物面虽然形状不同，方程却都能整理成二次多项式等于零的形式。若一个曲面可以用关于 $x,y,z$ 的二次多项式方程表示，就称为二次曲面。将各项按次数排列，方程的一般形式为

$$
\begin{aligned}
&Ax^2+By^2+Cz^2\\
&\quad+Dxy+Eyz+Fzx\\
&\quad+Gx+Hy+Kz+J=0.
\end{aligned}
$$

其中各系数为实数，前六个系数不全为零。$xy,yz,zx$ 称为交叉项。这里的次数是指一项中各变量指数的和，例如 $xy$ 是二次项，$z$ 是一次项。方程中可以含有一次项，也可以缺少某个变量。

先讨论坐标轴已经沿曲面主要方向选取的情形。以下各式中 $a,b,c>0$，$k$ 表示截平面的位置。本节把圆也看成两个半轴相等的椭圆。图中左侧画出曲面的空间形状，右侧画出指定平面上的截痕。无限延伸的曲面只截取一部分，图中的边缘不代表曲面在这里终止。

**椭球面**　标准方程为

$$
\boxed{\frac{x^2}{a^2}+\frac{y^2}{b^2}
+\frac{z^2}{c^2}=1.}
$$

三个坐标分别变号都不改变方程，所以椭球面关于三个坐标面对称，中心为原点。令其中两个坐标为零，得到它与三条坐标轴的交点，分别为 $(\pm a,0,0)$、$(0,\pm b,0)$ 和 $(0,0,\pm c)$，因而 $a,b,c$ 是三个半轴长。

令 $z=k$，得到

$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1-\frac{k^2}{c^2}.
$$

当 $|k|<c$ 时，右边为正，两边同除以它就得到椭圆的标准方程。例如 $x^2$ 项变为 $x^2/[a^2(1-k^2/c^2)]$，分母是沿 $x$ 轴方向的半轴长的平方。对 $y^2$ 项作同样的处理，得到两个半轴长分别为 $a\sqrt{1-k^2/c^2}$ 和 $b\sqrt{1-k^2/c^2}$。从 $z=0$ 向上、下移动截平面，椭圆逐渐缩小，在 $z=\pm c$ 处各缩成一个点。再向外移动就没有交点。

<div style="text-align:center"><img src="./space-figures/quad-ellipsoid.svg" alt="椭球面和不同高度的水平截痕，靠近两端的椭圆较小" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

令 $x=0$ 或 $y=0$ 也都得到椭圆。三个方向上的坐标分别满足 $|x|\leqslant a$、$|y|\leqslant b$、$|z|\leqslant c$，所以椭球面是有界的闭合曲面。当 $a=b$ 时，它可以由椭圆绕 $z$ 轴旋转得到；当 $a=b=c$ 时，它就是球面。

**单叶双曲面**　将椭球面方程中 $z^2$ 项的符号改为负号，得到

$$
\boxed{\frac{x^2}{a^2}+\frac{y^2}{b^2}
-\frac{z^2}{c^2}=1.}
$$

曲面仍关于三个坐标面对称。令 $z=k$，得到

$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1+\frac{k^2}{c^2}.
$$

右边始终为正，所以每个高度都有一条椭圆。$z=0$ 时截痕最小，称为腰椭圆。随着 $|k|$ 增大，椭圆逐渐扩大。上、下两部分通过腰椭圆连成一片，因而称为单叶。

<div style="text-align:center"><img src="./space-figures/quad-one.svg" alt="单叶双曲面在中间收窄，水平截痕从腰椭圆向两端扩大" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

在 $xOz$ 面上令 $y=0$，得到 $x^2/a^2-z^2/c^2=1$，是沿 $x$ 轴方向开口的双曲线。在 $yOz$ 面上的截痕则沿 $y$ 轴方向开口。令 $x=y=0$ 无实数解，所以曲面不与 $z$ 轴相交。

**双叶双曲面**　标准方程为

$$
\boxed{\frac{z^2}{c^2}-\frac{x^2}{a^2}
-\frac{y^2}{b^2}=1.}
$$

曲面关于三个坐标面对称。令 $z=k$，得到

$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=\frac{k^2}{c^2}-1.
$$

当 $|k|<c$ 时，右边为负，截平面与曲面没有交点。当 $|k|=c$ 时，分别得到两个顶点 $(0,0,\pm c)$。只有 $|k|>c$ 时才出现椭圆。于是曲面分成 $z\geqslant c$ 和 $z\leqslant-c$ 两片，中间隔着一段没有曲面点的区域。

<div style="text-align:center"><img src="./space-figures/quad-two.svg" alt="双叶双曲面的上下两叶分离，竖直截痕为沿 z 轴开口的双曲线" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

令 $y=0$ 或 $x=0$，都得到沿 $z$ 轴方向开口的双曲线。对已经消去交叉项和一次项的双曲面方程，先把三个平方项放在左边，再将两边同除以右边的非零常数，使右边等于 $1$。此时三个平方项中有两个正项、一个负项时为单叶，只有一个正项时为双叶。

**椭圆锥面**　标准方程为

$$
\boxed{\frac{x^2}{a^2}+\frac{y^2}{b^2}
=\frac{z^2}{c^2}.}
$$

曲面关于三个坐标面对称。在 $z=k$ 上，右边为 $k^2/c^2$。当 $k\ne0$ 时，截痕是半轴长为 $a|k|/c$、$b|k|/c$ 的椭圆。$k=0$ 时，截痕缩为原点，上、下两部分在这里相接。

<div style="text-align:center"><img src="./space-figures/quad-cone.svg" alt="椭圆锥面在原点相接，过轴的竖直截痕为两条相交直线" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

令 $y=0$ 得 $z=\pm(c/a)x$，令 $x=0$ 得 $z=\pm(c/b)y$，两组截痕都是过原点的两条直线。若 $(x,y,z)$ 满足方程，则 $(tx,ty,tz)$ 对任意实数 $t$ 也满足方程，因此从顶点到曲面上任意非顶点的连线都是母线。$a=b$ 时得到圆锥面。

**椭圆抛物面**　标准方程为

$$
\boxed{z=\frac{x^2}{a^2}+\frac{y^2}{b^2}.}
$$

分别改变 $x,y$ 的符号，方程不变，故曲面关于 $yOz$ 面和 $xOz$ 面对称。由于右边非负，整个曲面都在 $z\geqslant0$ 的区域内，最低点为原点。

在 $z=k$ 上，$k>0$ 时截痕是半轴长为 $a\sqrt{k}$、$b\sqrt{k}$ 的椭圆；$k=0$ 时只有顶点；$k<0$ 时没有交点。在两个竖直坐标面上分别得到 $z=x^2/a^2$ 和 $z=y^2/b^2$，两条抛物线都向上开口。

<div style="text-align:center"><img src="./space-figures/quad-bowl.svg" alt="椭圆抛物面从顶点向上展开，两条竖直坐标截线都向上开口" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

当 $a=b$ 时，水平截痕为圆，得到旋转抛物面。比较它与锥面的上半部分，二者都从顶点向上展开，但锥面截痕的半轴长与高度成正比，椭圆抛物面截痕的半轴长与高度的平方根成正比。

**双曲抛物面**　标准方程为

$$
\boxed{z=\frac{x^2}{a^2}-\frac{y^2}{b^2}.}
$$

曲面仍关于两个竖直坐标面对称。先看经过原点的两条竖直截线。令 $y=0$，得 $z=x^2/a^2$，开口向上；令 $x=0$，得 $z=-y^2/b^2$，开口向下。因此从原点沿两条截线离开时，一条上升，另一条下降，曲面呈马鞍形。原点称为鞍点。

<div style="text-align:center"><img src="./space-figures/quad-saddle.svg" alt="双曲抛物面呈马鞍形，两条竖直坐标截线一条向上开口一条向下开口" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

再看水平截痕 $x^2/a^2-y^2/b^2=k$。当 $k>0$ 时，双曲线沿 $x$ 轴方向开口；当 $k<0$ 时，移项得 $y^2/b^2-x^2/a^2=-k$，双曲线改沿 $y$ 轴方向开口。当 $k=0$ 时，利用平方差公式分解，得到两条相交直线

$$
y=\frac ba x,\qquad y=-\frac ba x.
$$

这两条直线都位于曲面上。它们也给出了水平截痕从一种开口方向过渡到另一种开口方向时的形状。

**二次柱面**　如果方程中缺少 $z$，那么沿 $z$ 轴方向平移任意距离，点的坐标仍满足方程。因此每个水平截痕都与 $xOy$ 面上的准线全等。按准线的形状，可以区分以下三类。

**椭圆柱面**　方程为

$$
\boxed{\frac{x^2}{a^2}+\frac{y^2}{b^2}=1.}
$$

曲面关于三个坐标面对称。每个水平截痕都是同样的椭圆。在 $y=0$ 和 $x=0$ 的竖直坐标面内，分别得到 $x=\pm a$ 和 $y=\pm b$ 两对平行母线。$a=b$ 时就是圆柱面。

<div style="text-align:center"><img src="./space-figures/quad-ellipse-cylinder.svg" alt="椭圆柱面的母线平行于 z 轴，任意水平截痕都是同一大小的椭圆" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**双曲柱面**　方程为

$$
\boxed{\frac{x^2}{a^2}-\frac{y^2}{b^2}=1.}
$$

曲面关于三个坐标面对称。水平截痕为沿 $x$ 轴方向开口的双曲线。由 $x^2/a^2=1+y^2/b^2\geqslant1$，有 $|x|\geqslant a$。所以曲面分成左右两片，与 $yOz$ 面没有交点。在 $xOz$ 面内得到两条母线 $x=\pm a$。

<div style="text-align:center"><img src="./space-figures/quad-hyper-cylinder.svg" alt="双曲柱面沿竖直方向延伸，两个分支之间留有空隙" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**抛物柱面**　取 $p>0$，方程为

$$
\boxed{y^2=2px.}
$$

水平截痕是向 $x$ 轴正向开口的抛物线，沿 $z$ 轴方向平移这条抛物线就得到整个曲面。它关于 $xOz$ 面和 $xOy$ 面对称。在 $y=0$ 或 $x=0$ 时均得到 $x=y=0$，即整条 $z$ 轴。各条水平抛物线的顶点都在这条母线上。

<div style="text-align:center"><img src="./space-figures/quad-para-cylinder.svg" alt="抛物柱面的每条水平截线都是向 x 轴正向开口的抛物线" width="580" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**退化情形**　二次方程的实数解集有时会变成几个平面、一个平面、一条直线、一个点，甚至为空。可先试着分解因式，或利用平方项非负的性质判断。

- $x^2-y^2=0$ 可化为 $(x-y)(x+y)=0$，表示 $x=y$ 与 $x=-y$ 两个相交平面。
- $x^2=1$ 表示 $x=1$ 与 $x=-1$ 两个平行平面。$x^2=0$ 则表示两个重合的平面，几何上只有一个平面 $x=0$。
- $x^2+y^2=0$ 要求 $x=y=0$，而 $z$ 任意，故只剩 $z$ 轴。
- $x^2+y^2+z^2=0$ 只表示原点。若右边改为 $-1$，则没有实数解。

**常见二次曲面对照**　下表沿用上面的坐标方向。仅在本表中简记 $X=x/a,\ Y=y/b,\ Z=z/c$。若方程中的坐标次序改变，曲面的轴向和相应截平面也要一起改变。

| 曲面 | 方程 | 水平截痕 |
| :--- | :--- | :--- |
| 椭球面 | $X^2+Y^2+Z^2=1$ | 中间最大，两端缩为点 |
| 单叶双曲面 | $X^2+Y^2-Z^2=1$ | 中间最小，始终有椭圆 |
| 双叶双曲面 | $Z^2-X^2-Y^2=1$ | 两叶之间没有截痕 |
| 椭圆锥面 | $X^2+Y^2=Z^2$ | 在顶点缩为点 |
| 椭圆抛物面 | $X^2+Y^2=z$ | 顶点上方为椭圆 |
| 双曲抛物面 | $X^2-Y^2=z$ | 双曲线或两条相交直线 |
| 椭圆柱面 | $X^2+Y^2=1$ | 固定大小的椭圆 |
| 双曲柱面 | $X^2-Y^2=1$ | 固定形状的双曲线 |
| 抛物柱面 | $y^2=2px$ | 固定形状的抛物线 |

读一个已经化成标准形式的方程时，可以先看是否缺少某个坐标，再看是否有一个坐标只以一次项出现。若三个坐标都只以平方项出现，则先整理等号右边的常数，再比较三个平方项的符号。最后选一个最能区分形状的方向作平行截面，检查截痕在哪些位置存在、何时缩为点或分成两支。

## 坐标变换

**同一点在不同坐标系中的坐标**　球心在原点时，球面方程只有平方项和常数项。把原点选在别处，展开方程就可能出现一次项。同样，若椭圆的主轴与坐标轴斜交，方程中也可能出现 $xy$ 这样的交叉项。选择合适的原点和坐标轴方向，可以让曲面的几何特征直接从方程中显现出来。

以下保持空间中的点和曲面不动，只改变描述它们的坐标系。用 $(x,y,z)$ 表示点 $P$ 的原坐标，用 $(X,Y,Z)$ 表示它的新坐标。

**坐标系的平移**　将原点 $O$ 移到 $O'(h,k,l)$，三条坐标轴的方向和长度单位保持不变。由 $\overrightarrow{OP}=\overrightarrow{OO'}+\overrightarrow{O'P}$ 得

$$
\boxed{\begin{aligned}
x&=h+X,\\
y&=k+Y,\\
z&=l+Z.
\end{aligned}}
$$

因此，已知一个点的原坐标，求新坐标时要减去新原点的坐标。要把原方程改写成新坐标的方程，则把上式右边的表达式分别代入原方程中的 $x,y,z$。

<div style="text-align:center"><img src="./space-figures/shift.svg" alt="原点由 O 移到 O′，同一个点 P 的位置矢量满足首尾相接的加法关系" width="410" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**配方与平移**　以曲面 $x^2+4y^2+z^2-4x+8y=1$ 为例。把含 $x$ 和含 $y$ 的项分别配方，得到

$$
(x-2)^2+4(y+1)^2+z^2=9.
$$

由此取新原点 $O'(2,-1,0)$，即令 $X=x-2,\ Y=y+1,\ Z=z$。在新坐标系中，方程为

$$
\frac{X^2}{9}+\frac{Y^2}{9/4}+\frac{Z^2}{9}=1.
$$

这是一个椭球面，中心在原坐标系中的坐标为 $(2,-1,0)$，三个半轴长依次为 $3,3/2,3$。

**坐标轴的旋转**　保持原点不动，将 $x,y$ 轴绕 $z$ 轴同时旋转角度 $\alpha$。从 $z$ 轴正向朝原点看，逆时针为正。从原 $x$ 轴正向转到新 $X$ 轴正向的有向角为 $\alpha$，新 $Y$ 轴的正向则对应 $\alpha+\pi/2$。所以两个新单位坐标矢量在原坐标系中的分量为

$$
\begin{aligned}
\mathbf e_X&=(\cos\alpha,\sin\alpha,0),\\
\mathbf e_Y&=(-\sin\alpha,\cos\alpha,0).
\end{aligned}
$$

<div style="text-align:center"><img src="./space-figures/rotate.svg" alt="从 z 轴正向观察，原坐标轴和旋转后的坐标轴对同一个点给出两组投影" width="400" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

把同一个位置矢量按新轴方向分解，得到 $\overrightarrow{OP}=X\mathbf e_X+Y\mathbf e_Y+Z\mathbf k$。将右边按原坐标轴方向合并，便得到旋转公式

$$
\boxed{\begin{aligned}
x&=X\cos\alpha-Y\sin\alpha,\\
y&=X\sin\alpha+Y\cos\alpha,\\
z&=Z.
\end{aligned}}
$$

反过来，将 $\overrightarrow{OP}$ 分别与新单位坐标矢量作数量积，就得到它在新轴上的标量投影，即

$$
\begin{aligned}
X&=x\cos\alpha+y\sin\alpha,\\
Y&=-x\sin\alpha+y\cos\alpha,\\
Z&=z.
\end{aligned}
$$

**方向余弦与坐标变换矩阵**　当三条坐标轴都改变方向时，仍可以用同样的分解方法。把新坐标系的三个单位坐标矢量在原坐标系中的分量分别写成列，依次排成矩阵 $Q$。由「矢量及其运算」中的单位化公式，每一列就是相应新轴的三个方向余弦。

$$
Q=\begin{bmatrix}
q_{11}&q_{12}&q_{13}\\
q_{21}&q_{22}&q_{23}\\
q_{31}&q_{32}&q_{33}
\end{bmatrix}.
$$

其中 $q_{ij}$ 是原坐标系第 $i$ 条轴的正向与新坐标系第 $j$ 条轴的正向之间夹角的余弦。例如 $q_{12}$ 是新 $Y$ 轴的单位矢量沿原 $x$ 轴的分量。记 $\mathbf x=(x,y,z)^{\mathsf T}$、$\mathbf X=(X,Y,Z)^{\mathsf T}$，上标 $\mathsf T$ 表示转置，即交换行与列。保持原点不动时，

$$
\boxed{\mathbf x=Q\mathbf X.}
$$

矩阵乘列矢量时，把矩阵的每一行与列矢量的对应分量相乘再求和。以第一行为例，$x=q_{11}X+q_{12}Y+q_{13}Z$，即将三个新轴方向上的位移分别投影到原 $x$ 轴后相加。

**正交变换**　新坐标轴两两垂直，三个单位坐标矢量各自的模都为 $1$。计算 $Q^{\mathsf T}Q$ 的第 $i$ 行第 $j$ 列元素时，用 $Q^{\mathsf T}$ 的第 $i$ 行乘 $Q$ 的第 $j$ 列。转置后的第 $i$ 行恰好来自 $Q$ 的第 $i$ 列，因此算出的就是两个新单位坐标矢量的数量积。同一列与自身作数量积得 $1$，不同列之间作数量积得 $0$，故

$$
Q^{\mathsf T}Q=
\begin{bmatrix}
1&0&0\\0&1&0\\0&0&1
\end{bmatrix}=I.
$$

满足这个条件的实方阵称为正交矩阵，相应的线性变换称为正交变换。这里 $I$ 是单位矩阵，乘以它保持原矢量不变。因此在 $\mathbf x=Q\mathbf X$ 两边左乘 $Q^{\mathsf T}$，就得到逆向公式 $\mathbf X=Q^{\mathsf T}\mathbf x$。

把两个列矢量 $\mathbf u,\mathbf v$ 作数量积，就是把对应分量相乘再相加，用矩阵乘法可写成 $\mathbf u^{\mathsf T}\mathbf v$。转置一个乘积时，因子的次序要颠倒，因此 $(Q\mathbf u)^{\mathsf T}=\mathbf u^{\mathsf T}Q^{\mathsf T}$。于是

$$
\begin{aligned}
(Q\mathbf u)\cdot(Q\mathbf v)
&=\mathbf u^{\mathsf T}Q^{\mathsf T}Q\mathbf v\\
&=\mathbf u^{\mathsf T}\mathbf v
=\mathbf u\cdot\mathbf v.
\end{aligned}
$$

令 $\mathbf v=\mathbf u$，便知矢量的模不变。再由夹角公式知，两非零矢量之间的夹角也不变。正交变换还可能包含镜像反射。若新旧坐标系都是右手系，则前两个新单位坐标矢量的叉积就是第三个，故三者的混合积为 $1$。这个混合积也等于 $Q$ 的行列式，记为 $\det Q$，因为行列式转置后数值不变。所以 $\det Q=1$，此时可通过旋转使两组轴重合。

**旋转消去交叉项**　考察曲面

$$
3x^2+2xy+3y^2+z^2=4.
$$

这里 $x^2,y^2$ 的系数相同，可以先把它们合成 $3(x^2+y^2)$。绕 $z$ 轴旋转 $\pi/4$，由旋转公式，

$$
\begin{aligned}
x&=\frac{X-Y}{\sqrt2},\\
y&=\frac{X+Y}{\sqrt2},\\
z&=Z.
\end{aligned}
$$

旋转保持 $x^2+y^2=X^2+Y^2$，而 $2xy=(X-Y)(X+Y)=X^2-Y^2$。代入原方程得

$$
4X^2+2Y^2+Z^2=4.
$$

<div style="text-align:center"><img src="./space-figures/principal.svg" alt="同一个椭球面在 z 等于零处的椭圆截痕，旋转坐标轴后新轴分别沿短轴和长轴" width="520" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

这个椭球面沿 $X,Y,Z$ 轴的半轴长分别为 $1,\sqrt2,2$。图中取 $z=0$ 观察同一条椭圆，转过 $\pi/4$ 后，坐标轴恰好沿着它的两条对称轴。若平方项系数不同，旋转 $\pi/4$ 通常不能消掉交叉项，需要根据方程确定新轴方向。

**二次曲面与二次型**　把「常见的二次曲面」开头的一般方程中的所有二次项合在一起，得到关于 $x,y,z$ 的二次型。它可以写成 $\mathbf x^{\mathsf T}M\mathbf x$，其中

$$
M=\begin{bmatrix}
A&D/2&F/2\\
D/2&B&E/2\\
F/2&E/2&C
\end{bmatrix}.
$$

例如矩阵第 $1$ 行第 $2$ 列与第 $2$ 行第 $1$ 列分别贡献 $(D/2)xy$ 和 $(D/2)yx$，合起来才是 $Dxy$。这就是把交叉项系数平分到主对角线两侧的原因。记一次项的系数列为 $\mathbf b=(G,H,K)^{\mathsf T}$。整个方程写成

$$
\mathbf x^{\mathsf T}M\mathbf x+
\mathbf b^{\mathsf T}\mathbf x+J=0.
$$

**怎样选取新轴**　若非零矢量 $\mathbf q$ 满足 $M\mathbf q=\lambda\mathbf q$，就称 $\mathbf q$ 为 $M$ 的特征矢量，$\lambda$ 为对应的特征值。这里的 $M$ 是实对称矩阵，即 $M^{\mathsf T}=M$。由实对称矩阵的正交对角化定理，可以选出三个两两垂直的单位特征矢量 $\mathbf q_1,\mathbf q_2,\mathbf q_3$。必要时将其中一个反向，使三者组成右手系。

将 $\mathbf q_1,\mathbf q_2,\mathbf q_3$ 依次作为 $Q$ 的三列，记对应的特征值为 $\lambda_1,\lambda_2,\lambda_3$。矩阵 $MQ$ 的第 $j$ 列就是 $M\mathbf q_j$。由于 $M\mathbf q_j=\lambda_j\mathbf q_j$，矩阵 $Q^{\mathsf T}MQ$ 的第 $i$ 行第 $j$ 列元素为

$$
\mathbf q_i\cdot(M\mathbf q_j)
=\lambda_j(\mathbf q_i\cdot\mathbf q_j).
$$

当 $i\ne j$ 时结果为零，当 $i=j$ 时结果为 $\lambda_j$。所以 $Q^{\mathsf T}MQ$ 只有主对角线上的元素可能不为零。把 $\mathbf x=Q\mathbf X$ 和 $\mathbf x^{\mathsf T}=\mathbf X^{\mathsf T}Q^{\mathsf T}$ 代入原来的二次型 $\mathbf x^{\mathsf T}M\mathbf x$，得到

$$
\begin{aligned}
\mathbf X^{\mathsf T}(Q^{\mathsf T}MQ)\mathbf X
&=\lambda_1X^2+\lambda_2Y^2\\
&\quad+\lambda_3Z^2.
\end{aligned}
$$

交叉项由此消失。一次项也要随之变换。由于 $\mathbf b^{\mathsf T}Q\mathbf X=(Q^{\mathsf T}\mathbf b)^{\mathsf T}\mathbf X$，新系数列为 $Q^{\mathsf T}\mathbf b$。

**从方程求出新轴方向**　回到 $3x^2+2xy+3y^2+z^2=4$。即使事先不知道旋转角度，也能从系数出发找到新轴。对应的矩阵为

$$
M=\begin{bmatrix}
3&1&0\\
1&3&0\\
0&0&1
\end{bmatrix}.
$$

把 $\mathbf q=(u,v,w)^{\mathsf T}$ 代入 $M\mathbf q=\lambda\mathbf q$。按行相乘，得到

$$
\begin{cases}
3u+v=\lambda u,\\
u+3v=\lambda v,\\
w=\lambda w.
\end{cases}
$$

前两式相加得到 $4(u+v)=\lambda(u+v)$，相减得到 $2(u-v)=\lambda(u-v)$。连同第三式，整理为

$$
\begin{cases}
(4-\lambda)(u+v)=0,\\
(2-\lambda)(u-v)=0,\\
(1-\lambda)w=0.
\end{cases}
$$

如果 $\lambda$ 既不等于 $4$、$2$，也不等于 $1$，就必须同时有 $u+v=0,\ u-v=0,\ w=0$，于是 $\mathbf q=\mathbf 0$，不符合特征矢量的定义。逐个检查剩下的三个值。

- 取 $\lambda=4$，得 $v=u,\ w=0$，可取 $(1,1,0)$。
- 取 $\lambda=2$，得 $v=-u,\ w=0$，可取 $(-1,1,0)$。
- 取 $\lambda=1$，得 $u=v=0$，可取 $(0,0,1)$。

三种情形都有非零解，故特征值恰为 $4,2,1$。将上述三个矢量分别单位化，按右手系排列，得到

$$
\begin{aligned}
\mathbf q_1&=\tfrac1{\sqrt2}(1,1,0)^{\mathsf T},\\
\mathbf q_2&=\tfrac1{\sqrt2}(-1,1,0)^{\mathsf T},\\
\mathbf q_3&=(0,0,1)^{\mathsf T}.
\end{aligned}
$$

第一条新轴在 $xOy$ 面内，与原 $x$ 轴正向成 $\pi/4$ 角，第二条新轴与它垂直，第三条轴不变。这就解释了前面为什么选取这个旋转角。按新轴的次序，三个平方项的系数恰好是 $4,2,1$。

同一特征值也可能对应多个不共线的特征矢量。设 $\mathbf u,\mathbf v$ 都对应特征值 $\lambda$。由矩阵乘法的分配律，

$$
\begin{aligned}
M(s\mathbf u+t\mathbf v)&=sM\mathbf u+tM\mathbf v\\
&=\lambda(s\mathbf u+t\mathbf v).
\end{aligned}
$$

只要 $s\mathbf u+t\mathbf v$ 不为零，它就仍是对应于 $\lambda$ 的特征矢量。因此可以先选定一个单位特征矢量，再从下一个候选矢量中减去它在同一特征值下所有已选方向上的投影。若剩余部分非零，就将它单位化，作为下一个方向。若剩余部分为零，说明这个矢量没有提供新的方向。

**平移消去一次项的条件**　旋转后，对每个坐标分别配方。以 $X$ 为例，若它的平方项系数 $\lambda$ 不为零，则

$$
\boxed{\lambda X^2+dX
=\lambda\left(X+\frac{d}{2\lambda}\right)^2
-\frac{d^2}{4\lambda}.}
$$

因此沿这个方向平移原点可以消去一次项。若 $\lambda=0$ 而 $d\ne0$，代入 $X=U+h$ 后仍有 $dU+dh$，一次项的系数没有改变。此时可利用平移调整常数项，却不能消去这个一次项。

例如 $x^2+y^2-2z+4=0$ 中没有 $z^2$ 项。令 $Z=z-2$，得到 $x^2+y^2=2Z$，这是顶点在原坐标 $(0,0,2)$ 处的旋转抛物面。由此可见，判断曲面形状时，还要检查没有平方项的方向上是否留有一次项。

## 柱坐标系与球坐标系

平移原点或旋转坐标轴后，点的位置仍用三个直角坐标表示。对于圆柱面和球面，决定形状的距离分别是点到轴的距离和点到球心的距离。如果把这些距离直接选作坐标，描述曲面的方程就会更简单。

**柱坐标**　设 $P(x,y,z)$ 在 $xOy$ 面上的正投影为 $H$。先用到原点的距离和方位角确定平面上的点 $H$，这两个量称为 $H$ 的平面极坐标。再给出点 $P$ 的高度，就得到柱坐标 $(r,\theta,z)$。

- $r=OH$ 是点 $P$ 到 $z$ 轴的距离，取 $r\geqslant0$。
- $\theta$ 是从 $x$ 轴正向转到 $\overrightarrow{OH}$ 的方位角。从 $z$ 轴正向看，逆时针为正，通常取 $0\leqslant\theta<2\pi$。
- $z$ 是原来的竖直坐标，可以取任意实数。点在 $xOy$ 面下方时，$z<0$。

<div style="text-align:center"><img src="./space-figures/cylindrical.svg" alt="柱坐标中 OH 是到 z 轴的距离，方位角在水平面内量取，H 到 P 的有向高度为 z" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

将 $\overrightarrow{OH}$ 沿 $x,y$ 轴分解，得到

$$
\boxed{x=r\cos\theta,\qquad y=r\sin\theta.}
$$

反过来，$r=\sqrt{x^2+y^2}$。当 $r>0$ 时，由

$$
\cos\theta=\frac xr,\qquad \sin\theta=\frac yr
$$

共同确定 $\theta$。只用 $\tan\theta=y/x$ 会丢失象限信息，例如 $(1,1)$ 与 $(-1,-1)$ 的比值相同，方位角却相差 $\pi$。当 $r=0$ 时，点在 $z$ 轴上，方位角可任取。

**柱坐标的等坐标面与坐标曲线**　固定一个坐标，让另外两个坐标变化，通常得到一个曲面，称为等坐标面。固定两个坐标，只让剩下的一个变化，通常得到一条坐标曲线。

- 固定 $r=r_0>0$，得到以 $z$ 轴为轴、半径为 $r_0$ 的圆柱面。
- 固定 $\theta=\theta_0$，得到以 $z$ 轴为边界的竖直半平面。因为 $r\geqslant0$，它只沿指定方位向外延伸。
- 固定 $z=z_0$，得到一个水平面。

固定 $\theta,z$ 改变 $r$，得到水平射线；固定 $r>0,z$ 改变 $\theta$，得到水平圆；固定 $r,\theta$ 改变 $z$，得到一条竖直直线。

**球坐标**　仍用 $H$ 表示 $P$ 在水平面上的投影。球坐标记为 $(\rho,\theta,\varphi)$。其中 $\rho=OP$ 是到原点的距离，$\theta$ 沿用柱坐标的方位角，$\varphi$ 是 $\overrightarrow{OP}$ 与 $z$ 轴正向的夹角，称为极角。取值范围为

$$
\rho\geqslant0,\quad 0\leqslant\theta<2\pi,\quad
0\leqslant\varphi\leqslant\pi.
$$

<div style="text-align:center"><img src="./space-figures/spherical.svg" alt="极角是 OP 与 z 轴正向的夹角，方位角在水平面内从 x 轴正向起算" width="420" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

先在包含 $OP$ 与 $z$ 轴的竖直平面内分解 $\overrightarrow{OP}$。沿 $z$ 轴的有向分量为 $\rho\cos\varphi$，水平投影的长度为 $\rho\sin\varphi$。因此球坐标与柱坐标之间有

$$
\boxed{r=\rho\sin\varphi,\qquad z=\rho\cos\varphi.}
$$

再将水平投影分解到 $x,y$ 轴上，便得到

$$
\boxed{\begin{aligned}
x&=\rho\sin\varphi\cos\theta,\\
y&=\rho\sin\varphi\sin\theta,\\
z&=\rho\cos\varphi.
\end{aligned}}
$$

反过来，由 $\rho^2=r^2+z^2$ 得

$$
\begin{aligned}
\rho&=\sqrt{x^2+y^2+z^2},\\
\varphi&=\arccos\frac z\rho\quad(\rho>0).
\end{aligned}
$$

方位角仍由 $x,y$ 确定。正、负 $z$ 轴上的非原点分别对应 $\varphi=0,\pi$，此时 $\theta$ 可任取。在原点 $\rho=0$，两个角都可任取。

「曲面及其方程」中球面参数方程中的纬度角 $v$ 从赤道平面起算，本节的极角 $\varphi$ 从北极方向起算，二者满足 $v=\pi/2-\varphi$。因此同一点的高度既可以写成 $\rho\sin v$，也可以写成 $\rho\cos\varphi$。

**球坐标的等坐标面与坐标曲线**

- 固定 $\rho=R>0$，得到以原点为球心、半径为 $R$ 的球面。
- 固定 $\theta=\theta_0$，仍得到以 $z$ 轴为边界的竖直半平面。
- 固定 $0<\varphi<\pi/2$，得到以原点为顶点、向上开口的单侧圆锥面。若 $\pi/2<\varphi<\pi$，则开口向下。$\varphi=\pi/2$ 时得到整个 $xOy$ 面，$\varphi=0,\pi$ 时分别得到正、负 $z$ 半轴。

固定 $\theta,\varphi$ 改变 $\rho$，得到从原点出发的射线；固定 $\rho>0,\theta$ 改变 $\varphi$，得到由北极到南极的半圆；固定 $\rho>0$ 和 $0<\varphi<\pi$ 改变 $\theta$，得到纬线圆。

**用坐标表示空间区域**　考虑球心在原点、半径为 $R>0$ 的球内、位于圆锥面 $z=\sqrt{x^2+y^2}$ 上方的部分，边界也包含在内。取过 $z$ 轴的竖直截面，在右半边用 $r$ 表示到轴的距离，球面和锥面就分别化为圆弧 $r^2+z^2=R^2$ 与射线 $z=r$。将 $z=r$ 代入圆的方程，得 $2r^2=R^2$。由于 $r\geqslant0$，交点满足 $r=z=R/\sqrt2$。让这条竖直半平面绕 $z$ 轴旋转一周，交点就画出了球面与锥面的交圆。

<div style="text-align:center"><img src="./space-figures/sector.svg" alt="同一球内锥形区域的半截面，左图沿竖直方向读高度范围，右图沿从原点出发的射线读距离范围" width="530" style="display:block;max-width:100%;height:auto;margin-inline:auto"></div>

**直角坐标**　点在球内且不低于锥面，两个条件直接写成

$$
\begin{cases}
x^2+y^2+z^2\leqslant R^2,\\
z\geqslant\sqrt{x^2+y^2}.
\end{cases}
$$

**柱坐标**　固定 $r,\theta$ 后，沿竖直方向从锥面 $z=r$ 向上走，到达上半球面 $z=\sqrt{R^2-r^2}$。只有当下界不超过上界，即 $r\leqslant\sqrt{R^2-r^2}$ 时，这段竖线才与区域相交。两边非负，平方后得到 $2r^2\leqslant R^2$。因此

$$
\begin{cases}
0\leqslant\theta<2\pi,\\
0\leqslant r\leqslant R/\sqrt2,\\
r\leqslant z\leqslant\sqrt{R^2-r^2}.
\end{cases}
$$

**球坐标**　从原点发出一条射线。锥面上 $z=r$，即 $\rho\cos\varphi=\rho\sin\varphi$。当 $\rho>0$ 时，约去 $\rho$ 得 $\cos\varphi=\sin\varphi$，在 $[0,\pi]$ 内只有 $\varphi=\pi/4$ 满足。锥面上方要求 $z\geqslant r$，即 $\cos\varphi\geqslant\sin\varphi$，故 $0\leqslant\varphi\leqslant\pi/4$。在这个角度范围内，每条允许的射线都从原点延伸到球面。因此

$$
\boxed{\begin{cases}
0\leqslant\theta<2\pi,\\
0\leqslant\varphi\leqslant\pi/4,\\
0\leqslant\rho\leqslant R.
\end{cases}}
$$

**三种坐标系的比较**　选取坐标系时，先看区域的边界能否用某个坐标取常数来表示。

| 坐标系 | 确定位置的量 | 常见的等坐标面 |
| :--- | :--- | :--- |
| 直角坐标 | $x,y,z$ | 平行于坐标面的平面 |
| 柱坐标 | $r,\theta,z$ | 圆柱面、竖直半平面、水平面 |
| 球坐标 | $\rho,\theta,\varphi$ | 球面、竖直半平面、单侧圆锥面 |

上例中，柱坐标使下边界变成 $z=r$，但上边界仍随 $r$ 改变。球坐标下，球面和锥面恰好分别由 $\rho=R$ 和 $\varphi=\pi/4$ 给出，三个坐标的范围都可以用常数表示。
