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

对质量恒定的质点，这是牛顿第二定律的动量形式。质量变化的主体是开放系统，必须计入进出物质携带的动量，不能直接将主体动量的变化率等同于合外力（见变质量一节）。积分形式为

$$
\int_{t_1}^{t_2}\mathbf{F}\,dt=\mathbf{p}_2-\mathbf{p}_1
$$

左侧称为冲量 $\mathbf{I}$，即冲量等于动量的增量。

**动量守恒**

若合外力 $\mathbf{F}=\mathbf{0}$，则 $\mathbf{p}$ 为常矢量。对质点系，内力成对抵消，合外力为零时总动量 $\mathbf{P}$ 守恒。
**区分**：动量守恒取决于合外力或外力冲量；机械能守恒取决于做功和能量转化。碰撞中可能动量守恒而机械能不守恒。

## 质心及其运动

**质心**

质点系质量加权平均位置

$$
\boxed{\mathbf{r}_c=\frac{\sum_i m_i\mathbf{r}_i}{M},\qquad M=\sum_i m_i}
$$

质心的位置由质量分布决定：质量较大的部分对它的位置影响更大。质心不一定与几何中心重合；质量分布具有适当的对称性时，两者可以重合。

**质心运动定理**

对质点系牛顿第二定律，内力成对抵消，仅外力影响质心

$$
\boxed{\mathbf{F}_{\text{外}}=M\mathbf{a}_c}
$$

**推导**：

1. **总动量写成质心速度**：由 $\mathbf{r}_c$ 的定义求导得

   $$
   \mathbf{P}=\sum_im_i\mathbf{v}_i=M\mathbf{v}_c
   $$

1. **对时间求导**：由牛顿第二定律，每个质点受的合力写成外力与内力之和，

   $$
   \frac{d\mathbf{P}}{dt}=\sum_i\mathbf{F}_i=\sum_i\mathbf{F}_{i\text{外}}+\sum_i\mathbf{F}_{i\text{内}}
   $$

1. **内力成对抵消**：作用力与反作用力等大反向，求和为零，$\sum_i\mathbf{F}_{i\text{内}}=\mathbf{0}$。
1. **结论**：$\dfrac{d\mathbf{P}}{dt}=\mathbf{F}_{\text{外}}$，即 $\mathbf{F}_{\text{外}}=M\mathbf{a}_c$——只有外力能改变质心运动。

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
\frac{d\mathbf{L}}{dt}=\frac{d\mathbf{r}}{dt}\times m\mathbf{v}+\mathbf{r}\times\frac{d(m\mathbf{v})}{dt}=\mathbf{v}\times m\mathbf{v}+\mathbf{r}\times\mathbf{F}=\mathbf{0}+\boldsymbol{\tau}
$$

即

$$
\boxed{\frac{d\mathbf{L}}{dt}=\boldsymbol{\tau}}
$$

角动量的时间变化率等于合外力矩。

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

其中 $v_\theta=r\dot{\theta}$ 为横向速度。这个表达式的意义：$r$ 是力臂，$mv_\theta$ 是垂直于力臂的动量分量，两者相乘即角动量。

**角动量守恒**

若合外力矩 $\boldsymbol{\tau}=0$，则

$$
\boxed{\mathbf{L}=\text{常矢量}}
$$

**中心力场**是最常见情形：力沿径向 $\mathbf{F}=F(r)\hat{\mathbf{r}}$，则 $\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}=r\hat{\mathbf{r}}\times F(r)\hat{\mathbf{r}}=0$，故角动量守恒。开普勒面积定律即此推论。

## 质点系的角动量与参考点

**质点系角动量**

对质点系，总角动量 $\mathbf{L}_{\text{总}}=\sum_i\mathbf{r}_i\times m_i\mathbf{v}_i$，求导得

$$
\frac{d\mathbf{L}_{\text{总}}}{dt}=\sum_i\mathbf{r}_i\times\mathbf{F}_i=\sum_i\mathbf{r}_i\times\mathbf{F}_{i\text{外}}+\sum_i\mathbf{r}_i\times\mathbf{F}_{i\text{内}}
$$

内力矩成对抵消（作用力反作用力沿两质点连线，$\mathbf{r}_i\times\mathbf{F}_{ij}+\mathbf{r}_j\times\mathbf{F}_{ji}=(\mathbf{r}_i-\mathbf{r}_j)\times\mathbf{F}_{ij}=0$），故

$$
\frac{d\mathbf{L}_{\text{总}}}{dt}=\boldsymbol{\tau}_{\text{外}}
$$

合外力矩为零时总角动量守恒。

**角动量分解与质心角动量定理**

取惯性系中的定点 $O$ 为参考点。记体系总质量 $M$、质心位置 $\mathbf{r}_c$、质心速度 $\mathbf{v}_c=\dot{\mathbf{r}}_c$、总动量 $\mathbf{P}=M\mathbf{v}_c$；质点 $i$ 的质量 $m_i$、相对 $O$ 的位置 $\mathbf{r}_i$ 与速度 $\mathbf{v}_i$。定义**相对质心的角动量**

$$
\mathbf{L}_c=\sum_i\bigl(\mathbf{r}_i-\mathbf{r}_c\bigr)\times m_i\bigl(\mathbf{v}_i-\mathbf{v}_c\bigr)
$$

则体系相对 $O$ 的总角动量可分解为

$$
\boxed{\mathbf{L}_O=\mathbf{r}_c\times\mathbf{P}+\mathbf{L}_c}
$$

即"质心绕 $O$ 的公转角动量 $+$ 相对质心的自转角动量"。

**推导**：

1. **代入分解式**：取 $\mathbf{r}_i=\mathbf{r}_c+\mathbf{r}_i'$、$\mathbf{v}_i=\mathbf{v}_c+\mathbf{v}_i'$ 代入 $\mathbf{L}_O=\sum_i\mathbf{r}_i\times m_i\mathbf{v}_i$，展开成四项。
1. **交叉项为零**：质心系中相对位置、相对速度的质量加权和均为零，

   $$
   \sum_im_i\mathbf{r}_i'=\mathbf{0},\qquad \sum_im_i\mathbf{v}_i'=\mathbf{0}
   $$

   故两个交叉项都消失。
1. **得分解式**：只剩 $\mathbf{r}_c\times M\mathbf{v}_c=\mathbf{r}_c\times\mathbf{P}$ 与 $\mathbf{L}_c$，即 $\mathbf{L}_O=\mathbf{r}_c\times\mathbf{P}+\mathbf{L}_c$。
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

**对运动参考点的角动量定理**

若参考点 $A$ 自身在动，记其位置 $\mathbf{r}_A$、速度 $\mathbf{v}_A=\dot{\mathbf{r}}_A$，质点 $i$ 相对 $A$ 的位矢为 $\mathbf{r}_i-\mathbf{r}_A$，相对 $A$ 的总角动量

$$
\mathbf{L}_A=\sum_i(\mathbf{r}_i-\mathbf{r}_A)\times m_i\mathbf{v}_i
$$

对它求导时参考点也在动，会多出修正项：

$$
\boxed{\frac{d\mathbf{L}_A}{dt}=\boldsymbol{\tau}_A-\mathbf{v}_A\times\mathbf{P}}
$$

其中 $\boldsymbol{\tau}_A$ 为外力相对 $A$ 的力矩之和，$\mathbf{P}$ 为体系总动量。

当且仅当 $\mathbf{v}_A\times\mathbf P=\mathbf 0$ 时修正项为零，包括 $\mathbf P=\mathbf0$ 的情形。取 $A$ 为质心时 $\mathbf P=M\mathbf v_c$，所以修正项为零。对于太阳与行星，是否存在修正项取决于所选惯性系和研究系统；在质心惯性系中全体系 $\mathbf P=\mathbf0$，此项为零。太阳固定模型则是质量比很小时常用的近似。

## 质心系与柯尼希定理

**质心系性质**

取质心为原点的参考系（质心系）中总动量恒为零。
**推导**：质心系中 $\mathbf{v}_i'=\mathbf{v}_i-\mathbf{v}_c$，故

$$
\sum_i m_i\mathbf{v}_i'=\sum_i m_i\mathbf{v}_i-\mathbf{v}_c\sum_i m_i=M\mathbf{v}_c-M\mathbf{v}_c=\mathbf{0}
$$

质心系是研究碰撞、散射问题最方便的参考系。

**柯尼希定理**

质点系总动能等于质心平动动能加相对质心动能

$$
\boxed{E_k=\frac12 Mv_c^2+E_k'}
$$

**推导**：

1. **代入速度分解**：$\mathbf{v}_i=\mathbf{v}_c+\mathbf{v}_i'$，总动能展开为三项，

   $$
   E_k=\sum_i\frac12 m_i(\mathbf{v}_c+\mathbf{v}_i')^2=\frac12 Mv_c^2+\mathbf{v}_c\cdot\sum_i m_i\mathbf{v}_i'+\sum_i\frac12 m_i v_i'^2
   $$

1. **中间项为零**：质心系中总动量为零，$\sum_i m_i\mathbf{v}_i'=\mathbf{0}$。
1. **结论**：只剩 $E_k=\frac12 Mv_c^2+E_k'$。若碰撞期间系统所受外力冲量可忽略，则质心速度近似不变，动能损失来自相对质心运动。
