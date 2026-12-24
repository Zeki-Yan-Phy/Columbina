---
title: "弹性体力学与流体力学"
cssclasses:
  - columbina-note
modified: 2026-12-24
tags:
  - 物理/力学
---

## 连续介质与应力

**连续介质模型**　把一根受拉的杆横截开，截面两侧原本互相牵拉。若只研究左半段，就要用右半段作用在截面上的力代替它。要知道杆的哪一部分最容易变形，还须知道力在截面上怎样分布。

沿用[连续体与质量微元](./variable-mass.md#质量微元定义)的约定，体积元 $\mathrm dV$ 比分子间距的立方大得多，足以对大量分子取平均，又比宏观物理量显著变化的区域小得多。这样便可把密度 $\rho$ 看成位置和时间的连续函数。即使密度不均匀，仍有

$$
\mathrm dm=\rho\,\mathrm dV,\qquad m=\iiint_V\rho\,\mathrm dV.
$$

下文微元尺寸趋于零，均指连续模型中的数学极限。

**体积力与表面力**　重力作用于微元内的每一部分。若单位质量所受的体积力为 $\mathbf b$，则单位体积受力为 $\rho\mathbf b$，微元所受体积力为 $\rho\mathbf b\,\mathrm dV$。在重力场中，$\mathbf b=\mathbf g$。

相邻介质通过接触面传递的力称为表面力。即使截面只是为分析受力而假想的，截面两侧的相互作用也真实存在。

**应力矢量**　在接触面上，力的方向可以偏离法线。取所研究部分的外法向单位矢量为 $\mathbf n$。截面上一小块面积 $\Delta S$ 受到另一侧的力 $\Delta\mathbf F$，单位面积上的力称为应力矢量，

$$
\boxed{\mathbf t(\mathbf n)=\lim_{\Delta S\to0}
\frac{\Delta\mathbf F}{\Delta S}}.
$$

应力的单位为帕斯卡，$1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$。换到截面的另一侧，外法向反向，作用力也反向，故 $\mathbf t(-\mathbf n)=-\mathbf t(\mathbf n)$。

![截面上的应力及其法向和切向分量](./ef-01.svg)

利用[正交投影](../../mathematics/linear-algebra/vector-spaces.md#正交基正交投影与正交补-正交投影)，沿法线的有符号分量称为正应力，余下的切向分量称为切应力矢量，

$$
\boxed{\begin{aligned}
\sigma_n&=\mathbf n\cdot\mathbf t,\\
\boldsymbol\tau&=\mathbf t-\sigma_n\mathbf n.
\end{aligned}}
$$

拉力指向外侧，$\sigma_n>0$，压力指向内侧，$\sigma_n<0$。下文用 $\tau$ 表示沿指定切向的有符号切应力。

**固体与流体**　在一定范围内，弹性固体受恒定切应力后可以在新的形状下达到平衡。流体在持续的非零切应力作用下会不断发生剪切形变。因此静止流体中任意截面上的切应力都为零。

## 应力矩阵与主应力

**应力矩阵**　同一点处，截面的方向改变，截面上的应力矢量一般也随之改变。取三个坐标轴的正向单位矢量 $\mathbf e_x,\mathbf e_y,\mathbf e_z$，将相应三个截面上的应力矢量按列排列，得

$$
\boldsymbol\sigma=
\begin{pmatrix}
\sigma_{xx}&\sigma_{xy}&\sigma_{xz}\\
\sigma_{yx}&\sigma_{yy}&\sigma_{yz}\\
\sigma_{zx}&\sigma_{zy}&\sigma_{zz}
\end{pmatrix}.
$$

$\sigma_{ij}$ 的第二个下标指定截面法向，第一个下标指定力的方向。例如第二列给出法向为 $\mathbf e_y$ 的面上的应力，$\sigma_{yy}$ 是正应力，$\sigma_{xy}$ 和 $\sigma_{zy}$ 是两个切应力分量。

**任意截面上的应力**　为什么三个面上的应力就足够了？取一个由三个坐标面和一个斜面围成的四面体微元。先设斜面外法向 $\mathbf n$ 的三个分量均为正。斜面面积记为 $S$，三个坐标面分别位于 $x=0$、$y=0$、$z=0$，外法向依次为 $-\mathbf e_x,-\mathbf e_y,-\mathbf e_z$。

![四面体的斜面和三个投影面](./ef-02.svg)

以 $x=0$ 的面为例，将斜面沿 $x$ 轴投影，斜面与 $x$ 轴的交点投到原点，另两个顶点不动。投影恰好覆盖这个坐标面，面积为 $S_x=S\cos\theta_x$。这里 $\theta_x$ 是 $\mathbf n$ 与 $x$ 轴正向的夹角。对三个面统一写成 $S_i=Sn_i$，其中 $n_i=\cos\theta_i$。设微元体积为 $V$，用 $\mathbf t(-\mathbf e_i)=-\mathbf t(\mathbf e_i)$ 写出牛顿第二定律，

$$
S\mathbf t(\mathbf n)-\sum_i S_i\mathbf t(\mathbf e_i)
+\rho V\mathbf b=\rho V\mathbf a.
$$

这里各面取平均应力，$\mathbf a$ 为微元质心加速度。保持形状不变，将微元缩小到所考察的点。若线尺度为 $h$，面积与 $h^2$ 成正比，体积与 $h^3$ 成正比。两边除以 $S$ 后，体积力与惯性项随 $V/S$ 一同趋于零，各面平均应力趋于该点相应方向的应力。于是

$$
\boxed{\mathbf t(\mathbf n)=\sum_i n_i\mathbf t(\mathbf e_i)
=\boldsymbol\sigma\mathbf n.}
$$

若某个 $n_i<0$，相应坐标面的外法向也反向，用作用与反作用关系仍得同一公式。分量为零的情形可取极限得到。应力矩阵因而给出了从截面法向到该截面应力的线性关系。

**应力矩阵的对称性**　取边长为 $h$ 的正方体，以中心为矩心。两个法向沿 $y$ 轴的面上，沿 $x$ 方向的切向力大小各为 $|\sigma_{xy}|h^2$，力臂均为 $h/2$，绕 $z$ 轴的合力矩为 $-\sigma_{xy}h^3$。同理，法向沿 $x$ 轴的两面贡献 $\sigma_{yx}h^3$。

在不考虑额外力偶的普通介质中，均匀体积力对中心的力矩为零。若应力随位置光滑变化，用中心处的应力近似各面的应力，误差至多与 $h$ 同阶。再乘以面积和力臂，力矩的误差至多为 $h^4$ 量级。

绕质心计算角动量的变化率时，整体平移没有贡献。微元质量与 $h^3$ 成正比，转动惯量还含距离的平方，因而与 $h^5$ 成正比。即使微元发生形变，只要加速度场光滑，各点相对于质心的加速度也至多与 $h$ 同阶。乘以质量和力臂，角动量变化率至多为 $h^5$ 量级。

将力矩与角动量变化率的等式两边除以 $h^3$，两对切向力的贡献为 $\sigma_{yx}-\sigma_{xy}$，力矩误差和角动量变化率分别至多与 $h$ 和 $h^2$ 同阶。令 $h\to0$，后两项均趋于零，故 $\sigma_{yx}=\sigma_{xy}$。对另外两轴同理，故 $\boldsymbol\sigma^{\mathsf T}=\boldsymbol\sigma$，只有六个独立分量。

**主应力与主方向**　若某一截面上切应力为零，就有

$$
\boldsymbol\sigma\mathbf n=\sigma_n\mathbf n.
$$

这样的截面称为主平面，其法线方向称为主方向，相应的正应力称为主应力。这正是特征值问题。解 $\det(\boldsymbol\sigma-\lambda I)=0$ 得到三个主应力，再求对应的单位特征向量。

由[实对称矩阵的正交对角化](../../mathematics/linear-algebra/eigenvalues.md#正交化与实对称矩阵的对角化-正交对角化)，可选取三个相互垂直的主方向作为新坐标轴。将这些单位矢量按列排成 $Q$，则

$$
\boxed{Q^{\mathsf T}\boldsymbol\sigma Q
=\operatorname{diag}(\sigma_1,\sigma_2,\sigma_3).}
$$

$\boldsymbol\sigma Q$ 的各列是三个主平面上的应力，左乘 $Q^{\mathsf T}$ 将它们表示在新轴下。此时三个坐标面上都只剩正应力。转动坐标轴不会改变主应力，若有重特征值，对应空间内的主方向选取不唯一。

任意截面的正应力 $\sigma_n=\mathbf n^{\mathsf T}\boldsymbol\sigma\mathbf n$ 是关于法向分量的[二次型](../../mathematics/linear-algebra/quadratic-forms.md#二次型及其矩阵表示)。在主轴下，设 $\sigma_1\ge\sigma_2\ge\sigma_3$，则

$$
\sigma_n=\sigma_1n_1^2+\sigma_2n_2^2+\sigma_3n_3^2.
$$

三个权重非负且和为 $1$，故 $\sigma_3\le\sigma_n\le\sigma_1$。沿第一主方向取法向便取得上界，沿第三主方向取法向便取得下界。

**纯剪切**　在 $xy$ 平面内仅有 $\sigma_{xy}=\sigma_{yx}=\tau>0$ 时，取平面内的应力矩阵

$$
\begin{pmatrix}0&\tau\\\tau&0\end{pmatrix}.
$$

设坐标轴向右、向上。这个矩阵把向量的两个分量交换后再乘以 $\tau$。因此沿 $(1,1)$ 的向量被乘以 $\tau$，沿 $(-1,1)$ 的向量被乘以 $-\tau$。垂直纸面的主应力为零。

![同一纯剪切应力状态下，按不同方向选取微元](./ef-03.svg)

图中左、右两个微元取自同一点附近，蓝色箭头为切向力，绿色与橙色箭头分别表示拉力与压力。将截面法向旋转 $45^\circ$，便看到沿一条对角线的拉应力和沿另一条对角线等大的压应力。改变的是所选截面，材料内部的受力状态没有改变。

## 形变与应变

**位移与形变**　设初始位置为 $\mathbf r$ 的质点移动后位于 $\mathbf r+\mathbf u$，则 $\mathbf u$ 是位移。整块材料平移或刚性转动时，质点可以有位移，但任意两点的距离都不变。形变描述材料内部长度或夹角的变化，应变是量度这种变化的无量纲量。

卸载后能恢复的形变称为弹性形变，卸载后留下的永久形变称为塑性形变。以下讨论小形变和小转角，位移对位置的变化率远小于 $1$，计算应变时略去这些变化率的二次及更高次项。

**正应变**　长为 $L$ 的杆均匀伸长 $\Delta L$，相对伸长量 $\varepsilon=\Delta L/L$ 称为纵向正应变，拉伸为正，压缩为负。若各处伸长不均匀，原长 $\mathrm dx$ 的线元两端沿轴的位移差为 $u_x(x+\mathrm dx)-u_x(x)$。除以原长并取极限，得

$$
\boxed{\varepsilon_x=\frac{\partial u_x}{\partial x}}.
$$

这里 $u_x$ 表示位移矢量的 $x$ 分量，偏导表示保持其余坐标不变，只考察沿 $x$ 方向的变化。线元横向偏移对长度的影响是二阶小量。

**切应变**　取原来沿 $x,y$ 正向的两条垂直线元。以下用 $\partial_x$ 简记 $\partial/\partial x$，其余方向同理。形变后，第一条朝 $y$ 轴转过的小角近似等于横向位移差除以原长，即 $\partial_x u_y$，第二条朝 $x$ 轴转过的小角为 $\partial_y u_x$。原直角的减小量称为工程切应变，

$$
\boxed{\gamma_{xy}=\partial_xu_y+\partial_yu_x.}
$$

![简单剪切与刚体小转动对直角的影响](./ef-04.svg)

图中浅灰轮廓为原形，绿色轮廓为移动后的形状。简单剪切中，若底面固定，高度为 $h$ 的上表面向右移动 $\delta$，各层位移随高度线性增加，则 $\gamma_{xy}\simeq\delta/h$。若整体刚性转过小角 $\alpha$，则 $u_x=-\alpha y$、$u_y=\alpha x$，两项相消，切应变为零。

**体应变**　体积的相对变化 $\varepsilon_V=\Delta V/V$ 称为体应变。小长方体三条边分别变为原来的 $1+\varepsilon_x$、$1+\varepsilon_y$、$1+\varepsilon_z$ 倍。小角度偏斜对垂直高度的影响是二阶小量，故保留一阶项有

$$
\begin{aligned}
1+\varepsilon_V&\simeq(1+\varepsilon_x)(1+\varepsilon_y)(1+\varepsilon_z),\\
\varepsilon_V&\simeq\varepsilon_x+\varepsilon_y+\varepsilon_z.
\end{aligned}
$$

**应变矩阵**　沿单位方向 $\mathbf n$ 取原长为 $\mathrm ds$ 的线元。两端的坐标差为 $\mathrm dx=n_x\,\mathrm ds$、$\mathrm dy=n_y\,\mathrm ds$、$\mathrm dz=n_z\,\mathrm ds$。在同一时刻比较两端的位移，先沿三个坐标方向依次移动，再把各步引起的变化相加。保留一阶项，得

$$
\begin{aligned}
\mathrm du_i&=\partial_xu_i\,\mathrm dx+\partial_yu_i\,\mathrm dy
+\partial_zu_i\,\mathrm dz\\
&=\sum_j(\partial_j u_i)n_j\,\mathrm ds.
\end{aligned}
$$

只有沿原方向的位移差在一阶近似下改变长度。将位移差投影到 $\mathbf n$ 上，再除以原长，得到正应变

$$
\varepsilon_n=\sum_{i,j}n_i n_j\partial_j u_i
=\mathbf n^{\mathsf T}\boldsymbol\varepsilon\mathbf n.
$$

其中 $n_xn_y$ 的系数为 $\partial_y u_x+\partial_x u_y=\gamma_{xy}$。在对称矩阵中两个对称位置共同贡献这一项，每个位置各占一半，故

$$
\boldsymbol\varepsilon=
\begin{pmatrix}
\varepsilon_x&\gamma_{xy}/2&\gamma_{xz}/2\\
\gamma_{xy}/2&\varepsilon_y&\gamma_{yz}/2\\
\gamma_{xz}/2&\gamma_{yz}/2&\varepsilon_z
\end{pmatrix}.
$$

沿它的三个正交特征方向取线元，切应变均为零，原来的直角保持不变。三个特征值就是这些方向上的伸缩率，称为主应变。

## 弹性定律与弹性模量

**胡克定律**　在应力与应变成正比、卸载后形变消失的范围内，材料表现为线弹性。相同应变所需的应力越大，材料越难发生这种形变。相应的比例系数称为弹性模量，单位与应力相同。可恢复的形变不一定都服从线性关系。

**杨氏模量**　截面积为 $S$ 的均匀直杆沿轴受拉，侧面自由。远离加载端时，若截面上正应力均匀，轴向力为 $F$，则

$$
\boxed{\sigma=\frac FS=E\varepsilon=E\frac{\Delta L}{L}}.
$$

$E$ 称为杨氏模量。解得 $\Delta L=FL/(ES)$，与弹簧所需的外力 $F=k\Delta L$ 比较，得 $k=ES/L$。同种材料的杆越粗、越短，越难拉长，但杨氏模量不变。压缩时取负号，并假定杆保持平直。

**泊松比**　对各方向材料性质相同的各向同性材料，单轴拉伸时两个横向的应变相等。设沿 $x$ 轴加载，定义泊松比

$$
\boxed{\nu=-\frac{\varepsilon_y}{\varepsilon_x}
=-\frac{\varepsilon_z}{\varepsilon_x}}.
$$

![单轴拉伸时杆的伸长和横向收缩](./ef-05.svg)

图中只在杆的两端加载，橙色箭头表示侧面移动的方向。普通材料受拉时横向收缩，故 $\nu>0$。由体应变公式，$\varepsilon_V=(1-2\nu)\varepsilon_x$。当 $\nu$ 接近 $1/2$ 时，横向收缩几乎抵消纵向伸长带来的体积增加。

**剪切模量**　小剪切形变下，切应力与工程切应变成正比，

$$
\boxed{\tau=G\gamma.}
$$

$G$ 称为剪切模量。对于底面固定、上表面平移的简单剪切，维持位移 $\delta$ 所需的切向力为 $F=GS\delta/h$，其中 $S$ 为受力面面积。

**体积模量**　各方向施加相等的压强增量 $\Delta p$，压强增大时体积减小，故定义

$$
\boxed{\Delta p=-K\varepsilon_V,\qquad
\kappa=-\frac{1}{V}\frac{\mathrm dV}{\mathrm dp}=\frac1K.}
$$

$K$ 是体积模量，$\kappa$ 是压缩系数，微分关系取同一热力学过程。若 $|\Delta p|/K\ll1$，则体积的相对变化很小，可按问题所需的精度作不可压缩近似。

**广义胡克定律**　以下讨论均匀、各向同性材料在小形变线弹性范围内的响应。同时沿三个主方向施加正应力。沿第一方向单独加载时，第一方向的应变为 $\sigma_1/E$。沿第二、第三方向加载时，第一方向分别产生横向应变 $-\nu\sigma_2/E$ 和 $-\nu\sigma_3/E$。线弹性范围内各项可以相加，故

$$
\boxed{\varepsilon_1=\frac{\sigma_1-\nu(\sigma_2+\sigma_3)}{E}}.
$$

循环交换下标即得其余两式。各次单轴加载在这组轴下均不产生切应变，故各向同性线弹性材料的主应力与主应变可取同一组主轴。

**弹性模量之间的关系**　[纯剪切](#应力矩阵与主应力-纯剪切)的三个主应力为 $\tau,-\tau,0$，沿受拉对角线的正应变为 $(1+\nu)\tau/E$。另一方面，原坐标下只有 $\gamma_{xy}=\gamma$ 非零。把该对角线的方向 $(1,1,0)/\sqrt2$ 代入 $\varepsilon_n$，得 $\varepsilon_n=\gamma/2$。两种描述给出同一伸长量，故

$$
\frac{(1+\nu)\tau}{E}=\frac{\tau}{2G}
\quad\Longrightarrow\quad\boxed{E=2G(1+\nu)}.
$$

均匀压缩时，三个主应力均为 $-\Delta p$，各方向应变均为 $-(1-2\nu)\Delta p/E$。将三者相加，得 $\varepsilon_V=-3(1-2\nu)\Delta p/E$，与 $\varepsilon_V=-\Delta p/K$ 比较，得

$$
\boxed{E=3K(1-2\nu)}.
$$

因此四个弹性常数只需独立给出两个，例如已知 $E,\nu$ 就能求 $G,K$。稳定材料的拉伸、剪切和均匀压缩都需要外界做正功，故三个模量为正。对有限正模量有 $-1<\nu<1/2$。负泊松比意味着拉伸时横向也膨胀。

## 弹性势能

**弹性势能密度**　缓慢拉伸原长为 $L$ 的杆，忽略动能变化和耗散，外力做功转化为弹性势能。伸长量增加 $L\,\mathrm d\varepsilon$ 时，外力做功为 $\sigma S L\,\mathrm d\varepsilon$。除以原体积 $SL$，得单位体积储能的增量 $\mathrm dw=\sigma\,\mathrm d\varepsilon$。

![线弹性加载曲线下的面积与储能](./ef-06.svg)

从无应力状态开始加载，势能密度为应力—应变曲线下的有向积分。在线弹性范围内，

$$
\boxed{w=\int_0^\varepsilon E s\,\mathrm ds
=\tfrac12 E\varepsilon^2=\tfrac12\sigma\varepsilon
=\frac{\sigma^2}{2E}.}
$$

乘以杆的体积，得 $wSL=\tfrac12(ES/L)(\Delta L)^2$，恰好是等效弹簧的弹性势能。

**剪切与均匀压缩的储能**　简单剪切时，切向力 $\tau S$ 做功的位移增量为 $h\,\mathrm d\gamma$。除以 $Sh$ 再积分，得 $w=\int_0^\gamma Gs\,\mathrm ds=G\gamma^2/2$。均匀压缩时，附加压力做功为 $-\Delta p\,\mathrm dV$，相对于初始平衡态的储能密度为

$$
w=-\int_0^{\varepsilon_V}\Delta p\,\mathrm d\varepsilon_V
=\tfrac12 K\varepsilon_V^2.
$$

**一般应力状态下的储能**　让所有载荷从零按同一比例增加，线弹性材料各应变也按该比例增加。例如，当载荷增至终值的比例 $a$ 时，第一方向的应力为 $a\sigma_1$，应变增量为 $\varepsilon_1\,\mathrm da$。从 $a=0$ 积到 $1$，该方向的储能贡献为 $\sigma_1\varepsilon_1/2$。其余方向同理。取主轴为坐标轴，切应力为零，故

$$
w=\tfrac12(\sigma_1\varepsilon_1+
\sigma_2\varepsilon_2+\sigma_3\varepsilon_3).
$$

把各主应变写成平均伸缩 $\bar\varepsilon=\varepsilon_V/3$ 与偏离量 $d_i=\varepsilon_i-\bar\varepsilon$ 之和。三个偏离量之和为零，只改变形状。记平均正应力为 $\bar\sigma=(\sigma_1+\sigma_2+\sigma_3)/3$。把[广义胡克定律](#弹性定律与弹性模量-广义胡克定律)的三个主应变公式相加再除以 $3$，得

$$
\bar\varepsilon=\frac{1-2\nu}{E}\bar\sigma
=\frac{\bar\sigma}{3K}.
$$

因此 $\bar\sigma=K\varepsilon_V$。将各主应变公式分别减去这个平均式，用 $E=2G(1+\nu)$ 化简，得

$$
d_i=\frac{1+\nu}{E}(\sigma_i-\bar\sigma)
=\frac{\sigma_i-\bar\sigma}{2G}.
$$

于是 $\sigma_i=K\varepsilon_V+2Gd_i$。把应力与应变同时代入储能公式，

$$
\begin{aligned}
w&=\frac12\sum_{i=1}^3\sigma_i\varepsilon_i\\
&=\frac12\sum_{i=1}^3(K\varepsilon_V+2Gd_i)
\left(\frac{\varepsilon_V}{3}+d_i\right).
\end{aligned}
$$

展开后，两个交叉项都含有 $\sum_i d_i=0$，只剩下

$$
\boxed{w=\tfrac12K\varepsilon_V^2+G\sum_{i=1}^3d_i^2.}
$$

第一项储存在体积变化中，第二项储存在形状变化中。

## 弹性波与波速

**细杆中的纵波**　均匀拉伸时，相邻截面上的拉力大小相等，杆元没有加速度。若各处伸长程度不同，杆元两端就可能出现拉力差，使扰动向邻近部分传播。

![杆元两端的轴向力及剪切波微元两端的横向力](./ef-07.svg)

设均匀细杆的横截面积为 $S$，平衡密度为 $\rho$，轴向位移为 $u(x,t)$。波长远大于杆的横向尺寸、侧面自由且横向惯性可忽略时，近似按单轴受力处理，$\sigma=E\partial_xu$。取原长 $\Delta x$ 的杆元，由牛顿第二定律，

$$
\rho S\Delta x\,\partial_t^2u
\simeq S[\sigma(x+\Delta x,t)-\sigma(x,t)].
$$

除以 $S\Delta x$ 再取极限，得 $\rho\partial_t^2u=\partial_x\sigma=E\partial_x^2u$。与[一维波动方程](./oscillations-and-waves.md#机械波与波动方程-由弦元受力推导波动方程)比较，得

$$
\boxed{c_{\text{杆}}=\sqrt{E/\rho}.}
$$

在相同的形变分布下，模量越大，恢复力越强。对于相同的力，密度越大，微元越难加速。两者共同决定波速。

**弹性介质中的横波**　考虑无限均匀各向同性弹性介质中沿 $x$ 方向传播的平面波。若质点只沿 $y$ 方向运动，位移为 $v(x,t)$，则相邻截面发生相对错动，$\gamma_{xy}=\partial_xv$。图中只画出垂直于 $x$ 轴的两端面上的切向力。法向沿 $y$ 轴的两个面上也有切应力，但它们沿 $x$ 方向且大小相等、方向相反。两端切应力之差产生横向加速度，沿用杆元的差商推导，

$$
\rho\partial_t^2v=\partial_x\tau=G\partial_x^2v,
\qquad \boxed{c_{\mathrm T}=\sqrt{G/\rho}}.
$$

这里横波的恢复力来自材料本身的抗剪能力，绷紧细弦上的横波则靠预张力提供恢复力。

**无限介质中的纵波**　若平面波的位移仅沿 $x$ 方向且只随 $x,t$ 改变，只有 $\varepsilon_x=\partial_xu$ 非零。细杆的侧面可自由收缩，而这种平面纵波的横向应变为零，横向应力一般不为零。由于平面纵波没有剪切形变，三个坐标方向就是主方向。由[一般应力状态下的储能](#弹性势能-一般应力状态下的储能)中得到的主应力与主应变关系，

$$
\begin{aligned}
\sigma_x&=K\varepsilon_V+2G(\varepsilon_x-\varepsilon_V/3)\\
&=(K+4G/3)\partial_x u.
\end{aligned}
$$

代入 $\rho\partial_t^2u=\partial_x\sigma_x$，得

$$
\boxed{c_{\mathrm L}=\sqrt{\frac{K+4G/3}{\rho}}.}
$$

若给定相同的轴向伸长，细杆能通过横向收缩减小体积变化，平面纵波却不能这样做。单方向伸缩同时改变体积与形状，因而两个模量都参与恢复作用。

**流体中的声波**　流体没有静态抗剪刚度。忽略黏性时，流体靠压缩产生的压强差传递纵向扰动。压强 $p$ 是单位面积上的法向压力，取受压为正，故轴向正应力为 $-p$。

设平衡密度和压强为 $\rho_0,p_0$，小扰动分别为 $\rho',p'$。同一微元质量不变，对 $\rho V$ 取一阶变化，得 $\rho'/\rho_0=-\Delta V/V=-\partial_xu$。

声波引起的压缩与膨胀通常很快，微元来不及与周围交换明显的热量。再忽略黏性等引起的耗散，就可近似按可逆绝热过程处理。沿这一过程，流体抵抗体积变化的能力用绝热体积模量 $K_S=-V(\mathrm dp/\mathrm dV)_S$ 描述。这里下标 $S$ 表示熵保持不变。由定义，压强增量等于体应变乘以 $-K_S$，故

$$
p'=-K_S\partial_xu=K_S\frac{\rho'}{\rho_0}.
$$

在均匀静止的背景中，$p_0$ 的空间导数为零。保留一阶量，得

$$
\rho_0\partial_t^2u=-\partial_xp'=K_S\partial_x^2u,
\qquad \boxed{c=\sqrt{K_S/\rho_0}}.
$$

声波的恢复力正是由微小的压缩产生的，讨论声速时必须保留这种可压缩性。

## 流体静力学

**流体模型**　若跟随一小团流体观察，它的密度保持不变，就称这种流动不可压缩。各处密度仍可以不同。若微元的密度变化不可忽略，就须按可压缩流动处理。另一个独立的问题是相邻流层之间的内摩擦能否忽略。下文把忽略黏性的流体称为理想流体，需要时另加不可压缩的条件。

**静止流体的压强**　静止流体中任意截面上的应力都沿法向，故三个坐标面上只有正应力。设这些应力为 $-p_x,-p_y,-p_z$。再取法向为 $(1,1,1)/\sqrt3$ 的斜面，面上的应力为 $-(p_x,p_y,p_z)/\sqrt3$。要使它与法向平行，必须有 $p_x=p_y=p_z=p$。因此同一点的压强与截面方向无关，

$$
\boxed{\boldsymbol\sigma=-pI,\qquad
\mathbf t(\mathbf n)=-p\mathbf n.}
$$

压强在同一点各向相同，仍可以随位置改变。正是相邻位置的压强差决定了压力的合力。

**压强梯度与静力平衡**　取边长为 $\mathrm dx,\mathrm dy,\mathrm dz$ 的长方体微元。左面受力向右，右面受力向左，故沿 $x$ 方向的合力为

$$
\begin{aligned}
\mathrm dF_x&=[p(x)-p(x+\mathrm dx)]\,\mathrm dy\,\mathrm dz\\
&\simeq-\partial_x p\,\mathrm dV.
\end{aligned}
$$

![压强随位置增大时微元所受合力与重力场中的液柱](./ef-08.svg)

左图单独画出了沿 $x$ 方向的压力。右侧压强较大，合力便指向左侧。对另外两个方向也可分别计算压强差。把压强沿三轴的变化率组成矢量，称为压强梯度 $\nabla p=(\partial_xp,\partial_yp,\partial_zp)^{\mathsf T}$。沿微小位移 $\mathrm d\mathbf r$，压强变化为 $\mathrm dp=\nabla p\cdot\mathrm d\mathbf r$。由点积可知，梯度非零时它指向压强增加最快的方向。单位体积所受压力合力为 $-\nabla p$，指向压强降低最快的方向。

静止时压力与体积力平衡，故 $-\nabla p+\rho\mathbf b=0$。若只考虑重力，取 $z$ 轴竖直向上，

$$
\boxed{\nabla p=\rho\mathbf g,\qquad
\frac{\mathrm dp}{\mathrm dz}=-\rho g.}
$$

**重力场中的压强分布**　从液面 $z_0$ 积分到液面下 $z$ 处，得 $p(z)-p(z_0)=\int_z^{z_0}\rho(\zeta)g\,\mathrm d\zeta$。若密度和重力加速度为常数，记液面压强 $p_0=p(z_0)$、深度 $h=z_0-z$，则 $p=p_0+\rho gh$。在密闭、连通且不可压缩的静止液体中，若边界压强增加 $\Delta p$，在高度差不变时各处压强都增加 $\Delta p$，这就是帕斯卡原理。

**浮力与浮心**　把浸入静止流体的那部分物体想象成一团同形状的原流体。若恢复这团流体而保持原来的静压分布，它受到的表面压力与物体相同。由于它静止，压力合力恰好平衡自身重力，故物体受到的浮力为

$$
\boxed{\mathbf F_{\mathrm B}=-\iiint_{V_{\text{排}}}\rho\mathbf g\,\mathrm dV.}
$$

浮力的大小等于所排开流体的重量，称为阿基米德原理。均匀重力场中，压力合力还须平衡这团流体重力的力矩，故作用线经过所排开流体的质心，称为浮心。若流体密度均匀，浮心就在排开体积的几何中心。对部分浸入的物体，可扣除处处相同的大气压（均匀压力对闭合表面的合力为零），液面处的相对压强为零。

## 流体运动与质量守恒

**两种运动描述**　给每个流体质点标上初始位置 $\mathbf a$，跟踪它后来所在的位置 $\mathbf r(\mathbf a,t)$，称为拉格朗日描述。固定 $\mathbf a$ 对时间求导，得到同一质点的速度。

也可以在空间各点记录当时经过该处的流体速度 $\mathbf v(\mathbf r,t)$、密度 $\rho(\mathbf r,t)$ 与压强 $p(\mathbf r,t)$，分别形成速度场、密度场与压强场，称为欧拉描述。固定位置上这些量都不随时间改变，称为定常流动，否则为非定常流动。

**流线、迹线与流管**　在同一时刻，处处与当地速度相切的曲线称为流线。沿流线的微小位移与速度平行，故在速度分量均非零处，

$$
\frac{\mathrm dx}{v_x}=\frac{\mathrm dy}{v_y}=\frac{\mathrm dz}{v_z}.
$$

若某分量为零，相应的切向位移分量也为零。一个质点在不同时刻经过的位置连成的曲线称为迹线，满足 $\mathrm d\mathbf r/\mathrm dt=\mathbf v(\mathbf r(t),t)$。定常流动的速度场不变，质点前进时始终沿同一条流线，故迹线与流线重合。

![定常收缩流管内的流线与质点等时间隔的位置](./ef-09.svg)

通过一条闭合曲线上各点的流线围成流管。速度与管壁相切，因此定常流动中流体不会穿过这个固定的侧面。

**随体导数**　要从速度场求加速度，必须比较同一质点在两个时刻的速度。设某个物理量为 $f(x,y,z,t)$。时间 $\mathrm dt$ 内质点沿三轴分别移动 $v_x\mathrm dt,v_y\mathrm dt,v_z\mathrm dt$。把时间变化和位置变化引起的增量相加，得

$$
\begin{aligned}
\mathrm df&=\partial_t f\,\mathrm dt+\partial_x f\,\mathrm dx
+\partial_y f\,\mathrm dy+\partial_z f\,\mathrm dz,\\
\frac{\mathrm D f}{\mathrm Dt}
&=\partial_t f+v_x\partial_x f+v_y\partial_y f+v_z\partial_z f.
\end{aligned}
$$

第二行的 $\mathrm Df/\mathrm Dt$是跟随质点测得的变化率，称为随体导数。等号右边的后三项合写为 $(\mathbf v\cdot\nabla)f$，即沿运动方向单位距离的变化率乘以速率。取 $f=v_x$，可得加速度的 $x$ 分量

$$
\begin{aligned}
a_x&=\partial_t v_x+v_x\partial_xv_x\\
&\quad+v_y\partial_yv_x+v_z\partial_zv_x.
\end{aligned}
$$

对 $v_y,v_z$ 作同样计算，将三个分量合并，得

$$
\boxed{\mathbf a=\frac{\mathrm D\mathbf v}{\mathrm Dt}
=\partial_t\mathbf v+(\mathbf v\cdot\nabla)\mathbf v.}
$$

第一项是固定位置上速度随时间改变产生的局部加速度，第二项是质点进入速度不同的区域产生的对流加速度。即使流动定常，质点经过收缩流管时也可以加速，沿弯曲流线前进时还会改变速度方向。

**流量**　取截面法向为 $\mathbf n$，记 $v_n=\mathbf v\cdot\mathbf n$。时间 $\mathrm dt$ 内穿过面积元 $\mathrm dS$ 的有向体积为 $v_n\,\mathrm dt\,\mathrm dS$。对整个截面求和，得体积流量与质量流量

$$
Q=\int_S v_n\,\mathrm dS,\qquad
\dot m=\int_S\rho v_n\,\mathrm dS.
$$

这与[固定截面的质量流量](./variable-mass.md#连续体模型-质量流量与动量流量)一致。截面平均法向流速为 $\bar v_n=Q/S$。若密度在截面上均匀，则 $\dot m=\rho S\bar v_n$。定常流管两截面之间无质量积累，侧面又无流体进出，故按下游方向取正时两截面质量流量相等。密度处处相同时便有 $S_1\bar v_1=S_2\bar v_2$。

**连续性方程**　要描述密度随时间改变的流动，取一个固定在空间中的长方体。单位时间内从左面流入与从右面流出的质量之差为

$$
\begin{aligned}
&[(\rho v_x)(x)-(\rho v_x)(x+\mathrm dx)]\,\mathrm dy\,\mathrm dz\\
&\qquad\simeq-\partial_x(\rho v_x)\,\mathrm dV.
\end{aligned}
$$

![固定体积元的质量流入与流出](./ef-10.svg)

将三个方向的净流入率相加，等于体积内质量增加率 $(\partial_t\rho)\mathrm dV$。对矢量场 $\mathbf A$，将单位体积的净流出率记为散度 $\nabla\cdot\mathbf A=\partial_xA_x+\partial_yA_y+\partial_zA_z$。除以体积并取极限，得质量守恒的局部形式

$$
\boxed{\partial_t\rho+\nabla\cdot(\rho\mathbf v)=0.}
$$

按乘积法则展开散度，得 $\nabla\cdot(\rho\mathbf v)=\mathbf v\cdot\nabla\rho+\rho\nabla\cdot\mathbf v$。前一项与 $\partial_t\rho$ 合并，得

$$
\frac{\mathrm D\rho}{\mathrm Dt}+\rho\nabla\cdot\mathbf v=0.
$$

跟随质量不变的微元，将 $\rho V$ 对时间求导，得 $V\,\mathrm D\rho/\mathrm Dt+\rho\,\mathrm DV/\mathrm Dt=0$。两边除以 $V$ 与上式比较，得 $\nabla\cdot\mathbf v=(1/V)\mathrm DV/\mathrm Dt$，表示单位体积的膨胀率。不可压缩时 $\mathrm D\rho/\mathrm Dt=0$，于是 $\boxed{\nabla\cdot\mathbf v=0}$。

## 理想流体动力学

**欧拉方程**　连续性方程约束质量怎样分布和迁移。要确定速度怎样变化，还须考察同一微元所受的合力。忽略黏性，微元表面只受法向压力。前面求压力合力时只用到了相对两面的压强差，因此运动时单位体积所受的压力合力仍为 $-\nabla p$。

取体积为 $\mathrm dV$ 的流体微元，体积力仅考虑重力。将质量 $\rho\,\mathrm dV$ 乘以随体加速度，得

$$
\rho\,\mathrm dV\frac{\mathrm D\mathbf v}{\mathrm Dt}
=(-\nabla p+\rho\mathbf g)\,\mathrm dV.
$$

约去体积，展开随体导数，得到欧拉方程

$$
\boxed{\rho\left[\partial_t\mathbf v+
(\mathbf v\cdot\nabla)\mathbf v\right]
=-\nabla p+\rho\mathbf g.}
$$

左边是单位体积流体的质量乘以加速度。右边两项分别来自相邻流体的挤压和重力。流体始终静止时左边为零，便恢复静力平衡方程。流动定常时只有局部加速度必为零。

对密度为已知常数的流体，欧拉方程的三个分量连同不可压缩条件，共同约束三个速度分量和压强。若密度也未知，还需描述压强、密度与热力学状态之间的关系。

**伯努利方程**　设流动定常，沿一条流线取弧长 $s$，正向与流速相同。记速率为 $v$，切向单位矢量为 $\mathbf e_s$，则 $\mathbf v=v\mathbf e_s$。质点在时间 $\mathrm dt$ 内前进 $\mathrm ds=v\,\mathrm dt$，故

$$
\frac{\mathrm D\mathbf v}{\mathrm Dt}
=v\frac{\mathrm dv}{\mathrm ds}\mathbf e_s+
v^2\frac{\mathrm d\mathbf e_s}{\mathrm ds}.
$$

因 $\mathbf e_s\cdot\mathbf e_s=1$，对 $s$ 求导可知 $\mathbf e_s\cdot\mathrm d\mathbf e_s/\mathrm ds=0$。第二项只改变运动方向，投影到切线上时消失。

![流线微元的弧长、高度差及压力和重力的切向投影](./ef-11.svg)

图左的 $\mathrm ds$ 是沿流线从 $A$ 到 $B$ 的弧长，$\mathrm dz$ 是对应的高度增量。图右将微元局部放大，按一阶近似取直的等截面小柱，截面积为 $S$。两端压力沿切向的合力为 $pS-(p+\mathrm dp)S=-S\,\mathrm dp$，侧面压力垂直于柱轴。

除以微元体积 $S\,\mathrm ds$，再用 $\mathrm dp=\nabla p\cdot\mathbf e_s\,\mathrm ds$，得单位体积的切向压力合力为 $-\mathrm dp/\mathrm ds=-\nabla p\cdot\mathbf e_s$。设 $z$ 轴向上，重力在这段位移上对单位质量做功 $-g\,\mathrm dz$，故切向重力加速度为 $-g\,\mathrm dz/\mathrm ds$。将欧拉方程投影到切线上，

$$
\rho v\frac{\mathrm dv}{\mathrm ds}
=-\frac{\mathrm dp}{\mathrm ds}-\rho g\frac{\mathrm dz}{\mathrm ds}.
$$

两边乘以 $\mathrm ds/\rho$。若沿流线密度恒定，重力加速度大小不变，则

$$
\mathrm d\left(\frac{v^2}{2}\right)
+\mathrm d\left(\frac p\rho\right)+\mathrm d(gz)=0.
$$

沿流线积分再乘以 $\rho$，得

$$
\boxed{p+\tfrac12\rho v^2+\rho gz=C.}
$$

推导只比较了同一条流线上的点，不同流线的常数一般可以不同。使用这一形式时应确认流动定常、黏性可忽略、沿流线密度恒定，且除了重力和压力以外没有其他力做功。

**压强功与机械能**　定常不可压缩流管的一端进入体积 $\Delta V$ 的流体，另一端同时流出等体积的流体。入口压力做功 $p_1\Delta V$，出口压力做功 $-p_2\Delta V$。对细流管，两者之和等于这部分流体动能和重力势能的增加量。因而 $p$ 这一项表示单位体积流体进出时的压力做功贡献。

在同一水平流线上，若上述条件成立，速率越大，静压 $p$ 越低。$\rho v^2/2$ 称为动压，静压与动压之和称为总压。若沿该流线在同一高度将流体无损地减速到零，停滞点的静压就等于原来的总压。

**托里拆利定律**　大容器侧壁有小孔，液面比孔口高 $h$。若液面下降很慢，可在短时间内按定常流动处理。沿液面通向自由射流的流线，两端压强均为大气压，液面面积远大于射流截面，故由流量守恒可忽略液面速度。伯努利方程化为 $\rho gh=\rho v^2/2$，得理想出流速率 $\boxed{v=\sqrt{2gh}}$。

## 黏性流体与纳维－斯托克斯方程

**牛顿黏性定律**　相邻流层速度不同时，分子的无规则运动和相互作用会在流层间传递动量。快层对慢层施加向前的切向力，慢层对快层施加向后的切向力，这种内摩擦称为黏性。

![平行流层的速度分布与相互作用](./ef-12.svg)

设流体平行于 $x$ 轴流动，速度 $v_x$ 只随高度 $y$ 变化。相距 $\mathrm dy$ 的两层在时间 $\mathrm dt$ 内相对移动 $(\partial_yv_x)\,\mathrm dy\,\mathrm dt$。除以层间距得到切应变增量，再除以时间得到切应变率 $\dot\gamma=\partial_yv_x$。

在给定温度和压强下，若黏性切应力与切应变率成正比，称为牛顿流体。在法向沿 $y$ 正向的面上，

$$
\boxed{\tau_{xy}=\eta\dot\gamma=\eta\frac{\mathrm dv_x}{\mathrm dy}.}
$$

$\eta$ 为动力黏度，单位为 $\mathrm{Pa\cdot s}$。运动黏度为 $\nu_{\mathrm f}=\eta/\rho$，单位为 $\mathrm{m^2/s}$，下标用于区别泊松比。不服从这一线性关系的流体称为非牛顿流体。

线弹性固体有 $\tau=G\gamma$，牛顿流体有 $\tau=\eta\dot\gamma$。保持一定的剪切形变而停止相对运动，前者仍能维持切应力，后者的黏性切应力随切应变率一同消失。

**黏性力**　取厚度为 $\Delta y$、上下表面面积为 $S$ 的流层，上下表面的切向合力为 $[\tau_{xy}(y+\Delta y)-\tau_{xy}(y)]S$。除以体积再取极限，若 $\eta$ 为常数，得单位体积黏性力

$$
f_{\eta,x}=\partial_y\tau_{xy}=\eta\,\partial_y^2v_x.
$$

因此，线性速度分布可以有非零切应力，但上下两面的切向力恰好抵消。使微元加速的是应力的空间变化。

一般三维流动中，微元还会沿各轴伸缩。在[应变矩阵](#形变与应变-应变矩阵)中，将各位移分量换成短时间内的位移 $v_i\,\mathrm dt$，再除以 $\mathrm dt$，得应变率矩阵

$$
D_{ij}=\tfrac12(\partial_jv_i+\partial_iv_j).
$$

这里 $i,j$ 取 $x,y,z$。对角元 $D_{ii}=\partial_i v_i$ 是沿坐标轴的相对伸长率，非对角元 $D_{ij}$ 是相应工程切应变率的一半。刚体转动时，两个交叉导数相互抵消，不产生形变率。

应变率由运动决定。要由它求出应力，还须给出材料定律。对各向同性的不可压缩牛顿流体，采用三维牛顿黏性定律

$$
\boxed{\tau_{ij}=2\eta D_{ij}.}
$$

各向同性意味着这种关系不依赖于坐标轴的选取。简单剪切时，$D_{xy}=(\partial_yv_x)/2$，系数 $2$ 恰好使 $\tau_{xy}=\eta\,\partial_yv_x$。这验证了三维定律与平行流层的结果一致。总应力矩阵为 $-pI+\boldsymbol\sigma_{\mathrm v}$，其中 $(\boldsymbol\sigma_{\mathrm v})_{ij}=\tau_{ij}$。

对每一对相对面应用同样的差商，再把三对面上沿 $i$ 方向的贡献相加。对恒定的 $\eta$ 和二阶偏导连续的速度场，

$$
\begin{aligned}
f_{\eta,i}
&=\sum_j\partial_j\tau_{ij}\\
&=\eta\sum_j\partial_j^2v_i+
\eta\,\partial_i\left(\sum_j\partial_jv_j\right).
\end{aligned}
$$

第二项括号内是速度的散度，不可压缩时为零。把三个方向的二阶偏导之和记作拉普拉斯算子 $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$，分别作用到各速度分量，得 $\mathbf f_\eta=\eta\nabla^2\mathbf v$。

**纳维－斯托克斯方程**　将黏性力加入流体微元的受力方程。对密度和动力黏度均为常数的不可压缩牛顿流体，只考虑重力这一体积力，得到纳维－斯托克斯方程（NS 方程）及相应的质量守恒条件

$$
\boxed{\begin{aligned}
\rho\left[\partial_t\mathbf v+(\mathbf v\cdot\nabla)\mathbf v\right]
&=-\nabla p+\rho\mathbf g+\eta\nabla^2\mathbf v,\\
\nabla\cdot\mathbf v&=0.
\end{aligned}}
$$

左边的对流项含有速度与速度导数的乘积，是方程非线性的来源。压强梯度与重力的作用和欧拉方程中相同，新增的黏性项使相邻部分交换动量。以无轴向压强梯度、无轴向体积力的平行流 $v_x(y,t)$ 为例，质点不跨层，沿流动方向速度也不变，故对流项为零，局部速度的变化完全由黏性引起，故

$$
\partial_t v_x=\nu_{\mathrm f}\partial_y^2v_x.
$$

在速度曲线向下弯曲的峰顶，二阶导数为负，流速减小，在向上弯曲的谷底则相反。速度差逐渐减小，这种动量从快层向慢层传递的过程称为动量扩散。

求解非定常流动还需给定初始速度场和边界条件。初始速度须满足不可压缩条件。在通常的黏性流动模型中，固壁处流体的法向速度与壁面相同，保证不穿透，切向速度也与壁面相同，称为无滑移条件。忽略黏性项可得欧拉方程，但理想流体在固壁上通常只要求不穿透。

**雷诺数**　设流动的代表速率为 $U$，速度显著变化的距离为 $L$。一次空间求导的数量级为 $U/L$，二次空间求导为 $U/L^2$。比较对流惯性项与黏性项的典型大小，得无量纲的雷诺数

$$
\boxed{\mathrm{Re}=\frac{\rho U^2/L}{\eta U/L^2}
=\frac{\rho UL}{\eta}=\frac{UL}{\nu_{\mathrm f}}.}
$$

小雷诺数下，黏性作用相对于对流惯性更强。大雷诺数下，在速度变化平缓的区域可考虑忽略黏性。靠近固壁时，速度可能在很短的距离内从壁面速度变到外部流速，二阶导数很大，即使整体雷诺数很大也不能据此删去黏性项。

流体分层有序运动的状态称为层流，速度出现不规则脉动并伴随强烈混合的状态称为湍流。雷诺数增大时流动往往更容易失稳，但转变还取决于边界形状与扰动，不能用一个固定数值判定所有流动。
