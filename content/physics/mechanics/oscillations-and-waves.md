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
C_1=x_0,\quad C_2=v_0/\omega_0,\quad
A\cos\varphi=x_0,\quad -A\omega_0\sin\varphi=v_0.
$$

所以 $A=\sqrt{x_0^2+(v_0/\omega_0)^2}$，初相位由正弦和余弦共同定象限。若 $A=0$，质点静止在平衡位置。

**典型模型** 水平弹簧振子的回复力为 $-kx$。竖直悬挂时，设伸长量 $s$ 向下为正，则 $m\ddot s=mg-ks$，取 $x=s-mg/k$ 后仍得 $m\ddot x=-kx$。复摆是能绕固定水平轴摆动的刚体。设质量 $m$、悬轴到质心的距离 $\ell_c>0$、对悬轴的转动惯量 $I$，以竖直向下为角度零点。重力的力臂为 $\ell_c|\sin\theta|$，力矩指向平衡方向，故轴向力矩为 $-mg\ell_c\sin\theta$。列转动方程，再在小角度近似下除以 $I$，得

$$
I\ddot\theta=-mg\ell_c\sin\theta,\qquad
\omega_0^2\simeq \frac{mg\ell_c}{I}\quad (|\theta|\ll1).
$$

这里使用 $\sin\theta\simeq\theta$，角度以弧度计。单摆对应 $I=m\ell^2$、$\ell_c=\ell$，因此 $\omega_0\simeq\sqrt{g/\ell}$；其沿弧线的位移为 $s=\ell\theta$，切向重力近似为 $-(mg/\ell)s$。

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

由 $x=A\cos(\omega_0t+\varphi)$ 求导，得 $v=-A\omega_0\sin(\omega_0t+\varphi)$。将位移和速度分别代入 $U=kx^2/2$ 和 $E_k=mv^2/2$，利用 $m\omega_0^2=k$，有

$$
\begin{aligned}
E_k&=\tfrac12 kA^2\sin^2(\omega_0t+\varphi),&
U&=\tfrac12 kA^2\cos^2(\omega_0t+\varphi),\\
E&=\tfrac12 kA^2.&&
\end{aligned}
$$

动能、势能各以 $T/2$ 为周期，平均值均为 $E/2$。由 $E_k=E-U$ 得 $|v|=\omega_0\sqrt{A^2-x^2}$，速度的正负还由运动方向决定。

**稳定平衡附近的小振动** 对一维保守系统，若 $U'(x_0)=0$ 且 $U''(x_0)>0$，取 $\xi=x-x_0$，则

$$
U(x_0+\xi)\simeq U(x_0)+\tfrac12 U''(x_0)\xi^2,\qquad
F\simeq-U''(x_0)\xi.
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

合初相位是 $\widetilde A$ 的辐角（$\widetilde A\ne0$）。反过来，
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

$\gamma$ 是衰减常数。欠阻尼时，振幅包络经过 $1/\gamma$ 衰减为原来的 $1/e$。代入试解 $e^{rt}$ 并约去非零指数因子，得特征方程 $r^2+2\gamma r+\omega_0^2=0$，故特征根为 $r=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$。

1. **欠阻尼**（$\gamma<\omega_0$） $x=Ae^{-\gamma t}\cos(\omega_dt+\varphi)$，其中 $\omega_d=\sqrt{\omega_0^2-\gamma^2}$。

1. **临界阻尼**（$\gamma=\omega_0$） $x=(C_1+C_2t)e^{-\gamma t}$，对应重复实根。

1. **过阻尼**（$\gamma>\omega_0$） $x=C_1e^{r_1t}+C_2e^{r_2t}$，两个实根都为负，运动无周期振荡。

**品质因数** $Q$ 衡量储存能量相对于每周期耗散能量的大小。线性阻尼模型中

$$
\boxed{Q=\frac{\omega_0}{2\gamma}=\frac{m\omega_0}{b}}.
$$

方程乘以 $m\dot x$ 得 $\dot E=-b\dot x^2$。弱阻尼下，周期平均能量近似按 $e^{-2\gamma t}$ 衰减，一个周期内的相对损失约为 $2\gamma T$。用 $T\simeq2\pi/\omega_0$ 得 $Q\simeq2\pi E/\Delta E$，其中 $\Delta E$ 是每周期损失的能量。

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
\boxed{A_s=\frac{F_0/m}{\sqrt{(\omega_0^2-\Omega^2)^2+4\gamma^2\Omega^2}}},
\qquad x_s=A_s\cos(\Omega t-\delta).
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
m\ddot x_1=-kx_1+k_c(x_2-x_1),\qquad
m\ddot x_2=-kx_2-k_c(x_2-x_1).
$$

将位移项移到左边并按系数排列，得

$$
m\ddot{\mathbf x}+K\mathbf x=0,\qquad
K=\begin{bmatrix}k+k_c&-k_c\\-k_c&k+k_c\end{bmatrix},
\quad \mathbf x=\begin{bmatrix}x_1\\x_2\end{bmatrix}.
$$

为求简正模态，令 $\mathbf x=\mathbf a\cos(\omega t+\varphi)$，则 $\ddot{\mathbf x}=-\omega^2\mathbf x$。代入并比较余弦的系数，得 $K\mathbf a=m\omega^2\mathbf a$。矩阵作用在同相和反相方向时分别有

$$
K\begin{bmatrix}1\\1\end{bmatrix}
=k\begin{bmatrix}1\\1\end{bmatrix},
\qquad
K\begin{bmatrix}1\\-1\end{bmatrix}
=(k+2k_c)\begin{bmatrix}1\\-1\end{bmatrix}.
$$

因而两模态的角频率满足

$$
\omega_{+}^2=\frac{k}{m},\qquad
\omega_{-}^2=\frac{k+2k_c}{m}.
$$

在两条正交模态方向上投影初始位移和初始速度，各自解一个简谐方程，再将两模态叠加即可还原实际运动。

## 机械波与波动方程

**机械波与简谐行波**

机械波是机械扰动在介质中的传播。波形整体向某一方向推进的波称为行波，若其波形为正弦或余弦曲线，则称简谐行波。介质质点的振动方向垂直于传播方向时称横波，平行时称纵波。沿传播方向最近的同相点间距为波长 $\lambda$，周期为 $T$，频率为 $f=1/T$，波数为 $k=2\pi/\lambda$。一个周期内波峰前进一个波长，故 $c=\lambda/T$。再用 $f=1/T$、$\omega=2\pi f$、$k=2\pi/\lambda$，得到

$$
\boxed{c=\lambda f=\omega/k}.
$$

固定 $x$ 得到该处质点的 $y$--$t$ 振动图，固定 $t$ 得到整列波的 $y$--$x$ 波形图。前者斜率 $\partial y/\partial t$ 是质点的横向速度；沿弦移动的波峰速度是 $c$。

**从波的运动学方程到波动方程**

取 $x$ 为沿弦的位置，$y(x,t)$ 为该处弦元在时刻 $t$ 的横向位移。**波的运动学方程** $y(x,t)$ 给出一列具体波在各处和各时刻的位移。**波动方程**是这些位移必须满足的偏微分方程。对均匀绷紧的细弦，在小斜率近似下，它把弦元的横向加速度与当地波形的曲率近似联系起来。

**传播时延**：设原点的振动为 $y(0,t)=A\cos(\omega t+\varphi)$，其中 $A$ 为振幅，$\omega$ 为角频率，$\varphi$ 为初相位。若波以速率 $c>0$ 沿 $+x$ 方向传播且波形保持不变，则 $x>0$ 处在时刻 $t$ 的位移等于原点在较早时刻 $t-x/c$ 的位移。因此

$$
\boxed{y(x,t)=A\cos\!\left[\omega\!\left(t-\frac{x}{c}\right)+\varphi\right]
=A\cos(\omega t-kx+\varphi)},\qquad k=\frac{\omega}{c}.
$$

波数 $k$ 是沿传播方向单位长度内的相位变化量的大小。若波沿 $-x$ 方向传播，余弦中的空间项改为 $+kx$。

**恒速平移的波形**：设波在 $t=0$ 时的形状为 $F(x)$。若它整体向右平移 $ct$，时刻 $t$ 在 $x$ 处看到的是初始波形中 $x-ct$ 处的位移，故右行波可写成 $F(x-ct)$，左行波可写成 $G(x+ct)$，其中 $G$ 是左行波的初始波形。跟踪同一个波峰时，右行波的 $x-ct$ 保持不变，所以波峰随时间向右移动。

**由行波得到波动方程**：令 $\xi=x-ct$，对二次可微的右行波 $y=F(\xi)$ 使用链式法则，

$$
\frac{\partial^2 y}{\partial t^2}=c^2F''(\xi),\qquad
\frac{\partial^2 y}{\partial x^2}=F''(\xi).
$$

左行波同理，因为对时间求两次偏导会产生因子 $(+c)^2$。消去波形函数的二阶导数，得一维波动方程

$$
\boxed{\frac{\partial^2 y}{\partial t^2}
=c^2\frac{\partial^2 y}{\partial x^2}}.
$$

**由弦元受力推导**：取均匀绷紧的细弦，设线密度为 $\mu$，张力大小近似为常数 $\mathcal T$。设振幅足够小，使弦的斜率 $|\partial y/\partial x|\ll1$，忽略弦元沿弦方向的运动。设弦元左、右两端沿 $+x$ 的切线倾角分别为 $\theta_L,\theta_R$。右端张力沿切线向右，横向分量为 $\mathcal T\sin\theta_R$。左端张力沿切线向左，横向分量为 $-\mathcal T\sin\theta_L$。小斜率下 $\sin\theta\simeq\tan\theta=\partial_x y$，故横向合力为

$$
F_y\simeq\mathcal T\left[
\frac{\partial y}{\partial x}(x+\Delta x,t)
-\frac{\partial y}{\partial x}(x,t)\right].
$$

将横向合力代入 $F_y\simeq\mu\Delta x\,\partial_t^2y(x,t)$，除以 $\Delta x$，取 $\Delta x\to0$ 时右侧的斜率差商趋于 $\partial_x^2 y$，故

$$
\mu\frac{\partial^2 y}{\partial t^2}
=\mathcal T\frac{\partial^2 y}{\partial x^2},
\qquad
\boxed{c=\sqrt{\frac{\mathcal T}{\mu}}}.
$$

波函数给出具体的位移分布，波动方程给出位移必须满足的局部规律。对绷紧的弦，这条规律把弦元的横向加速度与弦在该处的弯曲程度联系了起来。

## 波的能量密度与能流

**能量密度**描述能量在空间中的分布。空间波的体积能量密度 $u$ 是单位体积所含的机械能，单位为 $\mathrm{J/m^3}$。一维弦波使用能量线密度 $e$，即单位长度的机械能，单位为 $\mathrm{J/m}$。

**能流与能流密度** 能流 $P$ 是单位时间内通过指定截面的净能量，单位为 $\mathrm W$。瞬时能流密度 $\mathbf J$ 是矢量，方向为该处能量传输的方向，大小等于单位时间内通过与该方向垂直的单位面积的能量，单位为 $\mathrm{W/m^2}$。若面积微元 $\mathrm dS$ 的单位法向量为 $\hat{\mathbf n}$，则把 $\mathbf J$ 投影到法线方向，再乘面积并求和，得通过截面 $S$ 的瞬时功率

$$
\boxed{P=\int_S \mathbf J\cdot\hat{\mathbf n}\,\mathrm dS}.
$$

点积大于零表示能量沿所选法向穿过截面。对单一行波，**波强** $\mathcal I$ 是沿传播方向的瞬时能流密度分量的时间平均值。

对线密度为 $\mu$、预张力为 $\mathcal T$ 的细弦，记弦元的平衡长度为 $\mathrm dx$，变形后的长度为 $\mathrm ds$。小斜率下有

$$
\mathrm ds=\sqrt{1+(\partial_x y)^2}\,\mathrm dx
\simeq [1+\tfrac12(\partial_x y)^2]\mathrm dx .
$$

弦元动能为 $\tfrac12\mu\,\mathrm dx\,(\partial_t y)^2$。在近似恒定的预张力下，弦元伸长 $\mathrm ds-\mathrm dx$ 所需的功为 $\mathcal T(\mathrm ds-\mathrm dx)$，即弦元增加的弹性势能。分别除以 $\mathrm dx$，得到

$$
e_k=\tfrac12\mu(\partial_t y)^2,\qquad
e_p=\tfrac12\mathcal T(\partial_x y)^2 .
$$

在位置 $x$ 分开左右两段弦，取 $P>0$ 表示能量由左向右输送。左侧弦对右侧弦的张力沿切线向左，横向分量约为 $-\mathcal T\partial_x y$。该分力与交界处横向速度 $\partial_t y$ 的乘积，就是左侧弦对右侧弦做功的功率

$$
\boxed{P=-\mathcal T(\partial_x y)(\partial_t y).}
$$

对振幅为 $A$ 的简谐右行波，$\partial_t y=-c\partial_x y$、$\mathcal T=\mu c^2$，故 $e_k=e_p$，$P=c(e_k+e_p)$。代入 $y=A\cos(\omega t-kx)$，得 $e_k+e_p=\mu\omega^2A^2\sin^2(\omega t-kx)$。正弦平方在一周期内的平均值是 $1/2$，故 $\overline e=\mu\omega^2A^2/2$、$\overline P=c\,\overline e$。这里 $P$ 是整根弦通过该位置传输的功率，右端的 $ce$ 的单位也是 $\mathrm W$。

**平面行波的能流密度** 对均匀、无耗散、无色散介质中的单一平面行波，能量随波沿单位方向 $\hat{\mathbf s}$ 以速率 $c$ 传输。取垂直于 $\hat{\mathbf s}$ 的面积微元 $\mathrm dS$。短时间 $\mathrm dt$ 内通过它的能量，等于其上游长度为 $c\,\mathrm dt$ 的薄层所含的能量，近似为 $u\,c\,\mathrm dt\,\mathrm dS$。除以时间和面积，取极限得瞬时能流密度。对周期波再取一周期的时间平均，得

$$
\boxed{\mathbf J=uc\,\hat{\mathbf s}},\qquad
\boxed{\mathcal I=\overline{\mathbf J\cdot\hat{\mathbf s}}
=c\,\overline u}.
$$

## 波在空间中的传播

波面是同一时刻相位相同的点构成的曲面。均匀各向同性介质中，传播方向沿波面的法线，表示传播方向的曲线称为波线。波面为平面或球面的波分别称为平面波或球面波。惠更斯原理把已有波面上的各点视为发出子波的源，稍后时刻的波面由子波的包络给出。

1. **反射定律** 波到达界面后返回原介质的现象称为反射。取静止平界面，沿界面且在入射面内取坐标 $s$，入射角 $\theta_1$、反射角 $\theta_r$ 均从法线量起。入射波和反射波在界面的相位分别为

   $$
   \omega_1t-k_1s\sin\theta_1+\varphi_1,\qquad
   \omega_rt-k_rs\sin\theta_r+\varphi_r .
   $$

   边界条件在每个 $s$ 和 $t$ 上都要成立，所以相位的时间系数和沿界面的位置系数必须匹配。于是 $\omega_r=\omega_1$、$k_r\sin\theta_r=k_1\sin\theta_1$。反射和入射在同一介质，故 $k_r=k_1$、$\theta_r=\theta_1$。在各向同性介质中，入射波线、反射波线和法线共面。

1. **折射定律** 波跨过界面进入另一介质继续传播的现象称为折射。折射角 $\theta_2$ 从法线量起，折射波在界面的相位为 $\omega_2t-k_2s\sin\theta_2+\varphi_2$。与入射波的时间和位置系数匹配，得 $\omega_2=\omega_1$、$k_2\sin\theta_2=k_1\sin\theta_1$。代入 $k_i=\omega/c_i$ 并约去共同的角频率，得

   $$
   \boxed{\frac{\sin\theta_1}{c_1}=\frac{\sin\theta_2}{c_2}}.
   $$

   正入射时两角均为零，波速和波长仍可随介质而变。

1. **衍射** 波绕过障碍物边缘或通过孔径后向几何阴影区扩展。孔径或障碍物尺度与波长相当时，波向侧面的扩展通常很明显。

## 波的叠加、干涉与驻波

在线性波动方程中，若两个波函数各自为解，它们的和也是解，这就是波的叠加原理。两波同频且相位差稳定时，叠加在不同位置形成稳定的增强或减弱分布，称为干涉。在同一均匀介质中，两列波有相同的波数 $k$。若第 $j$ 列波传播路程为 $r_j$，初相为 $\varphi_j$，其相位取 $\omega t-kr_j+\varphi_j$，则

$$
\Delta\phi=(\varphi_2-\varphi_1)-k(r_2-r_1).
$$

振幅由同频振动合成公式给出。$\Delta\phi=2n\pi$ 时相长，$\Delta\phi=(2n+1)\pi$ 时相消；相消时只有两列振幅相等才完全抵消。

**驻波**的波节和波腹位置固定。波节是始终静止的点，波腹是振幅取局部最大值的点。两列反向传播的同频等振幅行波可合成驻波，例如

$$
A\cos(kx-\omega t)-A\cos(kx+\omega t)
=2A\sin kx\sin\omega t.
$$

相邻波节相距 $\lambda/2$，波节到相邻波腹相距 $\lambda/4$。对两端固定、长为 $L$ 的弦，$y(0,t)=y(L,t)=0$。上式在 $x=0$ 已满足条件，在 $x=L$ 要求 $2A\sin(kL)\sin(\omega t)=0$ 对任意 $t$ 成立。非零振幅时须有 $\sin(kL)=0$，故 $k_n=n\pi/L$，各阶固有频率为

$$
\boxed{f_n=\frac{nc}{2L},\qquad n=1,2,\ldots .}
$$

## 色散、相速度与群速度

**相速度**是某个固定相位（例如一个波峰）的传播速度。跟踪 $\omega t-kx$ 为常数的位置，得 $v_{\mathrm p}=\omega/k$。$\omega$ 随 $k$ 的关系称为色散关系。若不同波数的分量具有不同的相速度，则称介质中的波具有色散。

**波包**是波数接近的分量叠加形成的局部扰动。其振幅随位置的慢变轮廓称为包络。窄带波包的包络传播速度称为**群速度**。
叠加两列等幅、波数相近的波，设平均值为 $\bar k,\bar\omega$，两分量之差为 $\Delta k,\Delta\omega$，则

$$
y=2A\cos\!\left(\frac{\Delta k\,x-\Delta\omega\,t}{2}\right)
\cos(\bar kx-\bar\omega t).
$$

第一个因子给出在空间中周期性重复的振幅调制。令其相位固定，得 $\Delta k\,\mathrm dx-\Delta\omega\,\mathrm dt=0$，所以调制传播速度为 $\Delta\omega/\Delta k$。

对中心波数为 $k_0$ 的局域窄带波包，把分量的波数写成 $k=k_0+q$，其中 $q$ 很小。对色散关系作一阶展开，

$$
\omega(k_0+q)\simeq\omega(k_0)+\omega'(k_0)q.
$$

于是各分量的相位近似为 $k_0x-\omega(k_0)t+q[x-\omega'(k_0)t]$。共同的前两项给出载波相位，余下各分量叠加出的包络只依赖 $x-\omega'(k_0)t$。因此在线性近似下，该包络以速度 $\omega'(k_0)$ 平移，即

$$
\boxed{v_{\mathrm g}=\frac{\mathrm d\omega}{\mathrm dk}}.
$$

在无色散情形 $\omega=ck$ 下二者相等。

## 机械波的多普勒效应

机械波的多普勒效应指波源与接收者之间沿波传播方向的相对运动使接收频率偏离波源发出的频率。波源和接收者的速度都以介质为参考。设介质静止、波速为 $c$，取由波源指向接收者的波传播方向为正，波源和接收者在此方向的速度分量分别为 $u_s,u_o$，波源频率为 $f_s$。对一维、亚声速传播，设波源的周期为 $T_s=1/f_s$。在两次发波之间，前一波面向前走了 $cT_s$，而波源的有符号位移是 $u_sT_s$，故两波面的间距为 $\lambda'=(c-u_s)T_s$。波面以相对接收者的速度 $c-u_o$ 通过接收者，因此

$$
\boxed{f_o=f_s\frac{c-u_o}{c-u_s}}.
$$

波源向接收者运动时 $u_s>0$，正向波长缩短；接收者向波源运动时 $u_o<0$，遇到波面的速率增加。两种情况下都升频。分别令 $u_o=0$ 或 $u_s=0$，可得到只有波源或只有接收者运动的公式。
