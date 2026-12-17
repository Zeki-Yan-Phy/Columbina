---
title: "质点动力学与非惯性系"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 78
---

惯性力是在非惯性系中使用牛顿方程时引入的项。约定力矩矢量为 $\boldsymbol{\tau}$，动能为 $E_k$，周期为 $T$；角动量矢量为 $\mathbf L$，其分量或大小在具体问题中说明。

## 牛顿运动定律

**惯性与质量**　物体保持原有速度的性质称为惯性。质量是惯性大小的量度，同样的合力作用下，质量越大，加速度越小。

**力的叠加原理**　力是物体之间的相互作用。多个力同时作用于同一质点时，合力为各力的矢量和 $\mathbf F=\sum_i\mathbf F_i$。

**牛顿第一定律**　存在这样的参考系，在其中，合力为零的质点保持静止或做匀速直线运动。满足这一定律的参考系称为惯性系。相对惯性系做匀速直线平动且坐标轴不转动的参考系也是惯性系。

**牛顿第二定律**　在惯性系中，质量 $m$ 恒定的质点满足

$$
\boxed{\mathbf{F}=m\mathbf{a}}
$$

合力非零时，加速度与合力同向，大小为 $|\mathbf F|/m$。合力为零时，加速度为零。在非惯性系中，若要沿用这一方程的形式，还需引入惯性力。

**动量形式**　质点的动量定义为 $\mathbf p=m\mathbf v$。由质量恒定可得

$$
\boxed{\frac{d\mathbf p}{dt}=m\frac{d\mathbf v}{dt}=\mathbf F}.
$$

对有物质进出的系统，还需计入物质进出所携带的动量。

**牛顿第三定律**　在经典力学中，两物体间的作用力与反作用力同时出现，大小相等、方向相反，分别作用于两个物体

$$
\boxed{\mathbf F_{A\to B}=-\mathbf F_{B\to A}}.
$$

其中 $\mathbf F_{A\to B}$ 表示 $A$ 对 $B$ 的力。若进一步要求两力沿两质点的连线，称为第三定律的强形式。

一对平衡力作用在同一物体上，可以相互抵消。静放在水平桌面上的书只受重力和支持力时，二者平衡。桌面对书的支持力与书对桌面的压力才是一对作用力和反作用力。

**牛顿第二定律的坐标表示**　把合力和加速度沿相同的方向分解，便可逐个方向列方程。在惯性系的固定直角坐标轴上，有

$$
F_x=m\ddot x,\quad F_y=m\ddot y,\quad F_z=m\ddot z.
$$

沿轨迹切向和指向曲率中心的法向分解，得

$$
F_\tau=m\frac{dv}{dt},\qquad F_n=m\frac{v^2}{\rho}.
$$

切向分力为正时速率增大，为负时速率减小。法向分力改变速度方向。做半径为 $R$ 的圆周运动时，合力指向圆心的分量称为**向心力**，大小为 $mv^2/R=m\omega^2R$，其中 $\omega=v/R$ 为角速率。受力分析时不能再额外添加一个向心力。

在平面极坐标系中，沿径向和横向分别有

$$
\begin{aligned}
F_r&=m(\ddot r-r\dot\theta^2),\\
F_\theta&=m(r\ddot\theta+2\dot r\dot\theta).
\end{aligned}
$$

**中心力与面积速度**　力的方向始终沿质点与固定中心的连线时，称为中心力。若平面运动的质点只受中心力，以力心为极点，则 $F_\theta=0$。将横向方程两边乘以 $r/m$，得

$$
r^2\ddot\theta+2r\dot r\dot\theta
=\frac{d}{dt}(r^2\dot\theta)=0.
$$

因此 $r^2\dot\theta$ 为常量。矢径转过微小角度 $d\theta$ 时，按逆时针为正计，扫过的有向面积微元为 $dS=\tfrac12r^2d\theta$，故

$$
\boxed{\frac{dS}{dt}=\frac12r^2\dot\theta=\text{常量}}.
$$

因此矢径在相等时间内扫过相等面积，这就是开普勒第二定律所描述的规律。

质点相对力心的角动量定义为 $\mathbf L=\mathbf r\times m\mathbf v$，其中 $\times$ 表示矢量积。取 $z$ 轴垂直于运动平面，从 $z$ 轴正向看向力心时，逆时针为转角的正方向。径向速度与矢径平行，对角动量没有贡献。横向速度分量为 $r\dot\theta$，所以

$$
L_z=mr(r\dot\theta)=2m\frac{dS}{dt}.
$$

质量不变时，面积速度守恒与角动量守恒等价。

## 非惯性系与惯性力

**非惯性参考系**　相对惯性系加速平动或转动的参考系是非惯性系。记同一质点在惯性系和非惯性系中的加速度分别为 $\mathbf a$ 和 $\mathbf a'$。将两者用同一组基矢表示，由 $\mathbf F=m\mathbf a$ 得

$$
\mathbf F+\underbrace{m(\mathbf a'-\mathbf a)}_{\mathbf F_{\text{惯}}}=m\mathbf a'.
$$

惯性力取决于参考系的运动以及质点在该系中的运动状态。它没有对应的施力物体，也没有与之配对的反作用力。

**平动非惯性系**

设参考系相对惯性系以加速度 $\mathbf{a}_0$ 平动，质点在两系中加速度满足 $\mathbf{a}=\mathbf{a}'+\mathbf{a}_0$。代入 $\mathbf{F}=m\mathbf{a}$ 并移项

$$
m\mathbf{a}'=\mathbf{F}-m\mathbf{a}_0
$$

引入惯性力

$$
\boxed{\mathbf{F}_{\text{惯}}=-m\mathbf{a}_0}
$$

则该参考系中形式上仍有 $\mathbf{F}+\mathbf{F}_{\text{惯}}=m\mathbf{a}'$。

**旋转非惯性系的惯性力**

设旋转参考系的原点固定在惯性系中，坐标轴以角速度 $\boldsymbol{\omega}$ 转动，质点相对该原点的位置矢量为 $\mathbf{r}$。若原点也加速平动，还需加上前述平动惯性力。

**推导**：

1. **基矢随转动变化**：旋转系单位矢量满足 $\dfrac{d\hat{\mathbf e}_i'}{dt}=\boldsymbol{\omega}\times\hat{\mathbf e}_i'$。把 $\mathbf{r}=\sum_ix_i'\hat{\mathbf e}_i'$ 对时间求导：分量变化给出 $\mathbf v'$，基矢转动额外贡献 $\boldsymbol{\omega}\times\mathbf{r}$：

   $$
   \mathbf{v}=\mathbf{v}'+\boldsymbol{\omega}\times\mathbf{r}
   $$

1. **再求一次导**：$\mathbf{v}'$ 在旋转系内的变化率为 $\mathbf{a}'$，基矢转动又带来 $\boldsymbol{\omega}\times\mathbf{v}'$；同时

   $$
   \frac{d}{dt}(\boldsymbol{\omega}\times\mathbf{r})=\dot{\boldsymbol{\omega}}\times\mathbf{r}+\boldsymbol{\omega}\times(\mathbf{v}'+\boldsymbol{\omega}\times\mathbf{r})
   $$

   两类项合并得加速度变换

   $$
   \boxed{\mathbf{a}=\mathbf{a}'+2\boldsymbol{\omega}\times\mathbf{v}'+\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})+\dot{\boldsymbol{\omega}}\times\mathbf{r}}
   $$

1. **移项**：代入惯性系牛顿定律 $\mathbf{F}=m\mathbf{a}$，把三个含 $\boldsymbol{\omega}$ 的项移到力的一侧，旋转系中形式上写为

   $$
   m\mathbf{a}'=\mathbf{F}+\mathbf{F}_{\text{离}}+\mathbf{F}_{\text{科}}+\mathbf{F}_{\text{欧}}
   $$

三种惯性力分别为：

1. **离心力**：$\mathbf{F}_{\text{离}}=-m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})=m\omega^2\mathbf{r}_\perp$，沿径向向外；物体在旋转系中静止时即受此力。
1. **科里奥利力**：$\mathbf{F}_{\text{科}}=-2m\boldsymbol{\omega}\times\mathbf{v}'$；仅当相对速度有垂直于转轴的分量时非零。地球北半球水平运动的水平科里奥利加速度偏向运动方向的右侧。
1. **欧拉力**：$\mathbf{F}_{\text{欧}}=-m\dot{\boldsymbol{\omega}}\times\mathbf{r}$，仅当角速度大小或方向变化时出现。
