---
title: "变质量系统与连续体"
cssclasses:
  - castorice-note
modified: 2026-12-01
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 394
---

研究对象与穿过边界的质量必须明确，并计入流入或流出物质携带的动量。

## 变质量方程

主体质量 $m(t)$ 因单股物质流入或流出而变化，$\mathbf u$ 是该物质在边界处相对主体的速度。外力为 $\mathbf F$，则 $m\dot{\mathbf v}=\mathbf F+\mathbf u\dot m$。下面以喷出为例推导；多个入口或出口应分别计入动量流。
**推导**：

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

## 连续体模型

软绳、流体等连续体问题取微元 $dm$ 分析，用动量定理 $\mathbf{F}=\frac{d\mathbf{p}}{dt}$。软绳拉直、雨滴凝聚等过程具有非弹性碰撞特征，机械能不守恒，伴随能量耗散。
