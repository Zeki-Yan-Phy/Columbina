---
title: "振动与波"
cssclasses:
  - columbina-note
modified: 2026-12-08
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 1005
---

## 简谐振动的描述与能量

**简谐振动与准弹性力**

**平衡位置与回复力** 平衡位置是系统静止在该处时，沿允许运动方向的合力（转动时为相应的合力矩）为零的位置。以平衡位置为原点，记有符号位移为 $x$。系统偏离平衡位置后，指向平衡位置的净力称为回复力。若回复力满足 $F=-kx$（$k>0$），即大小与位移的绝对值成正比，称为**准弹性力**。若这个关系只在平衡位置附近近似成立，则可用它描述小振幅运动。

**简谐振动** 位移随时间按正弦或余弦规律变化的振动称为简谐振动。对于一维恒质量质点，净回复力为准弹性力正是简谐振动的动力学判据。

由牛顿第二定律 $m\ddot x=-kx$。两边除以 $m$，令 $\omega_0^2=k/m$，得

$$
\boxed{\ddot x+\omega_0^2x=0,\qquad \omega_0=\sqrt{k/m}.}
$$

**推导** 代入试解 $x=e^{rt}$ 并约去非零因子 $e^{rt}$，得 $r^2+\omega_0^2=0$，故特征根为 $r=\pm i\omega_0$，因此

$$
x(t)=C_1\cos\omega_0t+C_2\sin\omega_0t
=A\cos(\omega_0t+\varphi).
$$

对非零振幅的解，$A$ 是离平衡位置的最大距离，称为**振幅**。$\omega_0 t+\varphi$ 称为**相位**，说明振动处于一个周期的哪个阶段，给定振幅后可确定当时的位移和速度。$t=0$ 时的相位 $\varphi$ 称为初相位。角频率 $\omega_0$ 是相位对时间的变化率。完成一次全振动所需的时间称为周期 $T$，单位时间内完成的振动次数称为频率 $f$。相位每增加 $2\pi$ 完成一次全振动，故 $T=2\pi/\omega_0$、$f=1/T$。若 $x(0)=x_0$、$\dot x(0)=v_0$，代入通解及其导数得

$$
\begin{gathered}
C_1=x_0,\quad C_2=v_0/\omega_0,\\
A\cos\varphi=x_0,\quad -A\omega_0\sin\varphi=v_0.
\end{gathered}
$$

所以 $A=\sqrt{x_0^2+(v_0/\omega_0)^2}$，初相位由正弦和余弦共同定象限。若 $A=0$，质点静止在平衡位置。

**位移、速度与加速度的相位关系**　记 $\psi=\omega_0t+\varphi$，对位移 $x=A\cos\psi$ 依次求导，得

$$
\begin{aligned}
v&=-A\omega_0\sin\psi\\
&=A\omega_0\cos(\psi+\pi/2),\\
a&=-A\omega_0^2\cos\psi\\
&=A\omega_0^2\cos(\psi+\pi).
\end{aligned}
$$

速度的相位比位移超前 $\pi/2$，加速度的相位比位移超前 $\pi$，即加速度与位移反相。速率和加速度大小的最大值分别为

$$
\boxed{v_{\max}=A\omega_0,\qquad a_{\max}=A\omega_0^2}.
$$

质点经过平衡位置时，速率最大，加速度为零。到达振动两端时，速度为零，加速度大小最大，方向指向平衡位置。

**典型模型** 水平弹簧振子的回复力为 $-kx$。竖直悬挂时，设伸长量 $s$ 向下为正，则 $m\ddot s=mg-ks$，取 $x=s-mg/k$ 后仍得 $m\ddot x=-kx$。复摆是能绕固定水平轴摆动的刚体。设质量 $m$、悬轴到质心的距离 $\ell_c>0$、对悬轴的转动惯量 $I$，以竖直向下为角度零点。重力的力臂为 $\ell_c|\sin\theta|$，力矩指向平衡方向，故轴向力矩为 $-mg\ell_c\sin\theta$。列转动方程，再在小角度近似下除以 $I$，得

$$
I\ddot\theta=-mg\ell_c\sin\theta,\qquad
\omega_0^2\simeq \frac{mg\ell_c}{I}\quad (|\theta|\ll1).
$$

这里使用 $\sin\theta\simeq\theta$，角度以弧度计。单摆对应 $I=m\ell^2$、$\ell_c=\ell$，因此 $\omega_0\simeq\sqrt{g/\ell}$；其沿弧线的位移为 $s=\ell\theta$，切向重力近似为 $-(mg/\ell)s$。

扭摆由悬挂在弹性细丝下的刚体构成，刚体可绕细丝所在的竖直轴转动。在扭转角较小的弹性范围内，细丝产生的回复力矩与扭转角成正比，方向与角位移相反，即 $\tau=-\kappa\theta$。其中 $\kappa$ 为扭转系数，表示单位扭转角对应的回复力矩大小。

设刚体对转轴的转动惯量为 $I$。重力对竖直转轴的力矩为零，忽略阻尼，由定轴转动方程得

$$
I\ddot\theta=-\kappa\theta,\qquad
\ddot\theta+\frac{\kappa}{I}\theta=0.
$$

与简谐振动方程比较，得

$$
\boxed{\omega_0=\sqrt{\frac{\kappa}{I}},\qquad
T=2\pi\sqrt{\frac I\kappa}}.
$$

扭摆的回复力矩来自细丝的弹性形变，因此在这一模型中，周期与重力加速度无关。

**简谐振动的描述方法**

同一振动可用位移随时间变化的图像、旋转矢量的投影或复数的实部表示。对 $x(t)=A\cos(\omega t+\varphi)$，三种方法采用同一个相位约定。

1. **$x$--$t$ 图像法** 横轴为时间、纵轴为位移。振幅是最大位移的绝对值，周期可由相邻波峰的时间差读出。曲线斜率为速度，斜率的变化率为加速度。

1. **振幅矢量法** 在平面内画长为 $A$ 的矢量，从横轴正向量起的初始角为 $\varphi$，再以角速度 $\omega$ 逆时针转动。在横轴上的投影即 $x(t)$。同频振动的矢量以同一角速度转动，矢量间的夹角保持不变，可用来跟踪相位差。

1. **复数法** 以 $\widetilde A=Ae^{i\varphi}$ 表示复振幅，由欧拉公式

   $$
   \boxed{x(t)=\operatorname{Re}(\widetilde A e^{i\omega t}).}
   $$

   因为求导使 $e^{i\omega t}$ 乘上 $i\omega$，速度和加速度分别由复表达式乘 $i\omega$ 与 $-\omega^2$ 后取实部得到。同频振动可先在复平面上相加，再取实部。

**谐振子的能量**

谐振子是做简谐振动的系统。对无耗散的一维谐振子，动能 $E_k$ 由瞬时速度决定，势能 $U$ 来自回复力，总机械能 $E=E_k+U$ 守恒。

取平衡位置为势能零点。由势能差等于回复力做功的负值，

$$
U(x)=-\int_0^xF(s)\,ds=\int_0^xks\,ds=\tfrac12 kx^2.
$$

记振动相位为 $\psi=\omega_0t+\varphi$。将位移 $x=A\cos\psi$ 和速度 $v=-A\omega_0\sin\psi$ 分别代入势能和动能的表达式，利用 $m\omega_0^2=k$，得

$$
\begin{aligned}
U&=\tfrac12 kA^2\cos^2\psi,\\
E_k&=\tfrac12 kA^2\sin^2\psi,\\
E&=E_k+U=\tfrac12 kA^2.
\end{aligned}
$$

由二倍角公式，

$$
\begin{aligned}
E_k&=\tfrac E2[1-\cos(2\omega_0t+2\varphi)],\\
U&=\tfrac E2[1+\cos(2\omega_0t+2\varphi)].
\end{aligned}
$$

动能与势能交替增减，变化角频率均为 $2\omega_0$，故变化周期均为 $T/2$。一个振动周期内，余弦项的平均值为零，即

$$
\frac1T\int_0^T\cos(2\omega_0t+2\varphi)\,dt=0.
$$

因此

$$
\boxed{\overline{E_k}=\overline U=\frac E2}.
$$

由 $E_k=E-U$ 得 $|v|=\omega_0\sqrt{A^2-x^2}$，速度的正负还由运动方向决定。

**稳定平衡附近的小振动** 对一维保守系统，若 $U'(x_0)=0$ 且 $U''(x_0)>0$，取 $\xi=x-x_0$，则

$$
\begin{gathered}
U(x_0+\xi)\simeq U(x_0)+\tfrac12 U''(x_0)\xi^2,\\
F\simeq-U''(x_0)\xi.
\end{gathered}
$$

力的线性项来自 $F=-U'(x_0+\xi)\simeq-U''(x_0)\xi$，代入 $m\ddot\xi=F$，得 $\ddot\xi+[U''(x_0)/m]\xi\simeq0$。因此小振动满足 $\boxed{\omega_0^2=U''(x_0)/m}$（线性近似）。圆轨道的径向小振动使用相同方法，只需换成有效势 $U_{\mathrm{eff}}$。

## 振动的合成与分解

**合成**是把分振动造成的位移相加，得到总位移。**分解**是把同一个振动写成若干分振动之和。以下先讨论同一直线上分振动的代数和，再讨论两个垂直方向上位移的合成。

**同方向同频率** 对 $x_j=A_j\cos(\omega t+\varphi_j)$，复振幅相加 $\widetilde A=\widetilde A_1+\widetilde A_2$。把 $\widetilde A$ 与其共轭相乘，得

$$
|\widetilde A|^2=A_1^2+A_2^2+
A_1A_2\bigl(e^{i(\varphi_2-\varphi_1)}+e^{-i(\varphi_2-\varphi_1)}\bigr).
$$

由 $e^{i\delta}+e^{-i\delta}=2\cos\delta$，有

$$
\boxed{A^2=A_1^2+A_2^2+2A_1A_2\cos(\varphi_2-\varphi_1)} .
$$

当 $\widetilde A\ne0$ 时，合振动的初相位 $\varphi$ 是合复振幅的辐角。将复振幅相加的关系写成

$$
Ae^{i\varphi}=A_1e^{i\varphi_1}+A_2e^{i\varphi_2}.
$$

由欧拉公式，分别比较两边的实部和虚部，得

$$
\begin{aligned}
A\cos\varphi&=A_1\cos\varphi_1+A_2\cos\varphi_2,\\
A\sin\varphi&=A_1\sin\varphi_1+A_2\sin\varphi_2.
\end{aligned}
$$

当 $A\cos\varphi\ne0$ 时，用第二式除以第一式，得

$$
\boxed{\tan\varphi=\frac{A_1\sin\varphi_1+A_2\sin\varphi_2}
{A_1\cos\varphi_1+A_2\cos\varphi_2}}.
$$

初相位所在的象限由正弦和余弦的符号共同确定。若合振幅为零，合振动的初相位没有确定意义。

记相位差为 $\delta=\varphi_2-\varphi_1$，由合振幅公式可得

| 相位关系 | 相位差（模 $2\pi$） | 合振幅 |
| --- | --- | --- |
| 同相 | $0$ | $A_1+A_2$ |
| 反相 | $\pi$ | $\lvert A_1-A_2\rvert$ |
| 相差四分之一周期 | $\pm\pi/2$ | $\sqrt{A_1^2+A_2^2}$ |

由于 $-1\le\cos\delta\le1$，合振幅的取值范围为

$$
\boxed{|A_1-A_2|\le A\le A_1+A_2}.
$$

若要将一个振动分解，利用恒等式
$A\cos(\omega t+\varphi)=A\cos\varphi\cos\omega t-A\sin\varphi\sin\omega t$，
可把振动分解成两个相位差为 $\pi/2$ 的分量。

**拍与拍频** 两个近频振动叠加后，合振幅周期性增强和减弱的现象称为拍。振幅包络描述合振幅慢变的大小，拍频 $f_{\mathrm b}$ 是每秒出现的包络峰数，有 $f_{\mathrm b}=|f_1-f_2|$。以等振幅、初相位均为零的情形推导，由和差化积得

$$
x=2A\cos\!\left(\frac{\omega_1-\omega_2}{2}t\right)
\cos\!\left(\frac{\omega_1+\omega_2}{2}t\right).
$$

包络是第一个余弦因子乘 $2A$ 后的绝对值。相邻峰值之间，差相位 $(\omega_1-\omega_2)t$ 改变的大小为 $2\pi$，故 $\boxed{f_{\mathrm b}=|f_1-f_2|}$。

**李萨如图形** 两个垂直方向的简谐振动合成后，其平面轨迹称为李萨如图形。若同频，设 $X=x/A=\cos\omega t$，$Y=y/B=\cos(\omega t+\delta)$，由 $Y-X\cos\delta=-\sin\omega t\sin\delta$ 消去时间：

$$
X^2+Y^2-2XY\cos\delta=\sin^2\delta.
$$

一般为椭圆，$\delta=0$ 或 $\pi$ 时为线段，$\delta=\pm\pi/2$ 且 $A=B$ 时为圆。异频时，若频率比为有理数，两方向存在共同周期，轨迹闭合。

## 阻尼振动

**阻尼**是使振动机械能耗散的作用，受到阻尼的振动称为阻尼振动。在线性阻尼模型中，阻尼力 $-b\dot x$ 总与速度方向相反，$b>0$ 为阻尼系数，等于阻尼力大小与速率之比。**固有角频率** $\omega_0$ 是同一系统去掉阻尼和外驱动力后自由振动的角频率。质量块沿运动方向受到回复力 $-kx$ 和阻尼力 $-b\dot x$，故 $m\ddot x=-kx-b\dot x$。两边除以 $m$，移项得

$$
\ddot x+2\gamma\dot x+\omega_0^2x=0,\qquad
\gamma=\frac b{2m},\quad \omega_0=\sqrt{\frac km}.
$$

$\gamma$ 是衰减常数。代入试解 $e^{rt}$ 并约去非零指数因子，得特征方程 $r^2+2\gamma r+\omega_0^2=0$，故特征根为 $r=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$。

1. **欠阻尼**（$\gamma<\omega_0$）　特征根为一对共轭复根 $r=-\gamma\pm i\omega_d$，其中 $\omega_d=\sqrt{\omega_0^2-\gamma^2}$ 为阻尼振动角频率，故

   $$
   x=Ae^{-\gamma t}\cos(\omega_dt+\varphi).
   $$

   振幅包络为 $Ae^{-\gamma t}$。时间每增加 $1/\gamma$，指数因子就乘以 $e^{-1}$，因此包络衰减为原来的 $1/e$。

   余弦因子的相位每增加 $2\pi$，质点就完成一次往复运动。所需的时间称为准周期，

   $$
   \boxed{T_d=\frac{2\pi}{\omega_d}=\frac{2\pi}{\sqrt{\omega_0^2-\gamma^2}}}.
   $$

   由于 $\omega_d<\omega_0$，准周期大于无阻尼振动的固有周期。经过一个准周期，余弦因子恢复原值，而振幅继续衰减，故 $x(t+T_d)=e^{-\gamma T_d}x(t)$。因此欠阻尼振动不具有严格的周期性。

1. **临界阻尼**（$\gamma=\omega_0$） $x=(C_1+C_2t)e^{-\gamma t}$，对应重复实根。

1. **过阻尼**（$\gamma>\omega_0$） $x=C_1e^{r_1t}+C_2e^{r_2t}$，两个实根都为负，运动无周期振荡。

**阻尼振动的能量衰减**　对机械能 $E=\frac12m\dot x^2+\frac12kx^2$ 求时间导数，利用运动方程 $m\ddot x+kx=-b\dot x$，得

$$
\begin{aligned}
\frac{dE}{dt}&=m\dot x\ddot x+kx\dot x\\
&=\dot x(m\ddot x+kx)\\
&=-b\dot x^2\le0.
\end{aligned}
$$

机械能的减少来自阻尼力做负功。对于欠阻尼振动，将 $x(t+T_d)=e^{-\gamma T_d}x(t)$ 两边对时间求导，得

$$
\dot x(t+T_d)=e^{-\gamma T_d}\dot x(t).
$$

经过一个准周期，位移与速度均变为原来的 $e^{-\gamma T_d}$ 倍。势能与动能分别正比于位移和速度的平方，故

$$
\boxed{E(t+T_d)=E(t)e^{-2\gamma T_d}}.
$$

每经过一个准周期，机械能都乘以同一因子 $e^{-2\gamma T_d}$。连续经过 $n$ 个准周期，便有

$$
E(t+nT_d)=E(t)e^{-2\gamma nT_d}.
$$

这一关系比较的是振动相位相同的各个时刻。记一个准周期内损失的机械能为 $\Delta E=E(t)-E(t+T_d)$，则

$$
\frac{\Delta E}{E(t)}=1-e^{-2\gamma T_d}.
$$

弱阻尼时，$\gamma T_d\ll1$，利用 $e^{-x}\simeq1-x$，得 $\Delta E/E(t)\simeq2\gamma T_d$。此时机械能在一个准周期内变化很小，其周期平均值近似按 $e^{-2\gamma t}$ 衰减。

**品质因数**　品质因数 $Q$ 衡量振动系统储存能量相对于耗散能量的大小。在线性阻尼模型中，定义

$$
\boxed{Q=\frac{\omega_0}{2\gamma}=\frac{m\omega_0}{b}}.
$$

弱阻尼时，$T_d\simeq2\pi/\omega_0$，故

$$
\frac{\Delta E}{E}\simeq2\gamma T_d
\simeq\frac{4\pi\gamma}{\omega_0}=\frac{2\pi}{Q}.
$$

因此

$$
\boxed{Q\simeq2\pi\frac E{\Delta E}}.
$$

品质因数越大，每个周期内损失的机械能占比越小。

## 受迫振动、稳态解与共振

**模型与定义** 取质量为 $m$ 的质量块，记其相对弹簧平衡位置的位移为 $x$，弹簧劲度系数为 $k>0$，线性阻尼系数为 $b>0$。在此系统上施加周期外力 $F_0\cos\Omega t$，其中 $F_0>0$ 是驱动力振幅，$\Omega>0$ 是驱动角频率。周期外力持续驱动下的振动称为受迫振动。

沿运动方向列牛顿第二定律 $m\ddot x=-kx-b\dot x+F_0\cos\Omega t$。移项并除以 $m$，令 $\omega_0=\sqrt{k/m}$、$\gamma=b/(2m)$，得

$$
\boxed{\ddot x+2\gamma\dot x+\omega_0^2x=(F_0/m)\cos\Omega t}.
$$

总解是齐次方程的通解加上一个周期特解。因 $b>0$，齐次解随时间衰减，称为**瞬态解**。长期留下的周期特解称为**稳态解**。

**稳态振幅和相位** 用复驱动力 $F_0e^{i\Omega t}$ 求解，设 $z=\widetilde X e^{i\Omega t}$，实际位移为 $x_s=\operatorname{Re}z$。求导得

$$
\dot z=i\Omega\widetilde X e^{i\Omega t},\qquad
\ddot z=-\Omega^2\widetilde X e^{i\Omega t}.
$$

代入复方程并约去 $e^{i\Omega t}$，得

$$
(\omega_0^2-\Omega^2+2i\gamma\Omega)\widetilde X=F_0/m .
$$

写 $\widetilde X=A_se^{-i\delta}$。对等式取模求振幅，对复位移取实部，得到

$$
\begin{gathered}
\boxed{A_s=\frac{F_0/m}{\sqrt{(\omega_0^2-\Omega^2)^2+4\gamma^2\Omega^2}}},\\
x_s=A_s\cos(\Omega t-\delta).
\end{gathered}
$$

相位滞后 $\delta$ 是 $\omega_0^2-\Omega^2+2i\gamma\Omega$ 的辐角，由实部和虚部定象限。低频时 $\delta$ 接近零，$\Omega=\omega_0$ 时实部为零且虚部为正，故 $\delta=\pi/2$，高频时 $\delta$ 趋近 $\pi$。

**位移共振** 改变驱动频率时，稳态位移振幅达到峰值的现象称为位移共振。固定 $F_0$，要使 $A_s$ 最大，等价于使分母的平方 $D(\Omega)$ 最小。

$$
\begin{aligned}
D(\Omega)&=(\omega_0^2-\Omega^2)^2+4\gamma^2\Omega^2,\\
D'(\Omega)&=-4\Omega(\omega_0^2-\Omega^2)+8\gamma^2\Omega\\
&=4\Omega(\Omega^2-\omega_0^2+2\gamma^2).
\end{aligned}
$$

若 $0<\gamma<\omega_0/\sqrt2$，$D'$ 在正根两侧由负变正，所以位移振幅在 $\boxed{\Omega_{\mathrm p}=\sqrt{\omega_0^2-2\gamma^2}}$ 达到峰值。若 $\gamma\ge\omega_0/\sqrt2$，则 $D'(\Omega)>0$ 对所有 $\Omega>0$ 成立，故没有非零频率的位移振幅峰。$\Omega_{\mathrm p}$ 是驱动频率扫描中的振幅峰值位置，$\omega_d$ 是欠阻尼自由振动角频率，$\omega_0$ 是无阻尼固有角频率。

**速度共振**　仍取 $b>0$。对稳态位移 $x_s=A_s\cos(\Omega t-\delta)$ 求导，得

$$
v_s=-\Omega A_s\sin(\Omega t-\delta).
$$

速度振幅为 $V_s=\Omega A_s$。代入稳态位移振幅公式，再将分子、分母同除以 $\Omega>0$，得

$$
\begin{aligned}
V_s&=\frac{F_0\Omega/m}
{\sqrt{(\omega_0^2-\Omega^2)^2+4\gamma^2\Omega^2}}\\
&=\frac{F_0/m}
{\sqrt{(\omega_0^2/\Omega-\Omega)^2+4\gamma^2}}.
\end{aligned}
$$

固定驱动力振幅 $F_0$，当 $\omega_0^2/\Omega-\Omega=0$ 时，分母最小，速度振幅达到最大值，称为速度共振。解得

$$
\boxed{\Omega_{\mathrm v}=\omega_0,\qquad
V_{\max}=\frac{F_0}{2m\gamma}=\frac{F_0}{b}}.
$$

此时位移相对于驱动力滞后 $\pi/2$，而速度相对于位移超前 $\pi/2$，因此速度与驱动力同相。

**平均功率与功率共振**　驱动力的瞬时功率为 $P(t)=F(t)v(t)$。将受迫振动方程 $m\ddot x+b\dot x+kx=F(t)$ 两边乘以 $\dot x$，得

$$
m\ddot x\dot x+kx\dot x+b\dot x^2=F(t)\dot x.
$$

前两项之和正是机械能的时间变化率，故

$$
\frac{dE}{dt}+bv^2=P(t).
$$

稳态振动经过一个驱动周期 $T=2\pi/\Omega$ 后，位移和速度均恢复原值，机械能也恢复原值，因此

$$
\overline{\frac{dE}{dt}}=\frac{E(t+T)-E(t)}T=0.
$$

对功率关系取周期平均，得 $\overline P=b\overline{v^2}$。这表明稳态下驱动力提供的平均功率恰好补偿阻尼消耗的平均功率。稳态速度按正弦规律变化，故 $\overline{v^2}=V_s^2/2$，于是

$$
\boxed{\overline P=\frac12 bV_s^2}.
$$

平均功率与速度振幅的平方成正比，二者同时达到最大值。平均功率达到最大值的现象称为功率共振。由 $V_{\max}=F_0/b$，得

$$
\boxed{\Omega_{\mathrm P}=\omega_0,\qquad
\overline P_{\max}=\frac{F_0^2}{2b}}.
$$

在驱动力振幅恒定的线性阻尼模型中，速度共振与功率共振均发生在固有角频率处。存在非零频率的位移共振峰时，其对应的角频率则小于固有角频率。

若严格无阻尼且 $\Omega=\omega_0$，由

$$
\left(\frac{d^2}{dt^2}+\omega_0^2\right)[t\sin(\omega_0t)]
=2\omega_0\cos(\omega_0t)
$$

可得特解 $x_p=[F_0/(2m\omega_0)]t\sin(\omega_0t)$。振幅随时间增大，因此没有有限振幅的周期稳态。

## 二自由度振动

若确定系统位形需要两个独立坐标，系统就有两个自由度。**简正模态**是各坐标由同一个简谐时间因子乘以各自固定系数的运动，因而各坐标以同一频率振动，位移之比固定。

两个质量均为 $m$ 的物块在光滑水平直线上运动。各物块分别通过劲度为 $k$ 的弹簧连接外侧固定端，两物块之间用劲度为 $k_c$ 的弹簧连接。记两物块相对平衡位置的位移为 $x_1,x_2$，统一取向右为正。中间弹簧的长度改变量为 $x_2-x_1$，对左、右物块的附加力分别为 $k_c(x_2-x_1)$、$-k_c(x_2-x_1)$。平衡时的各作用力已经抵消，所以

$$
\begin{gathered}
m\ddot x_1=-kx_1+k_c(x_2-x_1),\\
m\ddot x_2=-kx_2-k_c(x_2-x_1).
\end{gathered}
$$

将位移项移到左边并按系数排列，得

$$
\begin{gathered}
m\ddot{\mathbf x}+K\mathbf x=0,\\
K=\begin{bmatrix}k+k_c&-k_c\\-k_c&k+k_c\end{bmatrix},
\quad \mathbf x=\begin{bmatrix}x_1\\x_2\end{bmatrix}.
\end{gathered}
$$

**简正模态的求解**　在简正模态下，两个物块的位移具有相同的简谐时间因子，故设

$$
\mathbf x=\mathbf a\cos(\omega t+\varphi),\qquad
\mathbf a=\begin{bmatrix}a_1\\a_2\end{bmatrix}.
$$

$a_1,a_2$ 的绝对值给出两物块的振幅，符号决定它们的位移方向是否相同。由 $\ddot{\mathbf x}=-\omega^2\mathbf x$，代入运动方程并比较余弦项的系数，得

$$
K\mathbf a=m\omega^2\mathbf a,\qquad
(K-m\omega^2I)\mathbf a=\mathbf0.
$$

这里 $I$ 为二阶单位矩阵。若 $\mathbf a=\mathbf0$，两物块均静止在平衡位置。要使系统发生振动，该齐次线性方程组必须有非零解，因此系数行列式为零：

$$
\begin{vmatrix}
k+k_c-m\omega^2&-k_c\\
-k_c&k+k_c-m\omega^2
\end{vmatrix}=0.
$$

展开并利用平方差公式，得

$$
\begin{aligned}
(k+k_c-m\omega^2)^2-k_c^2&=0,\\
(k-m\omega^2)(k+2k_c-m\omega^2)&=0.
\end{aligned}
$$

故两个简正模态的角频率分别为

$$
\boxed{\omega_+=\sqrt{\frac km},\qquad
\omega_-=\sqrt{\frac{k+2k_c}{m}}}.
$$

1. 同相模态。将 $m\omega_+^2=k$ 代回特征方程组，得 $k_c(a_1-a_2)=0$。由于 $k_c>0$，有 $a_1=a_2$，可取

   $$
   \mathbf a_+=\begin{bmatrix}1\\1\end{bmatrix},\quad K\mathbf a_+=k\mathbf a_+.
   $$

   两物块始终具有相同的位移，中间弹簧的长度不变，因此不产生附加回复力。

2. 反相模态。将 $m\omega_-^2=k+2k_c$ 代回特征方程组，得 $-k_c(a_1+a_2)=0$。因此 $a_1=-a_2$，可取

   $$
   \mathbf a_-=\begin{bmatrix}1\\-1\end{bmatrix},\quad K\mathbf a_-=(k+2k_c)\mathbf a_-.
   $$

   两物块的位移大小相等、方向相反。中间弹簧的长度改变量大小为单个物块位移大小的两倍，因而产生附加回复力，使反相模态的频率高于同相模态。

**简正坐标与运动方程的解耦**　两个模态向量的内积为 $1\times1+1\times(-1)=0$，因此它们相互正交。两个非零正交向量线性无关，故任意位移向量均可唯一分解为

$$
\mathbf x=q_+\begin{bmatrix}1\\1\end{bmatrix}
+q_-\begin{bmatrix}1\\-1\end{bmatrix}.
$$

$q_+,q_-$ 分别表示两个模态对实际位移的贡献，称为简正坐标。比较两边的分量，得

$$
x_1=q_++q_-,\qquad x_2=q_+-q_-.
$$

同相模态对两个位移的贡献相同，反相模态的贡献恰好相反。因此两式相加消去 $q_-$，相减消去 $q_+$，得

$$
\boxed{q_+=\frac{x_1+x_2}{2},\qquad q_-=\frac{x_1-x_2}{2}}.
$$

将原来的两个运动方程相加，中间弹簧的作用力相互抵消，得

$$
m(\ddot x_1+\ddot x_2)=-k(x_1+x_2).
$$

将第一个运动方程减去第二个，得

$$
m(\ddot x_1-\ddot x_2)=-(k+2k_c)(x_1-x_2).
$$

分别代入简正坐标的定义，利用两个模态的角频率公式，得

$$
\boxed{\begin{aligned}
\ddot q_++\omega_+^2q_+&=0,\\
\ddot q_-+\omega_-^2q_-&=0.
\end{aligned}}
$$

原方程中每个物块的加速度都与两个物块的位移有关。引入简正坐标后，每个方程只包含一个未知函数，可以分别求解。这一过程称为解耦。

**一般运动与初始条件**　设两物块的初始位移和初始速度分别为

$$
\begin{aligned}
x_1(0)&=x_{10},&x_2(0)&=x_{20},\\
\dot x_1(0)&=v_{10},&\dot x_2(0)&=v_{20}.
\end{aligned}
$$

由简正坐标的定义及其时间导数，得

$$
\begin{aligned}
q_+(0)&=\frac{x_{10}+x_{20}}2,\\
q_-(0)&=\frac{x_{10}-x_{20}}2,\\
\dot q_+(0)&=\frac{v_{10}+v_{20}}2,\\
\dot q_-(0)&=\frac{v_{10}-v_{20}}2.
\end{aligned}
$$

这相当于将初始位移和初始速度分别在两个正交模态方向上分解。两个简正坐标分别满足简谐振动方程，利用前面由初始条件确定简谐振动解的方法，得

$$
\begin{aligned}
q_+(t)&=q_+(0)\cos\omega_+t\\
&\quad+\frac{\dot q_+(0)}{\omega_+}\sin\omega_+t,\\
q_-(t)&=q_-(0)\cos\omega_-t\\
&\quad+\frac{\dot q_-(0)}{\omega_-}\sin\omega_-t.
\end{aligned}
$$

最后将两个模态叠加，得到两物块的实际运动：

$$
\boxed{\begin{aligned}
x_1(t)&=q_+(t)+q_-(t),\\
x_2(t)&=q_+(t)-q_-(t).
\end{aligned}}
$$

当某一简正坐标的初始值和初始速度同时为零时，该模态始终不参与振动。若另一模态被激发，系统就只按该模态振动。一般初始条件下，两种模态同时存在，每个物块的运动都是两个不同频率的简谐振动的叠加。

## 机械波与波动方程

**机械波**　两个物块由弹簧连接时，一个物块的位移会通过弹簧改变另一个物块的受力。把许多物块依次连接起来，局部扰动便能逐个传向远处。当相邻质点的间距远小于扰动的典型空间尺度时，可以把介质看成连续体，用位置连续变化的函数描述各处的振动。

机械扰动在介质中的传播称为机械波。介质各部分之间的弹性作用使邻近部分受到扰动，惯性使它们的运动随时间逐渐改变。传播过程中，各质点在各自的平衡位置附近振动，扰动和能量则可以传向远处。质点振动方向垂直于传播方向的波称为横波，平行于传播方向的波称为纵波。

**波函数与波形图**　以绷紧的细弦为例，取弦上质点的平衡位置为 $x$，该质点在时刻 $t$ 的横向位移为 $y(x,t)$。给出各处、各时刻位移的函数称为波函数，表达具体波动的关系式也称为波的运动学方程。

固定 $x$，得到该质点的振动图（$y$–$t$ 图），其斜率 $\partial_t y$ 是质点的横向速度。固定 $t$，得到整根弦在该时刻的波形图（$y$–$x$ 图），其斜率 $\partial_x y$ 是弦在该处的切线斜率。这里 $\partial_t$ 和 $\partial_x$ 分别表示保持另一变量不变，对时间和位置求偏导。

**由弦元受力推导波动方程**　波函数描述具体的运动，波动方程则给出这种运动必须满足的局部动力学规律。

取均匀绷紧的细弦，设线密度为 $\mu$，张力大小近似为常数 $\mathcal T$。设振幅足够小，使弦的斜率 $|\partial y/\partial x|\ll1$，忽略弦元沿弦方向的运动。取平衡位置从 $x$ 到 $x+\Delta x$ 的一小段弦，如图中绿色部分所示。

![弦元受力及两端张力的横向分量](./wave-string.svg)

设弦元左、右两端沿 $+x$ 的切线倾角分别为 $\theta_L,\theta_R$。右端张力沿切线正向指向右侧，横向分量为 $\mathcal T\sin\theta_R$。左端张力与左端切线的正向相反，指向左侧，横向分量为 $-\mathcal T\sin\theta_L$。图中橙色箭头表示这两个分量，故 $F_y=\mathcal T(\sin\theta_R-\sin\theta_L)$。小斜率下 $\sin\theta\simeq\tan\theta=\partial_x y$，故横向合力为

$$
F_y\simeq\mathcal T\left[
\frac{\partial y}{\partial x}(x+\Delta x,t)
-\frac{\partial y}{\partial x}(x,t)\right].
$$

弦元质量为 $\mu\Delta x$，由牛顿第二定律，$F_y\simeq\mu\Delta x\,\partial_t^2y(x,t)$。将上式代入并除以 $\Delta x$，得

$$
\mu\,\partial_t^2y(x,t)\simeq\mathcal T
\frac{\partial_x y(x+\Delta x,t)-\partial_x y(x,t)}{\Delta x}.
$$

令 $\Delta x\to0$，右侧的斜率差商趋于 $\partial_x^2y$，故

$$
\mu\frac{\partial^2 y}{\partial t^2}
=\mathcal T\frac{\partial^2 y}{\partial x^2},
\qquad
\boxed{c=\sqrt{\frac{\mathcal T}{\mu}}}.
$$

在小斜率近似下，$\partial_x^2y$ 近似表示弦的有符号曲率。对相同长度的微小弦元，弦弯曲得越厉害，两端张力方向的差别就越大，弦元的横向加速度也越大。用上式定义的 $c$ 改写，得到一维波动方程

$$
\boxed{\frac{\partial^2 y}{\partial t^2}
=c^2\frac{\partial^2 y}{\partial x^2}}.
$$

**一维波动方程的通解**　为把时间和位置的二阶导数化为一个混合偏导数，引入特征变量

$$
\xi=x-ct,\qquad\eta=x+ct.
$$

由两式相加、相减，得 $x=(\xi+\eta)/2$，$t=(\eta-\xi)/(2c)$。因此可以把同一位移写成 $y(x,t)=U(\xi,\eta)$。以下用下标表示对相应变量求偏导。由链式法则，

$$
\begin{aligned}
y_x&=U_\xi+U_\eta,\\
y_t&=-cU_\xi+cU_\eta.
\end{aligned}
$$

对 $U_\xi$ 和 $U_\eta$ 分别再用一次链式法则。假设二阶偏导连续，则 $U_{\xi\eta}=U_{\eta\xi}$，故

$$
\begin{aligned}
y_{xx}&=U_{\xi\xi}+2U_{\xi\eta}+U_{\eta\eta},\\
y_{tt}&=c^2(U_{\xi\xi}-2U_{\xi\eta}+U_{\eta\eta}).
\end{aligned}
$$

代回波动方程，得

$$
y_{tt}-c^2y_{xx}=-4c^2U_{\xi\eta}=0.
$$

由于 $c>0$，有 $\partial_\eta U_\xi=0$，即 $U_\xi$ 与 $\eta$ 无关，可写为 $U_\xi=f(\xi)$。保持 $\eta$ 不变，对 $\xi$ 积分，得

$$
U=F(\xi)+G(\eta),\qquad F'=f.
$$

这里的积分常数可以随 $\eta$ 改变，因为任何只含 $\eta$ 的函数对 $\xi$ 求偏导都为零。换回原变量，得到通解

$$
\boxed{y(x,t)=F(x-ct)+G(x+ct).}
$$

具体的解由初始条件和边界条件确定。

**恒速平移的波形**　波形整体向某一方向推进的波称为行波。第一项在 $t=0$ 时的波形是 $F(x)$。经过时间 $t$，在 $x$ 处看到的是原来 $x-ct$ 处的位移。跟踪同一个波峰时，$x-ct$ 保持不变，故波峰以速率 $c$ 向右移动。同理，$G(x+ct)$ 表示初始波形 $G(x)$ 以速率 $c$ 向左移动。

因此 $c=\sqrt{\mathcal T/\mu}$ 是弦波的传播速率。线密度一定时，张力越大，波速越大。张力一定时，线密度越大，波速越小。保持形状平移是这里每一列单向行波的性质，两列反向行波叠加后的波形却可随时间改变。

反过来，对右行波 $y=F(\xi)$ 求导，有

$$
\frac{\partial^2 y}{\partial t^2}=c^2F''(\xi),\qquad
\frac{\partial^2 y}{\partial x^2}=F''(\xi).
$$

对左行波 $y=G(\eta)$，两次时间求导产生因子 $(+c)^2$，故 $y_{tt}=c^2G''(\eta)$，$y_{xx}=G''(\eta)$。分别消去 $F''$ 和 $G''$，可见两列行波各自都满足波动方程。

**叠加原理**　若 $y_1,y_2$ 分别满足同一个线性齐次波动方程，则对任意常数 $a,b$，有

$$
\begin{aligned}
\partial_t^2(ay_1+by_2)
&=a\partial_t^2y_1+b\partial_t^2y_2\\
&=c^2\partial_x^2(ay_1+by_2).
\end{aligned}
$$

因此两列波相遇时，位移相加所得的波仍满足同一方程。有边界约束时，合成波还须满足相应的边界条件。

## 行波及其传播特性

**传播时延与简谐行波**　波形为正弦或余弦曲线的行波称为简谐行波。设原点的振动为 $y(0,t)=A\cos(\omega t+\varphi)$，其中 $A$ 为振幅，$\omega$ 为角频率，$\varphi$ 为初相位。若波以速率 $c>0$ 沿 $+x$ 方向传播且波形保持不变，则 $x>0$ 处在时刻 $t$ 的位移等于原点在较早时刻 $t-x/c$ 的位移。因此

$$
\boxed{\begin{aligned}y(x,t)&=A\cos\!\left[\omega\!\left(t-\frac{x}{c}\right)+\varphi\right]\\
&=A\cos(\omega t-kx+\varphi)\end{aligned}}
$$

其中 $k=\frac{\omega}{c}$。

余弦中的角量称为相位，波数 $k$ 是沿传播方向单位长度内的相位变化量的大小。若波沿 $-x$ 方向传播，余弦中的空间项改为 $+kx$。

对左行波，$x<0$ 处的传播时延为 $|x|/c$，故相应的振动为 $y(0,t+x/c)$。

**波长、周期与波速**　固定位置，相位增加 $2\pi$ 所需的时间为周期 $T=2\pi/\omega$，频率 $f=1/T$。固定时刻，沿传播方向最近的同相点间距为波长 $\lambda$，故 $k\lambda=2\pi$。一个周期内波峰前进一个波长，因此

$$
\boxed{c=\frac{\lambda}{T}=\lambda f=\frac{\omega}{k}.}
$$

波峰的传播速度与质点的横向速度是两个不同的量。由 $F(x-ct)$ 和 $G(x+ct)$ 分别求导，得

$$
\begin{aligned}
\text{右行波}\quad &y_t=-cF'=-c y_x,\\
\text{左行波}\quad &y_t=cG'=c y_x.
\end{aligned}
$$

因此在波形图上斜率为正的地方，右行波中的质点向下运动，左行波中的质点向上运动。

**相速度与色散关系**　固定相位的传播速度称为相速度。跟踪沿正方向传播的简谐波中相位不变的位置，对 $\omega t-kx+\varphi=\text{常数}$ 求时间导数，得 $\omega-k\,\mathrm dx/\mathrm dt=0$，故

$$
\boxed{v_{\mathrm p}=\frac{\omega}{k}.}
$$

角频率与波数的关系 $\omega=\omega(k)$ 称为色散关系。将简谐行波代入一维波动方程，利用 $y_{tt}=-\omega^2y$、$y_{xx}=-k^2y$，得 $\omega^2=c^2k^2$。取 $k,\omega>0$，便有 $\omega=ck$，所有波数的分量都以相同的相速度传播，称为无色散传播。若相速度随波数而变，则称为色散。

**波面与波线**　同一时刻具有相同相位的点所构成的连续曲面称为波面，表示传播方向的曲线称为波线。在均匀各向同性介质中，波线垂直于波面。平面波的波面是一组平行平面，波线彼此平行。球面波的波面是一组同心球面，波线沿径向分布。

## 波的能量与能量传输

**能量密度**　单位体积所含的机械能称为体积能量密度 $u$，单位为 $\mathrm{J/m^3}$。一维弦波使用能量线密度 $e$，即单位平衡长度所含的机械能，单位为 $\mathrm{J/m}$。

$$
u=\frac{\mathrm dE}{\mathrm dV},\qquad
e=\frac{\mathrm dE}{\mathrm dx}.
$$

**弦波的动能与势能**　对线密度为 $\mu$、预张力为 $\mathcal T$ 的细弦，记弦元的平衡长度为 $\mathrm dx$，变形后的长度为 $\mathrm ds$。小斜率下有

$$
\mathrm ds=\sqrt{1+(\partial_x y)^2}\,\mathrm dx
\simeq [1+\tfrac12(\partial_x y)^2]\mathrm dx .
$$

弦元动能为 $\tfrac12\mu\,\mathrm dx\,(\partial_t y)^2$。在近似恒定的预张力下，弦元伸长 $\mathrm ds-\mathrm dx$ 所需的功为 $\mathcal T(\mathrm ds-\mathrm dx)$，即弦元增加的弹性势能。分别除以 $\mathrm dx$，得到

$$
e_k=\tfrac12\mu(\partial_t y)^2,\qquad
e_p=\tfrac12\mathcal T(\partial_x y)^2 .
$$

弦上单位平衡长度的机械能为 $e=e_k+e_p$。

**能流与能流密度**　能流 $P$ 是单位时间内通过指定截面的净能量，单位为 $\mathrm W$。瞬时能流密度 $\mathbf J$ 是矢量，方向为该处能量传输的方向，大小等于单位时间内通过与该方向垂直的单位面积的能量，单位为 $\mathrm{W/m^2}$。若面积微元 $\mathrm dS$ 的单位法向量为 $\hat{\mathbf n}$，则把 $\mathbf J$ 投影到法线方向，再乘面积并求和，得通过截面 $S$ 的瞬时功率

$$
\boxed{P=\int_S \mathbf J\cdot\hat{\mathbf n}\,\mathrm dS}.
$$

点积大于零表示能量沿所选法向穿过截面，负值表示能量沿相反方向通过。

**弦波的能流**　在位置 $x$ 分开左右两段弦，取 $P>0$ 表示能量由左向右输送。左侧弦对右侧弦的张力沿切线向左，横向分量约为 $-\mathcal T\partial_x y$。该分力与交界处横向速度 $\partial_t y$ 的乘积，就是左侧弦对右侧弦做功的功率

$$
\boxed{P=-\mathcal T(\partial_x y)(\partial_t y).}
$$

**局部能量守恒**　取平衡位置在 $x$ 与 $x+\Delta x$ 之间的一段弦。没有外力做功和耗散时，这段弦的机械能增加率等于左端流入的功率减去右端流出的功率，即

$$
\frac{\mathrm d}{\mathrm dt}\int_x^{x+\Delta x}e(s,t)\,\mathrm ds
=P(x,t)-P(x+\Delta x,t).
$$

两边除以 $\Delta x$，令 $\Delta x\to0$。左边趋于该处能量线密度的变化率，右边趋于能流对位置的导数的负值，故

$$
\boxed{\partial_t e+\partial_x P=0.}
$$

若能流沿 $x$ 轴正方向增大，则流出的能量多于流入的能量，该处的能量线密度减小。

这一关系也可由弦的波动方程直接得到。将 $\mu y_{tt}=\mathcal T y_{xx}$ 两边乘以 $y_t$，利用乘积求导法则，

$$
\begin{aligned}
\partial_t\left(\tfrac12\mu y_t^2\right)
&=\mathcal T y_t y_{xx}\\
&=\partial_x(\mathcal T y_t y_x)-\mathcal T y_x y_{xt}\\
&=-\partial_xP-\partial_t\left(\tfrac12\mathcal T y_x^2\right).
\end{aligned}
$$

将势能项移至左边，即得上述守恒方程。

**简谐行波的能量与能流**　对简谐右行波 $y=A\cos(\omega t-kx)$，记 $\psi=\omega t-kx$，则

$$
\partial_t y=-A\omega\sin\psi,\qquad
\partial_x y=Ak\sin\psi.
$$

由 $\omega=ck$ 和 $\mathcal T=\mu c^2$，代入弦元的动能和势能线密度公式，得

$$
\begin{aligned}
e_k&=\tfrac12\mu A^2\omega^2\sin^2\psi,\\
e_p&=\tfrac12\mathcal T A^2k^2\sin^2\psi=e_k.
\end{aligned}
$$

单个弹簧振子的势能取决于它偏离平衡位置的距离，弦元的弹性势能则取决于弦的局部斜率。对这列行波，$\partial_t y=-c\partial_x y$，所以弦元的动能和势能同步变化。弦元经过平衡位置时，速率和斜率的绝对值均最大，两种能量同时达到最大值。弦元位于波峰或波谷时，两者均为零。

弦元与相邻部分通过张力做功交换能量。将 $\partial_x y=-(\partial_t y)/c$ 代入能流公式，得

$$
\begin{aligned}
e&=e_k+e_p=\mu A^2\omega^2\sin^2\psi,\\
P&=\frac{\mathcal T}{c}(\partial_t y)^2
=\mu c(\partial_t y)^2=ce.
\end{aligned}
$$

这里 $P$ 是通过弦上该位置的功率，$ce$ 的单位为 $\mathrm W$。正弦平方在一个周期内的平均值为 $1/2$，故

$$
\overline e=\tfrac12\mu\omega^2A^2,\qquad
\overline P=c\,\overline e.
$$

相应地，对左行波有 $y_t=c y_x$，故 $P=-ce$。负号表示能量沿 $x$ 轴负方向传输。

**平面行波的能流密度**　对均匀、无耗散、无色散介质中的单一平面行波，能量随波沿单位方向 $\hat{\mathbf s}$ 以速率 $c$ 传输。取垂直于 $\hat{\mathbf s}$ 的面积微元 $\mathrm dS$。短时间 $\mathrm dt$ 内通过它的能量，等于其上游长度为 $c\,\mathrm dt$ 的薄层所含的能量，近似为 $u\,c\,\mathrm dt\,\mathrm dS$。除以时间和面积，取极限得瞬时能流密度。对周期波再取一周期的时间平均，得

$$
\boxed{\mathbf J=uc\,\hat{\mathbf s}},\qquad
\boxed{\mathcal I=\overline{\mathbf J\cdot\hat{\mathbf s}}
=c\,\overline u}.
$$

这里的 $\mathcal I$ 称为波强，即沿传播方向的瞬时能流密度分量的时间平均值，单位为 $\mathrm{W/m^2}$。

**球面波的强度**　设点波源在均匀、各向同性的介质中持续向各个方向均匀辐射，平均功率为 $\overline P$。在稳定传播且没有吸收和反射时，由能量守恒，穿过任一以波源为球心的球面的平均功率都等于 $\overline P$。

半径为 $r$ 的球面面积为 $4\pi r^2$，能流沿球面法线向外，且球面上各处的波强相同，故 $\overline P=4\pi r^2\mathcal I(r)$，即

$$
\boxed{\mathcal I(r)=\frac{\overline P}{4\pi r^2}}.
$$

距离增大到原来的两倍，同一功率分布到四倍的面积上，波强便降为原来的四分之一。

## 波的传播现象

**惠更斯原理**　已有波面上的每一点都可看作发出子波的波源。经过一段时间，沿传播方向与这些子波波面相切的包络面就是新的波面。在均匀各向同性介质中，经过时间 $\Delta t$，各子波扩展的半径均为 $c\Delta t$。

**界面上的相位匹配**　波到达界面后返回原介质的现象称为反射，进入另一介质继续传播的现象称为折射。考虑两种均匀各向同性介质之间静止、均匀的平面界面。入射波线和界面法线确定入射面，入射角 $\theta_1$、反射角 $\theta_r$ 和折射角 $\theta_2$ 均从法线量起。

![入射波面与界面上的传播路程差](./wave-rays.svg)

在入射面内沿界面取坐标 $s$，以入射点 $O$ 为原点。图中 $OB=s>0$，过 $O$ 的绿色虚线 $OH$ 为入射波面与入射面的交线。从 $B$ 向 $OH$ 作垂线，垂足为 $H$。由于 $HB$ 平行于入射波线，$\angle HOB=\theta_1$，故波从该波面传播到 $B$ 的路程为 $HB=s\sin\theta_1$。

沿传播方向每前进单位距离，相位减小 $k_1$。因此界面上入射波的相位为 $\omega_1t-k_1s\sin\theta_1+\varphi_1$。同理，反射波和折射波的相位分别为

$$
\begin{aligned}
\phi_r&=\omega_rt-k_rs\sin\theta_r+\varphi_r,\\
\phi_2&=\omega_2t-k_2s\sin\theta_2+\varphi_2.
\end{aligned}
$$

界面各处的条件相同，且在任意时刻都须满足。对于单频平面波，反射和透射可以带来固定的相位变化，但相位差不能随 $t$ 或界面位置变化。因此各波相位中 $t$ 的系数相同，沿界面的相位变化率也相同。沿界面上垂直于入射面的方向，入射波相位不变，另外两列波也必须如此，故三条波线与法线共面。

**反射定律**　比较入射波和反射波的相位，得

$$
\omega_r=\omega_1,\qquad k_r\sin\theta_r=k_1\sin\theta_1.
$$

同一种波在同一介质中以相同频率传播，故 $k_r=k_1$，从而 $\boxed{\theta_r=\theta_1}$。

**折射定律**　比较入射波和折射波的相位，得

$$
\omega_2=\omega_1,\qquad k_2\sin\theta_2=k_1\sin\theta_1.
$$

设两种介质中该频率对应的相速度分别为 $c_1,c_2$。代入 $k_i=\omega/c_i$，约去共同的角频率，得

$$
\boxed{\frac{\sin\theta_1}{c_1}=\frac{\sin\theta_2}{c_2}}.
$$

斜入射且存在传播的折射波时，若 $c_2<c_1$，折射波向法线偏折，若 $c_2>c_1$，则远离法线偏折。由频率不变及 $\lambda=c/f$，得 $\lambda_2/\lambda_1=c_2/c_1$。正入射时两角均为零，波速和波长仍可随介质而变。

**固定端与自由端反射**　反射定律给出传播方向，反射波的位移相位则取决于端点的约束。

设理想细弦位于 $x\le0$，一列简谐波沿 $+x$ 方向传向端点 $x=0$。设入射波和反射波分别为

$$
\begin{aligned}
y_{\mathrm i}&=A\cos(kx-\omega t),\\
y_{\mathrm r}&=B\cos(kx+\omega t+\phi),
\end{aligned}
$$

其中 $A,B>0$，$\phi$ 为端点处反射波相对于入射波的初相差。弦的实际位移为 $y=y_{\mathrm i}+y_{\mathrm r}$。

固定端始终静止，故 $y(0,t)=0$，即

$$
B\cos(\omega t+\phi)=-A\cos\omega t.
$$

展开左边，比较 $\cos\omega t$ 和 $\sin\omega t$ 的系数，得 $B\cos\phi=-A$、$B\sin\phi=0$。等式对任意 $t$ 成立，因此 $B=A$，$\phi=\pi$（模 $2\pi$）。反射波的位移反相。相位改变 $\pi$ 相当于传播半个波长所产生的相位变化，称为半波损失。理想固定端没有位移，约束力不做功，因此半波损失并不意味着能量损失。

自由端可沿横向无摩擦地滑动，忽略端点质量时，弦张力的横向分量必须为零。由小斜率近似，端点处弦的斜率满足 $\partial_x y(0,t)=0$。将两列波分别对 $x$ 求导并令 $x=0$，得

$$
Ak\sin\omega t-Bk\sin(\omega t+\phi)=0.
$$

展开 $\sin(\omega t+\phi)$ 并比较系数，得 $B\cos\phi=A$、$B\sin\phi=0$。等式对任意 $t$ 成立，故 $B=A$，$\phi=0$（模 $2\pi$）。自由端反射时位移同相，端点的位移为 $2A\cos\omega t$。

固定端有 $y_t=0$，理想自由端有 $y_x=0$。由 $P=-\mathcal T y_x y_t$ 可见，两种端点均无能量通过。

**衍射**　波绕过障碍物边缘或通过孔径后向几何阴影区扩展的现象称为衍射。按惠更斯原理，孔径内波面上的各点发出的子波也能向侧方传播。孔径或障碍物的尺度与波长相当时，侧向扩展通常很明显。

## 波的干涉与驻波

**波的干涉**　两列波叠加时，若空间中形成稳定的振动加强和减弱分布，这种现象称为干涉。要观察到稳定的干涉，两列简谐波应具有相同的频率，在每一观察点的相位差不随时间改变，且振动方向不相互垂直。满足这些条件的波称为相干波。以下讨论振动方向相同的情形。

**波程差与干涉条件**　设两列波在同一均匀介质中以相同波速传播，因频率相同，波数 $k$ 也相同。设两波源的初相为 $\varphi_1,\varphi_2$，到观察点的传播路程为 $r_1,r_2$，两列波在该点分别引起的振动为

$$
\begin{aligned}
y_1&=A_1\cos(\omega t-kr_1+\varphi_1),\\
y_2&=A_2\cos(\omega t-kr_2+\varphi_2).
\end{aligned}
$$

传播路程之差 $\Delta r=r_2-r_1$ 称为波程差。将第二列波的相位减去第一列波的相位，得

$$
\Delta\phi=(\varphi_2-\varphi_1)-k(r_2-r_1).
$$

由同方向、同频率简谐振动的合成公式，合振幅满足

$$
A^2=A_1^2+A_2^2+2A_1A_2\cos\Delta\phi.
$$

对给定的 $A_1,A_2$，当 $\cos\Delta\phi=1$ 时，合振幅最大，为 $A_1+A_2$，称为相长干涉。当 $\cos\Delta\phi=-1$ 时，合振幅最小，为 $|A_1-A_2|$，称为相消干涉。只有两列波在观察点的振幅相等，相消时振动才会完全抵消。

若两波源同相，且传播途中没有额外的相位变化，则

$$
\Delta\phi=-k\Delta r=-\frac{2\pi}{\lambda}\Delta r.
$$

相长时相位差为 $2\pi$ 的整数倍，相消时为 $\pi$ 的奇数倍。代入上式，由于波程差可正可负，取 $n\in\mathbb Z$，得

$$
\boxed{\begin{aligned}
\text{相长干涉}\quad&\Delta r=n\lambda,\\
\text{相消干涉}\quad&\Delta r=(n+\tfrac12)\lambda.
\end{aligned}}
$$

若波源初相不同，或其中一列波在固定端反射时发生了半波损失，应先计入相应的相位差，再判断干涉结果。

**驻波**　两列沿同一直线反向传播、频率和振幅相同、振动方向一致的简谐行波叠加，可形成波节和波腹位置固定的驻波。以固定端的入射波和反射波为例，利用 $\cos(\alpha+\pi)=-\cos\alpha$ 及和差化积公式，得

$$
\begin{aligned}
y&=A\cos(kx-\omega t)\\
&\quad-A\cos(kx+\omega t)\\
&=2A\sin kx\sin\omega t.
\end{aligned}
$$

固定 $x$ 后，$\sin\omega t$ 前的系数为常数，因此该处的振幅为 $2A|\sin kx|$。利用 $k=2\pi/\lambda$，可确定两类特殊位置（$n\in\mathbb Z$）：

- 波节是始终静止的点。由 $\sin kx=0$ 得 $kx=n\pi$，即 $x=n\lambda/2$。
- 波腹是振幅取局部最大值的点。由 $|\sin kx|=1$ 得 $kx=(n+\tfrac12)\pi$，即 $x=(2n+1)\lambda/4$。

因此相邻波节或相邻波腹相距 $\lambda/2$，波节到相邻波腹相距 $\lambda/4$。固定端是波节，理想自由端是波腹。

在相邻两个波节之间，$\sin kx$ 保持同号，各质点同相振动。跨过一个波节，$\sin kx$ 改变符号，由 $-\sin\omega t=\sin(\omega t+\pi)$ 可知，这相当于振动相位改变 $\pi$，所以相邻波段的质点反相振动。波节本身不振动，没有确定的振动相位。

**驻波的能量传递**　对上述驻波分别求空间和时间偏导，得

$$
\begin{aligned}
\partial_x y&=2Ak\cos kx\sin\omega t,\\
\partial_t y&=2A\omega\sin kx\cos\omega t.
\end{aligned}
$$

代入弦上的能流公式，利用 $2\sin\alpha\cos\alpha=\sin2\alpha$，得

$$
\begin{aligned}
P&=-\mathcal T(\partial_x y)(\partial_t y)\\
&=-4\mathcal T A^2k\omega\sin kx\cos kx\sin\omega t\cos\omega t\\
&=-\mathcal T A^2k\omega\sin(2kx)\sin(2\omega t).
\end{aligned}
$$

在给定位置，$\sin(2kx)$ 为常数，$\sin(2\omega t)$ 在一个周期内的平均值为零，故 $\boxed{\overline P=0}$。驻波中能量可以在弦的不同部分之间往返传递，但一个周期内通过任一位置的净能量为零。

特别地，在波节和波腹处均有 $\sin(2kx)=0$，瞬时能流也始终为零。

**两端固定弦的固有频率**　现在考虑两端固定的弦，取弦的左端为新的坐标原点 $x=0$，右端为 $x=L$。两端均为波节。上面的驻波表达式 $y=2A\sin kx\sin\omega t$ 已满足 $y(0,t)=0$，由右端条件 $y(L,t)=0$ 可知

$$
2A\sin(kL)\sin(\omega t)=0
$$

对任意 $t$ 成立。对于非零振幅的振动，必须有 $\sin(kL)=0$，即 $k_nL=n\pi$。由 $k_n=2\pi/\lambda_n$，得

$$
k_n=\frac{n\pi}{L},\qquad L=n\frac{\lambda_n}{2}.
$$

因此弦长必须容纳整数个半波长。由 $f_n=c/\lambda_n$，得

$$
\boxed{f_n=\frac{nc}{2L}=\frac{n}{2L}\sqrt{\frac{\mathcal T}{\mu}},\qquad n=1,2,\ldots .}
$$

最低的固有频率 $f_1=c/(2L)$ 称为基频，对应的振动称为基振动。频率为基频整数倍的振动分量称为谐波，其中频率为 $nf_1$ 的分量是第 $n$ 次谐波。高于基频的各阶固有振动依次称为第一泛音、第二泛音等。对这根理想弦，第一泛音对应第二次谐波，第二泛音对应第三次谐波。

![两端固定弦前三阶振型，黑点表示波节](./wave-modes.svg)

**驻波与简正模态**　将 $k_n=n\pi/L$ 代入驻波表达式，允许振幅和初相取不同的值，得第 $n$ 阶固有振动

$$
\boxed{y_n(x,t)=A_n\sin\frac{n\pi x}{L}
\cos(\omega_nt+\varphi_n)},
$$

其中 $\omega_n=2\pi f_n=n\pi c/L$。空间因子决定各处的相对振幅和相位关系，时间因子描述各处共同的振动规律。

在前面的二自由度耦合振动中，系统按一个简正模态振动时，两物块以同一频率振动，振幅之比和相位关系保持不变。弦的每一阶固有驻波也具有这一性质，因此它们就是弦的简正模态。二自由度系统有两个独立的简正模态，而理想弦的阶数 $n$ 可取任意正整数，因而有无穷多个简正模态。

## 色散与波包

理想弦上各阶固有频率成整数比，既与两端固定所允许的波数 $k_n=n\pi/L$ 有关，也与色散关系 $\omega=ck$ 有关。现在考虑同向传播的简谐行波。若 $\omega=ck$，则每一项都可写成 $A\cos[k(x-ct)+\varphi]$，叠加后的波形只依赖于 $x-ct$，因而保持形状平移。若各分量的相速度不同，波形在传播过程中便可能改变。

**波包与群速度**　由一组波数集中在某个中心波数附近的简谐波叠加形成的局域扰动称为窄带波包。波包内部的快速振荡称为载波，描述振幅缓慢变化的轮廓称为包络。包络的传播速度称为群速度。

先考察两列等幅、同向传播的简谐波 $y_j=A\cos(k_jx-\omega_jt)$，其中 $j=1,2$。记

$$
\begin{aligned}
\bar k&=(k_1+k_2)/2,&\Delta k&=k_2-k_1,\\
\bar\omega&=(\omega_1+\omega_2)/2,&\Delta\omega&=\omega_2-\omega_1.
\end{aligned}
$$

由和差化积公式，得

$$
y=2A\cos\!\left(\frac{\Delta k\,x-\Delta\omega\,t}{2}\right)
\cos(\bar kx-\bar\omega t).
$$

当 $|\Delta k|\ll\bar k$、$|\Delta\omega|\ll\bar\omega$ 时，第一个余弦因子变化缓慢，其绝对值乘以 $2A$ 给出快速振荡的振幅。两列波产生的是周期性重复的振幅调制。跟踪第一个因子相位不变的位置，得

$$
\Delta k\,\frac{\mathrm dx}{\mathrm dt}-\Delta\omega=0,
\qquad \frac{\mathrm dx}{\mathrm dt}=\frac{\Delta\omega}{\Delta k}.
$$

当两个波数趋于同一波数 $k_0$ 时，表示调制速度的差商趋于导数，得到

$$
\boxed{v_{\mathrm g}=\left.\frac{\mathrm d\omega}{\mathrm dk}\right|_{k=k_0}}.
$$

对中心波数为 $k_0$ 的局域窄带波包，把分量的波数写成 $k=k_0+q$，其中 $q$ 很小。对色散关系作一阶展开，

$$
\omega(k_0+q)\simeq\omega(k_0)+\omega'(k_0)q.
$$

记 $\omega_0=\omega(k_0)$，则初相为 $\varphi_q$ 的分量具有相位

$$
\begin{aligned}
kx-\omega t+\varphi_q
&\simeq(k_0+q)x-[\omega_0+\omega'(k_0)q]t+\varphi_q\\
&=k_0x-\omega_0t+q[x-\omega'(k_0)t]+\varphi_q.
\end{aligned}
$$

前两项是各分量共有的载波相位，在求相位差时相互抵消。因此各分量之间的相位差只依赖于 $x-\omega'(k_0)t$。当各分量振幅不变时，沿 $x-\omega'(k_0)t=\text{常数}$ 移动，合振幅也保持不变。这就说明在一阶近似下，整个包络以速度 $\omega'(k_0)$ 平移。若波数范围较宽或传播时间较长，高阶项可能不可忽略，波包就可能展宽或变形。

**相速度与群速度的关系**　由 $\omega=kv_{\mathrm p}$，对 $k$ 求导，得

$$
\boxed{v_{\mathrm g}=v_{\mathrm p}+k\frac{\mathrm dv_{\mathrm p}}{\mathrm dk}}.
$$

无色散时 $v_{\mathrm p}=c$ 与波数无关，故 $v_{\mathrm g}=v_{\mathrm p}=c$。有色散时两者一般不同，载波的波峰可以相对于包络移动。

## 机械波的多普勒效应

即使介质没有色散，接收者遇到波峰的频率也可能与波源的振动频率不同。由波源和接收者沿传播方向的相对运动引起的接收频率变化称为多普勒效应。

以静止的均匀介质为参考，设波速为 $c$，波源频率为 $f_s$，接收频率为 $f_o$。取由波源指向接收者的波传播方向为正，波源和接收者在该方向的速度分量分别记为 $u_s,u_o$。以下讨论两者沿同一直线匀速运动、速率均小于波速且位置次序不变的一段时间。

**波源运动对波长的影响**　波源相继发出两个相邻波峰的时间间隔为 $T_s=1/f_s$。在这段时间内，前一个波峰沿正方向传播了 $cT_s$，波源的有符号位移为 $u_sT_s$。后一个波峰从波源的新位置发出，因此两波峰间距为

$$
\boxed{\lambda'=(c-u_s)T_s=\frac{c-u_s}{f_s}.}
$$

波源向接收者运动时 $u_s>0$，波长缩短，远离时 $u_s<0$，波长增大。波峰在介质中的传播速率仍为 $c$。

**接收者运动对接收频率的影响**　波峰相对于接收者的速度为 $c-u_o$。相邻波峰通过接收者的时间间隔为 $T_o=\lambda'/(c-u_o)$，取倒数得

$$
f_o=\frac{c-u_o}{\lambda'}.
$$

接收者向波源运动时 $u_o<0$，单位时间内遇到的波峰增多，远离时 $u_o>0$，遇到的波峰减少。

**多普勒公式**　代入波源运动时的波长，得

$$
\boxed{f_o=f_s\frac{c-u_o}{c-u_s}}.
$$

分母反映波源运动对波长的影响，分子反映接收者运动对波峰通过速率的影响。

- 波源静止时，$u_s=0$，故 $f_o=f_s(1-u_o/c)$。
- 接收者静止时，$u_o=0$，故 $f_o=f_s/(1-u_s/c)$。
- 两者同向同速运动时，$u_s=u_o$，故 $f_o=f_s$。

两者间距的变化率为 $u_o-u_s$。相互接近时 $u_s>u_o$，故 $f_o>f_s$，相互远离时 $u_s<u_o$，故 $f_o<f_s$。频率变化的大小还分别取决于两者相对于介质的速度。
