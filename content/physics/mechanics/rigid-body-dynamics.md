---
title: "刚体力学"
cssclasses:
  - columbina-note
modified: 2026-12-02
tags:
  - 物理/力学
source: mechanics_notes.tex
source_start_line: 819
---

刚体的运动可分为质心平动和相对质心的转动。定轴公式中的角动量和力矩指沿固定轴的分量。

## 刚体的自由度与约束

**刚体与自由度**

刚体是任意两点间距离保持不变的质点系。描述其位形所需的独立变量个数称为**自由度**：

1. 空间自由刚体：$6$（质心三个平动坐标 + 三个转动角）；
1. 平面运动（各点始终平行于某固定平面）：$3$（质心坐标 $x_c,y_c$ 与转角 $\varphi$）；
1. 定轴转动：$1$（转角 $\varphi$）；
1. 一般地，受 $s$ 个独立完整约束时自由度为 $6-s$。

刚体运动可分解为随质心的平动与相对质心的转动。质心平动和绕质心的转动可分别列方程，但外力和约束可能使这些方程相互耦合。

**广义坐标与运动学约束**

**广义坐标**：选取一组相互独立、能确定位形的变量 $q_1,\ldots,q_n$，称为广义坐标。对于完整约束系统，独立广义坐标的个数等于位形自由度。例如，没有额外约束的平面刚体可取

$$
(q_1,q_2,q_3)=(x_c,y_c,\varphi),
$$

其中 $(x_c,y_c)$ 确定质心位置，$\varphi$ 确定刚体的朝向。三者合起来就能确定刚体的位形。

**广义速度与广义加速度**：广义坐标对时间的一阶导数称为广义速度，二阶导数称为广义加速度。对上述平面刚体，

$$
\begin{aligned}
(\dot q_1,\dot q_2,\dot q_3)&=(v_{cx},v_{cy},\omega),\\
(\ddot q_1,\ddot q_2,\ddot q_3)&=(a_{cx},a_{cy},\beta).
\end{aligned}
$$

**运动学约束与自由度**：运动学约束规定了坐标或速度之间必须满足的关系。列约束方程的目的，是找出哪些变量可以由其余变量确定，从而用更少的独立坐标描述运动。能写成位形变量和时间的等式、形如 $f(q_1,\ldots,q_n,t)=0$ 的约束称为**完整约束**。每个能独立消去一个坐标的完整约束，使位形自由度减少一个。若速度约束可以积分为位形关系，也可据此消去坐标。一般的速度约束需要先判断能否积分，再确定它是否减少位形自由度。

## 定轴转动的运动学

绕固定轴转动时取转角 $\varphi$、角速度 $\omega=\dot\varphi$、角加速度 $\beta=\dot\omega$，沿轴的正向为正。对距轴 $r_\perp$ 的任一点 $P$，位置矢量 $\mathbf{r}$（起点在轴上），速度

$$
\mathbf{v}=\boldsymbol{\omega}\times\mathbf{r}\quad\Longrightarrow\quad
\boxed{v=\omega r_\perp,\qquad a_\tau=\beta r_\perp,\qquad a_n=\omega^2 r_\perp}
$$

**推导**：把 $\mathbf{r}$ 分成沿轴分量与垂直轴分量 $\boldsymbol{\rho}$（$|\boldsymbol{\rho}|=r_\perp$）。沿轴分量与 $\boldsymbol{\omega}$ 平行，叉乘为零，故 $\mathbf{v}=\boldsymbol{\omega}\times\boldsymbol{\rho}$，大小 $\omega r_\perp$、方向切于圆周。对 $t$ 求导得 $\mathbf{a}=\dot{\boldsymbol\omega}\times\boldsymbol{\rho}+\boldsymbol{\omega}\times\dot{\boldsymbol\rho}$：第一项大小 $\beta r_\perp$、方向切向；第二项 $\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{\rho})$ 大小 $\omega^2 r_\perp$、指向轴心即法向。

## 转动惯量及常见结果

**转动惯量**

对给定轴，$I=\sum_i m_ir_{i\perp}^2$，连续体写成

$$
\boxed{I=\int r_\perp^2\,dm}
$$

它是刚体绕该轴转动惯性的度量，与轴的位置有关。两条常用定理：

1. **平行轴定理**：两轴平行、其中一条过质心、相距 $d$，则

   $$
   \boxed{I=I_c+md^2}
   $$

   **推导**：只取垂直于轴的平面内的分量——轴向分量不进入 $r_\perp$，不必考虑。以质心轴在该平面上的垂足为原点，第 $i$ 个质点的位矢为 $\mathbf{r}_i'$；新轴与质心轴平行、相距 $d$，从质心轴垂足指向新轴垂足的矢量记 $\mathbf{d}$（$|\mathbf{d}|=d$）。故同一质点相对新轴垂足的位矢为 $\mathbf{r}_i=\mathbf{r}_i'-\mathbf{d}$，

   $$
   I=\sum_i m_i|\mathbf{r}_i'-\mathbf{d}|^2=\sum_i m_ir_i'^2-2\mathbf{d}\cdot\sum_i m_i\mathbf{r}_i'+md^2,
   $$

   中间项因 $\sum_i m_i\mathbf{r}_i'=0$（质心定义）而为零，剩余第一项即 $I_c$、第三项即 $md^2$。
1. **垂直轴定理**（薄板）：厚度可忽略的薄板位于 $xy$ 平面，板内两条互相垂直的轴分别记 $x,y$ 轴，则对过交点且垂直于板面的 $z$ 轴

   $$
   \boxed{I_z=I_x+I_y}
   $$

   **推导**：到 $z$ 轴的距离平方为 $r_{i\perp z}^2=x_i^2+y_i^2$，到 $x$、$y$ 轴的距离平方分别为 $y_i^2$、$x_i^2$；逐项求和即得。

**常见刚体的转动惯量**

以下刚体均匀，质量为 $m$。记杆长为 $L$，半径为 $R$，内、外半径分别为 $R_1,R_2$。圆环和圆盘的中心轴经过圆心且垂直于所在平面。计算时先确定转轴，再按对称性选取细条、薄圆环、薄圆盘或薄球壳作为微元。若微元内各点到轴的距离不同，应使用该微元绕所选轴的转动惯量。

**一维刚体**

| 刚体 | 转轴 | 转动惯量 $I$ |
| --- | --- | --- |
| 细杆 | 过中点，垂直于杆 | $\frac1{12}mL^2$ |
| 细杆 | 过一端，垂直于杆 | $\frac13mL^2$ |
| 细杆 | 过距中点 $d$ 处，垂直于杆 | $\frac1{12}mL^2+md^2$ |
| 薄圆环 | 中心轴 | $mR^2$ |
| 薄圆环 | 任一直径 | $\frac12mR^2$ |
| 薄圆环 | 环面内的切线 | $\frac32mR^2$ |

细杆的端点轴与中点轴相距 $L/2$。由平行轴定理，端点轴的转动惯量为

$$
I=\frac1{12}mL^2+m\left(\frac L2\right)^2=\frac13mL^2.
$$

薄圆环的质量都分布在距中心轴 $R$ 处。由对称性，两条互相垂直的直径对应的转动惯量相等，记为 $I_d$。由垂直轴定理，$2I_d=mR^2$，故 $I_d=\tfrac12mR^2$。将直径轴在环面内平移 $R$ 即得到切线轴，转动惯量增加 $mR^2$。

**二维薄板**

| 刚体 | 转轴 | 转动惯量 $I$ |
| --- | --- | --- |
| 圆盘 | 中心轴 | $\frac12mR^2$ |
| 圆盘 | 任一直径 | $\frac14mR^2$ |
| 圆盘 | 盘面内的切线 | $\frac54mR^2$ |
| 圆盘 | 过边缘，垂直盘面 | $\frac32mR^2$ |
| 圆环形薄板 | 中心轴 | $\frac12m(R_1^2+R_2^2)$ |
| 圆环形薄板 | 任一直径 | $\frac14m(R_1^2+R_2^2)$ |
| 矩形薄板 | 过中心，垂直板面 | $\frac1{12}m(a^2+b^2)$ |
| 矩形薄板 | 沿长度为 $a$ 的边 | $\frac13mb^2$ |
| 矩形薄板 | 过中心，平行于 $a$ 边 | $\frac1{12}mb^2$ |
| 正方形薄板 | 沿对角线，边长 $a$ | $\frac1{12}ma^2$ |
| 三角形薄板 | 沿底边，对应的高为 $h$ | $\frac16mh^2$ |
| 三角形薄板 | 过质心，平行底边 | $\frac1{18}mh^2$ |

对**圆环形薄板**，面密度为 $\sigma=m/[\pi(R_2^2-R_1^2)]$。取半径为 $r$、宽度为 $dr$ 的同心薄圆环，质量为 $dm=2\pi r\sigma\,dr$。绕中心轴积分得

$$
\begin{aligned}
I_z&=\int_{R_1}^{R_2}r^2(2\pi r\sigma)\,dr\\
&=\frac{\pi\sigma}{2}(R_2^4-R_1^4)\\
&=\frac m2(R_1^2+R_2^2).
\end{aligned}
$$

由对称性和垂直轴定理，任一直径对应的转动惯量为 $I_z/2$。令 $R_1=0$、$R_2=R$，就得到圆盘的结果 $2I_d=\tfrac12mR^2$，即 $I_d=\tfrac14mR^2$。盘面内的切线轴与直径轴平行，过边缘的盘面法线与中心轴平行，两次平移的距离均为 $R$。

对**矩形薄板**，取中心为原点，$x,y$ 轴分别平行于长度为 $a,b$ 的边。取平行于 $x$ 轴、宽度为 $dy$ 的细条，其质量为 $dm=\frac{m}{ab}a\,dy$。细条到 $x$ 轴的距离为 $|y|$，故

$$
I_x=\frac mb\int_{-b/2}^{b/2}y^2\,dy=\frac{mb^2}{12}.
$$

交换两个方向得 $I_y=ma^2/12$。由垂直轴定理，$I_z=I_x+I_y=m(a^2+b^2)/12$。将 $x$ 轴平移到板边，由平行轴定理得 $I_{\text{边}}=I_x+m(b/2)^2=mb^2/3$。对边长为 $a$ 的正方形，两条对角线互相垂直且对称，故各自对应的转动惯量为 $I_z/2=ma^2/12$。

对**三角形薄板**，设底边长为 $b$、高为 $h$。在距底边 $y$ 处取平行于底边的细条。细条上方的小三角形与原三角形相似，高之比为 $(h-y)/h$，故细条长为 $b(1-y/h)$。由面密度 $\sigma=2m/(bh)$ 得

$$
dm=\sigma b\left(1-\frac yh\right)dy
=\frac{2m}{h}\left(1-\frac yh\right)dy.
$$

绕底边的转动惯量为

$$
\begin{aligned}
I_{\text{底}}&=\frac{2m}{h}\int_0^h y^2\left(1-\frac yh\right)dy\\
&=\frac{2m}{h}\left(\frac{h^3}{3}-\frac{h^3}{4}\right)
=\frac16mh^2.
\end{aligned}
$$

质心到底边的距离为 $y_c=\frac1m\int_0^h y\,dm=h/3$。由平行轴定理，过质心且平行于底边的轴对应 $I_c=I_{\text{底}}-m(h/3)^2=mh^2/18$。

**三维刚体**

圆柱、圆筒和圆锥的高度记为 $h$。圆筒不含端盖，薄壁圆锥只计侧面。长方体的三条棱长分别为 $a,b,c$。

| 刚体 | 转轴 | 转动惯量 $I$ |
| --- | --- | --- |
| 实心圆柱 | 中心轴 | $\frac12mR^2$ |
| 实心圆柱 | 过质心，垂直中心轴 | $\frac1{12}m(3R^2+h^2)$ |
| 薄壁圆筒 | 中心轴 | $mR^2$ |
| 薄壁圆筒 | 过质心，垂直中心轴 | $\frac12mR^2+\frac1{12}mh^2$ |
| 厚壁圆筒 | 中心轴 | $\frac12m(R_1^2+R_2^2)$ |
| 实心圆锥 | 对称轴 | $\frac3{10}mR^2$ |
| 薄壁圆锥 | 对称轴 | $\frac12mR^2$ |
| 实心球 | 任一直径 | $\frac25mR^2$ |
| 实心球 | 切线 | $\frac75mR^2$ |
| 薄球壳 | 任一直径 | $\frac23mR^2$ |
| 薄球壳 | 切线 | $\frac53mR^2$ |
| 长方体 | 过中心，平行于 $c$ 边 | $\frac1{12}m(a^2+b^2)$ |

实心圆柱可沿高度分成等半径薄圆盘。每片绕中心轴的转动惯量为 $\tfrac12R^2dm$，因此质量和半径给定时，绕中心轴的转动惯量与高度无关。将薄圆盘换成薄圆环或圆环形薄板，就得到薄壁圆筒或厚壁圆筒绕中心轴的结果。实心圆柱的横轴惯量和长方体的推导见“常见刚体的惯量张量”。求薄壁圆筒的横轴惯量时，只需把圆柱推导中每片圆盘的直径惯量 $\tfrac14R^2dm$ 换为薄圆环的 $\tfrac12R^2dm$。

对**实心圆锥**，从顶点沿对称轴向底面取坐标 $z$。由相似关系，距顶点 $z$ 处薄圆盘的半径为 $r=Rz/h$。圆锥体积为 $\pi R^2h/3$，体密度为 $\rho=3m/(\pi R^2h)$，故

$$
dm=\rho\pi r^2\,dz=\frac{3mz^2}{h^3}\,dz.
$$

薄圆盘绕对称轴的转动惯量为 $\tfrac12r^2dm$。从顶点到锥底积分得

$$
I=\int_0^h\frac12r^2\,dm
=\frac{3mR^2}{2h^5}\int_0^h z^4\,dz
=\frac3{10}mR^2.
$$

对**薄壁圆锥**，记母线长为 $\ell$，从顶点沿母线量出的距离为 $s$。由相似关系，该处圆环的半径为 $r=Rs/\ell$。沿母线取宽度为 $ds$ 的窄带，其面积为 $2\pi r\,ds$。圆锥侧面积为 $\pi R\ell$，故窄带的质量为

$$
dm=\frac{m}{\pi R\ell}\,2\pi r\,ds
=\frac{2ms}{\ell^2}\,ds.
$$

实心圆锥的每片薄圆盘内，质量分布在不同半径处。薄壁圆锥的窄带可视为薄圆环，质量都集中在半径 $r$ 处，故绕对称轴有

$$
I=\int_0^\ell r^2\,dm
=\frac{2mR^2}{\ell^4}\int_0^\ell s^3\,ds
=\frac12mR^2.
$$

对**薄球壳**，取球心为原点，建立空间直角坐标系。微元到三条坐标轴的距离平方分别为 $y^2+z^2$、$z^2+x^2$ 和 $x^2+y^2$。球面上处处有 $x^2+y^2+z^2=R^2$，故

$$
\begin{aligned}
I_x+I_y+I_z
&=2\int(x^2+y^2+z^2)\,dm\\
&=2R^2\int dm=2mR^2.
\end{aligned}
$$

由球对称性，任一直径对应的转动惯量都相等，故 $I_x=I_y=I_z=\tfrac23mR^2$。

对**实心球**，取半径从 $r$ 到 $r+dr$ 的薄球壳。记球的体密度为 $\rho=3m/(4\pi R^3)$，则 $dm=4\pi r^2\rho\,dr$。各球壳绕同一直径的转动惯量为 $\tfrac23r^2dm$，积分得

$$
I=\int_0^R \frac23r^2\cdot 4\pi r^2\rho\,dr=\frac{8\pi\rho R^5}{15}=\frac25mR^2 .
$$

## 惯量张量与惯性主轴

在给定的直角坐标系中，刚体相对于点 $O$ 的**惯量张量**用一个 $3\times3$ 矩阵 $\mathbf I_O$ 表示。用它可以计算刚体绕经过 $O$ 的任意轴的转动惯量，也可以由角速度求出刚体绕固定点 $O$ 转动时的角动量。

**惯量张量的定义与推导**　刚体绕固定点 $O$ 转动时，转轴方向可以随时间变化。在角速度 $\boldsymbol\omega$ 非零的任一瞬间，刚体各点的速度都与绕同一条轴转动时相同，这条经过 $O$、沿 $\boldsymbol\omega$ 方向的直线称为瞬时转轴。因此，位矢为 $\mathbf r$ 的质量微元 $dm$ 在该瞬间仍满足 $\mathbf v=\boldsymbol\omega\times\mathbf r$。

该微元对 $O$ 的角动量为

$$
\begin{aligned}
d\mathbf L_O
&=\mathbf r\times\mathbf v\,dm\\
&=\mathbf r\times(\boldsymbol\omega\times\mathbf r)\,dm.
\end{aligned}
$$

利用矢量三重积公式 $\mathbf a\times(\mathbf b\times\mathbf c)=\mathbf b(\mathbf a\cdot\mathbf c)-\mathbf c(\mathbf a\cdot\mathbf b)$，记 $r=|\mathbf r|$，得

$$
d\mathbf L_O=
\left[r^2\boldsymbol\omega-\mathbf r(\mathbf r\cdot\boldsymbol\omega)\right]dm.
$$

要把角速度提到右侧，先将内积写成 $\mathbf r^{\mathsf T}\boldsymbol\omega$。由矩阵乘法的结合律，

$$
\mathbf r(\mathbf r\cdot\boldsymbol\omega)
=(\mathbf r\mathbf r^{\mathsf T})\boldsymbol\omega.
$$

这里 $\mathbf r^{\mathsf T}\boldsymbol\omega$ 是一个数，$\mathbf r\mathbf r^{\mathsf T}$ 则是 $3\times3$ 矩阵。记三阶单位矩阵为 $\mathbf E_3$，则

$$
d\mathbf L_O=(r^2\mathbf E_3-\mathbf r\mathbf r^{\mathsf T})\boldsymbol\omega\,dm.
$$

同一瞬间各微元具有相同的角速度，对整个刚体积分时可将 $\boldsymbol\omega$ 提到积分号外，得

$$
\mathbf L_O=\left[\int(r^2\mathbf E_3-\mathbf r\mathbf r^{\mathsf T})\,dm\right]\boldsymbol\omega.
$$

定义刚体相对于点 $O$ 的**惯量张量**

$$
\boxed{\mathbf I_O=\int(r^2\mathbf E_3-\mathbf r\mathbf r^{\mathsf T})\,dm},
\qquad
\boxed{\mathbf L_O=\mathbf I_O\boldsymbol\omega}.
$$

对于由离散质点组成的刚体，将积分换成求和即可

$$
\mathbf I_O=\sum_i m_i(r_i^2\mathbf E_3-\mathbf r_i\mathbf r_i^{\mathsf T}).
$$

对于一般运动的刚体，取质心 $C$ 为参考点。记微元相对质心的位矢为 $\boldsymbol\rho$，则 $\mathbf v-\mathbf v_c=\boldsymbol\omega\times\boldsymbol\rho$。在角动量积分中用相对质心的位矢和速度，按同样的步骤得到

$$
\boxed{\mathbf L_c=\mathbf I_c\boldsymbol\omega}.
$$

惯量张量取决于质量分布及参考点。若参考点和坐标轴都固定在刚体上，各微元的坐标不随时间变化，惯量张量的矩阵表示也保持不变。若坐标轴方向在空间中固定，刚体转动时各微元的坐标一般随之改变，矩阵的各分量也可能变化。

**惯量张量的矩阵表示**　取 $\mathbf r=(x,y,z)^{\mathsf T}$，则 $r^2=x^2+y^2+z^2$，且

$$
\mathbf r\mathbf r^{\mathsf T}=
\begin{pmatrix}
x^2&xy&xz\\
xy&y^2&yz\\
xz&yz&z^2
\end{pmatrix}.
$$

$r^2\mathbf E_3$ 的三个主对角元均为 $r^2$，其余元素均为零。减去上式后，对每个矩阵元素分别积分，得

$$
\boxed{\mathbf I_O=\int
\begin{pmatrix}
y^2+z^2&-xy&-xz\\
-xy&x^2+z^2&-yz\\
-xz&-yz&x^2+y^2
\end{pmatrix}dm}.
$$

**转动惯量与惯性积**　微元到 $x$ 轴的距离平方为 $y^2+z^2$，另两轴同理。因此三个主对角元分别是绕三个坐标轴的转动惯量

$$
\begin{aligned}
I_x&=\int(y^2+z^2)\,dm,\\
I_y&=\int(x^2+z^2)\,dm,\\
I_z&=\int(x^2+y^2)\,dm.
\end{aligned}
$$

本章约定惯性积为

$$
I_{xy}=\int xy\,dm,\quad I_{xz}=\int xz\,dm,\quad I_{yz}=\int yz\,dm.
$$

按此约定，惯量张量的非对角元为相应惯性积的相反数

$$
\boxed{\mathbf I_O=
\begin{pmatrix}
I_x&-I_{xy}&-I_{xz}\\
-I_{xy}&I_y&-I_{yz}\\
-I_{xz}&-I_{yz}&I_z
\end{pmatrix}}.
$$

惯性积可以为正、为负或为零。它决定一个方向的角速度分量会对另外两个方向的角动量分量产生怎样的影响。例如刚体绕 $z$ 轴转动时，

$$
\boldsymbol\omega=\begin{pmatrix}0\\0\\\omega\end{pmatrix},
\qquad
\mathbf L_O=\begin{pmatrix}-I_{xz}\omega\\-I_{yz}\omega\\I_z\omega\end{pmatrix}.
$$

当 $\omega\ne0$ 时，只要 $I_{xz}$ 或 $I_{yz}$ 非零，角动量就有垂直于转轴的分量。定轴公式 $L_z=I_z\omega$ 仍然成立，它给出的是角动量在转轴上的投影。

若质量分布关于 $xy$ 平面对称，则 $(x,y,z)$ 与 $(x,y,-z)$ 处的等质量微元对 $I_{xz}$ 和 $I_{yz}$ 的贡献分别相消，故两者均为零。若质量分布关于三个坐标平面均对称，所有惯性积都为零。

**惯量张量的对称性与半正定性**　由矩阵表示可见 $\mathbf I_O^{\mathsf T}=\mathbf I_O$。因此惯量张量在正交归一基下的矩阵为实对称矩阵，只需给出三个转动惯量和三个惯性积。

对任意实列向量 $\mathbf a$，有

$$
\begin{aligned}
\mathbf a^{\mathsf T}\mathbf I_O\mathbf a
&=\int\mathbf a^{\mathsf T}(r^2\mathbf E_3-\mathbf r\mathbf r^{\mathsf T})\mathbf a\,dm\\
&=\int\left[r^2|\mathbf a|^2-(\mathbf r\cdot\mathbf a)^2\right]dm.
\end{aligned}
$$

由叉积的模长公式，括号内的量等于 $|\mathbf r\times\mathbf a|^2$，故

$$
\boxed{\mathbf a^{\mathsf T}\mathbf I_O\mathbf a
=\int|\mathbf r\times\mathbf a|^2\,dm\geq0}.
$$

这说明惯量张量半正定。若 $\mathbf a\ne\mathbf0$，只有当全部质量都集中在经过 $O$ 且沿 $\mathbf a$ 方向的直线上时，积分才为零。若没有这样的直线，惯量张量就正定。

实对称矩阵的特征值均为实数，并可选取实特征向量。设 $\mathbf I_O\mathbf a=\lambda\mathbf a$，其中 $\mathbf a\ne\mathbf0$。两边左乘 $\mathbf a^{\mathsf T}$，得

$$
\lambda|\mathbf a|^2=\mathbf a^{\mathsf T}\mathbf I_O\mathbf a\geq0.
$$

由于 $|\mathbf a|^2>0$，故每个特征值都满足 $\lambda\geq0$。

**任意转轴的转动惯量**　设经过 $O$ 的转轴方向为单位矢量 $\hat{\mathbf n}$。设 $\mathbf r$ 与转轴的夹角为 $\theta$，则微元到轴的垂直距离为 $r_\perp=r\sin\theta=|\mathbf r\times\hat{\mathbf n}|$。在半正定性的积分恒等式中取 $\mathbf a=\hat{\mathbf n}$，得

$$
\boxed{
I_{\hat{\mathbf n}}=\int r_\perp^2\,dm
=\hat{\mathbf n}^{\mathsf T}\mathbf I_O\hat{\mathbf n}
}.
$$

记 $\hat{\mathbf n}=(n_x,n_y,n_z)^{\mathsf T}$。这三个分量分别是转轴与三条坐标轴正向的夹角的余弦，满足 $n_x^2+n_y^2+n_z^2=1$。展开矩阵乘积，得

$$
\begin{aligned}
I_{\hat{\mathbf n}}={}&I_xn_x^2+I_yn_y^2+I_zn_z^2\\
&-2I_{xy}n_xn_y-2I_{xz}n_xn_z-2I_{yz}n_yn_z.
\end{aligned}
$$

每对对称的非对角元贡献相同，故交叉项的系数中有因子 $2$。已知 $\mathbf I_O$ 后，改变过 $O$ 的转轴方向时无需重新积分。

**惯性主轴与主惯量**　哪些转轴能使角动量没有垂直于转轴的分量？设 $\boldsymbol\omega=\omega\hat{\mathbf e}$，其中 $\hat{\mathbf e}$ 为单位矢量，$\omega\ne0$。若存在实数 $\lambda$ 使 $\mathbf L_O=\lambda\boldsymbol\omega$，则

$$
\mathbf I_O\boldsymbol\omega=\lambda\boldsymbol\omega
\quad\Longrightarrow\quad
\mathbf I_O\hat{\mathbf e}=\lambda\hat{\mathbf e}.
$$

这正是特征值方程。反过来，若 $\hat{\mathbf e}$ 是单位特征向量，等式两边同乘 $\omega$，便得到 $\mathbf L_O=\lambda\boldsymbol\omega$。沿该方向的转动惯量为

$$
I_{\hat{\mathbf e}}
=\hat{\mathbf e}^{\mathsf T}\mathbf I_O\hat{\mathbf e}
=\lambda\hat{\mathbf e}^{\mathsf T}\hat{\mathbf e}
=\lambda.
$$

经过参考点、沿惯量张量特征向量方向的直线称为**惯性主轴**，绕该轴的转动惯量称为**主惯量**。因此，求主轴方向和主惯量就是求惯量张量的特征向量和特征值。

实对称矩阵总有一组正交归一的特征向量，故总能选出三条两两垂直的主轴。主轴的选择是否唯一取决于主惯量的重数。

- 三个主惯量互不相等时，每个特征值只确定一条主轴，不区分正负方向。
- 恰有两个主惯量相等时，重特征值对应一个二维特征子空间。这个平面内经过参考点的任意直线都是主轴，第三条主轴垂直于该平面。
- 三个主惯量全部相等时，每个非零向量都是特征向量，经过参考点的任意轴都是主轴。

**惯量张量的正交对角化**　取三条两两垂直的惯性主轴为坐标轴，建立主轴坐标系。记三个主惯量为 $I_1,I_2,I_3$，将相应的正交归一特征向量按列排成 $Q=(\hat{\mathbf e}_1,\hat{\mathbf e}_2,\hat{\mathbf e}_3)$。由实对称矩阵的正交对角化定理

$$
\boxed{Q^{\mathsf T}\mathbf I_OQ=
\begin{pmatrix}
I_1&0&0\\
0&I_2&0\\
0&0&I_3
\end{pmatrix}}.
$$

因此在主轴坐标系中，惯性积全部为零，各角动量分量只取决于同一方向的角速度分量

$$
\boxed{L_1=I_1\omega_1,\quad L_2=I_2\omega_2,\quad L_3=I_3\omega_3}.
$$

若某转轴在主轴坐标系中的方向余弦为 $n_1,n_2,n_3$，则

$$
I_{\hat{\mathbf n}}=I_1n_1^2+I_2n_2^2+I_3n_3^2.
$$

三个权重 $n_i^2$ 非负且和为 $1$，故

$$
\boxed{\min(I_1,I_2,I_3)\leq I_{\hat{\mathbf n}}\leq\max(I_1,I_2,I_3)}.
$$

分别取最小和最大主惯量对应的主轴，两端等号都能达到。因此它们就是经过该参考点的所有转轴中转动惯量的最小值和最大值。

**刚体转动动能的二次型表示**　刚体绕固定点 $O$ 转动时，各微元的动能之和为

$$
E_{\mathrm{rot}}=\frac12\int v^2\,dm
=\frac12\int|\boldsymbol\omega\times\mathbf r|^2\,dm.
$$

交换叉积的两个因子只改变符号，不改变模长。在半正定性的积分恒等式中取 $\mathbf a=\boldsymbol\omega$，再代入 $\mathbf L_O=\mathbf I_O\boldsymbol\omega$，得

$$
\boxed{E_{\mathrm{rot}}=\frac12\boldsymbol\omega^{\mathsf T}\mathbf I_O\boldsymbol\omega
=\frac12\boldsymbol\omega\cdot\mathbf L_O}.
$$

因此转动动能是角速度各分量的二次型。在一般直角坐标系中展开为

$$
\begin{aligned}
E_{\mathrm{rot}}={}&\tfrac12(I_x\omega_x^2+I_y\omega_y^2+I_z\omega_z^2)\\
&-I_{xy}\omega_x\omega_y-I_{xz}\omega_x\omega_z-I_{yz}\omega_y\omega_z.
\end{aligned}
$$

换到主轴坐标系后，交叉项全部消失，二次型化为标准形

$$
\boxed{E_{\mathrm{rot}}=\frac12(I_1\omega_1^2+I_2\omega_2^2+I_3\omega_3^2)}.
$$

对于一般运动的刚体，由柯尼希定理，将质心平动动能与相对质心的转动动能相加，得

$$
\boxed{E_k=\frac12mv_c^2+\frac12\boldsymbol\omega^{\mathsf T}\mathbf I_c\boldsymbol\omega}.
$$

**惯量张量形式的平行轴定理**　设刚体质量为 $m$，质心为 $C$。取另一参考点 $O$，保持两组坐标轴方向相同。记 $\mathbf d=\overrightarrow{OC}$，$d=|\mathbf d|$。这里 $d$ 是两参考点之间的距离，前面标量平行轴定理中的轴间距则只取位移垂直于转轴的部分。

设微元相对质心的位矢为 $\boldsymbol\rho$，则相对 $O$ 的位矢为 $\mathbf r=\mathbf d+\boldsymbol\rho$。将惯量张量定义中的两项分别展开

$$
\begin{aligned}
r^2&=d^2+2\mathbf d\cdot\boldsymbol\rho+\rho^2,\\
\mathbf r\mathbf r^{\mathsf T}
&=\mathbf d\mathbf d^{\mathsf T}+\mathbf d\boldsymbol\rho^{\mathsf T}\\
&\quad+\boldsymbol\rho\mathbf d^{\mathsf T}+\boldsymbol\rho\boldsymbol\rho^{\mathsf T}.
\end{aligned}
$$

由质心定义，$\int\boldsymbol\rho\,dm=\mathbf0$。由于 $\mathbf d$ 对所有微元相同，含 $\boldsymbol\rho$ 的一次项积分后均为零，剩下

$$
\begin{aligned}
\mathbf I_O
={}&\int(\rho^2\mathbf E_3-\boldsymbol\rho\boldsymbol\rho^{\mathsf T})\,dm\\
&+\int(d^2\mathbf E_3-\mathbf d\mathbf d^{\mathsf T})\,dm.
\end{aligned}
$$

第一项是质心处的惯量张量 $\mathbf I_c$，第二项的被积矩阵为常量，由 $\int dm=m$ 得

$$
\boxed{\mathbf I_O=\mathbf I_c+m(d^2\mathbf E_3-\mathbf d\mathbf d^{\mathsf T})}.
$$

过 $O$ 和 $C$ 分别作方向为单位矢量 $\hat{\mathbf n}$ 的两条平行轴，记相应的转动惯量为 $I_O$ 和 $I_c$。将上式两边左乘 $\hat{\mathbf n}^{\mathsf T}$、右乘 $\hat{\mathbf n}$，利用 $\hat{\mathbf n}^{\mathsf T}\hat{\mathbf n}=1$，得

$$
\begin{aligned}
I_O&=I_c+m\left[d^2-(\hat{\mathbf n}^{\mathsf T}\mathbf d)
(\mathbf d^{\mathsf T}\hat{\mathbf n})\right]\\
&=I_c+m\left[d^2-(\mathbf d\cdot\hat{\mathbf n})^2\right].
\end{aligned}
$$

设 $\mathbf d$ 与 $\hat{\mathbf n}$ 的夹角为 $\theta$。沿轴的分量为 $d\cos\theta$，垂直于轴的分量的大小 $d_\perp=d\sin\theta$ 就是两轴间距。代入即得标量平行轴定理

$$
I_O=I_c+md^2(1-\cos^2\theta)
=I_c+md^2\sin^2\theta
=I_c+md_\perp^2.
$$

**常见刚体的惯量张量**　以下刚体均假设质量分布均匀，原点取在质心，坐标轴沿惯性主轴。记 $\operatorname{diag}(I_x,I_y,I_z)$ 为主对角元依次为 $I_x,I_y,I_z$ 的对角矩阵。

| 刚体 | 坐标轴选取 | 惯量张量 $\mathbf I_c$ |
| --- | --- | --- |
| 理想细杆 | 沿 $z$ 轴 | $\frac{mL^2}{12}\operatorname{diag}(1,1,0)$ |
| 薄圆环 | 位于 $xy$ 平面 | $\frac{mR^2}{2}\operatorname{diag}(1,1,2)$ |
| 薄圆盘 | 位于 $xy$ 平面 | $\frac{mR^2}{4}\operatorname{diag}(1,1,2)$ |
| 实心圆柱 | 中心轴沿 $z$ 轴 | $\frac m{12}\operatorname{diag}(3R^2+h^2,3R^2+h^2,6R^2)$ |
| 薄球壳 | 任意正交坐标轴 | $\frac23mR^2\mathbf E_3$ |
| 实心球 | 任意正交坐标轴 | $\frac25mR^2\mathbf E_3$ |
| 长方体 | 三条棱分别平行于坐标轴 | $\frac m{12}\operatorname{diag}(b^2+c^2,a^2+c^2,a^2+b^2)$ |

其中 $L$ 为杆长，$R$ 为半径，$h$ 为圆柱高度，$a,b,c$ 分别为长方体沿 $x,y,z$ 方向的边长。细杆、圆环、圆盘、球壳和实心球的主惯量可由“转动惯量及常见结果”中的公式与对称性直接得到。

对**实心圆柱**，沿高度方向分割成厚度为 $dz$ 的薄圆盘。单位高度的质量为 $m/h$，故 $dm=(m/h)\,dz$。每个薄圆盘绕自身平行于 $x$ 轴的直径的转动惯量为 $\tfrac14R^2dm$。这条直径与 $x$ 轴相距 $|z|$，由平行轴定理

$$
dI_x=\left(\tfrac14R^2+z^2\right)dm.
$$

对所有薄圆盘求和，得

$$
\begin{aligned}
I_x&=\frac mh\int_{-h/2}^{h/2}\left(\tfrac14R^2+z^2\right)dz\\
&=\frac mh\left(\frac{R^2h}{4}+\frac{h^3}{12}\right)\\
&=\frac m{12}(3R^2+h^2).
\end{aligned}
$$

由轴对称性，$I_y=I_x$。绕圆柱中心轴的转动惯量为 $I_z=\tfrac12mR^2$。

对**长方体**，体密度为 $\rho=m/(abc)$。由于质量分布关于三个坐标平面均对称，惯性积全部为零。取垂直于 $y$ 轴的薄片，截面积为 $ac$，故 $dm=\rho ac\,dy$。于是

$$
\int y^2\,dm=\rho ac\int_{-b/2}^{b/2}y^2\,dy
=\rho ac\,\frac{b^3}{12}=\frac{mb^2}{12}.
$$

同理 $\int z^2\,dm=mc^2/12$，故

$$
I_x=\int(y^2+z^2)\,dm=\frac m{12}(b^2+c^2).
$$

轮换三个坐标方向，得到

$$
I_y=\frac m{12}(a^2+c^2),\qquad I_z=\frac m{12}(a^2+b^2).
$$

## 定轴转动的动力学与守恒量

**力矩与定轴转动定律**

力 $\mathbf{F}$ 的力矩 $\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}$；选定 $z$ 轴正向，对定轴的合外力矩为其带符号分量 $\tau_z$。定轴转动的基本方程是

$$
\boxed{\tau_z=I\beta}
$$

**推导**：考察第 $i$ 个质点，其切向运动方程为 $F_{i\tau}=m_ia_{i\tau}=m_i\beta r_{i\perp}$。对轴取矩并乘以 $r_{i\perp}$，

$$
\tau_{iz}=r_{i\perp}F_{i\tau}=m_ir_{i\perp}^2\beta,
$$

对全部质点求和：$\tau_z=\beta\sum_i m_ir_{i\perp}^2=I\beta$。求和时已用到内力矩成对抵消（内力沿两质点连线）。$\tau_z$ 指对轴的合**外**力矩；轴向力与过轴的力不产生轴向力矩。

**定轴转动的功与能**

合外力矩的轴向分量为 $\tau_z$，元功 $\delta W=\tau_z\,d\varphi$，故

$$
\boxed{W=\int_{\varphi_1}^{\varphi_2}\tau_z\,d\varphi,\qquad P=\tau_z\omega,\qquad E_k=\frac12I\omega^2}
$$

**推导**：力的元功 $\sum_i F_{i\tau}\,ds_i$，而 $ds_i=r_{i\perp}d\varphi$，故 $\delta W=\left(\sum_i F_{i\tau}r_{i\perp}\right)d\varphi=\tau_z\,d\varphi$；除以 $dt$ 得 $P=\tau_z\omega$。动能由 $\frac12\sum m_iv_i^2=\frac12I\omega^2$ 即得。

定轴转动的动能定理：$W=E_{k,2}-E_{k,1}$；若只有保守力做功（轴处约束力不做功），则机械能 $E=\frac12I\omega^2+U$ 守恒。

**角动量与角动量定理**

对定轴，刚体的角动量为 $L_z=I\omega$，且

$$
\boxed{\frac{dL_z}{dt}=\tau_z}
$$

**推导**：$L_z=\sum_i(\boldsymbol{\rho}_i\times m_i\mathbf{v}_i)_z$。各质点的带符号贡献为 $m_ir_{i\perp}^2\omega$，求和得 $I\omega$；再对 $t$ 求导，$\frac{dL_z}{dt}=I\dot\omega=I\beta=\tau_z$。

**<span id="定轴冲量矩定理">冲量矩定理（定轴形式）</span>**：合外力矩沿转轴的分量 $\tau_z$ 对时间的积分，称为合外力对该轴的冲量矩。将 $dL_z/dt=\tau_z$ 在 $[t_1,t_2]$ 上积分，得

$$
\boxed{\int_{t_1}^{t_2}\tau_z\,dt=L_z(t_2)-L_z(t_1)}.
$$

也就是说，合外力对该轴的冲量矩等于轴向角动量的变化量。若刚体对该轴的转动惯量为常量 $I$，右端可写作 $I(\omega_2-\omega_1)$。

**角动量守恒**：对所选完整系统，若外力矩的轴向分量为零，则其总轴向角动量守恒。对于可变形系统，若全部相关质量都随系统共同绕轴转动且总角动量可写成 $I\omega$，则

$$
\boxed{I_1\omega_1=I_2\omega_2\quad(\tau_z=0)}
$$

## 平面运动与纯滚动

**平面运动的动力学**

把运动分解为随质心的平动与绕质心的转动，两者各自成独立的动力学方程：

$$
\boxed{\mathbf{F}=m\mathbf{a}_c,\qquad \tau_c=I_c\beta}
$$

其中 $\mathbf{F}$ 为合外力，$\tau_c$ 为对质心垂直于运动平面的合外力矩分量。这些方程可分别列写，但受力或约束可能使平动和转动耦合。动能由柯尼希定理给出

$$
\boxed{E_k=\frac12mv_c^2+\frac12I_c\omega^2}
$$

**推导**：第 $i$ 个质点的速度 $\mathbf{v}_i=\mathbf{v}_c+\boldsymbol{\omega}\times\boldsymbol{\rho}_i$（$\boldsymbol{\rho}_i$ 为相对质心的位矢），则

$$
\sum_i\frac12m_iv_i^2=\frac12mv_c^2+\mathbf{v}_c\cdot\left(\boldsymbol{\omega}\times\sum_i m_i\boldsymbol{\rho}_i\right)+\frac12\sum_i m_i|\boldsymbol{\omega}\times\boldsymbol{\rho}_i|^2
=\frac12mv_c^2+\frac12I_c\omega^2,
$$

中间项因 $\sum_i m_i\boldsymbol{\rho}_i=\mathbf{0}$ 而为零。$\tau_c=I_c\beta$ 成立的理由：即使质心系平动非惯性，惯性力 $-m_i\mathbf{a}_c$ 对质心的力矩为 $-(\sum_i m_i\boldsymbol{\rho}_i)\times\mathbf{a}_c=\mathbf{0}$，故质心系中力矩关系与惯性系相同。

**纯滚动**

圆柱或球在固定面上不打滑地滚动，接触点无相对滑动。下式中的 $v_c,\omega$ 是对应方向取正后的大小，$a_c,\beta$ 是相应的有符号切向分量，故

$$
\boxed{v_c=\omega R,\qquad a_c=\beta R}
$$

**推导**：接触点瞬时速度为 $\mathbf{v}_c+\boldsymbol{\omega}\times\boldsymbol{\rho}_{\text{接触}}$，无滑即该点速度为零，$v_c-\omega R=0$；求导得 $a_c=\beta R$。

均匀圆柱或球在固定斜面上由静止开始滚下，斜面倾角为 $\varphi$，静摩擦 $f$ 沿斜面向上。纯滚动还要求所需静摩擦不超过最大静摩擦力：

$$
mg\sin\varphi-f=ma_c,\qquad fR=I_c\beta=\frac{I_c}{R}a_c
$$

消去 $f$ 得

$$
\boxed{a_c=\frac{g\sin\varphi}{1+I_c/(mR^2)},\qquad f=\frac{I_c/R^2}{m+I_c/R^2}\,mg\sin\varphi}
$$

若静摩擦系数为 $\mu_s$，需满足 $f\le\mu_s mg\cos\varphi$；否则会滑动，不能直接使用上述结果。
静摩擦随 $I_c/(mR^2)$ 增大而增大；$I_c/(mR^2)$ 越小滚得越快（球 $2/5$、圆柱 $1/2$，故球快于圆柱）。纯滚动中静摩擦作用点瞬时静止、不做功，机械能守恒。

## 进动

若外力矩 $\boldsymbol{\tau}$ 始终垂直于 $\mathbf{L}$，则 $\mathbf{L}$ 的大小不变，方向可以改变。角动量方向绕某轴转动称为**进动**；力矩与角动量垂直本身并不保证运动为下面的定倾角进动。

对绕固定轴、倾角恒定的进动，记进动角速度矢量为 $\boldsymbol{\omega}_p$，其方向沿进动轴、大小为 $\omega_p$。$\mathbf{L}$ 与轴的夹角为 $\theta$。$dt$ 时间内 $\mathbf{L}$ 端点沿半径 $L\sin\theta$ 的圆走过弧长 $L\sin\theta\,d\varphi$，故

$$
\left|\frac{d\mathbf{L}}{dt}\right|=L\sin\theta\cdot\omega_p
$$

而 $d\mathbf{L}$ 的方向恒为 $\boldsymbol{\omega}_p\times\mathbf{L}$ 的方向，于是

$$
\boxed{\frac{d\mathbf{L}}{dt}=\boldsymbol{\omega}_p\times\mathbf{L}
\quad\Longrightarrow\quad \boldsymbol{\tau}=\boldsymbol{\omega}_p\times\mathbf{L}}
$$

两边取大小即得

$$
\boxed{\omega_p=\frac{\tau}{L\sin\theta}}
$$

**例（重力陀螺）**：陀螺质量记 $m_g$（避免与质点质量 $m$ 混用），质心到支点距离 $\ell$，自转角动量大小 $L$，$\mathbf{L}$ 与竖直方向夹角 $\theta$。重力矩 $\tau=m_g g\ell\sin\theta$，代入上式

$$
\omega_p=\frac{m_g g\ell\sin\theta}{L\sin\theta}=\frac{m_g g\ell}{L}
$$

此结果适用于快速自转、角动量近似沿对称轴且进动平稳缓慢的近似。一般陀螺还可能出现章动，不能仅由力矩垂直角动量断定倾角恒定。

## 刚体平衡

刚体在平面力系下平衡的充要条件为

$$
\boxed{\sum\mathbf{F}=0,\qquad \sum\tau=0\ (\text{对任一点取矩})}
$$

若刚体原来静止，前者保证质心不产生平动加速度，后者保证不产生角加速度；对任一点取矩等价，通常取未知力最多的点以简化方程。

**凸包**：一个平面图形是凸的，指其中任意两点的连线都位于该图形内。若给定一组点或若干区域，包含它们的最小凸形区域称为它们的凸包。直观上，可以想象用橡皮筋绕住这些区域并绷紧，橡皮筋所围成的范围就是它们的凸包。例如两脚站立时，两脚底的接触区域及其之间的空间都属于接触区域的凸包。

**翻倒判据**：物体在水平面上只受重力和地面竖直支持力时，重心的竖直投影必须落在地面接触区域的凸包内，才可能保持静止。投影到达凸包边界时处于翻倒的临界状态；越过边界后，支持力无法平衡重力产生的翻倒力矩。投影在凸包内仍需检查实际接触条件；若还有其他外力或物体正在运动，应一并分析。

## 相关知识

- [质点运动学](./kinematics.md)
- [质点系动力学与质心系](./particle-systems.md)
