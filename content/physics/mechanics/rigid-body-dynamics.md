---
title: "刚体力学"
cssclasses:
  - columbina-note
modified: 2026-12-02
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 819
---

刚体的运动可分为质心平动和相对质心的转动。定轴公式中的角动量和力矩指沿固定轴的分量。

## 刚体的自由度与约束

**刚体与自由度**

刚体是任意两点间距离保持不变的质点系。描述其位形所需的独立变量个数称为**自由度**：

1. 空间自由刚体：$6$（质心三个平动坐标 + 三个转动角）；
1. 平面运动（各点始终平行于某固定平面）：$3$（质心坐标 $x_c,y_c$ 与转角 $\varphi$）；
1. 定轴转动：$1$（转角 $\varphi$）；
1. 一般地，受 $s$ 个独立完整约束时自由度为 $6-s$。

刚体运动可分解为随质心的平动与相对质心的转动。质心平动和绕质心的转动可分别列方程，但外力和约束可能使这些方程相互耦合。

**广义坐标与运动学约束**

**广义坐标**：选取一组相互独立、能确定位形的变量 $q_1,\ldots,q_n$，称为广义坐标。对于完整约束系统，独立广义坐标的个数等于位形自由度。例如，没有额外约束的平面刚体可取

$$
(q_1,q_2,q_3)=(x_c,y_c,\varphi),
$$

其中 $(x_c,y_c)$ 确定质心位置，$\varphi$ 确定刚体的朝向。三者合起来就能确定刚体的位形。

**广义速度与广义加速度**：广义坐标对时间的一阶导数称为广义速度，二阶导数称为广义加速度。对上述平面刚体，

$$
\begin{aligned}
(\dot q_1,\dot q_2,\dot q_3)&=(v_{cx},v_{cy},\omega),\\
(\ddot q_1,\ddot q_2,\ddot q_3)&=(a_{cx},a_{cy},\beta).
\end{aligned}
$$

**运动学约束与自由度**：运动学约束规定了坐标或速度之间必须满足的关系。列约束方程的目的，是找出哪些变量可以由其余变量确定，从而用更少的独立坐标描述运动。能写成位形变量和时间的等式、形如 $f(q_1,\ldots,q_n,t)=0$ 的约束称为**完整约束**。每个能独立消去一个坐标的完整约束，使位形自由度减少一个。若速度约束可以积分为位形关系，也可据此消去坐标。一般的速度约束需要先判断能否积分，再确定它是否减少位形自由度。

## 定轴转动的运动学

绕固定轴转动时取转角 $\varphi$、角速度 $\omega=\dot\varphi$、角加速度 $\beta=\dot\omega$，沿轴的正向为正。对距轴 $r_\perp$ 的任一点 $P$，位置矢量 $\mathbf{r}$（起点在轴上），速度

$$
\mathbf{v}=\boldsymbol{\omega}\times\mathbf{r}\quad\Longrightarrow\quad
\boxed{v=\omega r_\perp,\qquad a_\tau=\beta r_\perp,\qquad a_n=\omega^2 r_\perp}
$$

**推导**：把 $\mathbf{r}$ 分成沿轴分量与垂直轴分量 $\boldsymbol{\rho}$（$|\boldsymbol{\rho}|=r_\perp$）。沿轴分量与 $\boldsymbol{\omega}$ 平行，叉乘为零，故 $\mathbf{v}=\boldsymbol{\omega}\times\boldsymbol{\rho}$，大小 $\omega r_\perp$、方向切于圆周。对 $t$ 求导得 $\mathbf{a}=\dot{\boldsymbol\omega}\times\boldsymbol{\rho}+\boldsymbol{\omega}\times\dot{\boldsymbol\rho}$：第一项大小 $\beta r_\perp$、方向切向；第二项 $\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{\rho})$ 大小 $\omega^2 r_\perp$、指向轴心即法向。

## 转动惯量及常见结果

**转动惯量**

对给定轴，$I=\sum_i m_ir_{i\perp}^2$，连续体写成

$$
\boxed{I=\int r_\perp^2\,dm}
$$

它是刚体绕该轴转动惯性的度量，与轴的位置有关。两条常用定理：

1. **平行轴定理**：两轴平行、其中一条过质心、相距 $d$，则

   $$
   \boxed{I=I_c+md^2}
   $$

   **推导**：只取垂直于轴的平面内的分量——轴向分量不进入 $r_\perp$，不必考虑。以质心轴在该平面上的垂足为原点，第 $i$ 个质点的位矢为 $\mathbf{r}_i'$；新轴与质心轴平行、相距 $d$，从质心轴垂足指向新轴垂足的矢量记 $\mathbf{d}$（$|\mathbf{d}|=d$）。故同一质点相对新轴垂足的位矢为 $\mathbf{r}_i=\mathbf{r}_i'-\mathbf{d}$，

   $$
   I=\sum_i m_i|\mathbf{r}_i'-\mathbf{d}|^2=\sum_i m_ir_i'^2-2\mathbf{d}\cdot\sum_i m_i\mathbf{r}_i'+md^2,
   $$

   中间项因 $\sum_i m_i\mathbf{r}_i'=0$（质心定义）而为零，剩余第一项即 $I_c$、第三项即 $md^2$。
1. **垂直轴定理**（薄板）：厚度可忽略的薄板位于 $xy$ 平面，板内两条互相垂直的轴分别记 $x,y$ 轴，则对过交点且垂直于板面的 $z$ 轴

   $$
   \boxed{I_z=I_x+I_y}
   $$

   **推导**：到 $z$ 轴的距离平方为 $r_{i\perp z}^2=x_i^2+y_i^2$，到 $x$、$y$ 轴的距离平方分别为 $y_i^2$、$x_i^2$；逐项求和即得。

**常见刚体的转动惯量**

（质量 $m$、长度 $L$、半径 $R$，各配所用定理）：

1. **细杆**（过中点、垂直于杆）：$I_c=\frac{1}{12}mL^2$；过一端时由平行轴定理 $\frac{1}{12}mL^2+m\left(\frac{L}{2}\right)^2=\frac13mL^2$。
1. **圆环**（过中心、垂直于环面）：$I=mR^2$；过直径时由垂直轴定理 $2I_d=mR^2$，即 $I_d=\frac12mR^2$。
1. **圆盘**（过中心、垂直于盘面）：$I=\frac12mR^2$；过直径时 $2I_d=\frac12mR^2$，即 $I_d=\frac14mR^2$。
1. **圆柱**（过中心轴）：$I=\frac12mR^2$，与高无关。
1. **球壳**：$I=\frac23mR^2$；**球体**：$I=\frac25mR^2$。

计算通法：按对称性取微元（薄圆环 $dm$、薄圆盘 $dm$、球壳 $dm$）算 $\int r^2dm$，再用平行轴／垂直轴定理搬移轴；球体由半径 $r$ 到 $r+dr$ 的薄球壳 $dm=4\pi r^2\rho\,dr$ 积分得

$$
I=\int_0^R \frac23r^2\cdot 4\pi r^2\rho\,dr=\frac{8\pi\rho R^5}{15}=\frac25mR^2 .
$$

## 定轴转动的动力学与守恒量

**力矩与定轴转动定律**

力 $\mathbf{F}$ 的力矩 $\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}$；选定 $z$ 轴正向，对定轴的合外力矩为其带符号分量 $\tau_z$。定轴转动的基本方程是

$$
\boxed{\tau_z=I\beta}
$$

**推导**：考察第 $i$ 个质点，其切向运动方程为 $F_{i\tau}=m_ia_{i\tau}=m_i\beta r_{i\perp}$。对轴取矩并乘以 $r_{i\perp}$，

$$
\tau_{iz}=r_{i\perp}F_{i\tau}=m_ir_{i\perp}^2\beta,
$$

对全部质点求和：$\tau_z=\beta\sum_i m_ir_{i\perp}^2=I\beta$。求和时已用到内力矩成对抵消（内力沿两质点连线）。$\tau_z$ 指对轴的合**外**力矩；轴向力与过轴的力不产生轴向力矩。

**定轴转动的功与能**

合外力矩的轴向分量为 $\tau_z$，元功 $\delta W=\tau_z\,d\varphi$，故

$$
\boxed{W=\int_{\varphi_1}^{\varphi_2}\tau_z\,d\varphi,\qquad P=\tau_z\omega,\qquad E_k=\frac12I\omega^2}
$$

**推导**：力的元功 $\sum_i F_{i\tau}\,ds_i$，而 $ds_i=r_{i\perp}d\varphi$，故 $\delta W=\left(\sum_i F_{i\tau}r_{i\perp}\right)d\varphi=\tau_z\,d\varphi$；除以 $dt$ 得 $P=\tau_z\omega$。动能由 $\frac12\sum m_iv_i^2=\frac12I\omega^2$ 即得。

定轴转动的动能定理：$W=E_{k,2}-E_{k,1}$；若只有保守力做功（轴处约束力不做功），则机械能 $E=\frac12I\omega^2+U$ 守恒。

**角动量与角动量定理**

对定轴，刚体的角动量为 $L_z=I\omega$，且

$$
\boxed{\frac{dL_z}{dt}=\tau_z}
$$

**推导**：$L_z=\sum_i(\boldsymbol{\rho}_i\times m_i\mathbf{v}_i)_z$。各质点的带符号贡献为 $m_ir_{i\perp}^2\omega$，求和得 $I\omega$；再对 $t$ 求导，$\frac{dL_z}{dt}=I\dot\omega=I\beta=\tau_z$。

**冲量矩定理（定轴形式）**：合外力矩沿转轴的分量 $\tau_z$ 对时间的积分，称为合外力对该轴的冲量矩。将 $dL_z/dt=\tau_z$ 在 $[t_1,t_2]$ 上积分，得

$$
\boxed{\int_{t_1}^{t_2}\tau_z\,dt=L_z(t_2)-L_z(t_1)}.
$$

也就是说，合外力对该轴的冲量矩等于轴向角动量的变化量。若刚体对该轴的转动惯量为常量 $I$，右端可写作 $I(\omega_2-\omega_1)$。

**角动量守恒**：对所选完整系统，若外力矩的轴向分量为零，则其总轴向角动量守恒。对于可变形系统，若全部相关质量都随系统共同绕轴转动且总角动量可写成 $I\omega$，则

$$
\boxed{I_1\omega_1=I_2\omega_2\quad(\tau_z=0)}
$$

## 平面运动与纯滚动

**平面运动的动力学**

把运动分解为随质心的平动与绕质心的转动，两者各自成独立的动力学方程：

$$
\boxed{\mathbf{F}=m\mathbf{a}_c,\qquad \tau_c=I_c\beta}
$$

其中 $\mathbf{F}$ 为合外力，$\tau_c$ 为对质心垂直于运动平面的合外力矩分量。这些方程可分别列写，但受力或约束可能使平动和转动耦合。动能由柯尼希定理给出

$$
\boxed{E_k=\frac12mv_c^2+\frac12I_c\omega^2}
$$

**推导**：第 $i$ 个质点的速度 $\mathbf{v}_i=\mathbf{v}_c+\boldsymbol{\omega}\times\boldsymbol{\rho}_i$（$\boldsymbol{\rho}_i$ 为相对质心的位矢），则

$$
\sum_i\frac12m_iv_i^2=\frac12mv_c^2+\mathbf{v}_c\cdot\left(\boldsymbol{\omega}\times\sum_i m_i\boldsymbol{\rho}_i\right)+\frac12\sum_i m_i|\boldsymbol{\omega}\times\boldsymbol{\rho}_i|^2
=\frac12mv_c^2+\frac12I_c\omega^2,
$$

中间项因 $\sum_i m_i\boldsymbol{\rho}_i=\mathbf{0}$ 而为零。$\tau_c=I_c\beta$ 成立的理由：即使质心系平动非惯性，惯性力 $-m_i\mathbf{a}_c$ 对质心的力矩为 $-(\sum_i m_i\boldsymbol{\rho}_i)\times\mathbf{a}_c=\mathbf{0}$，故质心系中力矩关系与惯性系相同。

**纯滚动**

圆柱或球在固定面上不打滑地滚动，接触点无相对滑动。下式中的 $v_c,\omega$ 是对应方向取正后的大小，$a_c,\beta$ 是相应的有符号切向分量，故

$$
\boxed{v_c=\omega R,\qquad a_c=\beta R}
$$

**推导**：接触点瞬时速度为 $\mathbf{v}_c+\boldsymbol{\omega}\times\boldsymbol{\rho}_{\text{接触}}$，无滑即该点速度为零，$v_c-\omega R=0$；求导得 $a_c=\beta R$。

均匀圆柱或球在固定斜面上由静止开始滚下，斜面倾角为 $\varphi$，静摩擦 $f$ 沿斜面向上。纯滚动还要求所需静摩擦不超过最大静摩擦力：

$$
mg\sin\varphi-f=ma_c,\qquad fR=I_c\beta=\frac{I_c}{R}a_c
$$

消去 $f$ 得

$$
\boxed{a_c=\frac{g\sin\varphi}{1+I_c/(mR^2)},\qquad f=\frac{I_c/R^2}{m+I_c/R^2}\,mg\sin\varphi}
$$

若静摩擦系数为 $\mu_s$，需满足 $f\le\mu_s mg\cos\varphi$；否则会滑动，不能直接使用上述结果。
静摩擦随 $I_c/(mR^2)$ 增大而增大；$I_c/(mR^2)$ 越小滚得越快（球 $2/5$、圆柱 $1/2$，故球快于圆柱）。纯滚动中静摩擦作用点瞬时静止、不做功，机械能守恒。

## 进动

若外力矩 $\boldsymbol{\tau}$ 始终垂直于 $\mathbf{L}$，则 $\mathbf{L}$ 的大小不变，方向可以改变。角动量方向绕某轴转动称为**进动**；力矩与角动量垂直本身并不保证运动为下面的定倾角进动。

对绕固定轴、倾角恒定的进动，记进动角速度矢量为 $\boldsymbol{\omega}_p$，其方向沿进动轴、大小为 $\omega_p$。$\mathbf{L}$ 与轴的夹角为 $\theta$。$dt$ 时间内 $\mathbf{L}$ 端点沿半径 $L\sin\theta$ 的圆走过弧长 $L\sin\theta\,d\varphi$，故

$$
\left|\frac{d\mathbf{L}}{dt}\right|=L\sin\theta\cdot\omega_p
$$

而 $d\mathbf{L}$ 的方向恒为 $\boldsymbol{\omega}_p\times\mathbf{L}$ 的方向，于是

$$
\boxed{\frac{d\mathbf{L}}{dt}=\boldsymbol{\omega}_p\times\mathbf{L}
\quad\Longrightarrow\quad \boldsymbol{\tau}=\boldsymbol{\omega}_p\times\mathbf{L}}
$$

两边取大小即得

$$
\boxed{\omega_p=\frac{\tau}{L\sin\theta}}
$$

**例（重力陀螺）**：陀螺质量记 $m_g$（避免与质点质量 $m$ 混用），质心到支点距离 $\ell$，自转角动量大小 $L$，$\mathbf{L}$ 与竖直方向夹角 $\theta$。重力矩 $\tau=m_g g\ell\sin\theta$，代入上式

$$
\omega_p=\frac{m_g g\ell\sin\theta}{L\sin\theta}=\frac{m_g g\ell}{L}
$$

此结果适用于快速自转、角动量近似沿对称轴且进动平稳缓慢的近似。一般陀螺还可能出现章动，不能仅由力矩垂直角动量断定倾角恒定。

## 刚体平衡

刚体在平面力系下平衡的充要条件为

$$
\boxed{\sum\mathbf{F}=0,\qquad \sum\tau=0\ (\text{对任一点取矩})}
$$

若刚体原来静止，前者保证质心不产生平动加速度，后者保证不产生角加速度；对任一点取矩等价，通常取未知力最多的点以简化方程。

**凸包**：一个平面图形是凸的，指其中任意两点的连线都位于该图形内。若给定一组点或若干区域，包含它们的最小凸形区域称为它们的凸包。直观上，可以想象用橡皮筋绕住这些区域并绷紧，橡皮筋所围成的范围就是它们的凸包。例如两脚站立时，两脚底的接触区域及其之间的空间都属于接触区域的凸包。

**翻倒判据**：物体在水平面上只受重力和地面竖直支持力时，重心的竖直投影必须落在地面接触区域的凸包内，才可能保持静止。投影到达凸包边界时处于翻倒的临界状态；越过边界后，支持力无法平衡重力产生的翻倒力矩。投影在凸包内仍需检查实际接触条件；若还有其他外力或物体正在运动，应一并分析。

## 相关知识

- [质点运动学](./kinematics.md)
- [质点系动力学与质心系](./particle-systems.md)
