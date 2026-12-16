---
title: "质点运动学"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 18
---

## 基本定义

位置矢量

$$
\mathbf{r}(t)=x\hat{\mathbf{i}}+y\hat{\mathbf{j}}+z\hat{\mathbf{k}}
$$

速度为位置矢量对时间的一阶导，加速度为二阶导：

$$
\mathbf{v}=\frac{d\mathbf{r}}{dt},\qquad
\mathbf{a}=\frac{d\mathbf{v}}{dt}=\frac{d^2\mathbf{r}}{dt^2}
$$

## 不同坐标系下的运动分解

**直角坐标系分解**

固定基矢 $\hat{\mathbf{i}},\hat{\mathbf{j}},\hat{\mathbf{k}}$ 不随时间变化，因此

$$
v_x=\dot{x},\ v_y=\dot{y},\ v_z=\dot{z};\qquad
a_x=\ddot{x},\ a_y=\ddot{y},\ a_z=\ddot{z}
$$

**自然坐标系**

当关注轨道弯曲和速率变化时，取切向单位矢量 $\hat{\mathbf e}_{\tau}$（沿运动方向）和法向单位矢量 $\hat{\mathbf e}_{n}$（指向曲率中心）。速度始终沿切向：

$$
\boxed{\mathbf{v}=v\hat{\mathbf e}_{\tau}}
$$

对速度求导时注意 $\hat{\mathbf e}_{\tau}$ 的方向随轨道弯曲而变化，其转角速率为 $v/\rho$，于是

$$
\frac{d\hat{\mathbf e}_{\tau}}{dt}=\frac{v}{\rho}\hat{\mathbf e}_{n}
$$

代入得加速度分解

$$
\boxed{\mathbf{a}=\frac{dv}{dt}\hat{\mathbf e}_{\tau}+\frac{v^2}{\rho}\hat{\mathbf e}_{n}}
$$

切向分量 $\frac{dv}{dt}$ 描述速率大小变化；法向分量 $\frac{v^2}{\rho}$ 描述方向变化（向心加速度），直线运动时 $\rho=\infty$、此项为零。
**区分**：自然坐标的切向沿实际速度方向；下面极坐标的横向垂直于径向。一般运动中这两个方向不一定相同。

**平面极坐标系**

研究绕某中心的平面运动时，以 $r$ 表示到中心的距离，以 $\theta$ 表示方向。径向单位矢量 $\hat{\mathbf e}_r$ 沿矢径向外，横向单位矢量 $\hat{\mathbf e}_\theta$ 垂直矢径并指向角度增大的方向。与直角坐标系不同，它们随方向转动：

$$
\frac{d\hat{\mathbf e}_r}{dt}=\dot{\theta}\hat{\mathbf e}_\theta,\qquad
\frac{d\hat{\mathbf e}_\theta}{dt}=-\dot{\theta}\hat{\mathbf e}_r
$$

位置矢量 $\mathbf{r}=r\hat{\mathbf e}_r$，对时间求导得

$$
\boxed{\mathbf{v}=\dot{r}\,\hat{\mathbf e}_r+r\dot{\theta}\,\hat{\mathbf e}_\theta}
$$

其中 $\dot{r}$ 为径向速度，$r\dot{\theta}$ 为切向速度。再求一次导得

$$
\boxed{\mathbf{a}=(\ddot{r}-r\dot{\theta}^2)\hat{\mathbf e}_r+(r\ddot{\theta}+2\dot{r}\dot{\theta})\hat{\mathbf e}_\theta}
$$

径向中 $-r\dot{\theta}^2$ 即向心加速度；横向中 $2\dot{r}\dot{\theta}$ 来自径向运动与转动的耦合，它与旋转系加速度变换里的科里奥利项同源：若取随矢径以角速度 $\dot\theta\hat{\mathbf e}_z$ 转动的坐标系，相对速度只有径向分量 $\dot r\,\hat{\mathbf e}_r$，其科里奥利加速度

$$
2\boldsymbol\omega\times\mathbf v'=2\dot\theta\hat{\mathbf e}_z\times\dot r\hat{\mathbf e}_r=2\dot r\dot\theta\,\hat{\mathbf e}_\theta
$$

恰好就是这一项。注意它是极坐标分解出来的惯性系加速度分量，不是惯性力。
