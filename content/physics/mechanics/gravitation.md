---
title: "万有引力与开普勒定律"
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 478
---

本节除特别说明的二体结果外，公式采用固定中心质量 $M$、运动质点质量 $m$ 的模型；一般二体问题可按约化质量一条中的替换使用。

## 万有引力定律

两质点间引力

$$
\boxed{\mathbf{F}=-G\frac{Mm}{r^2}\hat{\mathbf e}_r}
$$

方向沿连线指向施力物体，为保守力，对应引力势能 $U=-GMm/r$。

**引力场与引力场强**　试验质点所受引力与其质量之比称为该点的引力场强

$$
\boxed{\mathbf g=\frac{\mathbf F}{m}=-\frac{GM}{r^2}\hat{\mathbf e}_r}
$$

引力场强与试验质点的质量无关，等于它在该点仅受引力作用时的加速度。多个源质点产生的引力场满足叠加原理，即 $\mathbf g=\sum_i\mathbf g_i$。

**引力势能与引力势**　取无穷远处为势能零点，沿径向积分得

$$
\begin{aligned}
U(r)&=-\int_\infty^r F_r(r')\,dr'\\
&=GMm\int_\infty^r\frac{dr'}{r'^2}\\
&=-\frac{GMm}{r}.
\end{aligned}
$$

在这个零点约定下，引力势能为负。将静止质点从有限距离移至无穷远并使其最终静止，外界需要提供能量 $GMm/r$。

单位质量的引力势能称为引力势

$$
\boxed{\varphi=\frac Um=-\frac{GM}{r}}
$$

由 $\mathbf F=-\nabla U$，两边同除以 $m$，得 $\mathbf g=-\nabla\varphi$。

**球对称物体的引力场**　均匀球壳对壳外质点的引力，等效于将球壳的全部质量集中在球心。对壳内任意质点，壳上各部分引力的矢量和为零。

将球对称物体分成许多同心薄球壳。距球心 $r$ 处，半径大于 $r$ 的球壳对场强的贡献为零，半径小于 $r$ 的球壳可视作质量集中在球心。因此，记半径 $r$ 以内的质量为 $M(r)$，当 $r>0$ 时有

$$
\boxed{\mathbf g(r)=-\frac{GM(r)}{r^2}\hat{\mathbf e}_r}
$$

对半径为 $R$、质量为 $M$ 的均匀实心球，球内质量与体积成正比，故 $M(r)=M r^3/R^3$。代入得引力场强的大小

$$
\boxed{
g(r)=
\begin{cases}
\dfrac{GM}{R^3}r,&0\leq r<R,\\[6pt]
\dfrac{GM}{r^2},&r\geq R.
\end{cases}}
$$

球心处场强因对称性为零。球内场强大小与距球心的距离成正比，在球面处达到最大值，球外按距离平方反比衰减。

**近地面重力势能**　将地球视为半径为 $R$ 的球对称物体，忽略自转。物体从地面升高 $h$，引力势能变化为

$$
\Delta U=GMm\left(\frac1R-\frac1{R+h}\right)
=\frac{GMmh}{R(R+h)}.
$$

当 $h\ll R$ 时，取 $R+h\approx R$，并记地表重力加速度大小为 $g=GM/R^2$，得

$$
\boxed{\Delta U\approx mgh}
$$

因此近地面重力势能公式是万有引力势能在高度远小于地球半径时的近似。

## 二体问题与约化质量

两质点 $m_1,m_2$ 只受彼此的作用力（无外力）时，位置矢量 $\mathbf{r}_1,\mathbf{r}_2$ 的方程互相耦合，不能单独求解。做法是把它们拆成"整体平动"与"相对运动"两个独立问题。

**定义**：记总质量 $M_{\text{tot}}=m_1+m_2$，质心与相对坐标

$$
\mathbf{r}_c=\frac{m_1\mathbf{r}_1+m_2\mathbf{r}_2}{M_{\text{tot}}},\qquad \mathbf{r}=\mathbf{r}_1-\mathbf{r}_2
$$

**约化质量**（折合质量）定义为

$$
\boxed{\mu=\frac{m_1m_2}{m_1+m_2},\qquad \frac1\mu=\frac1{m_1}+\frac1{m_2}}
$$

反过来可解出

$$
\mathbf{r}_1=\mathbf{r}_c+\frac{m_2}{M_{\text{tot}}}\mathbf{r},\qquad
\mathbf{r}_2=\mathbf{r}_c-\frac{m_1}{M_{\text{tot}}}\mathbf{r}
$$

**推导（相对运动方程）**：

1. **写出两体的牛顿方程**：因 $\mathbf{F}_{21}=-\mathbf{F}_{12}$，

   $$
   m_1\ddot{\mathbf{r}}_1=\mathbf{F}_{12},\qquad m_2\ddot{\mathbf{r}}_2=-\mathbf{F}_{12}
   $$

1. **各除以质量后相减**：由 $\mathbf{r}=\mathbf{r}_1-\mathbf{r}_2$ 得 $\ddot{\mathbf{r}}=\ddot{\mathbf{r}}_1-\ddot{\mathbf{r}}_2$，于是

   $$
   \ddot{\mathbf{r}}=\frac{\mathbf{F}_{12}}{m_1}+\frac{\mathbf{F}_{12}}{m_2}=\left(\frac1{m_1}+\frac1{m_2}\right)\mathbf{F}_{12}
   $$

1. **用约化质量收尾**：由 $\dfrac1\mu=\dfrac1{m_1}+\dfrac1{m_2}$，

   $$
   \boxed{\mu\ddot{\mathbf{r}}=\mathbf{F}_{12}}
   $$

形式上与单体问题完全相同：**相对坐标 $\mathbf r$ 相当于一个质量为 $\mu$ 的质点，在力 $\mathbf F_{12}$ 作用下的运动**。

**性质**：

1. 质心：无外力时 $\mathbf{r}_c$ 匀速直线运动，可整体平移到质心系中只研究 $\mathbf r$；
1. 动能可分解（柯尼希定理）：$E_k=\frac12M_{\text{tot}}\dot{\mathbf{r}}_c^2+\frac12\mu\dot{\mathbf{r}}^2$；
1. 角动量可分解：$\mathbf L=\mathbf{r}_c\times M_{\text{tot}}\dot{\mathbf r}_c+\mu\,\mathbf r\times\dot{\mathbf r}$；
1. 两体在质心系中的速度：$\mathbf v_1'=\frac{m_2}{M_{\text{tot}}}\dot{\mathbf r}$，$\mathbf v_2'=-\frac{m_1}{M_{\text{tot}}}\dot{\mathbf r}$（总动量为零）。

**引力情形（本节的用法）**：$\mathbf F_{12}=-G\frac{m_1m_2}{r^2}\hat{\mathbf r}$，代入相对运动方程，两边除以 $\mu$ 得

$$
\ddot{\mathbf r}=-G\frac{M_{\text{tot}}}{r^2}\hat{\mathbf r},\qquad M_{\text{tot}}=m_1+m_2
$$

即**相对运动等价于一个质点在固定中心质量 $M_{\text{tot}}$ 的引力场中运动**。所以单体问题的全部结论（轨道方程、拱点、能量判据）都能用，只需作替换

$$
\boxed{m\longrightarrow\mu,\qquad M\longrightarrow M_{\text{tot}}=m_1+m_2}
$$

例如引力势能 $-\dfrac{GMm}{r}$ 换成 $-\dfrac{GM_{\text{tot}}\mu}{r}=-\dfrac{Gm_1m_2}{r}$（形式不变），而周期定律变为

$$
\boxed{T^2=\frac{4\pi^2a^3}{G(m_1+m_2)}}
$$

当 $m_1\ll m_2$ 时 $\mu\to m_1$、$M_{\text{tot}}\to m_2$，一切公式退回"行星绕固定太阳"的单体形式。

## 椭圆与轨道方程

**椭圆的几何描述**

椭圆是到两焦点距离之和为常数 $2a$ 的点的轨迹。

$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\qquad b=a\sqrt{1-e^2}
$$

其中 $a$ 为半长轴，$b$ 为半短轴，$e=c/a$ 为偏心率（$c=\sqrt{a^2-b^2}$ 为焦点到中心距离，$0\le e<1$ 为椭圆）。以焦点为极点、近日点方向为极轴，椭圆极坐标方程为

$$
\boxed{r=\frac{p}{1+e\cos\theta},\qquad p=\frac{b^2}{a}=a(1-e^2)}
$$

$\theta=0$ 时 $r$ 最小（近日点 $r_{\min}=a(1-e)$），$\theta=\pi$ 时 $r$ 最大（远日点 $r_{\max}=a(1+e)$）。

**轨道方程（比内公式）**

取固定引力中心、非零角动量，且 $r>0$。选取轨道法向使 $L=|\mathbf L|=L_z>0$。令 $u=1/r$，以极角为自变量，可得 $u''+u=GMm^2/L^2$；它的解给出圆锥曲线轨道。径向运动 $L=0$ 不能使用这一换元，须单独讨论。

**推导**：

1. **列出两个守恒/运动方程**：径向方程为

   $$
   \ddot{r}-r\dot{\theta}^2=-\frac{GM}{r^2}
   $$

   中心力对应的角动量守恒给出

   $$
   \boxed{L=mr^2\dot{\theta}=\text{常数}}
   $$

1. **换元并把时间导数换成 $\theta$ 导数**：令 $u=\dfrac1r$，则 $\dot\theta=\dfrac{L}{mr^2}=\dfrac{Lu^2}{m}$，故

   $$
   \dot r=\frac{dr}{d\theta}\dot\theta=\left(-\frac{u'}{u^2}\right)\frac{Lu^2}{m}=-\frac{Lu'}{m}
   $$

   $$
   \ddot r=\frac{d\dot r}{d\theta}\dot\theta=-\frac{L^2u^2}{m^2}u''
   $$

1. **代入径向方程**：注意 $r\dot\theta^2=\dfrac{1}{u}\cdot\dfrac{L^2u^4}{m^2}=\dfrac{L^2u^3}{m^2}$，与 $\ddot r$ 同提出 $u^2$：

   $$
   -\frac{L^2}{m^2}(u''+u)=-GM\quad\Longrightarrow\quad
   \boxed{u''+u=\frac{GMm^2}{L^2}\equiv\frac1p}
   $$

1. **解线性方程**：这是常系数线性方程，通解为

   $$
   u=\frac{GMm^2}{L^2}+A\cos(\theta-\theta_0)
   $$

1. **回代得轨道方程**：取 $\theta_0=0$ 使近日点位于 $\theta=0$，由 $r=1/u$ 得

   $$
   \boxed{r=\frac{p}{1+e\cos\theta},\qquad p=\frac{L^2}{GMm^2},\qquad e=Ap}
   $$

振幅 $A$ 与初相位 $\theta_0$ 由初值 $(\mathbf r_0,\dot{\mathbf r}_0)$ 确定，故 $e$ 是由初值决定的积分常数。

**进阶：另证（用龙格矢量）**：此处先使用守恒量 $\mathbf A=\mathbf v\times\mathbf L-GMm\hat{\mathbf r}$；其守恒性和几何意义在本节后面的“龙格--楞次矢量”中推导。

1. **守恒量与它的点乘**：$\mathbf A=\mathbf v\times\mathbf L-GMm\,\hat{\mathbf r}$ 守恒，两边点乘 $\mathbf r$。
1. **化简左边**：$\mathbf r\cdot(\mathbf v\times\mathbf L)=\mathbf L\cdot(\mathbf r\times\mathbf v)=L^2/m$，故

   $$
   Ar\cos\theta=\frac{L^2}{m}-GMm\,r
   $$

1. **解出 $r$**：

   $$
   r=\frac{L^2/(GMm^2)}{1+\frac{A}{GMm}\cos\theta}
   $$

对照标准形式即 $p=L^2/(GMm^2)$、$e=A/(GMm)$：**离心率就是龙格矢量的大小除以 $GMm$**。

**离心率与能量的关系**：

1. **在拱点写能量**：取近日点，$\dot r=0$、$r=p/(1+e)$，

   $$
   E=\frac{L^2}{2mr^2}-\frac{GMm}{r}
   $$

1. **代入 $\dfrac1r$**：由 $\dfrac1r=\dfrac{1+e}{p}$ 与 $p=\dfrac{L^2}{GMm^2}$ 得 $\dfrac1r=\dfrac{(1+e)GMm^2}{L^2}$。
1. **合并两项**：

   $$
   E=\frac{G^2M^2m^3}{2L^2}\bigl[(1+e)^2-2(1+e)\bigr]=\frac{G^2M^2m^3}{2L^2}(e^2-1)
   $$

1. **解出 $e^2$**：

   $$
   \boxed{e^2=1+\frac{2EL^2}{G^2M^2m^3}}
   $$

这解释了后面"轨道形状与能量对应"那条判据的来源：$E<0\Rightarrow e<1$（椭圆），$E=0\Rightarrow e=1$（抛物线），$E>0\Rightarrow e>1$（双曲线）。与几何式 $p=a(1-e^2)$ 的一致性可由 $a=-\dfrac{GMm}{2E}$（椭圆情形）验证。

## 开普勒三定律

1. **椭圆定律**：行星绕太阳轨道为椭圆，太阳位于椭圆一个焦点上。
1. **面积定律**：行星与太阳连线在相等时间内扫过相等面积。
1. **周期定律**：行星公转周期 $T$ 的平方与轨道半长轴 $a$ 的立方成正比。

（以下推导按**单体近似**书写：把太阳视为固定中心，只保留行星质量 $m$。对严格二体问题，按“二体问题与约化质量”中的相对运动方程作替换，将 $m$ 换成约化质量 $\mu$，将 $M$ 换成总质量 $M_{\text{tot}}=m_1+m_2$，相对轨道的方程形式不变。）

## 面积速率与面积定律

1. **微元面积**：极坐标中 $dt$ 内极角变化 $d\theta$，位矢扫过扇形

   $$
   dS=\frac12 r^2\,d\theta
   $$

1. **面积速率**：单位时间扫过的面积

   $$
   \boxed{\frac{dS}{dt}=\frac12 r^2\dot{\theta}}
   $$

1. **用角动量表示**：取轨道法向使 $L=mr^2\dot\theta>0$，面积速率取正值，故

   $$
   \frac{dS}{dt}=\frac{L}{2m}
   $$

1. **得面积定律**：引力为中心力，$\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}=\mathbf{0}$，故 $\mathbf{L}$ 守恒、$L$ 为常数，于是 $dS/dt$ 为常数。$\mathbf{L}$ 方向固定还说明轨道必在同一平面内。

## 有效势能、拱点与轨道形状

**有效势能与径向等效一维运动**

1. **把能量拆成三块**：径向动能、横向动能与势能，

   $$
   E=\frac12 m\dot{r}^2+\frac12 mr^2\dot{\theta}^2-\frac{GMm}{r}
   $$

1. **横向动能化为 $r$ 的函数**：由 $L=mr^2\dot\theta$ 得 $r\dot\theta=\dfrac{L}{mr}$，故

   $$
   \frac12 mr^2\dot{\theta}^2=\frac{L^2}{2mr^2}
   $$

1. **并入势能**：把只含 $r$ 的这一项与引力势能合并，得等效一维能量的形式

   $$
   \boxed{E=\frac12 m\dot{r}^2+U_{\text{eff}}(r),\qquad U_{\text{eff}}(r)=\frac{L^2}{2mr^2}-\frac{GMm}{r}}
   $$

$U_{\text{eff}}$ 称为有效势能：它在引力势能之上叠加了离心势垒 $L^2/(2mr^2)$。对于有限能量且 $L\ne0$ 的质点，该势垒阻止其到达 $r=0$；$L=0$ 时没有这一势垒。

**拱点方程与拱点解**

对于 $L\ne0$ 的非圆轨道，拱点是径向距离取得极值的位置，满足 $\dot r=0$，此时径向动能为零。圆轨道的半径恒定，可看作两拱点合并的退化情况。

**推导**：

1. **写出 $r$ 满足的方程**：

   $$
   E=\frac{L^2}{2mr^2}-\frac{GMm}{r}
   $$

1. **两边乘 $\dfrac{2m}{L^2}$**：把方程整理成关于 $1/r$ 的二次方程

   $$
   \frac{1}{r^2}-\frac{2GMm^2}{L^2}\frac{1}{r}-\frac{2mE}{L^2}=0
   $$

1. **解出两个根**：记 $p=\dfrac{L^2}{GMm^2}$、$e=\sqrt{1+\dfrac{2EL^2}{G^2M^2m^3}}$，两根可写成

   $$
   \boxed{r_{1,2}=\frac{p}{1\pm e}}
   $$

   即近日点 $r_{\min}=\dfrac{p}{1+e}$；仅当 $0\le e<1$ 时，远日点 $r_{\max}=\dfrac{p}{1-e}$ 是有限正值。$e=1$ 的另一根对应无穷远，$e>1$ 的负根没有物理意义。

**轨道形状与能量的对应关系**

对于吸引性的平方反比力、有限能量及 $L\ne0$，由偏心率 $e=\sqrt{1+2EL^2/(G^2M^2m^3)}$ 得

$$
\boxed{
\begin{cases}
E<0 \Rightarrow e<1 & \text{椭圆（束缚轨道）}\\
E=0 \Rightarrow e=1 & \text{抛物线（逃逸临界）}\\
E>0 \Rightarrow e>1 & \text{双曲线（逃逸）}
\end{cases}}
$$

椭圆情形下 $r_{\min},r_{\max}$ 均为正有限值，非圆椭圆的 $r$ 在两拱点间变化；$e=0$ 是圆轨道。$E=0$ 时远端趋于无穷远，质点恰好能逃逸到无穷远。$E>0$ 时只有 $r_{\min}$ 一个有限拱点，轨道为双曲线。$L=0$ 的径向运动不属于上述非退化轨道分类，需单独处理。

## 圆轨道、小振动与周期定律

**圆轨道**

圆轨道的离心率 $e=0$，半径 $r$ 恒定。近、远拱点对应的半径相等，轨道上没有唯一的最近点或最远点。

半径不变意味着 $\dot r=\ddot r=0$。但径向单位矢量随质点转动，由[平面极坐标系](./kinematics.md#平面极坐标系)中的加速度公式，加速度的径向分量为

$$
a_r=\ddot r-r\dot\theta^2=-r\dot\theta^2=-\frac{v^2}{r}.
$$

负号表示加速度指向圆心。

**动力学条件（推导）**：半径为 $r$ 的圆轨道上，向心加速度 $v^2/r$ 全部由引力提供，

1. **写径向方程**：$\dfrac{mv^2}{r}=\dfrac{GMm}{r^2}$；
1. **解出速度**：两边乘 $r/m$ 再开方，

   $$
   \boxed{v=\sqrt{\frac{GM}{r}}}
   $$

速度大小恒定，只有方向改变。

**性质**：

1. **角动量**：$L=mvr=m\sqrt{GMr}$，即

   $$
   \boxed{L^2=GMm^2r}
   $$

   给定半径的圆轨道对应唯一角动量，反之给定 $L$ 唯一确定半径 $r=L^2/(GMm^2)$。
1. **能量**：$E_k=\frac{GMm}{2r}$，$U=-\frac{GMm}{r}$，故

   $$
   \boxed{E=-\frac{GMm}{2r}=\frac{U}{2}=-E_k}
   $$

   圆轨道能量是给定 $L$ 下允许的最低能量（$U_{\text{eff}}$ 的极小点）。
1. **周期**：$T=2\pi\sqrt{\dfrac{r^3}{GM}}$，即开普勒第三定律取 $a=r$。
1. **龙格矢量为零**：$\mathbf{A}=\mathbf{0}$，是判断圆轨道最简洁的判据。
1. **稳定性**：角动量固定时，有效势能 $U_{\text{eff}}$ 在圆轨道半径 $r_0$ 处取得极小值。受到微小的径向扰动后，质点的径向距离在 $r_0$ 附近振动，推导见“圆轨道的径向小振动频率”。

**第一宇宙速度与第二宇宙速度**　忽略大气阻力和地球自转，物体在地球表面附近做圆周运动所需的速度大小称为第一宇宙速度。由圆轨道速度公式取 $r=R$，得

$$
\boxed{v_1=\sqrt{\frac{GM}{R}}=\sqrt{gR}\approx7.9\,\mathrm{km/s}}
$$

物体从地球表面出发，仅在地球引力作用下能够逃逸到无穷远所需的最小初速度大小称为第二宇宙速度。

临界逃逸时，物体在无穷远处的速度和引力势能均趋于零。由机械能守恒

$$
\frac12mv_2^2-\frac{GMm}{R}=0.
$$

因此

$$
\boxed{v_2=\sqrt{\frac{2GM}{R}}=\sqrt2\,v_1\approx11.2\,\mathrm{km/s}}
$$

一般地，距中心质量 $r$ 处的逃逸速度为 $v_{\mathrm{esc}}=\sqrt{2GM/r}$。逃逸速度由机械能条件决定，圆轨道速度由向心力条件决定。

**圆轨道的径向小振动频率**

1. **展开有效势能**：设 $r=r_0+x$，在圆轨道处 $U_{\text{eff}}'(r_0)=0$，二阶泰勒展开为

   $$
   U_{\text{eff}}(r_0+x)\approx U_{\text{eff}}(r_0)+\frac12U_{\text{eff}}''(r_0)x^2
   $$

1. **线性化径向方程**：由 $m\ddot x=-U_{\text{eff}}'(r_0+x)$ 得

   $$
   m\ddot x\approx-U_{\text{eff}}''(r_0)x
   $$

   即简谐振动，频率满足 $\omega_r^2=\dfrac{U_{\text{eff}}''(r_0)}{m}$。
1. **算二阶导数**：

   $$
   U_{\text{eff}}''(r)=\frac{3L^2}{mr^4}+U''(r),\qquad U''(r)=-\frac{2GMm}{r^3}
   $$

1. **代入圆轨道条件**：圆轨道给出 $L^2=GMm^2r_0$，故第一项 $\dfrac{3L^2}{mr_0^4}=\dfrac{3GMm}{r_0^3}$，与 $U''(r_0)=-\dfrac{2GMm}{r_0^3}$ 相加得

   $$
   U_{\text{eff}}''(r_0)=\frac{GMm}{r_0^3}\quad\Longrightarrow\quad
   \boxed{\omega_r=\sqrt{\frac{GM}{r_0^3}}}
   $$

在线性近似下，径向小振动的角频率 $\omega_r$ 与圆轨道角频率 $\omega=\sqrt{GM/r_0^3}$ 相等。

万有引力的大小与 $r^2$ 成反比，对应的引力势能为 $U(r)=-GMm/r$。由“椭圆与轨道方程”中的精确解可知，角动量非零的束缚轨道是闭合椭圆（包括圆）。仅凭小振动的线性近似，不能证明任意振幅下的轨道都闭合。

在其他中心势中，若近圆轨道的径向振动角频率与绕心运动角频率之比为无理数，则在线性近似下轨道不闭合，表现为拱点进动。

**周期定律推导**

1. **面积 × 面积速率 = 全面积**：一周扫过整个椭圆，面积 $\pi ab$，

   $$
   \frac{L}{2m}T=\pi ab
   $$

1. **代换长度量**：由 $p=\dfrac{L^2}{GMm^2}=a(1-e^2)$ 得

   $$
   L^2=GMm^2a(1-e^2),\qquad b=a\sqrt{1-e^2}
   $$

1. **消去 $b$ 与 $L$**：先由第一式得 $T=\dfrac{2\pi mab}{L}=\dfrac{2\pi m a^2\sqrt{1-e^2}}{L}$，平方后代入 $L^2$，

   $$
   T^2=\frac{4\pi^2m^2a^4(1-e^2)}{GMm^2a(1-e^2)}=\frac{4\pi^2a^3}{GM}
   $$

   即

   $$
   \boxed{\frac{T^2}{a^3}=\frac{4\pi^2}{GM}}
   $$

比值只由中心质量决定，与行星质量无关。

## 龙格--楞次矢量

$$
\boxed{\mathbf{A}=\mathbf{v}\times\mathbf{L}-GMm\,\hat{\mathbf{r}}}
$$

其中 $\mathbf{L}=\mathbf{r}\times m\mathbf{v}$。它是平方反比力场中额外的守恒量。

**推导（证明 $\dfrac{d\mathbf{A}}{dt}=\mathbf{0}$）**：

1. **对定义式求导**：

   $$
   \frac{d\mathbf{A}}{dt}=\mathbf{a}\times\mathbf{L}+\mathbf{v}\times\frac{d\mathbf{L}}{dt}-GMm\frac{d\hat{\mathbf{r}}}{dt}
   $$

1. **第二项为零**：中心力场中 $\dfrac{d\mathbf{L}}{dt}=\mathbf{r}\times\mathbf{F}=\mathbf{0}$。
1. **算第一项**：用极坐标，$\mathbf{L}=mr^2\dot\theta\,\hat{\mathbf e}_z$、$\mathbf{a}=-\dfrac{GM}{r^2}\hat{\mathbf{r}}$，则

   $$
   \mathbf{a}\times\mathbf{L}=\left(-\frac{GM}{r^2}\hat{\mathbf{r}}\right)\times\left(mr^2\dot\theta\,\hat{\mathbf e}_z\right)=GMm\dot\theta\,\hat{\mathbf e}_\theta
   $$

1. **算第三项**：径向单位矢量的转动 $\dfrac{d\hat{\mathbf{r}}}{dt}=\dot\theta\,\hat{\mathbf e}_\theta$，故

   $$
   GMm\frac{d\hat{\mathbf{r}}}{dt}=GMm\dot\theta\,\hat{\mathbf e}_\theta
   $$

1. **相减**：第一项与第三项大小相等、方向相同，抵消为零，故 $\dfrac{d\mathbf{A}}{dt}=\mathbf{0}$。

**性质**：

1. **守恒**：$\frac{d\mathbf{A}}{dt}=0$，说明椭圆轨道方向固定（无进动）。
1. **方向**：$\mathbf{A}$ 指向近日点（$\theta=0$ 方向）。
1. **大小**：$|\mathbf{A}|=GMm\,e$，即偏心率 $e=|\mathbf{A}|/(GMm)$；$\mathbf{A}=0$ 对应圆轨道。
1. **正交**：$\mathbf{A}\perp\mathbf{L}$，说明 $\mathbf{A}$ 在轨道平面内。

## 相关知识

- [质点运动学](./kinematics.md)
- [质点系动力学与质心系](./particle-systems.md)
- [功、能与保守力](./work-and-energy.md)
