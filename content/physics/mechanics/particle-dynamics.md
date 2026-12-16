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

在惯性系中

$$
\boxed{\mathbf{F}=m\mathbf{a}}
$$

惯性系指牛顿第一定律成立（不受力物体保持静止或匀速直线运动）的参考系；相对惯性系做匀速直线运动的参考系均为惯性系。牛顿定律在非惯性系中不直接成立，需引入惯性力。

## 非惯性系与惯性力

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
