---
title: "质点系动力学与质心系"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 171
---

角动量和力矩都必须指定参考点或参考轴。

## 动量定理与动量守恒

**动量**

质点的动量定义为速度与质量的乘积

$$
\boxed{\mathbf{p}=m\mathbf{v}}
$$

它是矢量，方向与速度同向。质点系的动量是各质点动量之和

$$
\mathbf{P}=\sum_i m_i\mathbf{v}_i
$$

**动量定理**

由 $\mathbf{p}=m\mathbf{v}$ 求导得

$$
\frac{d\mathbf{p}}{dt}=m\mathbf{a}=\mathbf{F}
$$

即

$$
\boxed{\mathbf{F}=\frac{d\mathbf{p}}{dt}}
$$

对质量恒定的质点，这是牛顿第二定律的动量形式。质量变化的主体是开放系统，必须计入进出物质携带的动量，不能直接将主体动量的变化率等同于合外力（见[变质量方程](./variable-mass.md#变质量方程)）。对质量恒定的质点，从 $t_1$ 到 $t_2$ 积分得

$$
\int_{t_1}^{t_2}\mathbf{F}\,dt=\mathbf{p}_2-\mathbf{p}_1
$$

左侧称为冲量 $\mathbf{I}$，即冲量等于动量的增量。

**内力与外力**　选定质点系后，系统内各质点之间的相互作用力称为内力，系统外物体对系统内质点施加的力称为外力。记 $\mathbf F_{ij}$ 为质点 $j$ 对质点 $i$ 的力。由牛顿第三定律，$\mathbf F_{ji}=-\mathbf F_{ij}$。将全部内力按相互作用的两个质点配对，每对只计一次，便有

$$
\sum_i\mathbf F_{i\text{内}}
=\sum_{i<j}(\mathbf F_{ij}+\mathbf F_{ji})=\mathbf 0.
$$

**质点系动量定理**　在惯性系中，考虑由一组固定的、质量各自不变的质点组成的系统。把各质点的动量定理相加，得

$$
\begin{aligned}
\frac{d\mathbf P}{dt}
&=\sum_i\frac{d\mathbf p_i}{dt}\\
&=\sum_i\mathbf F_{i\text{外}}+\sum_i\mathbf F_{i\text{内}}\\
&=\mathbf F_{\text{外}},
\end{aligned}
$$

其中 $\mathbf F_{\text{外}}$ 是合外力。内力可以改变各质点的动量，但不能改变总动量。对时间积分，得

$$
\boxed{\mathbf P(t_2)-\mathbf P(t_1)
=\int_{t_1}^{t_2}\mathbf F_{\text{外}}\,dt
=\mathbf I_{\text{外}}}.
$$

在作用时间 $\Delta t=t_2-t_1$ 内，与实际合外力产生相同冲量的恒力称为平均冲力。由 $\overline{\mathbf F}_{\text{外}}\Delta t=\mathbf I_{\text{外}}$ 得

$$
\overline{\mathbf F}_{\text{外}}
=\frac{\mathbf I_{\text{外}}}{\Delta t}
=\frac{\Delta\mathbf P}{\Delta t}.
$$

**动量守恒**

若质点所受合力始终为零，质点的动量 $\mathbf p$ 保持不变。同理，若质点系所受合外力始终为零，总动量 $\mathbf P$ 守恒。沿固定的直角坐标轴分别有

$$
\frac{dP_x}{dt}=F_{\text{外},x},\quad
\frac{dP_y}{dt}=F_{\text{外},y},\quad
\frac{dP_z}{dt}=F_{\text{外},z}.
$$

因此，只要某一方向的合外力分量始终为零，该方向的动量分量就守恒，即使其他分量仍在变化。

若只知道一段时间内外力的总冲量为零，只能断定始末总动量相同，中间的总动量仍可能变化。在[碰撞理论](./collisions.md)中，若碰撞期间外力冲量的大小远小于碰撞双方交换的动量大小，通常可近似认为碰撞前后总动量相等。

## 质心及其运动

**质心**

质点系质量加权平均位置

$$
\boxed{\mathbf{r}_c=\frac{\sum_i m_i\mathbf{r}_i}{M},\qquad M=\sum_i m_i}
$$

质心的位置由质量分布决定：质量较大的部分对它的位置影响更大。质心不一定与几何中心重合；质量分布具有适当的对称性时，两者可以重合。

**连续体的质心**　把物体分成许多小块，第 $i$ 块的质量为 $\Delta m_i$，在其中取一点，记其位置矢量为 $\mathbf r_i$。把每一块近似看作质量集中在所取点上的质点，得

$$
\mathbf r_c\approx\frac{\sum_i\mathbf r_i\,\Delta m_i}{\sum_i\Delta m_i}.
$$

当各块的最大尺寸趋于零时，求和过渡到积分。记 $\mathbf r$ 为质量微元 $dm$ 的位置矢量，积分遍及整个物体，则

$$
\boxed{\mathbf r_c=\frac1M\int\mathbf r\,dm,\qquad M=\int dm.}
$$

取位置矢量的三个坐标分量，分别得到

$$
\begin{aligned}
x_c&=\frac1M\int x\,dm,\\
y_c&=\frac1M\int y\,dm,\\
z_c&=\frac1M\int z\,dm.
\end{aligned}
$$

对沿曲线 $L$、曲面 $S$ 或区域 $V$ 分布的质量，分别用线密度 $\lambda$、面密度 $\sigma$ 和体密度 $\rho$ 表示[质量微元](./variable-mass.md#连续体模型)，得

| 质量分布 | 质心位置矢量 |
| --- | --- |
| 线分布 | $\displaystyle\mathbf r_c=\frac1M\int_L\mathbf r\,\lambda\,dl$ |
| 面分布 | $\displaystyle\mathbf r_c=\frac1M\iint_S\mathbf r\,\sigma\,dS$ |
| 体分布 | $\displaystyle\mathbf r_c=\frac1M\iiint_V\mathbf r\,\rho\,dV$ |

对于均质物体，密度为常量，分子和总质量 $M$ 中的密度因子可以约去。此时求质心就归结为按长度、面积或体积对位置矢量取平均。

**质量分布的对称性**　若质量分布关于某一平面对称，则质心位于该平面内。取对称面为 $xOy$ 面，位于 $(x,y,z)$ 和 $(x,y,-z)$ 的两个对称微元质量相等，对 $\int z\,dm$ 的贡献恰好抵消，故 $z_c=0$。

同理，若质量分布绕某轴旋转半周后保持不变，垂直于该轴的两个坐标分量便成对抵消，质心在轴上。若质量分布关于某一点中心对称，则质心就是该点。质心处未必有物质，例如均质圆环的质心在圆心。

**质心的分块法与挖补法**　将物体分成互不重叠的若干部分。记第 $i$ 部分为 $D_i$，质量为 $m_i$，质心位置矢量为 $\mathbf r_{ci}$。由质心定义，$\int_{D_i}\mathbf r\,dm=m_i\mathbf r_{ci}$。利用积分的可加性，

$$
M\mathbf r_c=\sum_i\int_{D_i}\mathbf r\,dm
=\sum_i m_i\mathbf r_{ci}.
$$

因此求整体质心时，可以把每一部分的质量集中在各自的质心上，即

$$
\boxed{\mathbf r_c=\frac{\sum_i m_i\mathbf r_{ci}}{\sum_i m_i}.}
$$

对于质量分别为 $m_1,m_2$ 的两部分，

$$
\mathbf r_c=\frac{m_1\mathbf r_{c1}+m_2\mathbf r_{c2}}{m_1+m_2}.
$$

两边减去 $\mathbf r_{c1}$，写成有向线段的形式，得

$$
\overrightarrow{C_1C}
=\frac{m_2}{m_1+m_2}\overrightarrow{C_1C_2}.
$$

当两个分质心 $C_1,C_2$ 不重合时，因系数介于 $0$ 与 $1$ 之间，整体质心 $C$ 在线段 $C_1C_2$ 内。由 $CC_2=C_1C_2-C_1C$ 得 $CC_2=\frac{m_1}{m_1+m_2}C_1C_2$，故

$$
\boxed{\frac{C_1C}{CC_2}=\frac{m_2}{m_1}.}
$$

对于带孔或缺口的物体，可用挖补法。设补成的完整物体质量为 $M$，质心位置矢量为 $\mathbf r_0$，补入部分质量为 $m$，质心位置矢量为 $\mathbf r_1$。记原来剩余部分的质心位置矢量为 $\mathbf r_c$，由分块法

$$
M\mathbf r_0=(M-m)\mathbf r_c+m\mathbf r_1.
$$

移项可得

$$
\boxed{\mathbf r_c=\frac{M\mathbf r_0-m\mathbf r_1}{M-m}.}
$$

计算时相当于把挖去部分的质量记为 $-m$。若各部分面密度相同，可用面积代替质量；若体密度相同，可用体积代替质量。

**常见均质物体的质心**　记半径为 $R$，高度为 $h$，圆弧的圆心角为 $2\alpha$，其中 $0<\alpha\leqslant\pi$，角度用弧度表示。

| 物体 | 质心位置 |
| --- | --- |
| 细杆 | 中点 |
| 矩形薄板 | 两条对角线的交点 |
| 三角形薄板 | 三条中线的交点，距底边 $h/3$ |
| 圆环、圆盘 | 圆心 |
| 圆弧 | 沿圆心指向弧中点的方向，距圆心 $R\sin\alpha/\alpha$ |
| 半圆弧 | 对称轴上，距圆心 $2R/\pi$ |
| 半圆薄板 | 对称轴上，距圆心 $4R/(3\pi)$ |
| 球壳、实心球 | 球心 |
| 半球壳（不含底面） | 对称轴上，距球心 $R/2$ |
| 实心半球 | 对称轴上，距球心 $3R/8$ |
| 实心圆柱 | 上、下底面中心连线的中点 |
| 薄壁圆锥（不含底面） | 对称轴上，距底面 $h/3$ |
| 实心圆锥 | 对称轴上，距底面 $h/4$ |

下面四种物体都具有对称性，只需求出质心沿对称轴的坐标。二重积分和三重积分分别对面积微元和体积微元求和。写成累次积分时，从最内层开始，先固定其余变量，对当前变量积分。

对圆弧，取圆心为原点，$x$ 轴正向指向弧中点，则 $y_c=0$。极角 $\theta$ 从 $-\alpha$ 变到 $\alpha$，弧长微元为 $dl=R\,d\theta$，横坐标为 $x=R\cos\theta$。除以总弧长 $2\alpha R$，得

$$
\begin{aligned}
x_c&=\frac{1}{2\alpha R}\int_{-\alpha}^{\alpha}
R^2\cos\theta\,d\theta\\
&=\frac{R\sin\alpha}{\alpha}.
\end{aligned}
$$

取 $\alpha=\pi/2$，即得半圆弧的质心距圆心 $2R/\pi$。

对半圆薄板，取圆心为原点，直径为 $x$ 轴，薄板位于 $y\geqslant0$ 的半平面内，则 $x_c=0$。采用极坐标，$y=r\sin\theta$，其中 $0\leqslant r\leqslant R$，$0\leqslant\theta\leqslant\pi$。微小扇环的径向宽度为 $dr$，弧长为 $r\,d\theta$，故 $dS=r\,dr\,d\theta$。记薄板区域为 $D$，则

$$
\begin{aligned}
\iint_D dS
&=\int_0^\pi\int_0^R r\,dr\,d\theta
=\frac{\pi R^2}{2},\\
\iint_D y\,dS
&=\int_0^\pi\int_0^R r^2\sin\theta\,dr\,d\theta\\
&=\frac{R^3}{3}\int_0^\pi\sin\theta\,d\theta
=\frac{2R^3}{3}.
\end{aligned}
$$

两式相除，得

$$
y_c=\frac{2R^3/3}{\pi R^2/2}=\boxed{\frac{4R}{3\pi}}.
$$

对实心半球，取球心为原点，半球位于 $z\geqslant0$ 的区域内，则 $x_c=y_c=0$。采用[球坐标](../../mathematics/calculus/space-geometry.md#柱坐标系与球坐标系)，这里用 $\rho$ 表示到球心的距离。极角 $\varphi$ 从 $z$ 轴正向量起，$\theta$ 为方位角，故 $z=\rho\cos\varphi$。积分范围为

$$
0\leqslant\rho\leqslant R,\quad
0\leqslant\varphi\leqslant\frac{\pi}{2},\quad
0\leqslant\theta\leqslant2\pi.
$$

沿径向、极角和方位角方向的微小长度分别为 $d\rho$、$\rho\,d\varphi$ 和 $\rho\sin\varphi\,d\theta$，其中 $\rho\sin\varphi$ 是到 $z$ 轴的距离。三者相乘得

$$
dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.
$$

先对 $\rho$ 积分，再对 $\varphi$ 积分。由于被积函数与 $\theta$ 无关，对 $\theta$ 积分给出因子 $2\pi$，于是

$$
\begin{aligned}
\iiint_V dV
&=2\pi\int_0^{\pi/2}\int_0^R
\rho^2\sin\varphi\,d\rho\,d\varphi\\
&=2\pi\cdot\frac{R^3}{3}\cdot1
=\frac{2\pi R^3}{3},\\
\iiint_V z\,dV
&=2\pi\int_0^{\pi/2}\int_0^R
\rho^3\cos\varphi\sin\varphi\,d\rho\,d\varphi\\
&=2\pi\cdot\frac{R^4}{4}\cdot\frac12
=\frac{\pi R^4}{4}.
\end{aligned}
$$

故

$$
z_c=\frac{\pi R^4/4}{2\pi R^3/3}=\boxed{\frac{3R}{8}}.
$$

对实心圆锥，取底面中心为原点，沿对称轴指向顶点的方向为 $z$ 轴正向，则 $x_c=y_c=0$。采用[柱坐标](../../mathematics/calculus/space-geometry.md#柱坐标系与球坐标系)，将极坐标面积微元乘以厚度 $dz$，得 $dV=r\,dr\,d\theta\,dz$。

高度 $z$ 处的截面上方是高为 $h-z$ 的小圆锥。由相似三角形，截面半径与底面半径之比为 $(h-z)/h$，故积分范围为

$$
\begin{cases}
0\leqslant z\leqslant h,\\
0\leqslant\theta\leqslant2\pi,\\
0\leqslant r\leqslant R(1-z/h).
\end{cases}
$$

先对 $r,\theta$ 积分，得到高度 $z$ 处的截面积

$$
S(z)=\int_0^{2\pi}\int_0^{R(1-z/h)}r\,dr\,d\theta
=\pi R^2\left(1-\frac zh\right)^2.
$$

再对 $z$ 积分，得

$$
\begin{aligned}
\iiint_V dV
&=\int_0^h S(z)\,dz=\frac{\pi R^2h}{3},\\
\iiint_V z\,dV
&=\int_0^h zS(z)\,dz\\
&=\pi R^2\left[\frac{z^2}{2}-\frac{2z^3}{3h}
+\frac{z^4}{4h^2}\right]_0^h\\
&=\frac{\pi R^2h^2}{12}.
\end{aligned}
$$

因此圆锥质心距底面的高度为

$$
z_c=\frac{\pi R^2h^2/12}{\pi R^2h/3}
=\boxed{\frac h4}.
$$

**质心运动定理**

由质心定义，$M\mathbf r_c=\sum_i m_i\mathbf r_i$。各质点质量不变，两边对时间求导，得

$$
M\mathbf v_c=\sum_i m_i\mathbf v_i=\mathbf P.
$$

再求一次导数，利用质点系动量定理，得

$$
\boxed{M\mathbf a_c=\frac{d\mathbf P}{dt}=\mathbf F_{\text{外}}}.
$$

质心的运动等效于把全部质量集中在质心并让它受到合外力的作用。合外力为零时，质心保持静止或做匀速直线运动，系统内部的相对运动仍可改变。

**质心系性质**

取质心为原点，坐标轴相对惯性系不转动，得到质心系。质点 $i$ 在质心系中的位置、速度和加速度分别为

$$
\begin{aligned}
\mathbf r_i'&=\mathbf r_i-\mathbf r_c,\\
\mathbf v_i'&=\mathbf v_i-\mathbf v_c,\\
\mathbf a_i'&=\mathbf a_i-\mathbf a_c.
\end{aligned}
$$

由质心定义和 $\mathbf P=M\mathbf v_c$，得

$$
\begin{aligned}
\sum_i m_i\mathbf r_i'&=\sum_i m_i\mathbf r_i-M\mathbf r_c=\mathbf 0,\\
\sum_i m_i\mathbf v_i'&=\mathbf P-M\mathbf v_c=\mathbf 0.
\end{aligned}
$$

因此，质心系中的总动量恒为零，这使它特别适合研究碰撞和散射。质心系是否为惯性系则取决于质心加速度。只有合外力始终为零时，质心系才是惯性系。若质心有加速度，由 $m_i\mathbf a_i=\mathbf F_i$ 得 $m_i\mathbf a_i'=\mathbf F_i-m_i\mathbf a_c$，其中 $-m_i\mathbf a_c$ 是质心系中的惯性力。

## 质点系的动能定理

在惯性系中，质点系的总动能为 $E_k=\sum_i\frac12 m_i v_i^2$。对每个质点应用动能定理，再把各质点的动能增量相加，得

$$
\begin{aligned}
\Delta E_k&=\sum_i\Delta E_{k,i}\\
&=\sum_i W_{i\text{外}}+\sum_i W_{i\text{内}}\\
&=W_{\text{外}}+W_{\text{内}}.
\end{aligned}
$$

这里 $W_{\text{外}}$ 和 $W_{\text{内}}$ 分别为所有外力和所有内力所做的功的代数和。

**内力做功**　一对内力等大反向，但两个作用点的位移一般不同。记 $\mathbf r_{ij}=\mathbf r_i-\mathbf r_j$，这对内力所做的元功之和为

$$
\begin{aligned}
dW_{ij}
&=\mathbf F_{ij}\cdot d\mathbf r_i+\mathbf F_{ji}\cdot d\mathbf r_j\\
&=\mathbf F_{ij}\cdot(d\mathbf r_i-d\mathbf r_j)\\
&=\mathbf F_{ij}\cdot d\mathbf r_{ij}.
\end{aligned}
$$

若内力沿两质点的连线，记间距 $r=|\mathbf r_{ij}|>0$，沿 $\mathbf r_{ij}$ 方向的力分量为 $F_{ij}$，则 $\mathbf F_{ij}=F_{ij}\mathbf r_{ij}/r$。对 $\mathbf r_{ij}\cdot\mathbf r_{ij}=r^2$ 取微分，得

$$
2\mathbf r_{ij}\cdot d\mathbf r_{ij}=2r\,dr.
$$

两边除以 $2r$，代入元功表达式，得

$$
dW_{ij}=F_{ij}\frac{\mathbf r_{ij}}r\cdot d\mathbf r_{ij}
=F_{ij}\,dr.
$$

在这种内力模型下，刚体内任意两点间距不变，故内力做功之和为零。物体发生形变时，间距可以改变，内力做功之和就未必为零。

**质点系机械能守恒**　把内力和外力按做功性质分为保守力与非保守力。若保守力的总势能 $U$ 不显含时间，则 $W_{\text{保}}=-\Delta U$。由动能定理，

$$
\Delta E_k=-\Delta U+W_{\text{非保}}.
$$

移项得

$$
\boxed{\Delta(E_k+U)=W_{\text{非保}}}.
$$

非保守力做功之和为零时，机械能守恒。即使系统不受外力、总动量守恒，非弹性碰撞中的内部摩擦和不可恢复的形变仍可使部分机械能转化为内能。

## 角动量、力矩与守恒定律

**角动量与力矩**

取惯性系中的固定点为参考点，质点的角动量定义为

$$
\boxed{\mathbf{L}=\mathbf{r}\times m\mathbf{v}=\mathbf{r}\times\mathbf{p}}
$$

力对同一参考点的力矩定义为

$$
\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}
$$

对 $\mathbf{L}$ 求导：

$$
\begin{aligned}
\frac{d\mathbf L}{dt}
&=\frac{d\mathbf r}{dt}\times m\mathbf v
+\mathbf r\times\frac{d(m\mathbf v)}{dt}\\
&=\mathbf v\times m\mathbf v+\mathbf r\times\mathbf F\\
&=\mathbf 0+\boldsymbol\tau.
\end{aligned}
$$

即

$$
\boxed{\frac{d\mathbf{L}}{dt}=\boldsymbol{\tau}}
$$

角动量的时间变化率等于合外力矩。

**力臂与力矩**　参考点 $O$ 到力的作用线的垂直距离 $d$ 称为力臂。设作用点的位矢 $\mathbf r$ 与力 $\mathbf F$ 的夹角为 $\theta$，由几何关系有 $d=r\sin\theta$，故

$$
|\boldsymbol\tau_O|=rF\sin\theta=Fd.
$$

若沿作用线移动作用点，位矢的增量 $\Delta\mathbf r$ 与力平行，力矩的增量 $\Delta\mathbf r\times\mathbf F=\mathbf 0$。因此力矩不变。

**冲量矩定理**　对惯性系中的固定点 $O$，将角动量定理在时间上积分，得

$$
\boxed{\mathbf L_O(t_2)-\mathbf L_O(t_1)
=\int_{t_1}^{t_2}\boldsymbol\tau_O\,dt}.
$$

右端称为合力对 $O$ 的冲量矩。对质点系，各质点的角动量增量相加后，若内力矩之和为零，右端只需计入合外力矩。沿固定轴投影可得刚体转动中的[定轴形式](./rigid-body-dynamics.md#定轴转动的动力学与守恒量)。

**质心与重心**　质心由质量分布决定。若能把物体各部分所受的重力等效为作用在一个固定于物体上的点的合力，使物体改变姿态后合力及其力矩仍与实际重力的作用相同，就称该点为重心。

在均匀重力场中，重力加速度 $\mathbf g$ 处处相同。每个质量微元所受重力为 $\mathbf g\,dm$，总重力为 $M\mathbf g$。取任意参考点 $O$，记微元和质心相对 $O$ 的位置矢量分别为 $\mathbf r$ 和 $\mathbf r_c$。由力矩的定义和叉积的分配律，

$$
\begin{aligned}
\boldsymbol\tau_O
&=\int\mathbf r\times\mathbf g\,dm\\
&=\left(\int\mathbf r\,dm\right)\times\mathbf g\\
&=M\mathbf r_c\times\mathbf g\\
&=\mathbf r_c\times(M\mathbf g).
\end{aligned}
$$

这正是把总重力集中作用在质心上产生的力矩。该等式对物体的任意姿态都成立，故均匀重力场中重心与质心重合。在非均匀重力场中，$\mathbf g$ 随位置变化，不能从积分中提出，重心与质心未必重合，甚至可能不存在固定的重心。

**对轴的角动量**

$\mathbf{L}_O$ 是相对某点的矢量，而相对某轴的角动量是标量。设轴通过点 $O$、其方向的单位矢量为 $\hat{\mathbf{n}}$（$\hat{\mathbf{n}}$ 指向轴的正方向），质点相对 $O$ 的位矢为 $\mathbf{r}$，则定义

$$
\boxed{L_{\text{轴}}=\mathbf{L}_O\cdot\hat{\mathbf{n}}=\hat{\mathbf{n}}\cdot(\mathbf{r}\times m\mathbf{v})}
$$

即"对轴的角动量 = 对该点的角动量在轴上的投影"。对点的角动量是矢量，对轴的角动量是带符号分量。对轴的力矩同样定义为

$$
\tau_{\text{轴}}=\boldsymbol{\tau}_O\cdot\hat{\mathbf{n}}
$$

**关键性质（与 $O$ 在轴上的位置无关）**：设 $O'$ 是同一轴上的另一点，$\overrightarrow{OO'}$ 沿轴方向。

**推导**：

1. **换参考点**：质点相对 $O'$ 的位矢为 $\mathbf{r}-\overrightarrow{OO'}$，故

   $$
   \mathbf{L}_{O'}=\mathbf{L}_O-\overrightarrow{OO'}\times m\mathbf{v}
   $$

1. **向轴投影**：两边点乘 $\hat{\mathbf{n}}$，

   $$
   \hat{\mathbf{n}}\cdot\mathbf{L}_{O'}=\hat{\mathbf{n}}\cdot\mathbf{L}_O-\hat{\mathbf{n}}\cdot(\overrightarrow{OO'}\times m\mathbf{v})
   $$

1. **混合积为零**：$\overrightarrow{OO'}\parallel\hat{\mathbf{n}}$，两个因子共线，混合积恒为零，于是

   $$
   \boxed{\hat{\mathbf{n}}\cdot\mathbf{L}_{O'}=\hat{\mathbf{n}}\cdot\mathbf{L}_O}
   $$

即 $\mathbf{L}_O$ 随 $O$ 沿轴滑动而改变，但它在轴上的投影不变，故"对轴的角动量"无需指定轴上的哪一点。

**符号与分量**：$L_{\text{轴}}$ 是标量，可正可负；从轴正向一侧朝原点看，逆时针对应正值。取经过同一参考点的 $x,y,z$ 轴，得到同一个角动量矢量的三个分量。

**角动量分量守恒**　对惯性系中的固定轴，取轴上固定点 $O$。由于轴的单位矢量 $\hat{\mathbf n}$ 不随时间变化，

$$
\begin{aligned}
\frac{dL_{\text{轴}}}{dt}
&=\frac{d}{dt}(\mathbf L_O\cdot\hat{\mathbf n})\\
&=\frac{d\mathbf L_O}{dt}\cdot\hat{\mathbf n}\\
&=\boldsymbol\tau_O\cdot\hat{\mathbf n}=\tau_{\text{轴}}.
\end{aligned}
$$

只要合力矩在该轴上的分量始终为零，角动量沿该轴的分量就守恒，角动量矢量本身仍可能改变。

**平面运动的角动量（标量式）**

若质点只在 $xy$ 平面内运动，$\mathbf{L}$ 只有 $z$ 分量。取 $\mathbf{r}=x\hat{\mathbf{i}}+y\hat{\mathbf{j}}$，$\mathbf{v}=\dot{x}\hat{\mathbf{i}}+\dot{y}\hat{\mathbf{j}}$，则

$$
\mathbf{L}=m(x\dot{y}-y\dot{x})\,\hat{\mathbf{k}}
$$

标量角动量

$$
\boxed{L_z=m(x\dot{y}-y\dot{x})}
$$

$L_z>0$ 表示逆时针转动，$L_z<0$ 表示顺时针转动。

**极坐标形式**：取 $\mathbf{r}=r\hat{\mathbf e}_r$，$\mathbf{v}=\dot{r}\hat{\mathbf e}_r+r\dot{\theta}\hat{\mathbf e}_\theta$，由于 $\hat{\mathbf e}_r\times\hat{\mathbf e}_r=\mathbf{0}$、$\hat{\mathbf e}_r\times\hat{\mathbf e}_\theta=\hat{\mathbf{k}}$，

$$
\mathbf{L}=m\,r\hat{\mathbf e}_r\times(\dot{r}\hat{\mathbf e}_r+r\dot{\theta}\hat{\mathbf e}_\theta)=mr^2\dot{\theta}\,\hat{\mathbf{k}}
$$

即以 $L=L_z$ 表示带符号的轴向分量，

$$
\boxed{L=mr^2\dot{\theta}=mrv_\theta}
$$

其中 $v_\theta=r\dot{\theta}$ 为横向速度。这里 $r$ 是质点到转轴的距离，$mv_\theta$ 是垂直于径向的动量分量，两者相乘即得轴向角动量。

**角动量守恒**

若合外力矩 $\boldsymbol{\tau}=0$，则

$$
\boxed{\mathbf{L}=\text{常矢量}}
$$

**中心力场**是最常见情形：力沿径向 $\mathbf{F}=F(r)\hat{\mathbf{r}}$，则 $\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}=r\hat{\mathbf{r}}\times F(r)\hat{\mathbf{r}}=0$，故角动量守恒。开普勒面积定律即此推论。

## 质点系的角动量与参考点

**质点系角动量**

对惯性系中的固定点 $O$，质点系的总角动量为 $\mathbf L_O=\sum_i\mathbf r_i\times m_i\mathbf v_i$。逐项应用质点的角动量定理，得

$$
\begin{aligned}
\frac{d\mathbf L_O}{dt}
&=\sum_i\mathbf r_i\times\mathbf F_i\\
&=\sum_i\mathbf r_i\times\mathbf F_{i\text{外}}
+\sum_i\mathbf r_i\times\mathbf F_{i\text{内}}.
\end{aligned}
$$

一对内力的合力矩为

$$
\begin{aligned}
\boldsymbol\tau_{ij}
&=\mathbf r_i\times\mathbf F_{ij}+\mathbf r_j\times\mathbf F_{ji}\\
&=(\mathbf r_i-\mathbf r_j)\times\mathbf F_{ij}.
\end{aligned}
$$

等大反向只能保证合力为零。若这对力还沿两质点的连线，叉积才为零。各对内力都满足这一条件时，内力矩成对抵消。

以下假设内力矩之和为零，并用 $\boldsymbol\tau_O$ 表示对 $O$ 的合外力矩。于是

$$
\boxed{\frac{d\mathbf L_O}{dt}=\boldsymbol\tau_O}.
$$

合外力矩始终为零时，质点系对 $O$ 的总角动量守恒。

**参考点的改变**　把参考点从 $O$ 改为 $A$，记 $\mathbf R=\overrightarrow{OA}$。各质点的位矢变为 $\mathbf r_i-\mathbf R$，动量仍用原惯性系中的速度计算。由叉积的分配律，

$$
\begin{aligned}
\mathbf L_A
&=\sum_i(\mathbf r_i-\mathbf R)\times m_i\mathbf v_i\\
&=\mathbf L_O-\mathbf R\times\mathbf P,\\
\boldsymbol\tau_A
&=\sum_i(\mathbf r_i-\mathbf R)\times\mathbf F_{i\text{外}}\\
&=\boldsymbol\tau_O-\mathbf R\times\mathbf F_{\text{外}}.
\end{aligned}
$$

因此，总动量为零时，总角动量与参考点无关。合外力为零时，合外力矩与参考点无关。

**对运动参考点的角动量定理**

若 $A$ 在运动，$\mathbf R=\mathbf r_A$ 随时间变化，且 $\dot{\mathbf R}=\mathbf v_A$。对参考点变换公式求导，利用 $\dot{\mathbf P}=\mathbf F_{\text{外}}$，得

$$
\begin{aligned}
\frac{d\mathbf L_A}{dt}
&=\frac{d\mathbf L_O}{dt}-\dot{\mathbf R}\times\mathbf P
-\mathbf R\times\dot{\mathbf P}\\
&=\boldsymbol\tau_O-\mathbf R\times\mathbf F_{\text{外}}
-\mathbf v_A\times\mathbf P\\
&=\boldsymbol\tau_A-\mathbf v_A\times\mathbf P.
\end{aligned}
$$

当且仅当 $\mathbf{v}_A\times\mathbf P=\mathbf 0$ 时修正项为零，包括 $\mathbf P=\mathbf0$ 的情形。对于太阳与行星，是否存在修正项取决于所选惯性系和研究系统；在质心惯性系中全体系 $\mathbf P=\mathbf0$，此项为零。当行星质量远小于太阳质量时，常将太阳近似看作固定。

**角动量分解与质心角动量定理**

取质心 $C$ 为运动参考点。由于 $\mathbf P=M\mathbf v_c$，修正项 $-\mathbf v_c\times\mathbf P$ 为零。此时各质点相对质心的位矢为 $\mathbf r_i'=\mathbf r_i-\mathbf r_c$，但前面的参考点变换公式仍用惯性系中的速度 $\mathbf v_i$ 计算动量。

在坐标轴不转动的质心系中，质点的速度为 $\mathbf v_i'=\mathbf v_i-\mathbf v_c$。用这一速度定义**相对质心的角动量**

$$
\mathbf L_c=\sum_i\mathbf r_i'\times m_i\mathbf v_i'.
$$

这两种算法给出相同的结果。将 $\mathbf v_i=\mathbf v_i'+\mathbf v_c$ 代入以质心为参考点的角动量表达式，得

$$
\begin{aligned}
\sum_i\mathbf r_i'\times m_i\mathbf v_i
&=\mathbf L_c+
\left(\sum_i m_i\mathbf r_i'\right)\times\mathbf v_c\\
&=\mathbf L_c.
\end{aligned}
$$

最后一步利用了质心系中 $\sum_i m_i\mathbf r_i'=\mathbf 0$ 的性质。

取惯性系中的固定点 $O$ 为参考点，体系对 $O$ 的总角动量可分解为

$$
\boxed{\mathbf{L}_O=\mathbf{r}_c\times\mathbf{P}+\mathbf{L}_c}
$$

即"质心绕 $O$ 的公转角动量 $+$ 相对质心的自转角动量"。

**推导**：

1. **代入分解式**：取 $\mathbf{r}_i=\mathbf{r}_c+\mathbf{r}_i'$、$\mathbf{v}_i=\mathbf{v}_c+\mathbf{v}_i'$ 代入 $\mathbf{L}_O=\sum_i\mathbf{r}_i\times m_i\mathbf{v}_i$，展开得

   $$
   \begin{aligned}
   \mathbf L_O
   & =\mathbf r_c\times M\mathbf v_c\\
   &\quad+\mathbf r_c\times\sum_i m_i\mathbf v_i'\\
   &\quad+\left(\sum_i m_i\mathbf r_i'\right)\times\mathbf v_c\\
   &\quad+\sum_i\mathbf r_i'\times m_i\mathbf v_i'.
   \end{aligned}
   $$

1. **交叉项为零**：由质心系性质，第二项中的总动量和第三项中的质量加权位矢之和均为零。
1. **得分解式**：第一项为 $\mathbf r_c\times\mathbf P$，第四项为 $\mathbf L_c$。
1. **公转项求导**：$\dfrac{d}{dt}(\mathbf{r}_c\times\mathbf{P})=\mathbf{v}_c\times\mathbf{P}+\mathbf{r}_c\times\dot{\mathbf{P}}$，其中 $\mathbf{v}_c\times M\mathbf{v}_c=\mathbf{0}$、$\dot{\mathbf{P}}=\mathbf{F}_{\text{外}}$，故

   $$
   \frac{d}{dt}(\mathbf{r}_c\times\mathbf{P})=\mathbf{r}_c\times\mathbf{F}_{\text{外}}
   $$

1. **相减**：用 $\dfrac{d\mathbf{L}_O}{dt}=\boldsymbol{\tau}_O$ 减去上式，并代入 $\boldsymbol{\tau}_O=\mathbf{r}_c\times\mathbf{F}_{\text{外}}+\boldsymbol{\tau}_c$，得

   $$
   \boxed{\frac{d\mathbf{L}_c}{dt}=\boldsymbol{\tau}_c}
   $$

   其中 $\boldsymbol{\tau}_c$ 为所有外力相对质心的力矩之和。

**要点**：取坐标轴不旋转的质心系，它一般不是惯性系，但惯性力 $-m_i\mathbf{a}_c$ 相对质心的合力矩为 $-\bigl(\sum_i m_i\mathbf{r}_i'\bigr)\times\mathbf{a}_c=\mathbf{0}$，故该定理仍成立。

## 质心系与柯尼希定理

**柯尼希定理**

质点系总动能等于质心平动动能加相对质心动能

$$
\boxed{E_k=\frac12 Mv_c^2+E_k'}
$$

**推导**：

1. **代入速度分解**：$\mathbf{v}_i=\mathbf{v}_c+\mathbf{v}_i'$，总动能展开为三项，

   $$
   \begin{aligned}
   E_k&=\sum_i\frac12 m_i|\mathbf v_c+\mathbf v_i'|^2\\
   &=\frac12 Mv_c^2+\mathbf v_c\cdot\sum_i m_i\mathbf v_i'\\
   &\quad+\sum_i\frac12 m_i v_i'^2.
   \end{aligned}
   $$

1. **中间项为零**：由质心系性质，中间项是质心速度与质心系总动量的点积，故为零。
1. **结论**：最后一项为相对质心动能 $E_k'$，故 $E_k=\frac12 Mv_c^2+E_k'$。

**质心系动能的最小性**　换到相对原惯性系以恒定速度 $\mathbf u$ 平动的参考系，质点和质心的速度都减去 $\mathbf u$，因此

$$
(\mathbf v_i-\mathbf u)-(\mathbf v_c-\mathbf u)=\mathbf v_i'.
$$

相对质心的动能 $E_k'$ 不变。由柯尼希定理，新参考系中测得的总动能为

$$
E_k^{(\mathbf u)}=\frac12 M|\mathbf v_c-\mathbf u|^2+E_k'\ge E_k'.
$$

在给定时刻，只有 $\mathbf u=\mathbf v_c$ 时等号成立。若质心有加速度，同一个惯性系不能始终与质心保持相同的速度。

**两质点系统的动能分解**　设 $M=m_1+m_2$，相对速度 $\mathbf v_{\text{rel}}=\mathbf v_1-\mathbf v_2$。将质心速度从两个质点的速度中分别减去，得

$$
\begin{aligned}
\mathbf v_1'&=\mathbf v_1-\frac{m_1\mathbf v_1+m_2\mathbf v_2}{M}\\
&=\frac{m_2}{M}\mathbf v_{\text{rel}},\\
\mathbf v_2'&=\mathbf v_2-\frac{m_1\mathbf v_1+m_2\mathbf v_2}{M}\\
&=-\frac{m_1}{M}\mathbf v_{\text{rel}}.
\end{aligned}
$$

记 $v_{\text{rel}}=|\mathbf v_{\text{rel}}|$，则

$$
\begin{aligned}
E_k'&=\frac12 m_1 v_1'^2+\frac12 m_2 v_2'^2\\
&=\frac{m_1m_2^2+m_2m_1^2}{2M^2}v_{\text{rel}}^2\\
&=\frac12\frac{m_1m_2}{M}v_{\text{rel}}^2.
\end{aligned}
$$

上式具有单个质点的动能形式。与相对速度对应的质量称为<span id="约化质量">约化质量</span>（折合质量），记为

$$
\boxed{\mu=\frac{m_1m_2}{m_1+m_2}}.
$$

取倒数并拆分分子，得

$$
\frac1\mu=\frac{m_1+m_2}{m_1m_2}
=\frac1{m_1}+\frac1{m_2}.
$$

将 $E_k'=\frac12\mu v_{\text{rel}}^2$ 代入柯尼希定理，得

$$
\boxed{E_k=\frac12 Mv_c^2+\frac12\mu v_{\text{rel}}^2}.
$$

约化质量也出现在[二体问题的相对运动方程](./gravitation.md#二体问题与约化质量)中。

若碰撞期间系统所受外力冲量可忽略，则质心速度近似不变。此时若有动能损失，损失的就是相对运动的动能。
