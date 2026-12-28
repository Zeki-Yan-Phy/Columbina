---
title: "弹性体力学与流体力学"
cssclasses:
  - columbina-note
modified: 2026-12-24
tags:
  - 物理/力学
---

## 连续介质与应力

**连续介质模型**　研究一根受力的杆时，可以把杆划分成许多小块，分别考察每一块的质量、运动和受力。小块的尺寸应远小于物理量明显变化的距离，同时又足够大，能包含大量分子。这样就可以把密度等物理量看成随位置连续变化的函数。

设某处的密度为 $\rho$，则该处一个小体积元 $\mathrm dV$ 的质量为 $\mathrm dm=\rho\,\mathrm dV$。材料密度不均匀时，把各处的质量元相加，得到总质量 $m=\int_V\rho\,\mathrm dV$。下面让微元尺寸趋于零，指的是在连续介质模型中取极限。参见[连续体与质量微元](./variable-mass.md#质量微元定义)。

**体积力与表面力**　设想从一根受拉的杆中截出一小段，单独研究它的受力。重力作用在这段杆的内部各处，称为体积力。若单位质量所受的体积力为 $\mathbf b$，则质量元所受的体积力为 $\rho\mathbf b\,\mathrm dV$。

杆上与这段材料相邻的部分，通过两端截面拉住它。这种通过表面传递的力称为表面力。截面是为分析受力而选定的，截面两侧的相互作用在切开之前就已存在。

**应力矢量**　应力描述的是**表面力在一个指定面上的分布**。在材料内部选定一点，并取一个经过该点的小面元。用单位矢量 $\mathbf n$ 表示这个面的外法向，即从所研究的材料一侧指向另一侧。若面元面积为 $\Delta S$，另一侧材料施加在面元上的合力为 $\Delta\mathbf F$，则该面上的应力矢量定义为

$$
\boxed{\mathbf t(\mathbf n)
=\lim_{\Delta S\to 0}\frac{\Delta\mathbf F}{\Delta S}.}
$$

它的单位是帕斯卡，$1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$。在同一点转动截面，$\mathbf t(\mathbf n)$ 一般会改变。若截面位置和方向保持不变，只改为研究截面另一侧的材料，则外法向和作用力都反向。由作用与反作用关系，$\mathbf t(-\mathbf n)=-\mathbf t(\mathbf n)$。

![截面上的应力及其法向和切向分量](./ef-01.svg)

**正应力与切应力**　应力矢量的方向可以与截面法线不同。将它[正交投影](../../mathematics/linear-algebra/vector-spaces.md#正交基正交投影与正交补-正交投影)到外法向上，得到有符号的正应力 $\sigma_n$。余下的部分沿截面，为切应力矢量 $\boldsymbol\tau$。

$$
\boxed{
\sigma_n=\mathbf t(\mathbf n)\cdot\mathbf n,\qquad
\boldsymbol\tau=\mathbf t(\mathbf n)-\sigma_n\mathbf n.
}
$$

若 $\sigma_n>0$，法向作用把所研究的材料向外拉。若 $\sigma_n<0$，法向作用把它向内压。需要讨论某一切线方向时，用 $\tau$ 表示切应力矢量沿该方向的有符号分量。

**固体与流体**　弹性固体在一定范围内可以靠剪切形变维持静力平衡。静止流体的各个截面上只有法向应力。这一区别后面会用来解释静止流体的压强。

## 应力张量与主应力

<span id="应力矩阵与主应力"></span>

**应力张量**　同一点处，截面的方向改变，截面上的应力矢量一般也随之改变。取三个坐标轴的正向单位矢量 $\mathbf e_x,\mathbf e_y,\mathbf e_z$，将相应三个截面上的应力矢量按列排列，得

$$
\begin{aligned}
\boldsymbol\sigma&=
\begin{bmatrix}
\mathbf t(\mathbf e_x)&\mathbf t(\mathbf e_y)&\mathbf t(\mathbf e_z)
\end{bmatrix}\\
&=
\begin{pmatrix}
\sigma_{xx}&\sigma_{xy}&\sigma_{xz}\\
\sigma_{yx}&\sigma_{yy}&\sigma_{yz}\\
\sigma_{zx}&\sigma_{zy}&\sigma_{zz}
\end{pmatrix}.\end{aligned}
$$

$\sigma_{ij}$ 的第二个下标指定截面法向，第一个下标指定力的方向。例如第二列给出法向为 $\mathbf e_y$ 的面上的应力，$\sigma_{yy}$ 是正应力，$\sigma_{xy}$ 和 $\sigma_{zy}$ 是两个切应力分量。

把同一个面的应力分量放在同一列，是因为乘以坐标单位矢量时，矩阵乘法会选出相应的一列。例如乘以 $\mathbf e_y=(0,1,0)^{\mathsf T}$，就得到法向为 $\mathbf e_y$ 的面上的应力。乘以一般法向 $\mathbf n$，则按它的三个分量对三列加权求和。

在没有额外分布力偶的普通连续介质中，由角动量平衡可知 $\sigma_{ij}=\sigma_{ji}$，因此九个分量中有六个独立分量。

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

若某个 $n_i<0$，相应坐标面的面积为 $S|n_i|$，外法向由 $-\mathbf e_i$ 改为 $+\mathbf e_i$。因此该面贡献的力为 $S|n_i|\mathbf t(\mathbf e_i)=-Sn_i\mathbf t(\mathbf e_i)$，恰好与平衡式中该项原有的形式一致。所以斜面上的应力仍由带符号的 $n_i$ 对各列加权。分量为零的情形可取极限得到。

有了 $\mathbf t(\mathbf n)$，再沿 $\mathbf n$ 投影，就能求出任意截面上的正应力和切应力矢量。

$$
\begin{aligned}
\sigma_n&=\mathbf n^{\mathsf T}\boldsymbol\sigma\mathbf n,\\
\boldsymbol\tau&=\boldsymbol\sigma\mathbf n-\sigma_n\mathbf n.
\end{aligned}
$$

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

任意截面的正应力 $\sigma_n=\mathbf n^{\mathsf T}\boldsymbol\sigma\mathbf n$ 是关于法向分量的[**二次型**](../../mathematics/linear-algebra/quadratic-forms.md#二次型及其矩阵表示)。在主轴下，设 $\sigma_1\ge\sigma_2\ge\sigma_3$，则

$$
\sigma_n=\sigma_1n_1^2+\sigma_2n_2^2+\sigma_3n_3^2.
$$

三个权重非负且和为 $1$，故 $\sigma_3\le\sigma_n\le\sigma_1$。沿第一主方向取法向便取得上界，沿第三主方向取法向便取得下界。

<span id="应力矩阵与主应力-纯剪切"></span>

**纯剪切**　取 $x$ 轴向右、$y$ 轴向上。设法向为 $+y$ 的面上只有向右的切应力 $\tau>0$。由应力张量的对称性，法向为 $+x$ 的面上有等大的向上切应力。两个相对面上的应力分别向左和向下，两对切向力的力矩相互抵消。这里考察的纯剪切状态只有 $\sigma_{xy}=\sigma_{yx}=\tau$ 非零。

![同一纯剪切应力状态下，按不同方向选取微元](./ef-03.svg)

取法向沿右上方对角线的截面，令 $\mathbf n_+=(\mathbf e_x+\mathbf e_y)/\sqrt2$。由 $\mathbf t(\mathbf e_x)=\tau\mathbf e_y$、$\mathbf t(\mathbf e_y)=\tau\mathbf e_x$，得

$$
\mathbf t(\mathbf n_+)=\frac{\tau\mathbf e_y+\tau\mathbf e_x}{\sqrt2}=\tau\mathbf n_+.
$$

该面受到拉应力。再在 $xy$ 平面内取垂直于 $\mathbf n_+$ 的单位法向 $\mathbf n_-=(-\mathbf e_x+\mathbf e_y)/\sqrt2$，同理得

$$
\mathbf t(\mathbf n_-)=\frac{-\tau\mathbf e_y+\tau\mathbf e_x}{\sqrt2}=-\tau\mathbf n_-.
$$

该面受到等大的压应力，垂直纸面的主应力为零。同一点的纯剪切在原坐标面上表现为切应力，在转过 $45^\circ$ 的坐标面上则表现为一拉一压。

## 形变与应变

**位移与形变**　先选定材料加载前的状态作为参照。用 $\mathbf r$ 表示某个材料点在这个状态中的位置，用 $\mathbf r+\mathbf u(\mathbf r)$ 表示它在加载后的新位置，$\mathbf u$ 就是该点的位移。要判断材料有没有变形，需要比较**同一组材料点**在加载前后的距离和夹角。整个物体平移或作刚体转动时，这些距离和夹角都保持不变。

撤去载荷后能够恢复的形变称为弹性形变，留下的永久形变称为塑性形变。以下讨论小形变并采用小转角近似，位移随位置的变化率远小于 $1$，计算时保留一阶项。

**正应变**　在加载前的杆上标出两个点，间距为 $L$。若加载后同一对点的间距为 $L+\Delta L$，这段杆的正应变为 $\varepsilon=\Delta L/L$。伸长取正，缩短取负。

若伸缩不均匀，在加载前的位置 $x$ 和 $x+\Delta x$ 处选两个足够近的材料点。它们沿杆轴的位移差为 $u_x(x+\Delta x)-u_x(x)$。除以这段材料的原长 $\Delta x$，再取极限，得到沿 $x$ 方向的局部正应变

$$
\boxed{\varepsilon_x=\frac{\partial u_x}{\partial x}.}
$$

这里 $u_x$ 是位移沿 $x$ 轴的分量。求偏导时保持其余两个坐标不变。下面用 $\partial_x$ 简记 $\partial/\partial x$，其他方向同理。

**切应变**　在加载前的材料上标出一点 $O$，从 $O$ 沿 $+x$ 和 $+y$ 各画一条短线。加载时，这两条线随材料一起移动。设它们在 $O$ 处的夹角变为 $\theta$，则工程切应变是直角的有符号减小量。

$$
\boxed{\gamma_{xy}=\frac{\pi}{2}-\theta.}
$$

角度用弧度计。夹角变小取正，变大取负。

设一个材料点加载前位于 $(x,y)$，加载后移到 $(x+u_x,y+u_y)$。其中 $u_x(x,y)$ 是这个点的水平位移，$u_y(x,y)$ 是它的竖直位移。位移的下标表示位移的方向，偏导的下标表示沿哪个方向比较相邻的材料点。下文用 $\partial_x$ 简记 $\partial/\partial x$，其他方向同理。

先看加载前沿 $+x$ 的短线。两端位于 $(x,y)$ 和 $(x+\Delta x,y)$，两点的 $y$ 坐标相同。加载后，右端与左端的竖直位移之差为 $u_y(x+\Delta x,y)-u_y(x,y)$。两端若向上移动同样多，这个差就是零，短线就不会因此倾斜。

小形变下，加载后的水平跨度可近似取原长 $\Delta x$。用竖直位移差除以它，近似得到短线朝 $+y$ 转过的有符号角度。在加载前的构形中让短线缩到 $O$ 点，比值的极限为

$$
\partial_x u_y=\lim_{\Delta x\to0}
\frac{u_y(x+\Delta x,y)-u_y(x,y)}{\Delta x}.
$$

因为固定了 $y$、只改变 $x$，所以 $\partial_xu_y$ 表示竖直位移沿水平方向的变化率。

再看加载前沿 $+y$ 的短线。两端位于 $(x,y)$ 和 $(x,y+\Delta y)$。这次固定 $x$、只改变 $y$，比较上端相对于下端多向右移动了多少。用两端的水平位移差除以原长 $\Delta y$ 并取极限，得到 $\partial_yu_x$。在小转角下，它近似等于这条线朝 $+x$ 转过的有符号角度。

水平线朝 $+y$ 转、竖直线朝 $+x$ 转，都会使夹角减小。将两条线朝对方转过的有符号角度相加，就得到一阶近似下的工程切应变。

$$
\boxed{\gamma_{xy}=\partial_xu_y+\partial_yu_x.}
$$

![简单剪切与刚体小转动对直角的影响](./ef-04.svg)

简单剪切中，底面固定，高为 $h$ 的上表面向右移动 $\delta$，各层的水平位移随高度均匀增加。水平材料线仍保持水平，竖直材料线向右倾斜，因此 $\gamma_{xy}\simeq\delta/h$。若整块材料逆时针刚性转过小角 $\alpha$，两条线分别朝对方转过 $+\alpha$ 和 $-\alpha$，二者相消，切应变为零。

**体应变**　同一小块材料在加载前后的体积分别为 $V$ 和 $V+\Delta V$，其体应变为 $\varepsilon_V=\Delta V/V$。取加载前沿三个坐标轴的长方体微元，加载后各边的长度分别变为原长的 $1+\varepsilon_x$、$1+\varepsilon_y$、$1+\varepsilon_z$ 倍。三个夹角的微小偏斜对体积的影响从二阶开始。在一阶近似下，将三条边的伸缩倍数相乘，得到

$$
1+\varepsilon_V
\simeq(1+\varepsilon_x)(1+\varepsilon_y)(1+\varepsilon_z),
$$

$$
\boxed{\varepsilon_V\simeq\varepsilon_x+\varepsilon_y+\varepsilon_z.}
$$

<span id="形变与应变-应变矩阵"></span>

**应变张量**　前面的公式描述了沿坐标轴的伸长和坐标线之间的夹角变化。现在考虑一个新问题。在加载前的材料上，沿任意单位方向 $\mathbf n=(n_x,n_y,n_z)^{\mathsf T}$ 标出一条长为 $\mathrm ds$ 的短线，怎样求它加载后的相对伸长？

这条线的两端在三个坐标方向分别相差 $n_x\mathrm ds,n_y\mathrm ds,n_z\mathrm ds$。用 $\mathrm d\mathbf u$ 表示两端在加载后的位移差。以 $x$ 分量为例，将三个坐标方向引起的一阶变化相加，得到

$$
\begin{aligned}
\mathrm du_x={}&(\partial_xu_x)n_x\mathrm ds
+(\partial_yu_x)n_y\mathrm ds\\
&+(\partial_zu_x)n_z\mathrm ds.
\end{aligned}
$$

另外两个位移分量同理。加载后的两端连线为 $\mathrm ds\,\mathbf n+\mathrm d\mathbf u$。对长度取一阶近似，沿原线方向的位移差 $\mathbf n\cdot\mathrm d\mathbf u$ 给出伸长量，垂直于原线的位移差在一阶近似下只改变方向。因此

$$
\begin{aligned}
\varepsilon_n
&=\frac{\mathbf n\cdot\mathrm d\mathbf u}{\mathrm ds}\\
&=n_x^2\varepsilon_x+n_y^2\varepsilon_y+n_z^2\varepsilon_z\\
&\quad+n_xn_y\gamma_{xy}+n_xn_z\gamma_{xz}+n_yn_z\gamma_{yz}.
\end{aligned}
$$

例如，$n_xn_y$ 同时来自 $n_x\mathrm du_x$ 中的 $\partial_yu_x$ 和 $n_y\mathrm du_y$ 中的 $\partial_xu_y$。这两项相加，正好是前面定义的工程切应变 $\gamma_{xy}$。

将上式写成二次型 $\varepsilon_n=\mathbf n^{\mathsf T}\boldsymbol\varepsilon\mathbf n$，就得到对称的应变张量

$$
\boxed{
\boldsymbol\varepsilon=
\begin{pmatrix}
\varepsilon_x & \gamma_{xy}/2 & \gamma_{xz}/2\\
\gamma_{xy}/2 & \varepsilon_y & \gamma_{yz}/2\\
\gamma_{xz}/2 & \gamma_{yz}/2 & \varepsilon_z
\end{pmatrix}.
}
$$

矩阵乘法会从 $xy$ 和 $yx$ 两个位置各取一次，两个 $\gamma_{xy}/2$ 相加才是 $n_xn_y$ 的系数 $\gamma_{xy}$。这就是非对角元取工程切应变一半的原因。

把坐标轴转到应变张量的一组正交特征方向，张量的矩阵表示就变成对角矩阵。在这组轴上，沿轴选取的三条材料线在一阶近似下仍两两垂直，各轴上的正应变就是三个特征值，称为**主应变**。

## 弹性定律与弹性模量

**胡克定律**　应力描述截面上单位面积所受的力，应变描述材料形变的程度。要知道材料受力后会变形多少，还需要建立应力与应变之间的关系。

以侧面自由的均匀直杆为例，沿轴缓慢施加拉力，记录每次加载时的轴向正应力 $\sigma$ 和轴向正应变 $\varepsilon$，就能画出应力—应变曲线。以无载荷、无初始应力的状态为起点，此时 $\sigma=0$，$\varepsilon=0$，所以曲线经过原点。若曲线在原点附近光滑且斜率为正，那么在足够小的应变范围内，可以用经过原点的切线近似这段曲线，得到

$$
\sigma\simeq E\varepsilon,\qquad
E=\left.\frac{\mathrm d\sigma}{\mathrm d\varepsilon}\right|_{\varepsilon=0}.
$$

卸载后形变能够恢复，称为弹性形变。若在所考察的弹性范围内，应力与应变还可以视为成正比，就称材料在这一范围内表现为线弹性。在线弹性模型中，将上面的近似写成 $\sigma=E\varepsilon$，这就是单轴受力时的胡克定律。随着应变增大，曲线可能明显偏离切线，即使卸载后仍能恢复，也要用实际的应力—应变关系描述。

**杨氏模量**　设直杆原长为 $L$，原横截面积为 $S$，沿轴施加拉力 $F$。在远离加载端、应力与应变近似均匀的杆段，用 $\sigma=F/S$ 表示轴向正应力。若这段杆均匀伸长 $\Delta L$，则轴向正应变为 $\varepsilon=\Delta L/L$，其中 $L$ 取这段杆的原长。代入胡克定律，得

$$
\boxed{\frac FS=E\frac{\Delta L}{L}}.
$$

比例系数 $E$ 称为杨氏模量。应变没有量纲，所以 $E$ 的单位与应力相同，都是帕斯卡。$E$ 越大，达到相同轴向应变所需的正应力就越大。

将上式改写为

$$
\Delta L=\frac{FL}{ES},\qquad F=\frac{ES}{L}\Delta L.
$$

在拉力相同的情况下，同种材料的杆越长，总伸长量越大。截面积越大，单位面积承担的力越小，相应的应变和伸长量也越小。与弹簧的力和伸长量关系 $F=k\Delta L$ 比较，可得直杆沿轴的等效劲度系数

$$
\boxed{k=\frac{ES}{L}}.
$$

因此，同种材料的两根杆可以有相同的杨氏模量和不同的劲度系数。若杆受轴向压缩且保持平直，仍可使用同一关系，此时轴向正应力与正应变均取负值。

**泊松比**　前面用杨氏模量描述了直杆沿受力方向伸长多少。再看杆的横截面，通常会发现杆在伸长的同时也变细了。拉力只施加在杆的两端，侧面保持自由，横向收缩是材料对轴向拉伸的响应。

取杆轴为 $x$ 方向，在远离加载端、形变近似均匀的杆段，沿 $y$ 方向取一条原长为 $b$ 的线段。若拉伸后它的长度变为 $b+\Delta b$，则 $\varepsilon_y=\Delta b/b$ 就是该方向的横向正应变。收缩时 $\Delta b<0$，因此 $\varepsilon_y<0$。对于各向同性材料，两个横向方向在这种加载下地位相同，故 $\varepsilon_y=\varepsilon_z$。在线弹性范围内，定义泊松比为

$$
\boxed{\nu=-\frac{\varepsilon_y}{\varepsilon_x}
=-\frac{\varepsilon_z}{\varepsilon_x}.}
$$

![单轴拉伸时杆的伸长和横向收缩](./ef-05.svg)

泊松比是无量纲量。普通材料拉伸时轴向应变为正、横向应变为负，定义中的负号使 $\nu$ 为正。在相同的轴向应变下，$\nu$ 越大，横向收缩所占的比例越大。若 $\nu<0$，拉伸时横向也会伸长。对通常 $\nu>0$ 的材料，轴向压缩时 $\varepsilon_x<0$，由 $\varepsilon_y=\varepsilon_z=-\nu\varepsilon_x$ 可知，横向会膨胀。

杆变细的同时还在变长，判断总体积怎样变化，需要把三个方向的应变都算进去。用前面的小形变公式，将两个横向应变代入，得

$$
\varepsilon_V\simeq\varepsilon_x+\varepsilon_y+\varepsilon_z
=(1-2\nu)\varepsilon_x.
$$

当 $\nu$ 接近 $1/2$ 时，两个横向方向的收缩几乎抵消轴向伸长对体积的贡献，因此杆的形状可以发生明显变化，而体积的相对变化仍然很小。

**剪切模量**　前面的单轴拉伸由正应力引起，主要考察杆沿轴的伸长。现在考虑表面受到切向力时，材料的夹角怎样改变。

取一个高为 $h$、上下表面面积均为 $S$ 的均匀材料块。固定下表面，沿水平方向缓慢拉动上表面，使它平移 $\delta$。在均匀简单剪切的近似下，上表面受到大小为 $F$ 的切向力，下表面的支座施加等大反向的切向力，使材料块在水平方向保持平衡。上表面的切向力均匀分布，所以切应力为 $\tau=F/S$。

从侧面看，原来竖直的线段随上表面向右倾斜。倾角的正切为 $\delta/h$。当 $\delta\ll h$ 时，用弧度表示的倾角近似等于 $\delta/h$，也就是原来直角的减小量。因此，工程切应变为 $\gamma\simeq\delta/h$。

在线弹性范围内，切应力与工程切应变成正比。比例系数 $G$ 称为剪切模量，单位为帕斯卡。

$$
\boxed{\tau=G\gamma.}
$$

把受力和形变的表达式代入，得

$$
\frac FS\simeq G\frac{\delta}{h},\qquad
\boxed{F\simeq\frac{GS}{h}\delta.}
$$

在相同的剪切应变下，$G$ 越大，维持这一夹角变化所需的切应力就越大。对于同一种材料，块的高度或受力面积改变时，维持同样的表面位移 $\delta$ 所需的力也会改变。

**体积模量**　单轴拉伸时，纵向伸长和横向收缩共同决定体积变化。要单独考察材料抵抗体积变化的能力，可以对各个方向同时施加相同的压力。

设材料原先处于均匀压强 $p$ 下，体积为 $V$。将周围压强缓慢提高 $\Delta p$，每个表面受到的附加压力都沿法向指向内部。以小立方体为例，每对相对面上的附加压力等大反向，合力为零，但各对表面仍会向内收缩。对于均匀、各向同性的线弹性材料，三个方向的正应变相同，材料等比例缩小。此时每个方向的正应力增量都是 $-\Delta p$，因为正应力以受拉为正，而压强以受压为正。

若体积由 $V$ 变为 $V+\Delta V$，则体应变为 $\varepsilon_V=\Delta V/V$。压强增加时 $\Delta p>0$，体积减小时 $\varepsilon_V<0$。在小体积变化的线性范围内，定义体积模量 $K$，使

$$
\boxed{\Delta p=-K\varepsilon_V=-K\frac{\Delta V}{V}.}
$$

负号反映压强与体积的变化方向相反。$K$ 的单位也是帕斯卡。$K$ 越大，要压缩同样的体积比例，就需要施加越大的压强增量。

若压强与体积的关系随状态变化，可以用当前状态附近的微小变化定义体积模量。将上式改写为 $-V\,\Delta p/\Delta V$，沿指定的热力学过程取极限，得到

$$
\boxed{K=-V\frac{\mathrm dp}{\mathrm dV}.}
$$

也可以从压强变化出发，用单位压强增量引起的相对体积减小量来衡量材料有多容易被压缩。这一量称为压缩系数 $\kappa$。在同一状态、同一热力学过程中，

$$
\boxed{\kappa=-\frac1V\frac{\mathrm dV}{\mathrm dp}=\frac1K.}
$$

如果所考察的压强变化满足 $|\Delta p|/K\ll1$，体积的相对变化就很小。它小到可以在所需精度下忽略时，便可采用不可压缩近似。

**广义胡克定律**　前面讨论的单轴受力中，另外两个方向的正应力为零，但仍会因泊松效应产生横向应变。如果三个方向同时受力，那么某一方向的应变既来自本方向的直接拉伸或压缩，也来自另外两个方向的泊松效应。

以下讨论均匀、各向同性的材料，并假定材料始终处于小形变的线弹性范围。取三个相互垂直的主方向为坐标轴，记三个方向的正应力为 $\sigma_1,\sigma_2,\sigma_3$，相应的正应变为 $\varepsilon_1,\varepsilon_2,\varepsilon_3$。在这组坐标轴下，三个坐标面上的切应力均为零。

先求第一方向的应变。将实际受力分成三个单轴加载来考察。

- 只施加 $\sigma_1$ 时，第一方向是加载方向，由杨氏模量得到轴向应变 $\sigma_1/E$。
- 只施加 $\sigma_2$ 时，第二方向的轴向应变为 $\sigma_2/E$。第一方向是它的横向，由泊松比的定义得到应变 $-\nu\sigma_2/E$。
- 只施加 $\sigma_3$ 时，第三方向的轴向应变为 $\sigma_3/E$。第一方向同样是横向，产生应变 $-\nu\sigma_3/E$。

为什么这三项可以相加？在线弹性模型中，应力与应变之间是线性关系。把任意一组应力加倍，应变也加倍。把几组应力相加，产生的应变等于各组应力单独作用时的应变之和。这里，三个单轴应力状态相加恰好给出实际的三向应力状态，所以第一方向的应变就是上述三项之和。

$$
\varepsilon_1=\frac{\sigma_1}{E}
-\nu\frac{\sigma_2}{E}-\nu\frac{\sigma_3}{E}.
$$

对第二和第三方向作同样的分析，得到

$$
\boxed{\begin{aligned}
\varepsilon_1&=\frac{\sigma_1-\nu(\sigma_2+\sigma_3)}{E},\\
\varepsilon_2&=\frac{\sigma_2-\nu(\sigma_3+\sigma_1)}{E},\\
\varepsilon_3&=\frac{\sigma_3-\nu(\sigma_1+\sigma_2)}{E}.
\end{aligned}}
$$

这就是各向同性材料在主方向上的广义胡克定律。以第一式为例，对通常 $\nu>0$ 的材料，第二、第三方向受拉会使第一方向收缩，受压则会使第一方向伸长。令 $\sigma_2=\sigma_3=0$，三式便分别给出熟悉的单轴应变 $\sigma_1/E$ 和两个横向应变 $-\nu\sigma_1/E$。

每组单轴应力都只使这三个方向伸长或缩短，原来沿坐标轴的线元之间仍保持直角。叠加后，这组坐标轴上的切应变仍为零。因此，各向同性线弹性材料的主应力和主应变可以取同一组主方向。

**弹性模量之间的关系**　对于各向同性的线弹性材料，同一种形变可以在不同的坐标系下描述。用原坐标系看，纯剪切表现为直角改变，由剪切模量 $G$ 描述。沿主方向看，同一形变表现为一伸一缩，可用杨氏模量 $E$ 和泊松比 $\nu$ 计算。比较两个结果，就能得到这些弹性常数之间的关系。

沿用前面的[纯剪切](#应力张量与主应力-纯剪切)状态，设 $xy$ 平面内的切应力为 $\tau>0$。由剪切胡克定律，工程切应变为 $\gamma=\tau/G$。此时原坐标系中的正应变均为零，而应变张量中两个 $xy$ 非对角元均为 $\gamma/2$。受拉对角线的单位方向为 $\mathbf n=(1,1,0)^{\mathsf T}/\sqrt2$。代入沿任意方向的正应变公式，得该对角线的伸长率

$$
\begin{aligned}
\varepsilon_n
&=\mathbf n^{\mathsf T}\boldsymbol\varepsilon\mathbf n
=2\cdot\frac1{\sqrt2}\cdot\frac\gamma2\cdot\frac1{\sqrt2}\\
&=\frac\gamma2=\frac{\tau}{2G}.
\end{aligned}
$$

换到主方向，受拉对角线上的主应力为 $\tau$，其余两个主应力为 $-\tau$ 和 $0$。由广义胡克定律，同一条对角线的伸长率为

$$
\varepsilon_n=\frac{\tau-\nu(-\tau+0)}{E}
=\frac{(1+\nu)\tau}{E}.
$$

两种算法给出的是同一条线元的正应变。令两式相等并约去 $\tau$，得

$$
\boxed{E=2G(1+\nu).}
$$

再看均匀压缩。给材料各面施加相同的压强增量 $\Delta p$，三个方向的正应力增量均为 $-\Delta p$。以下应变均指这次加压引起的变化。由广义胡克定律，第一方向的正应变为

$$
\varepsilon_1=\frac{-\Delta p-\nu(-\Delta p-\Delta p)}{E}
=-\frac{(1-2\nu)\Delta p}{E}.
$$

三个方向的加载完全相同，因此 $\varepsilon_2=\varepsilon_3=\varepsilon_1$。在小形变近似下，体应变等于三个正应变之和，故

$$
\varepsilon_V=\varepsilon_1+\varepsilon_2+\varepsilon_3
=-\frac{3(1-2\nu)\Delta p}{E}.
$$

体积模量的定义给出同一个体应变 $\varepsilon_V=-\Delta p/K$。比较两式并约去压强增量，得

$$
\boxed{E=3K(1-2\nu).}
$$

因此，在各向同性、小形变线弹性的条件下，$E,\nu,G,K$ 这四个常数只需独立给出两个。例如，通过一次单轴拉伸，同时测得纵向和横向应变，就可以用正应力与轴向应变求出 $E$，用横向应变与轴向应变之比求出 $\nu$。随后由上面两式确定

$$
G=\frac{E}{2(1+\nu)},\qquad K=\frac{E}{3(1-2\nu)}.
$$

对于有限且为正的 $E,G,K$，第一式要求 $1+\nu>0$，第二式要求 $1-2\nu>0$，所以 $-1<\nu<1/2$。当 $E$ 固定、$\nu$ 接近 $1/2$ 时，$K$ 会变得很大。这与前面单轴拉伸的结果相符，此时横向收缩几乎抵消纵向伸长对体积的贡献。

**应力、应变与模量**　应力描述截面上的受力，应变描述长度、夹角或体积的相对变化，弹性模量给出产生相应应变所需的应力。使用哪一个模量，要看材料怎样受力。

| 加载方式 | 应力 | 相应的应变 | 线弹性关系 |
|---|---|---|---|
| 侧面自由的单轴拉伸或压缩 | 轴向正应力 $\sigma$ | 轴向正应变 $\varepsilon$ | $\sigma=E\varepsilon$ |
| 简单剪切 | 切应力 $\tau$ | 工程切应变 $\gamma$ | $\tau=G\gamma$ |
| 各向均匀加压 | 压强增量 $\Delta p$ | 体应变 $\varepsilon_V$ | $\Delta p=-K\varepsilon_V$ |

泊松比 $\nu$ 描述单轴受力时横向应变与轴向应变的关系。三个方向同时受力时，广义胡克定律把每个方向的直接伸缩与另外两个方向引起的横向应变合起来。

## 弹性势能

**弹性势能密度**　前面用胡克定律求出了产生一定应变所需的应力。现在考察从无应力状态缓慢加载到这一应变时，外力一共做了多少功。若动能变化和耗散都可忽略，外力做的功就转化为材料的弹性势能。

设均匀直杆的原长为 $L$，原截面积为 $S$。在加载过程中，轴向应变增加 $\mathrm d\varepsilon$ 时，杆再伸长 $L\,\mathrm d\varepsilon$。此时的轴向力为 $F=\sigma S$，因此外力做的功为 $\sigma SL\,\mathrm d\varepsilon$。除以杆的原体积 $SL$，得到单位原体积的储能增量

$$
\mathrm dw=\sigma\,\mathrm d\varepsilon.
$$

![线弹性加载曲线下的面积与储能](./ef-06.svg)

从零加载到最终应变 $\varepsilon$，每一步都要用当时的应力计算做功。在线弹性范围内，应力从零随应变均匀增大到最终值 $\sigma=E\varepsilon$。因此，拉伸时应力—应变曲线下方的面积是一个三角形，底为 $\varepsilon$，高为 $\sigma$。公式里的 $1/2$ 就来自这个三角形的面积。写成积分，有

$$
\boxed{w=\int_0^\varepsilon E s\,\mathrm ds
=\frac12 E\varepsilon^2=\frac12\sigma\varepsilon
=\frac{\sigma^2}{2E}.}
$$

压缩时，$\sigma$ 与应变增量 $\mathrm d\varepsilon$ 均为负，外力做功仍为正，所得储能公式相同。再用 $\Delta L=L\varepsilon$ 将储能密度换成整根杆的储能，得到

$$
wSL=\frac12\frac{ES}{L}(\Delta L)^2.
$$

其中 $ES/L$ 正是前面得到的等效劲度系数，所以这个结果与弹簧的弹性势能公式一致。

**剪切与均匀压缩的储能**　沿用简单剪切的材料块。上表面积为 $S$，块高为 $h$。工程切应变增加 $\mathrm d\gamma$ 时，上表面向前移动 $h\,\mathrm d\gamma$，切向力 $\tau S$ 做功为 $\tau Sh\,\mathrm d\gamma$。除以原体积 $Sh$，再用 $\tau=G\gamma$ 从零积分，得

$$
\boxed{w_{\text{剪}}=\int_0^\gamma Gs\,\mathrm ds
=\frac12G\gamma^2.}
$$

均匀压缩时，设初始体积为 $V_0$，加载中某一时刻的体积为 $V$，压强较初始状态增加 $\Delta p$。附加压力做功为 $-\Delta p\,\mathrm dV$。压缩时 $\mathrm dV<0$，所以这部分功为正。以初始平衡状态为基准，除以 $V_0$，并用 $\mathrm dV/V_0=\mathrm d\varepsilon_V$ 和 $\Delta p=-K\varepsilon_V$，得

$$
\boxed{w_{\text{压}}=-\int_0^{\varepsilon_V}\Delta p\,\mathrm d\varepsilon_V
=\frac12K\varepsilon_V^2.}
$$

剪切和均匀压缩中的 $1/2$ 也来自同一个积分过程。随着应变积累，切应力或压强增量从零线性增大。

**一般应力状态下的储能**　取主应力方向为坐标轴。在这组轴下，三个坐标面上的切应力为零，可以分别计算三个正应力所做的功。令载荷从零按同一比例增加。若当前载荷是最终载荷的 $a$ 倍，则在线弹性范围内，第一方向的应力与应变分别为 $a\sigma_1$ 和 $a\varepsilon_1$。当加载比例增加 $\mathrm da$ 时，这一方向对单位原体积所做的功为 $a\sigma_1\varepsilon_1\,\mathrm da$。由 $a=0$ 积到 $1$，得到 $\sigma_1\varepsilon_1/2$。另外两个方向同理，因此

$$
w=\frac12\sum_{i=1}^3\sigma_i\varepsilon_i.
$$

将三个主应变分成共同的伸缩和各自的偏离量。记平均正应变为 $\bar\varepsilon=\varepsilon_V/3$，并令 $d_i=\varepsilon_i-\bar\varepsilon$。三个方向共同伸缩会改变体积，而三个偏离量之和为零，合起来只在一阶近似下改变形状。

记平均正应力为 $\bar\sigma=(\sigma_1+\sigma_2+\sigma_3)/3$。将[广义胡克定律](#弹性定律与弹性模量-广义胡克定律)的三个主应变公式相加再除以 $3$，并用 $E=3K(1-2\nu)$，得

$$
\bar\varepsilon=\frac{1-2\nu}{E}\bar\sigma
=\frac{\bar\sigma}{3K},\qquad
\bar\sigma=K\varepsilon_V.
$$

用第 $i$ 个方向的主应变公式减去平均式，再用 $E=2G(1+\nu)$，得到

$$
d_i=\frac{1+\nu}{E}(\sigma_i-\bar\sigma)
=\frac{\sigma_i-\bar\sigma}{2G}.
$$

因此 $\sigma_i=K\varepsilon_V+2Gd_i$。把这个关系和 $\varepsilon_i=\varepsilon_V/3+d_i$ 一起代入储能公式，

$$
\begin{aligned}
w
&=\frac12\sum_{i=1}^3(K\varepsilon_V+2Gd_i)
\left(\frac{\varepsilon_V}{3}+d_i\right)\\
&=\frac12K\varepsilon_V^2
+\left(\frac{K\varepsilon_V}{2}
+\frac{G\varepsilon_V}{3}\right)\sum_{i=1}^3 d_i\\
&\quad+G\sum_{i=1}^3d_i^2.
\end{aligned}
$$

由于 $\sum_i d_i=0$，中间项消失，最后得到

$$
\boxed{w=\frac12K\varepsilon_V^2+G\sum_{i=1}^3d_i^2.}
$$

第一项是改变体积所储存的能量，由体积模量 $K$ 决定。第二项是改变形状所储存的能量，由剪切模量 $G$ 决定。

## 流体静力学

**静止流体的压强**　设普通流体在惯性参考系中保持静止。过流体内部一点取一个小截面，周围流体通过这个面传递表面力。静止流体的各层之间没有相对运动，流速也没有空间变化，因而没有黏性切应力。若持续对普通流体施加切应力，流体就会持续发生剪切形变，无法保持静止。因此，静止流体在任意截面上的应力矢量都沿法线方向。

取外法向分别为 $\mathbf e_x,\mathbf e_y,\mathbf e_z$ 的三个坐标面。三个面上只有法向应力，以受压为正分别记为 $p_x,p_y,p_z$。按前面应力张量以拉伸为正的约定，有

$$
\boldsymbol\sigma=\operatorname{diag}(-p_x,-p_y,-p_z).
$$

三个坐标面上的切应力为零，只能说明非对角元都为零。再取外法向为 $\mathbf n=(1,1,1)^{\mathsf T}/\sqrt3$ 的斜面。由 $\mathbf t(\mathbf n)=\boldsymbol\sigma\mathbf n$，该斜面上的应力矢量为 $-(p_x,p_y,p_z)^{\mathsf T}/\sqrt3$。斜面也没有切应力，所以这个矢量必须沿法线，三个分量相等。于是 $p_x=p_y=p_z=p$，共同的值称为该点的压强。

$$
\boxed{\boldsymbol\sigma=-pI,\qquad \mathbf t(\mathbf n)=-p\mathbf n.}
$$

同一点的压强与截面方向无关。流体中不同位置的压强可以不同，压力合力就来自这种空间变化。

**压强梯度与静力平衡**　取静止流体内部任意一小块，记它占据的区域为 $V$，闭合边界为 $S=\partial V$。这块流体保持静止，由牛顿第二定律，它受到的面力与体力之和为零。

在边界上取面积为 $\mathrm dS$ 的面元，记外法向单位矢量为 $\mathbf n$。周围流体对它施加的力为 $-p\mathbf n\,\mathrm dS$，负号表示压力指向所取流体块的内部。对整个闭合表面求和，得到面力。设单位质量所受的体力为 $\mathbf b$，则体积元 $\mathrm dV$ 所受的体力为 $\rho\mathbf b\,\mathrm dV$。把两种力相加，得到积分形式的平衡方程

$$
\boxed{
-\oiint_S p\mathbf n\,\mathrm dS
+\iiint_V \rho\mathbf b\,\mathrm dV=\mathbf 0.
}
$$

用高斯公式把面力写成体积分。以 $x$ 分量为例，矢量场 $p\mathbf e_x$ 在边界上的法向分量为 $p n_x$，在内部的散度为 $\partial p/\partial x$。因此

$$
\oiint_S p n_x\,\mathrm dS
=\iiint_V \frac{\partial p}{\partial x}\,\mathrm dV.
$$

对 $y,z$ 分量作同样的计算。将压强沿三轴的变化率组成压强梯度 $\nabla p=(\partial_xp,\partial_yp,\partial_zp)^{\mathsf T}$，得到

$$
\oiint_S p\mathbf n\,\mathrm dS=\iiint_V\nabla p\,\mathrm dV.
$$

代回平衡方程，得

$$
\iiint_V(\rho\mathbf b-\nabla p)\,\mathrm dV=\mathbf 0.
$$

这个等式对流体内部任意小块都成立。若在某一点，括号中某个连续分量大于零，那么在该点附近足够小的区域内，它也大于零，积分就无法为零。分量小于零时同理。因此，在各量连续的流体内部得到微分形式的平衡方程

$$
\boxed{\nabla p=\rho\mathbf b.}
$$

其中 $-\nabla p$ 是单位体积所受的压力合力，$\rho\mathbf b$ 是单位体积所受的体力。沿微小位移 $\mathrm d\mathbf r$，压强变化为 $\mathrm dp=\nabla p\cdot\mathrm d\mathbf r$。梯度非零时，它指向压强增加最快的方向，压力合力则指向压强降低最快的方向。

**重力场中的压强分布**　只考虑重力，取 $z$ 轴竖直向上，则 $\mathbf b=\mathbf g=-g\mathbf e_z$。将它代入平衡方程，得

$$
\partial_x p=0,\qquad \partial_y p=0,\qquad
\boxed{\frac{\mathrm dp}{\mathrm dz}=-\rho g.}
$$

前两式表明沿液体内部的任一水平路径，压强保持不变。第三式表明高度越高，压强越低。设液面高度为 $z_0$，液面压强为 $p_0=p(z_0)$。沿竖直方向从液面下的高度 $z$ 积分到液面，得

$$
p(z)=p_0+\int_z^{z_0}\rho(\zeta)g\,\mathrm d\zeta.
$$

若 $\rho$ 和 $g$ 可视为常数，记深度 $h=z_0-z$，则 $\boxed{p=p_0+\rho gh}$。液面敞开时，$p_0$ 通常为大气压。

![压力合力的方向与重力场中的液柱压强](./ef-08.svg)

图左用水平方向的压强差示意压力合力指向低压一侧。图右表示只受重力的静止液柱，压强随深度增大。

在密闭、连通的不可压缩静止液体中，若边界压强增加 $\Delta p$，密度与各点间的高度差保持不变，原来的压强差也保持不变。因此各处压强都增加 $\Delta p$，这就是帕斯卡原理。

**浮力与浮心**　物体浸入液体后，各处压力都垂直于物体表面。要计算这些压力的合力，可设想把物体完全浸没的体积换成同形状的一团液体，周围的静压分布保持不变。在同一位置、同一方向的面元上，压力相同，因此这团液体所受的压力合力就是原物体受到的浮力。这团液体静止，压力合力恰好平衡它自身的重力，于是

$$
\boxed{\mathbf F_{\mathrm B}
=-\iiint_{V_{\text{排}}}\rho\mathbf g\,\mathrm dV.}
$$

在竖直重力场中，浮力向上，大小等于排开液体的重量，这就是阿基米德原理。若 $\rho$ 和 $g$ 均匀，则 $F_{\mathrm B}=\rho gV_{\text{排}}$。

若物体只部分浸没，可忽略空气密度，先从整个物体表面的压强中扣除均匀的大气压。均匀压强在闭合表面上的合力为零，扣除后液面处的相对压强也为零。于是仍可用替换液体的方法，只取液面以下被排开的体积。

在均匀重力场中，排开液体的重力作用线经过它的质心。替换的液体还满足力矩平衡，所以浮力的作用线也经过这一点。**排开液体的质心称为浮心**。若液体密度均匀，浮心是排开体积的几何中心。物体部分浸没时，取的是浸没部分的体积。

## 流体运动与质量守恒

<span id="流体静力学-流体模型"></span>

**流体模型**　若跟随一小团流体观察，它的密度保持不变，就称这种流动不可压缩。各处密度仍可以不同。若微元的密度变化不可忽略，就须按可压缩流动处理。另一个独立的问题是相邻流层之间的内摩擦能否忽略。下文把忽略黏性的流体称为理想流体，需要时另加不可压缩的条件。

**两种运动描述**　流体运动可以通过连续记录同一个流体质点的位置来描述，也可以通过记录各个空间位置的流速来描述。前者是拉格朗日法，后者是欧拉法。

**拉格朗日法（随体法）**　选定初始时刻 $t_0$，把每个流体质点在该时刻的直角坐标 $(a,b,c)$ 作为它的标签，简记为 $\mathbf a=(a,b,c)^{\mathsf T}$。质点移动以后，标签仍是 $(a,b,c)$，实际坐标则随时间变化。记这个质点在时刻 $t$ 的位置为

$$
\mathbf r(t;\mathbf a)=
\begin{pmatrix}
x(t;a,b,c)\\
y(t;a,b,c)\\
z(t;a,b,c)
\end{pmatrix},
\qquad
\mathbf r(t_0;\mathbf a)=\mathbf a.
$$

固定 $\mathbf a$，就选定了同一个质点。让 $t$ 变化，$\mathbf r(t;\mathbf a)$ 描出的曲线称为这个质点的迹线。反过来，固定 $t$，让 $\mathbf a$ 取不同值，就得到同一时刻不同质点的位置分布。

求一个质点的速度时，要比较它先后两次的位置，所以保持标签不变，对位置求时间导数。再对速度求一次时间导数，得到加速度。

$$
\mathbf v_{\mathrm L}(t;\mathbf a)=\frac{\partial\mathbf r(t;\mathbf a)}{\partial t},
\qquad
\mathbf A_{\mathrm L}(t;\mathbf a)=\frac{\partial^2\mathbf r(t;\mathbf a)}{\partial t^2}.
$$

下标 $\mathrm L$ 表示这里以质点标签作为自变量。例如速度的 $x$ 分量是固定 $(a,b,c)$ 时的 $\partial_t x(t;a,b,c)$。

**欧拉法（当地法）**　现在把观察位置固定在空间中的某处，记该位置为 $\mathbf x=(x,y,z)^{\mathsf T}$。在时刻 $t$，记录此刻位于 $\mathbf x$ 的流体质点的速度，记为

$$
\mathbf v(t,\mathbf x)=
\begin{pmatrix}
v_x(t,x,y,z)\\
v_y(t,x,y,z)\\
v_z(t,x,y,z)
\end{pmatrix}.
$$

同样可以记录密度 $\rho(t,\mathbf x)$ 和压强 $p(t,\mathbf x)$。这些量按时间和空间位置给出，分别称为速度场、密度场和压强场。固定 $t$ 改变 $\mathbf x$，看到的是同一时刻各处的分布。固定 $\mathbf x$ 改变 $t$，看到的是同一地点的读数随时间变化，不同时刻经过该处的可以是不同质点。

速度场在同一时刻处处相同，称为在空间中均匀，否则称为非均匀。若每个固定地点的流动状态都不随时间变化，称为定常流动，否则称为非定常流动。定常流动中，各地的速度仍可以不同。

固定 $\mathbf x$ 对速度求偏导，得到局部变化率 $\partial_t\mathbf v$。求一个质点的加速度时，则要把这个质点的位置随时间发生的变化也算进去。

**随体导数**　选定标签为 $\mathbf a$ 的质点。时刻 $t$，它位于 $\mathbf r(t;\mathbf a)$，所以它的速度等于速度场在该时刻、该位置的值 $\mathbf v(t,\mathbf r(t;\mathbf a))$。沿这条迹线求时间导数时，时间直接变化，位置坐标也随时间变化。利用链式法则，

$$
\begin{aligned}
\frac{\mathrm D\mathbf v}{\mathrm Dt}
&=\partial_t\mathbf v
+\partial_x\mathbf v\,\frac{\mathrm dx}{\mathrm dt}\\
&\quad+\partial_y\mathbf v\,\frac{\mathrm dy}{\mathrm dt}
+\partial_z\mathbf v\,\frac{\mathrm dz}{\mathrm dt}.
\end{aligned}
$$

右侧各项均在质点当前的位置取值。由于 $\mathrm dx/\mathrm dt=v_x$、$\mathrm dy/\mathrm dt=v_y$、$\mathrm dz/\mathrm dt=v_z$，得到质点的加速度

$$
\boxed{\frac{\mathrm D\mathbf v}{\mathrm Dt}
=\partial_t\mathbf v+(\mathbf v\cdot\nabla)\mathbf v.}
$$

其中 $\mathbf v\cdot\nabla=v_x\partial_x+v_y\partial_y+v_z\partial_z$。第一项是局部加速度，来自固定位置的速度随时间改变。第二项是对流加速度，来自质点移动到了速度不同的位置。算 $x$ 分量时，就把右侧的微分算子作用于 $v_x$，得到 $\partial_t v_x+v_x\partial_xv_x+v_y\partial_yv_x+v_z\partial_zv_x$。其他分量同理。因此即使流动定常、局部加速度为零，质点进入流速不同的区域或沿弯曲路线前进时，仍可能有加速度。

同样地，若 $f(t,\mathbf x)$ 表示温度、密度等标量，沿同一质点的迹线应用链式法则，得到 $\mathrm Df/\mathrm Dt=\partial_t f+(\mathbf v\cdot\nabla)f$。对矢量或张量，在固定直角坐标系中逐个分量应用这一关系。

**两种描述的相互转换**　已知拉格朗日描述时，若要求时刻 $t$ 在位置 $\mathbf x$ 的流速，先解 $\mathbf r(t;\mathbf a)=\mathbf x$，找出哪个质点在那一刻到达该处。若给定时刻的标签与当前位置一一对应，便可写出反解 $\mathbf a=\mathbf a(t,\mathbf x)$。先固定标签对位置求导，再把反解得到的标签代入速度，便得到欧拉速度场

$$
\mathbf v(t,\mathbf x)=\mathbf v_{\mathrm L}\bigl(t;\mathbf a(t,\mathbf x)\bigr).
$$

反过来，已知欧拉速度场，要找初始标签为 $\mathbf a$ 的质点的运动规律，就令该质点在每一时刻的速度等于它所在位置的流速。于是得到初值问题

$$
\frac{\mathrm d\mathbf r}{\mathrm dt}=\mathbf v(t,\mathbf r),
\qquad
\mathbf r(t_0)=\mathbf a.
$$

这是一组确定三个位置坐标的常微分方程。给定初始位置，在解存在且唯一的范围内，解出的是这一个质点的迹线。改变初始位置，同样求解，就得到不同质点的运动规律。

**流线、迹线与流管**　取定一个时刻 $t_*$，把这个时刻的速度场看成一张快照。若一条有向曲线在每一点的切向都与该点的速度方向一致，就称它为这个时刻的一条流线。沿曲线的微小位移与速度平行，所以在各速度分量均非零处，

$$
\frac{\mathrm dx}{v_x(t_*,\mathbf x)}
=\frac{\mathrm dy}{v_y(t_*,\mathbf x)}
=\frac{\mathrm dz}{v_z(t_*,\mathbf x)}.
$$

某个速度分量为零时，相应的切向位移分量为零，直接使用切向与速度平行的条件。在光滑且速度非零的区域，给定时刻通过一点的流线局部唯一。

迹线连接同一质点在不同时刻的位置。流线连接同一时刻速度方向相衔接的一系列位置。非定常流动中，质点运动到下一处时，速度场可能已发生变化，所以迹线一般与某一时刻的流线不同。定常流动中，速度场的方向分布保持不变，质点始终沿通过它的那条流线运动，因此迹线与流线重合。

在某一时刻取一条横切流动的闭合曲线，通过曲线上各点的流线围成流管的侧面。速度处处与侧面相切，因此这个时刻速度在侧面法线方向的分量为零。定常流动中，流管侧面固定，流体可以经端面进出，在持续运动中也不会穿过侧面。

![定常收缩流管内的流线与质点等时间隔的位置](./ef-09.svg)

**流量**　定常流动中，流体沿流管运动，可以穿过两端的截面。要比较不同截面上的流动，先要知道单位时间内有多少体积、多少质量的流体穿过截面。

在空间中取一个固定截面 $S$，规定单位法向 $\mathbf n$ 为通过截面的正方向。在截面上取面积为 $\mathrm dS$ 的小面元。流速 $\mathbf v$ 可能斜着穿过面元，只有它沿法向的分量 $v_n=\mathbf v\cdot\mathbf n$ 对穿过截面的流量有贡献。在很短的时间 $\mathrm dt$ 内，沿法向通过的有符号距离为 $v_n\,\mathrm dt$，乘以面积得到通过面元的有符号体积 $v_n\,\mathrm dt\,\mathrm dS$。再乘以面元处的密度 $\rho$，便得到通过的有符号质量。

把各面元的贡献相加，再除以时间，得到体积流量 $Q$ 和质量流量 $\dot m$

$$
\boxed{
Q=\iint_S \mathbf v\cdot\mathbf n\,\mathrm dS,\qquad
\dot m=\iint_S \rho\,\mathbf v\cdot\mathbf n\,\mathrm dS.
}
$$

两者的单位分别为 $\mathrm{m^3/s}$ 和 $\mathrm{kg/s}$。某处的法向速度为负，表示该处有流体沿指定正方向的反向通过。积分得到的是净流量。

取定常流管中两个固定截面 $S_1,S_2$，都规定沿下游的方向为正。流体无法穿过固定的流管侧面，而两截面之间的流体质量又不随时间变化，因此单位时间内从 $S_1$ 流入的质量等于从 $S_2$ 流出的质量，即 $\dot m_1=\dot m_2$。若整个流管中的密度都是同一个常数，则 $Q_1=Q_2$。定义截面平均法向速度为 $\bar v_n=Q/S$，其中分母 $S$ 表示截面积，于是

$$
\boxed{S_1\bar v_{n,1}=S_2\bar v_{n,2}.}
$$

这里用的是截面平均速度。即使截面内各处速度不同，只要密度恒定，较窄截面上的平均法向速度也较大。

**连续性方程**　前面利用定常流管的侧面无流量，比较了两个端面。现在在流体中取任意一个固定在空间中的区域 $V$，闭合边界为 $S=\partial V$。流体可以从边界的任何部分进出，区域内的总质量也可以随时间变化。

时刻 $t$，区域内的总质量为

$$
M(t)=\iiint_V\rho(t,\mathbf x)\,\mathrm dV.
$$

在整个闭合边界上，统一取外法向为正。因此 $\rho\,\mathbf v\cdot\mathbf n$ 为正表示质量流出，为负表示质量流入。对整个边界积分，得到单位时间内的净流出质量。根据质量守恒，区域内质量的增加率等于净流出率的负值，故

$$
\boxed{
\frac{\mathrm d}{\mathrm dt}\iiint_V\rho\,\mathrm dV
+\oiint_S\rho\mathbf v\cdot\mathbf n\,\mathrm dS=0.
}
$$

这就是连续性方程的积分形式。第一项描述区域内部的质量积累，第二项描述穿过边界的净流出。如果净流出为正，区域内的质量就会减少。

![固定体积元的质量流入与流出](./ef-10.svg)

由于 $V$ 固定，第一项可以把时间导数移到积分号内。这里对 $\rho$ 求时间偏导，是在每个固定位置比较密度随时间怎样变化。第二项是矢量场 $\rho\mathbf v$ 穿过闭合曲面的通量，用高斯公式可改写为

$$
\oiint_S\rho\mathbf v\cdot\mathbf n\,\mathrm dS
=\iiint_V\nabla\cdot(\rho\mathbf v)\,\mathrm dV.
$$

其中 $\nabla\cdot(\rho\mathbf v)$ 是质量通量 $\rho\mathbf v$ 的散度。在直角坐标中，它等于 $\partial_x(\rho v_x)+\partial_y(\rho v_y)+\partial_z(\rho v_z)$，表示单位体积的净质量流出率。于是积分方程变为

$$
\iiint_V\left[\frac{\partial\rho}{\partial t}
+\nabla\cdot(\rho\mathbf v)\right]\mathrm dV=0.
$$

这个等式对任意固定小区域都成立。在密度和速度场足够光滑的地方，若括号里的量在某点为正，就能在该点周围取一个足够小的区域，使它处处为正，积分便无法为零。为负时同理。因此括号里的量必须逐点为零，得到连续性方程的微分形式

$$
\boxed{\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\mathbf v)=0.}
$$

**随体形式与不可压缩条件**　上式使用的是欧拉描述。若要知道同一小团流体在运动中怎样改变密度，就把散度按乘积法则展开

$$
\nabla\cdot(\rho\mathbf v)
=\mathbf v\cdot\nabla\rho+\rho\,\nabla\cdot\mathbf v.
$$

其中 $\partial_t\rho+\mathbf v\cdot\nabla\rho$ 正是前面定义的密度的随体导数。于是连续性方程也可写成

$$
\boxed{\frac{\mathrm D\rho}{\mathrm Dt}
+\rho\,\nabla\cdot\mathbf v=0.}
$$

现在跟随一小团流体，记它的体积为 $\mathcal V(t)$。这团流体始终由同一批质点组成，质量恒定。在微元近似下，它的质量为 $\rho\mathcal V$，因此

$$
0=\frac{\mathrm D(\rho\mathcal V)}{\mathrm Dt}
=\mathcal V\frac{\mathrm D\rho}{\mathrm Dt}
+\rho\frac{\mathrm D\mathcal V}{\mathrm Dt}.
$$

除以 $\rho\mathcal V$，再与连续性方程的随体形式比较，得到

$$
\boxed{\nabla\cdot\mathbf v
=\frac{1}{\mathcal V}\frac{\mathrm D\mathcal V}{\mathrm Dt}.}
$$

可见，速度散度就是流体微元体积的相对变化率。散度为正，微元膨胀，密度减小。散度为负，微元收缩，密度增大。不可压缩流动要求每个流体微元在运动中保持体积不变。由质量守恒和上式可知

$$
\boxed{\frac{\mathrm D\rho}{\mathrm Dt}=0,\qquad
\nabla\cdot\mathbf v=0.}
$$

这里的密度恒定是指跟随同一质点时密度保持不变。不同质点可以有不同的密度。若它们先后经过同一个固定位置，该处测得的密度仍可以随时间变化。

## 理想流体动力学

**欧拉方程**　连续性方程描述流体运动如何满足质量守恒。要进一步求流体质点的加速度，还要用牛顿第二定律，把加速度与质点所受的力联系起来。

跟随一小团流体，记它当前的体积为 $\mathrm dV$，当地密度为 $\rho$。它的质量是 $\rho\,\mathrm dV$，加速度是前面得到的随体导数 $\mathrm D\mathbf v/\mathrm Dt$。

在忽略黏性的理想流体模型中，微元表面的作用力来自压强，外法向为 $\mathbf n$ 的面元受到的应力为 $-p\mathbf n$。前面用高斯公式求压力合力时，只用到了各处的压强分布。微元运动时，只要面力仍由压强给出，同样可以把压力的面积分化为体积分。因此，单位体积所受的压力合力仍为 $-\nabla p$。若单位质量所受的体力为 $\mathbf b$，则单位体积所受的体力为 $\rho\mathbf b$。

把两种力相加，等于微元质量乘以加速度。约去微元体积，得到欧拉方程

$$
\boxed{\rho\frac{\mathrm D\mathbf v}{\mathrm Dt}=-\nabla p+\rho\mathbf b.}
$$

用速度场表示随体导数，可写成

$$
\boxed{\rho\left[\partial_t\mathbf v+(\mathbf v\cdot\nabla)\mathbf v\right]=-\nabla p+\rho\mathbf b.}
$$

左边的第一项来自固定位置上的流速随时间变化，第二项来自质点移到速度不同的位置。只考虑重力时，取 $\mathbf b=\mathbf g$。若流体保持静止，两项加速度都为零，方程就回到静力平衡条件 $\nabla p=\rho\mathbf g$。若流动定常，只能直接消去局部加速度 $\partial_t\mathbf v$，对流加速度仍要根据速度场计算。

欧拉方程给出动量变化的规律，连续性方程给出质量守恒的约束。若密度为已知常数，求流动时要将欧拉方程与 $\nabla\cdot\mathbf v=0$ 一起使用。若密度也未知，还需给出压强、密度与热力学状态之间的关系。

**伯努利方程**　现在考虑只受重力这一体力的定常理想流动。取一条流线，沿流动方向量弧长 $s$。记速率为 $v=|\mathbf v|$，流线的切向单位矢量为 $\mathbf e_s$，于是 $\mathbf v=v\mathbf e_s$。定常时，质点沿固定的流线前进，且 $\mathrm ds/\mathrm dt=v$。沿质点运动求导，得到

$$
\frac{\mathrm D\mathbf v}{\mathrm Dt}
=v\frac{\mathrm dv}{\mathrm ds}\mathbf e_s
+v^2\frac{\mathrm d\mathbf e_s}{\mathrm ds}.
$$

第一项来自速率改变，第二项来自速度方向改变。由于 $\mathbf e_s\cdot\mathbf e_s=1$，对 $s$ 求导得 $\mathbf e_s\cdot(\mathrm d\mathbf e_s/\mathrm ds)=0$。所以第二项垂直于流线，沿流线投影时只留下切向加速度 $v\,\mathrm dv/\mathrm ds$。

![流线微元的弧长、高度差及压力和重力的切向投影](./ef-11.svg)

取 $z$ 轴竖直向上。沿流线前进一小段 $\mathrm ds$，位置改变 $\mathrm d\mathbf r=\mathbf e_s\,\mathrm ds$，压强改变 $\mathrm dp=\nabla p\cdot\mathbf e_s\,\mathrm ds$，高度改变 $\mathrm dz=\mathbf e_z\cdot\mathbf e_s\,\mathrm ds$。因此，单位体积所受的压力合力和重力在流线方向上的分量分别为 $-\mathrm dp/\mathrm ds$ 和 $-\rho g\,\mathrm dz/\mathrm ds$。把欧拉方程投影到这个方向，得

$$
\rho v\frac{\mathrm dv}{\mathrm ds}
=-\frac{\mathrm dp}{\mathrm ds}-\rho g\frac{\mathrm dz}{\mathrm ds}.
$$

将各项移到同一边，再乘以 $\mathrm ds$，就得到沿流线的微分关系

$$
\mathrm dp+\rho v\,\mathrm dv+\rho g\,\mathrm dz=0.
$$

若所考察的流线段上密度 $\rho$ 和重力加速度大小 $g$ 都是常数，则 $\rho v\,\mathrm dv=\mathrm d(\rho v^2/2)$，$\rho g\,\mathrm dz=\mathrm d(\rho gz)$。沿同一条流线从点 $1$ 积分到点 $2$，得

$$
(p_2-p_1)+\frac{\rho}{2}(v_2^2-v_1^2)+\rho g(z_2-z_1)=0.
$$

整理可得伯努利方程

$$
\boxed{p+\frac12\rho v^2+\rho gz=C.}
$$

**压强功与机械能**　从定常、密度恒定的细流管来看，若入口流入体积 $\Delta V$ 的流体，同一时间出口也流出等体积的流体。入口压力沿流动方向做功 $p_1\Delta V$，出口压力逆着流动方向做功 $-p_2\Delta V$。这两项的和等于流体动能和重力势能的净增加量。除以 $\Delta V$，便与上面的两点关系相符。因此，$p$ 项表示单位体积流体进出时的压力做功贡献，$\rho v^2/2$ 和 $\rho gz$ 分别是单位体积的动能和重力势能。

在同一条水平流线上，若以上条件成立，速率增大就伴随静压降低。$\rho v^2/2$ 称为动压。若流体沿该流线在同一高度无损地减速到零，停滞点的静压就等于减速前的静压与动压之和。

**适用条件**　使用这里的伯努利方程时，流动应为定常，所比较的流段内黏性影响可以忽略，密度沿该段保持恒定，且体力只考虑均匀重力。若流段经过泵、涡轮等与流体交换机械能的装置，或有明显的黏性耗散，就要把相应的能量输入、输出或损失计入。推导中的积分沿同一条流线进行，因此不同流线的常数 $C$ 一般可以不同。

**托里拆利定律**　设大容器侧壁有一个小孔，液面比出口高 $h$。液面下降足够慢时，可以把短时间内的出流近似看作定常流动。沿液面通向出口自由射流的流线应用伯努利方程。液面和自由射流都与大气接触，两处压强相同。容器液面面积远大于射流截面积，由流量守恒可知液面速度远小于出口速度。于是伯努利方程化为

$$
\rho gh\simeq\frac12\rho v^2,\qquad \boxed{v\simeq\sqrt{2gh}.}
$$

出口速率由液面到出口的高度差决定，与物体从同样高度由静止自由下落所获得的速率相同。

## 黏性流体与纳维－斯托克斯方程

**牛顿黏性定律**　前面的欧拉方程只计入压强产生的面力。实际流体中，相邻流层若以不同速度运动，还会通过接触面传递切向力。以两层都向右流动为例，快层向前拉慢层，慢层向后拖快层。这种层间作用称为黏性。

![平行流层的速度分布与相互作用](./ef-12.svg)

设流体只沿 $x$ 方向流动，速度 $v_x$ 随高度 $y$ 变化。取相距 $\mathrm dy$ 的两层，它们的水平速度差约为 $(\partial_yv_x)\,\mathrm dy$。经过短时间 $\mathrm dt$，两层的相对水平位移约为 $(\partial_yv_x)\,\mathrm dy\,\mathrm dt$。按前面简单剪切的定义，用相对位移除以层间距，就得到这段时间内的工程切应变增量。再除以 $\mathrm dt$，得工程切应变率

$$
\dot\gamma_{xy}=\partial_yv_x.
$$

若切应力与切应变率成正比，就称流体在这一条件下服从牛顿黏性定律。沿用应力张量的下标约定，$\tau_{xy}$ 表示外法向为 $+y$ 的面上沿 $x$ 方向的黏性切应力，故

$$
\boxed{\tau_{xy}=\eta\dot\gamma_{xy}=\eta\,\partial_yv_x.}
$$

比例系数 $\eta$ 称为动力黏度，单位为 $\mathrm{Pa\cdot s}$。动力黏度与密度的比值 $\nu_{\mathrm f}=\eta/\rho$ 称为运动黏度，单位为 $\mathrm{m^2/s}$。

弹性固体的剪切关系是 $\tau=G\gamma$，牛顿流体的剪切关系是 $\tau=\eta\dot\gamma$。若维持一个固定的剪切形变，弹性固体仍可承受切应力。流体各层停止相对滑动后，黏性切应力随切应变率一起降为零。

**黏性力**　仍取平行流层中的一个微元。下表面位于 $y$，上表面位于 $y+\Delta y$，两面面积均为 $S$，微元体积为 $S\Delta y$。

![平行流层上下表面的黏性切向力，标出两面的高度、面积和微元厚度](./viscous-layer-forces.svg)

上表面外法向为 $+y$，所以 $x$ 向切力为 $S\tau_{xy}(y+\Delta y)$。下表面外法向为 $-y$，同一应力分量对该面的作用取反，故 $x$ 向切力为 $-S\tau_{xy}(y)$。图中按两处 $\tau_{xy}$ 均为正画箭头。将两面受力相加，除以微元体积，再取极限，得到单位体积所受的黏性力

$$
f_{\eta,x}=\lim_{\Delta y\to0}
\frac{\tau_{xy}(y+\Delta y)-\tau_{xy}(y)}{\Delta y}
=\partial_y\tau_{xy}.
$$

代入 $\tau_{xy}=\eta\partial_yv_x$，若 $\eta$ 为常数，得到 $\boxed{f_{\eta,x}=\eta\,\partial_y^2v_x}$。第一次求导用速度差求切应力，第二次求导用微元两侧的切应力差求合力。若 $v_x$ 随 $y$ 线性变化，微元上下两面的切应力大小相等，切向力恰好抵消。

一般流动中，微元可以一边剪切、一边沿不同方向伸缩。选定某一时刻，在流体上画两条沿 $x,y$ 方向的短线。在接下来的短时间 $\mathrm dt$ 内，质点沿 $i$ 方向的位移近似为 $v_i\,\mathrm dt$。用前面的切应变公式计算两条线夹角的改变量，再除以 $\mathrm dt$，便得到 $\partial_y v_x+\partial_x v_y$。这两项分别对应两条线朝对方转动的速率。

和[小应变张量](#形变与应变-应变张量)的写法一致，把正应变率放在对角线上，把工程切应变率的一半放在两个对称位置上，得到应变率张量

$$
D_{ij}=\frac12\bigl(\partial_j v_i+\partial_i v_j\bigr),
\qquad i,j\in\{x,y,z\}.
$$

例如 $D_{xx}=\partial_xv_x$ 是沿 $x$ 的相对伸长率，$2D_{xy}=\partial_yv_x+\partial_xv_y$ 是 $xy$ 平面内的工程切应变率。若微元只做刚体转动，两条线一起转，夹角保持不变，对应的两项恰好相消。

应变率张量描述形变的快慢。要从形变率求应力，还要用材料定律。对于各向同性的不可压缩牛顿流体，黏性应力张量 $\boldsymbol\tau$ 的各分量满足

$$
\boxed{\tau_{ij}=2\eta D_{ij}
=\eta(\partial_jv_i+\partial_iv_j).}
$$

在前面的平行流动中，$\partial_x v_y=0$，所以这条定律给出的 $\tau_{xy}$ 正好是 $\eta\,\partial_yv_x$。加上压强贡献，总应力张量为 $\boldsymbol\sigma=-pI+\boldsymbol\tau$。

**三维黏性力与拉普拉斯项**　选取法向沿第 $j$ 轴的一对面，分别位于 $x_j$ 和 $x_j+\Delta x_j$，面积均为 $A_j$。其中 $x_j$ 表示沿第 $j$ 轴的坐标。

![三维微元一对相对面的外法向与沿第 i 轴的黏性力分量](./viscous-element-forces.svg)

正面外法向为 $+\mathbf e_j$，它沿第 $i$ 轴的黏性力分量为 $A_j\tau_{ij}(x_j+\Delta x_j)$。负面外法向为 $-\mathbf e_j$，对应分量为 $-A_j\tau_{ij}(x_j)$。图中选取 $i\ne j$，并以两处 $\tau_{ij}$ 为正画出切向力。当 $i=j$ 时，同样计算这一对面上的法向黏性力分量。

两面受力相加，除以微元体积 $A_j\Delta x_j$，再令 $\Delta x_j\to0$，得到这一对面贡献的单位体积黏性力 $\partial_j\tau_{ij}$。将三个坐标方向的相对面贡献相加，得 $f_{\eta,i}=\sum_j\partial_j\tau_{ij}$。将 $\tau_{ij}=\eta(\partial_jv_i+\partial_iv_j)$ 代入。若 $\eta$ 恒定，且速度场二阶偏导连续，则可交换混合偏导的次序，得到

$$
\begin{aligned}
f_{\eta,i}
&=\sum_j\partial_j\tau_{ij}\\
&=\eta\sum_j\partial_j^2v_i+
\eta\,\partial_i\left(\sum_j\partial_jv_j\right).
\end{aligned}
$$

由前面的连续性方程，不可压缩流动满足 $\nabla\cdot\mathbf v=0$，所以第二项消失。剩下的第一项是速度分量 $v_i$ 沿三个坐标方向的二阶偏导之和。将这个运算记作拉普拉斯算子 $\nabla^2=\partial_x^2+\partial_y^2+\partial_z^2$，让它分别作用在三个速度分量上，便得到

$$
\boxed{\mathbf f_\eta=\eta\nabla^2\mathbf v.}
$$

**纳维－斯托克斯方程**　现在流体微元受到三种贡献。压强产生单位体积面力 $-\nabla p$，黏性应力产生单位体积面力 $\eta\nabla^2\mathbf v$，体力为 $\rho\mathbf b$。把它们相加，等于单位体积的质量乘以随体加速度。对密度和动力黏度均为常数的不可压缩牛顿流体，得到

$$
\boxed{\begin{aligned}
\rho\bigl[\partial_t\mathbf v+(\mathbf v\cdot\nabla)\mathbf v\bigr]
&=-\nabla p+\eta\nabla^2\mathbf v+\rho\mathbf b,\\
\nabla\cdot\mathbf v&=0.
\end{aligned}}
$$

第一行是纳维－斯托克斯方程的常用形式，第二行是不可压缩条件。只考虑重力时，取 $\mathbf b=\mathbf g$。当所考察区域的黏性力相对于其他项足够小时，略去黏性项，便回到欧拉方程。

**动量扩散与边界条件**　看一个简单情形。流体速度只有 $x$ 分量 $v_x(y,t)$，沿流动方向没有压强梯度和体力。质点沿 $x$ 移动时所处的高度 $y$ 不变，速度又不随 $x$ 改变，因此对流项为零。方程便化为

$$
\partial_t v_x=\nu_{\mathrm f}\,\partial_y^2v_x.
$$

若某个流层的流速比附近两层都大，且速度曲线在该处向下弯曲，则 $\partial_y^2v_x<0$，这一层会减速。附近较慢的流层可以从快层获得动量。这就是黏性引起的动量扩散。运动黏度 $\nu_{\mathrm f}$ 决定这一过程的快慢。

求解非定常流动时，还要给出初始速度场和边界条件。在通常的黏性流动模型中，固壁处流体速度等于壁面速度。这包括法向的不穿透条件和切向的无滑移条件。对于静止固壁，流体在壁面上的速度为零。

**雷诺数**　设流动的代表速率为 $U$，速度明显变化的距离为 $L$。在这样的尺度下，对流惯性项的量级为 $\rho U^2/L$，黏性项的量级为 $\eta U/L^2$。两者之比称为雷诺数

$$
\boxed{\mathrm{Re}=\frac{\rho U^2/L}{\eta U/L^2}
=\frac{\rho UL}{\eta}=\frac{UL}{\nu_{\mathrm f}}.}
$$

雷诺数小时，黏性作用相对于对流惯性较强。雷诺数大时，在速度变化平缓的区域可以考虑采用欧拉方程。即使整体雷诺数很大，固壁附近的速度也可能在很短的距离内迅速变化，那里仍可能需要保留黏性项。

流体分层有序运动时称为层流，出现不规则的速度脉动和强烈混合时称为湍流。雷诺数是判断流动状态的重要参数，发生转变所对应的数值还取决于边界形状和扰动。
