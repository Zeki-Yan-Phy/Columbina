---
title: "变质量系统与连续体"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 394
---

研究对象与穿过边界的质量必须明确，并计入流入或流出物质携带的动量。

## 变质量方程

**质量流率与相对速度**　以主体为研究对象，约定质量流入时 $\dot m=dm/dt>0$，流出时 $\dot m<0$。设主体和穿过边界的物质在同一惯性系中的速度分别为 $\mathbf v$ 和 $\mathbf v_{\mathrm f}$，则物质相对主体的速度为 $\mathbf u=\mathbf v_{\mathrm f}-\mathbf v$。

若只考察质量为 $m(t)$ 的主体，物质可以穿过它的边界。设只有一股物质流入或流出，在时间 $dt$ 内，主体受到的合外力冲量为 $\mathbf F\,dt$，物质进出带来的动量增量为 $\mathbf v_{\mathrm f}\,dm$。对主体动量 $\mathbf p=m\mathbf v$ 用乘积法则得

$$
\frac{d\mathbf p}{dt}
=m\dot{\mathbf v}+\mathbf v\dot m
=\mathbf F+\mathbf v_{\mathrm f}\dot m.
$$

将 $\mathbf v\dot m$ 移到右边，得 $m\dot{\mathbf v}=\mathbf F+(\mathbf v_{\mathrm f}-\mathbf v)\dot m=\mathbf F+\mathbf u\dot m$。有多个出入口时，各股物质携带的动量要分别计入。

**推导**　以喷出为例，也可以从 $t$ 时刻起始终跟踪同一批物质。到 $t+dt$ 时，这批物质包括剩余主体和刚喷出的部分，两部分之间的作用力属于内力。先忽略外力冲量，再将它计入。

1. **取两个时刻的状态**：$t$ 时刻主体质量 $m$、速度 $\mathbf{v}$；$dt$ 后喷出质量 $-dm$（$dm<0$），喷出物在惯性系中的速度为 $\mathbf{v}+\mathbf{u}$，主体速度变为 $\mathbf{v}+d\mathbf{v}$。
1. **写动量守恒**：

   $$
   m\mathbf{v}=(m+dm)(\mathbf{v}+d\mathbf{v})+(-dm)(\mathbf{v}+\mathbf{u})
   $$

1. **展开并略去二阶小量**：右端展开后与左端消去 $m\mathbf{v}$，只剩 $m\,d\mathbf{v}-\mathbf{u}\,dm+dm\,d\mathbf{v}$，舍去二阶小量 $dm\,d\mathbf{v}$ 得

   $$
   m\,d\mathbf{v}=\mathbf{u}\,dm
   $$

1. **加入合外力**：把 $\mathbf{F}\,dt$ 计入得

   $$
   \boxed{\mathbf{F}=m\frac{d\mathbf{v}}{dt}-\mathbf{u}\frac{dm}{dt}}
   $$

1. **火箭方程**：$\mathbf{F}=\mathbf{0}$ 时 $\dfrac{d\mathbf{v}}{dt}=\dfrac{\mathbf{u}}{m}\dfrac{dm}{dt}$；若排气相对速度的大小 $u_{\text{ex}}$ 恒定、方向固定并与运动轴反向，沿该轴积分得齐奥尔科夫斯基公式

   $$
   \Delta v=u_{\text{ex}}\ln\frac{m_0}{m_f}
   $$

**火箭推力**　取火箭前进方向为正，燃气相对速度的分量为 $-u_{\mathrm{ex}}$。单位时间内喷出的质量为 $q=-\dot m>0$。忽略喷口压差时，喷气产生的推力大小为

$$
\boxed{F_{\mathrm T}=(-u_{\mathrm{ex}})\dot m=q\,u_{\mathrm{ex}}}
$$

在上述无外力、排气相对速度恒定的条件下，沿运动轴有 $dv=-u_{\mathrm{ex}}\,dm/m$。从初始质量 $m_0$ 积分到末质量 $m_f$，积分中的负号使 $\ln m_f-\ln m_0$ 变为 $\ln(m_0/m_f)$。因此速度增量随质量比 $m_0/m_f$ 的对数增长。

**多股质量流**　以 $\dot m_i$ 表示第 $i$ 股物质的带符号质量流率，$\mathbf u_i$ 表示其相对主体的速度。各股物质携带的动量分别相加，得

$$
\boxed{m\dot{\mathbf v}=\mathbf F+\sum_i\mathbf u_i\dot m_i},
\qquad \dot m=\sum_i\dot m_i.
$$

即使流入和流出的质量相等，只要相对速度不同，动量贡献仍可能不相抵。

## 连续体模型

**<span id="质量微元定义">连续体与质量微元</span>**　把物质看作在空间中连续分布，就可以用密度表示每一小段、每一小块或每一小体积内的质量。

| 质量分布 | 密度 | 质量微元 |
| --- | --- | --- |
| 线分布 | 线密度 $\lambda=dm/dl$ | $dm=\lambda\,dl$ |
| 面分布 | 面密度 $\sigma=dm/dS$ | $dm=\sigma\,dS$ |
| 体分布 | 体密度 $\rho=dm/dV$ | $dm=\rho\,dV$ |

将各微元的质量、动量和动能分别相加，得

$$
M=\int dm,\qquad \mathbf P=\int\mathbf v\,dm,\qquad
E_k=\tfrac12\int v^2\,dm.
$$

其中 $\mathbf v$ 是各微元自身的速度。研究软绳或流体时，若跟踪始终由同一批物质组成的微元，可直接用动量定理 $\mathbf F=d\mathbf p/dt$。软绳突然绷紧、雨滴吸收小水滴等过程具有非弹性碰撞的特征，部分机械能会耗散。

若改为观察空间中一个固定区域，区域内的物质会不断更替。因此除了外力冲量，还要计算穿过边界的物质带入和带出的动量。

**质量流量与动量流量**　若考察固定截面，就要跟踪流过截面的物质。设密度为 $\rho$ 的流体以均匀速率 $v$ 垂直通过面积为 $S$ 的截面。时间 $dt$ 内流过的体积为 $Sv\,dt$，质量为 $\rho Sv\,dt$，故单位时间通过的质量和动量分别为

$$
\boxed{q=\rho Sv},\qquad \boxed{q\mathbf v=\rho Sv\,\mathbf v}.
$$

这里 $q$ 取非负值，动量流量的方向由流速矢量 $\mathbf v$ 给出。

**稳定流动的连续性方程**　稳定流动指各固定位置的流速、密度等物理量不随时间变化。取无泄漏的管段，入口和出口分别记为 $1,2$。管段内质量不变，故两端质量流量相等

$$
\boxed{\rho_1 S_1v_1=\rho_2 S_2v_2}.
$$

若流体密度恒定，则 $S_1v_1=S_2v_2$，截面积越小，平均流速越大。对截面上流速不均匀的情形，这里的平均流速取垂直于截面的速度分量的面积平均值。

**稳定流动的动量方程**　固定管段内的总动量也不随时间变化。设进出口各自的流速在截面上均匀，时间 $dt$ 内流入和流出的动量分别为 $q\mathbf v_1\,dt$ 和 $q\mathbf v_2\,dt$。外力冲量与净流入的动量之和为零，即

$$
\mathbf F\,dt+q\mathbf v_1\,dt-q\mathbf v_2\,dt=\mathbf0.
$$

故作用于管段内流体的合外力为

$$
\boxed{\mathbf F=q(\mathbf v_2-\mathbf v_1)}.
$$

即使进出口速率相等，管道转弯时流速方向改变，合外力仍可不为零。
