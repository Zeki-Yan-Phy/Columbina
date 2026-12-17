---
title: "功、能与保守力"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 134
---

## 功、功率与动能定理

**功与功率**

力沿位移元做的元功

$$
\delta W=\mathbf{F}\cdot d\mathbf{r}
$$

设力与位移元的夹角为 $\theta$，$ds=|d\mathbf r|$，则 $\delta W=F\,ds\cos\theta$。只有沿运动方向的分力做功。夹角为锐角或零时做正功，垂直时不做功，夹角为钝角或 $\pi$ 时做负功。

质点沿路径 $L$ 从 $A$ 运动到 $B$，将沿途的元功相加，得

$$
\boxed{W_{AB}=\int_L\mathbf F\cdot d\mathbf r}
$$

在直角坐标系中，$W_{AB}=\int_L(F_x\,dx+F_y\,dy+F_z\,dz)$。若为恒力，可将 $\mathbf F$ 提到积分号外，得 $W_{AB}=\mathbf F\cdot(\mathbf r_B-\mathbf r_A)$。多个力同时作用时，合力做的功等于各分力做功的代数和。

一般 $\delta W$ 不是全微分（与路径有关），故用 $\delta$ 而非 $d$。功率为单位时间做功

$$
P=\frac{\delta W}{dt}=\mathbf{F}\cdot\mathbf{v}
$$

上式给出瞬时功率，即 $P=Fv\cos\theta$。在时间间隔 $\Delta t$ 内做功 $W$，平均功率为 $\overline P=W/\Delta t$。功的国际单位为焦耳（J），功率的国际单位为瓦特（W），$1\,\mathrm W=1\,\mathrm J/\mathrm s$。

**动能定理**

对质量不变的质点，合力做的功等于动能的变化。由 $\mathbf F=m\,d\mathbf v/dt$ 和 $d\mathbf r=\mathbf v\,dt$ 得

$$
\delta W_{\text{合}}=\mathbf F\cdot d\mathbf r=m\mathbf v\cdot d\mathbf v=d\!\left(\tfrac12mv^2\right),\qquad
\boxed{W_{\text{合}}=\Delta E_k,\quad E_k=\tfrac12mv^2}.
$$

其中，动能的微分可由 $v^2=\mathbf v\cdot\mathbf v$ 得到。两边微分得 $d(v^2)=2\mathbf v\cdot d\mathbf v$，故 $m\mathbf v\cdot d\mathbf v=d(\tfrac12mv^2)$。在惯性系中，这一推导对恒力和变力、直线运动和曲线运动均成立。

## 保守力与势能

**保守力与非保守力**

若一个力做的功只取决于起点和终点，与路径无关，则称它为保守力。对只与位置有关的力，沿任意闭合路径做功为零，就能判断它是保守力。

若一个连通区域内的任意闭合曲线都能在区域内连续收缩为一点，就称该区域为单连通区域。对其中连续可微的力场，还可用**旋度** $\nabla\times\mathbf F$ 判断。旋度刻画力场沿微小闭合回路的环流强弱和方向。在这些条件下，以下两种判据等价

$$
\boxed{\oint\mathbf{F}\cdot d\mathbf{r}=0\quad\Longleftrightarrow\quad\nabla\times\mathbf{F}=\mathbf{0}}
$$

为什么只需考察闭合路径？沿同一路径反向运动时，力在各点保持不变，位移元反向，故功变号。设 $L_1,L_2$ 均从 $A$ 通向 $B$，沿 $L_1$ 前进再沿 $L_2$ 返回，若闭合路径上的功为零，则

$$
\oint\mathbf F\cdot d\mathbf r=W_{L_1}-W_{L_2}=0.
$$

故 $W_{L_1}=W_{L_2}$。重力、万有引力和理想弹簧的弹力均为保守力。滑动摩擦力做功通常与路径有关，属于非保守力。

**势能与势能零点**　选定参考位置 $P_0$，规定 $U(P_0)=0$，则任意位置 $P$ 的势能为

$$
\boxed{U(P)=-\int_{P_0}^{P}\mathbf F\cdot d\mathbf r}
$$

改变势能零点只会使势能整体增加或减少一个常数，不影响势能差及保守力。

从 $A$ 到 $B$ 的功等于从参考点到 $B$ 的功减去从参考点到 $A$ 的功，因此

$$
\boxed{W_{\text{保守力}}=U(A)-U(B)=-\Delta U}.
$$

**由势能求力**　对微小位移，有 $dU=-\mathbf F\cdot d\mathbf r$。势能对某个坐标的偏导数表示其他坐标固定时，势能沿该坐标方向的变化率。将三个方向的贡献相加，得全微分

$$
dU=\frac{\partial U}{\partial x}dx
+\frac{\partial U}{\partial y}dy
+\frac{\partial U}{\partial z}dz.
$$

与 $-F_x\,dx-F_y\,dy-F_z\,dz$ 比较各项系数，得

$$
\boxed{
F_x=-\frac{\partial U}{\partial x},\quad
F_y=-\frac{\partial U}{\partial y},\quad
F_z=-\frac{\partial U}{\partial z}
}
$$

这三个偏导数按 $x,y,z$ 的顺序组成的矢量称为势能的梯度，记为 $\nabla U$。因此

$$
\boxed{\mathbf F=-\nabla U}.
$$

梯度非零时指向势能增长最快的方向，保守力沿势能下降最快的方向。一维情形下

$$
\boxed{F(x)=-\frac{dU}{dx}}
$$

即势能曲线在该点的斜率取相反数便得到力的分量。

**常见保守力及其势能**

| 保守力 | 力的分量 | 势能 | 势能零点 |
| --- | --- | --- | --- |
| 匀强重力 | $F_z=-mg$ | $mgz$ | $z=0$ |
| 弹簧弹力 | $F_x=-kx$ | $\tfrac12kx^2$ | 自然长度处 |
| 万有引力 | $F_r=-GMm/r^2$ | $-GMm/r$ | 无穷远处 |

其中 $z$ 轴竖直向上，$x$ 为弹簧相对自然长度的有符号形变量，$r$ 为两质点间的距离。

**机械能守恒定律**　动能与势能之和称为机械能，记为 $E=E_k+U$。将合力做功分为保守力做功和其他力做功，由动能定理

$$
\Delta E_k=W_{\text{保}}+W_{\text{其他}}.
$$

代入 $W_{\text{保}}=-\Delta U$，得

$$
\boxed{\Delta E=\Delta E_k+\Delta U=W_{\text{其他}}}
$$

若在运动的任意时间段内其他力做功的代数和均为零，则 $\Delta E_k=-\Delta U$，动能与势能可以相互转化，机械能守恒。只有保守力做功是其中一种情形。

## 平衡点与稳定性

**平衡条件**　一维保守系统中，质点的运动方程为 $m\ddot x=-U'(x)$。若质点在 $x_0$ 处以零初速度能够保持静止，则 $x_0$ 称为平衡点，满足

$$
\boxed{U'(x_0)=0}
$$

**平衡的稳定性**　给定位置和速度各自允许的任意小偏差，若总能把初始扰动限制得足够小，使质点此后的位置和速度始终不超出这两个范围，则称平衡稳定。若存在一个允许范围，无论怎样缩小初始扰动，仍有某些扰动能使质点越界，则称平衡不稳定。

在机械能守恒的质点系统中，势能在平衡点取得严格局部极小值，是平衡稳定的充分条件。以一维为例，在平衡点两侧各取一个足够近的端点，使两端的势能都高于 $U(x_0)$。若初始位置在两端之间，且总能量 $E$ 低于两端的势能，质点就无法到达任一端点，因为动能 $E-U(x)$ 不能为负。

在这段区间内，$U(x)\ge U(x_0)$，故 $\tfrac12mv^2\le E-U(x_0)$。让初始位置足够接近 $x_0$、初速度足够接近零，就能同时限制位置和速度的偏差。多维时，将两个端点换成包围平衡点的小球面，取球面上的最低势能作为界限，道理相同。

设质点偏离平衡位置的位移为 $\xi=x-x_0$。由于 $U'(x_0)=0$，势能在平衡点附近的泰勒展开为

$$
U(x_0+\xi)=U(x_0)+\tfrac12U''(x_0)\xi^2+o(\xi^2).
$$

将力 $-U'(x_0+\xi)$ 展开并保留到位移的一次项，得 $F\approx-U''(x_0)\xi$。当 $U''(x_0)>0$ 时，力指向平衡位置。若 $U''(x_0)<0$，力则使偏离增大。

| 判据 | 势能曲线 | 平衡性质 |
| --- | --- | --- |
| $U''(x_0)>0$ | 局部极小 | 稳定 |
| $U''(x_0)<0$ | 局部极大 | 不稳定 |
| $U''(x_0)=0$ | 二阶项消失 | 需进一步判断 |

二阶项消失时，可考察更高阶项。例如 $U=x^4$ 与 $U=-x^4$ 在原点的二阶导数均为零，但前者在原点稳定，后者不稳定。

**稳定平衡位置附近的小振动**　若 $U''(x_0)>0$，将近似的力代入牛顿第二定律，得 $m\ddot\xi\approx-U''(x_0)\xi$，即

$$
\ddot\xi+\frac{U''(x_0)}m\xi\approx0.
$$

与简谐振动方程 $\ddot\xi+\omega^2\xi=0$ 比较，得到小振动的角频率和周期

$$
\boxed{\omega=\sqrt{\frac{U''(x_0)}m},\qquad
T=2\pi\sqrt{\frac m{U''(x_0)}}}
$$

**多维平衡的判据**　在光滑势能场中，平衡点 $\mathbf r_0$ 满足 $\nabla U(\mathbf r_0)=\mathbf0$，即各方向的合力分量均为零。设位置有 $n$ 个坐标 $x_1,\ldots,x_n$，势能对这些坐标的二阶偏导数组成的矩阵称为 Hessian 矩阵，记为

$$
H=\left(\frac{\partial^2 U}{\partial x_i\partial x_j}\right)_{n\times n}.
$$

记偏离平衡点的位移为 $\boldsymbol\xi$。由于平衡点处梯度为零，泰勒展开的一次项消失，保留到二次项得

$$
\Delta U\approx\tfrac12\boldsymbol\xi^{\mathsf T}H(\mathbf r_0)\boldsymbol\xi.
$$

右端是关于位移的二次型。若 Hessian 矩阵正定，即对任意非零位移该二次型都为正，则充分小的非零位移都会使势能增大，故平衡稳定。
