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

一般 $\delta W$ 不是全微分（与路径有关），故用 $\delta$ 而非 $d$。功率为单位时间做功

$$
P=\frac{\delta W}{dt}=\mathbf{F}\cdot\mathbf{v}
$$

**动能定理**

对质量不变的质点，合力做的功等于动能的变化。由 $\mathbf F=m\,d\mathbf v/dt$ 和 $d\mathbf r=\mathbf v\,dt$ 得

$$
\delta W_{\text{合}}=\mathbf F\cdot d\mathbf r=m\mathbf v\cdot d\mathbf v=d\!\left(\tfrac12mv^2\right),\qquad
\boxed{W_{\text{合}}=\Delta E_k,\quad E_k=\tfrac12mv^2}.
$$

## 保守力与势能

若力做功仅与起末位置有关、与路径无关，则称保守力。在单连通区域内，对于连续可微的力场，以下条件等价：

$$
\boxed{\oint\mathbf{F}\cdot d\mathbf{r}=0\quad\Longleftrightarrow\quad\nabla\times\mathbf{F}=\mathbf{0}}
$$

保守力做功等于势能增量的负值

$$
\boxed{W_{\text{保守力}}=-\Delta U,\qquad \mathbf{F}=-\nabla U}
$$

即保守力始终指向势能降低的方向。
若只有保守力做功，则 $\Delta E_k=-\Delta U$，因此机械能 $E_k+U$ 守恒；有其他力做功时，应把这些力的功计入能量变化。

## 平衡点与稳定性

在光滑势能场中，$\nabla U=0$ 表示合力为零，是平衡条件。严格局部势能极小给出稳定平衡的常用充分条件。一维时 $U''(x_0)>0$ 是充分条件；多维时 Hessian 矩阵正定也是充分条件。二阶导数为零时，需进一步分析。
