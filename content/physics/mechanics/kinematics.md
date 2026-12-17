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

**质点**　当物体的大小、形状和自身转动对所研究的问题影响可忽略时，可把物体看成具有质量的点，称为质点。

**参考系与坐标系**　描述运动时选作参照的物体或物体系统称为参考系。选定参考系后，用时钟记录时间，用坐标系表示位置。同一参考系中可选用不同的坐标系。

**位置矢量与运动方程**　从原点 $O$ 指向质点 $P$ 的矢量 $\mathbf r=\overrightarrow{OP}$ 称为位置矢量。在空间直角坐标系中，沿三条坐标轴正方向的单位矢量分别记为 $\hat{\mathbf i},\hat{\mathbf j},\hat{\mathbf k}$。

位置矢量

$$
\mathbf{r}(t)=x\hat{\mathbf{i}}+y\hat{\mathbf{j}}+z\hat{\mathbf{k}}
$$

其中 $x,y,z$ 是质点的坐标，$|\mathbf r|=\sqrt{x^2+y^2+z^2}$ 是质点到原点的距离。给出位置随时间变化的关系 $\mathbf r=\mathbf r(t)$，即给出了**运动方程**。质点依次经过的点构成轨迹，单凭轨迹无法确定质点何时到达各点。

**位移与路程**　在时间间隔 $\Delta t=t_2-t_1>0$ 内，位置矢量的变化称为位移

$$
\boxed{\Delta\mathbf r=\mathbf r(t_2)-\mathbf r(t_1)}.
$$

质点实际走过的轨迹长度称为路程 $\Delta s$。位移只取决于始末位置，路程还取决于运动路径。故 $|\Delta\mathbf r|\leq\Delta s$，沿直线单向运动时取等号。对微小的一段轨迹，有

$$
ds=|d\mathbf r|=\sqrt{dx^2+dy^2+dz^2}.
$$

**速度与速率**　平均速度为 $\Delta\mathbf r/\Delta t$，平均速率为 $\Delta s/\Delta t$，前者的大小不超过后者。令 $\Delta t\to0$，得到瞬时速度和瞬时速率

$$
\mathbf v=\lim_{\Delta t\to0}\frac{\Delta\mathbf r}{\Delta t},
\qquad v=\frac{ds}{dt}=|\mathbf v|.
$$

速度非零时，其方向沿轨迹切线指向前进方向。速率表示单位时间内走过的路程，$d|\mathbf r|/dt$ 只表示到原点距离的变化率。

**加速度**　平均加速度为 $\Delta\mathbf v/\Delta t$，其在 $\Delta t\to0$ 时的极限称为瞬时加速度。速度的大小或方向发生变化都能产生加速度，例如匀速圆周运动中速率恒定，速度方向却不断改变。

速度为位置矢量对时间的一阶导，加速度为二阶导：

$$
\mathbf{v}=\frac{d\mathbf{r}}{dt},\qquad
\mathbf{a}=\frac{d\mathbf{v}}{dt}=\frac{d^2\mathbf{r}}{dt^2}
$$

**由加速度求速度和位置**　已知初始时刻 $t_0$ 的速度 $\mathbf v_0$ 和位置 $\mathbf r_0$，对加速度和速度依次积分得

$$
\begin{aligned}
\mathbf v(t)&=\mathbf v_0+\int_{t_0}^{t}\mathbf a(\tau)\,d\tau,\\
\mathbf r(t)&=\mathbf r_0+\int_{t_0}^{t}\mathbf v(\tau)\,d\tau.
\end{aligned}
$$

其中 $\tau$ 为积分变量。计算路程时应对速率积分，即 $\Delta s=\int_{t_0}^{t}|\mathbf v(\tau)|\,d\tau$。

若加速度矢量恒定，记 $\Delta t=t-t_0$，则

$$
\begin{aligned}
\mathbf v&=\mathbf v_0+\mathbf a\Delta t,\\
\mathbf r&=\mathbf r_0+\mathbf v_0\Delta t+\tfrac12\mathbf a(\Delta t)^2.
\end{aligned}
$$

将位移与 $2\mathbf a$ 作内积并利用速度公式，得 $v^2-v_0^2=2\mathbf a\cdot(\mathbf r-\mathbf r_0)$。沿 $x$ 轴运动时即 $v_x^2-v_{0x}^2=2a_x(x-x_0)$。

## 不同坐标系下的运动分解

**直角坐标系分解**

变量上方的一点、两点分别表示对时间求一阶、二阶导数。

固定基矢 $\hat{\mathbf{i}},\hat{\mathbf{j}},\hat{\mathbf{k}}$ 不随时间变化，因此

$$
v_x=\dot{x},\ v_y=\dot{y},\ v_z=\dot{z};\qquad
a_x=\ddot{x},\ a_y=\ddot{y},\ a_z=\ddot{z}
$$

将三个相互垂直的速度分量合成，得 $v=\sqrt{\dot x^2+\dot y^2+\dot z^2}$。

**自然坐标系**

用弧长 $s$ 衡量沿轨迹走过的距离。对光滑平面曲线，设切线方向与固定轴的有向夹角为 $\varphi$，单位弧长内切线方向的变化率大小称为**曲率**。曲率非零时，其倒数称为**曲率半径**

$$
\kappa=\left|\frac{d\varphi}{ds}\right|,\qquad \rho=\frac1\kappa.
$$

在该点与轨迹相切、弯向相同且曲率相等的圆称为曲率圆，其圆心为曲率中心。半径为 $R$ 的圆有 $ds=R|d\varphi|$，故 $\rho=R$。

在速度非零处，取沿运动方向的切向单位矢量 $\hat{\mathbf e}_{\tau}$。轨迹弯曲处，取指向曲率中心的法向单位矢量 $\hat{\mathbf e}_{n}$。速度沿切线方向，故

$$
\boxed{\mathbf{v}=v\hat{\mathbf e}_{\tau}}
$$

由 $\hat{\mathbf e}_{\tau}\cdot\hat{\mathbf e}_{\tau}=1$，对时间求导得 $\hat{\mathbf e}_{\tau}\cdot d\hat{\mathbf e}_{\tau}/dt=0$，故切向单位矢量的变化垂直于切线。沿轨迹前进时，切线向曲率中心一侧转动，所以变化方向就是 $\hat{\mathbf e}_{n}$。

把相邻两点的切向单位矢量平移到同一起点，它们的端点落在单位圆上。转过微小角度 $d\varphi$ 时，端点走过的弧长为 $|d\varphi|$，因而 $|d\hat{\mathbf e}_{\tau}|=|d\varphi|$。由链式法则，$|d\varphi/dt|=\kappa\,ds/dt=v/\rho$，于是

$$
\frac{d\hat{\mathbf e}_{\tau}}{dt}=\frac{v}{\rho}\hat{\mathbf e}_{n}
$$

对 $v\hat{\mathbf e}_{\tau}$ 用乘积法则，得 $\mathbf a=\dot v\hat{\mathbf e}_{\tau}+v\,d\hat{\mathbf e}_{\tau}/dt$。

代入得加速度分解

$$
\boxed{\mathbf{a}=\frac{dv}{dt}\hat{\mathbf e}_{\tau}+\frac{v^2}{\rho}\hat{\mathbf e}_{n}}
$$

两分量相互垂直，故 $|\mathbf a|=\sqrt{\dot v^2+(v^2/\rho)^2}$。匀速圆周运动只有法向加速度，大小为 $v^2/R$。

切向分量 $\frac{dv}{dt}$ 描述速率大小变化；法向分量 $\frac{v^2}{\rho}$ 描述方向变化（向心加速度），直线运动时 $\rho=\infty$、此项为零。
**区分**：自然坐标的切向沿实际速度方向；下面极坐标的横向垂直于径向。一般运动中这两个方向不一定相同。

**平面极坐标系**

取固定极点为原点，从 $x$ 轴正向逆时针计角，以下设 $r>0$。

研究绕某中心的平面运动时，以 $r$ 表示到中心的距离，以 $\theta$ 表示方向。径向单位矢量 $\hat{\mathbf e}_r$ 沿矢径向外，横向单位矢量 $\hat{\mathbf e}_\theta$ 垂直矢径并指向角度增大的方向。与直角坐标系不同，它们随方向转动：

$$
\frac{d\hat{\mathbf e}_r}{dt}=\dot{\theta}\hat{\mathbf e}_\theta,\qquad
\frac{d\hat{\mathbf e}_\theta}{dt}=-\dot{\theta}\hat{\mathbf e}_r
$$

这两式可由单位矢量的直角坐标表示直接对时间求导得到

$$
\begin{aligned}
\hat{\mathbf e}_r&=\cos\theta\,\hat{\mathbf i}+\sin\theta\,\hat{\mathbf j},\\
\hat{\mathbf e}_\theta&=-\sin\theta\,\hat{\mathbf i}+\cos\theta\,\hat{\mathbf j}.
\end{aligned}
$$

位置矢量 $\mathbf{r}=r\hat{\mathbf e}_r$，对时间求导得

$$
\boxed{\mathbf{v}=\dot{r}\,\hat{\mathbf e}_r+r\dot{\theta}\,\hat{\mathbf e}_\theta}
$$

其中 $\dot{r}$ 为径向速度，$r\dot{\theta}$ 为切向速度。再求一次导得

$$
\boxed{\mathbf{a}=(\ddot{r}-r\dot{\theta}^2)\hat{\mathbf e}_r+(r\ddot{\theta}+2\dot{r}\dot{\theta})\hat{\mathbf e}_\theta}
$$

这里的切向指以极点为圆心、经过质点的圆的切向。为看清横向分量中系数 $2$ 的来源，将速度的两项分别求导

$$
\begin{aligned}
\frac{d}{dt}(\dot r\hat{\mathbf e}_r)
&=\ddot r\hat{\mathbf e}_r+\dot r\dot\theta\hat{\mathbf e}_\theta,\\
\frac{d}{dt}(r\dot\theta\hat{\mathbf e}_\theta)
&=(\dot r\dot\theta+r\ddot\theta)\hat{\mathbf e}_\theta
-r\dot\theta^2\hat{\mathbf e}_r.
\end{aligned}
$$

第一项中径向单位矢量的转动和第二项中半径的变化各贡献一个 $\dot r\dot\theta\hat{\mathbf e}_\theta$。

径向分量 $a_r=\ddot r-r\dot\theta^2$ 中，$-r\dot\theta^2$ 是由矢径转动产生的向心项，方向指向极点。自然坐标系中的法向加速度则指向轨迹的曲率中心，大小为 $v^2/\rho$。极点与曲率中心一般不重合。若质点绕极点做圆周运动，则 $\ddot r=0$、$\rho=r$、$v=r|\dot\theta|$，此时向心项给出的加速度与法向加速度相同。

横向分量中 $2\dot{r}\dot{\theta}$ 来自径向运动与转动的耦合，它与旋转系加速度变换里的科里奥利项同源：若取随矢径以角速度 $\dot\theta\hat{\mathbf e}_z$ 转动的坐标系，相对速度只有径向分量 $\dot r\,\hat{\mathbf e}_r$，其科里奥利加速度

$$
2\boldsymbol\omega\times\mathbf v'=2\dot\theta\hat{\mathbf e}_z\times\dot r\hat{\mathbf e}_r=2\dot r\dot\theta\,\hat{\mathbf e}_\theta
$$

恰好就是这一项。注意它是极坐标分解出来的惯性系加速度分量，不是惯性力。
