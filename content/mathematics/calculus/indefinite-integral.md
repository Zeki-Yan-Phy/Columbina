---
title: 一元积分学·不定积分
cssclasses:
  - columbina-note
modified: 2026-12-01
tags:
  - 数学/微积分
source: calculus_notes.tex
source_start_line: 453
---

## 不定积分定义

**原函数**　设函数 $f(x)$ 在区间 $I$ 上有定义。若存在可导函数 $F(x)$，使得对任意 $x\in I$ 均有

$$
\boxed{F'(x)=f(x)}
$$

则称 $F(x)$ 是 $f(x)$ 在区间 $I$ 上的一个原函数。求原函数是求导的逆运算。

**原函数的存在性**　若函数 $f(x)$ 在某区间上连续，则它在该区间上一定存在原函数。这一结论可由后面的微积分基本定理得到。连续性是原函数存在的充分条件，但不是必要条件。某些具有间断点的函数也有原函数。

**原函数之间的关系**　若 $F(x)$ 是 $f(x)$ 的一个原函数，则对于任意常数 $C$，有

$$
[F(x)+C]'=F'(x)=f(x).
$$

因此 $F(x)+C$ 也是 $f(x)$ 的原函数。

反之，设 $F(x)$ 与 $G(x)$ 都是 $f(x)$ 在同一区间上的原函数，则

$$
[G(x)-F(x)]'=f(x)-f(x)=0.
$$

根据拉格朗日中值定理的推论，导数恒为零的函数在区间上为常数，故 $G(x)-F(x)=C$。这就说明，同一区间上同一函数的任意两个原函数只相差一个常数。

**不定积分**　函数 $f(x)$ 在某区间上的全体原函数称为它在该区间上的不定积分，记为

$$
\boxed{\int f(x)\,dx=F(x)+C}
$$

其中 $\int$ 称为积分号，$f(x)$ 称为被积函数，$x$ 称为积分变量，$f(x)\,dx$ 称为被积表达式，$C$ 称为积分常数。

几何上，不定积分表示一族沿纵轴方向相互平移的曲线。平移不改变曲线在相同横坐标处的切线斜率，因此这些曲线具有相同的导函数。

**基本性质**

1. 求导与积分的关系

   $$
   \boxed{\frac{d}{dx}\int f(x)\,dx=f(x)}
   $$

   $$
   \boxed{\int F'(x)\,dx=F(x)+C}
   $$

2. 微分与积分的关系

   $$
   d\left(\int f(x)\,dx\right)=f(x)\,dx,\qquad
   \int dF(x)=F(x)+C.
   $$

3. 线性性质。若 $F'=f,\ G'=g$，且 $a,b$ 为常数，由 $(aF+bG)'=af+bg$ 得

   $$
   \boxed{\int[af(x)+bg(x)]\,dx=aF(x)+bG(x)+C}
   $$

## 基本积分公式表

下列含参数 $a$ 的公式取 $a>0$；其中指数函数 $a^x$ 的积分还要求 $a\ne1$。其他公式在被积函数有定义的区间内使用，不同区间的积分常数可以不同。

$$
\boxed{
\begin{aligned}
&\int k\,dx=kx+C &&\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C\ (\alpha\ne-1)\\
&\int\frac1x dx=\ln|x|+C &&\int e^x dx=e^x+C\\
&\int a^x dx=\frac{a^x}{\ln a}+C &&\int\ln x\,dx=x\ln x-x+C\\
&\int\sin x\,dx=-\cos x+C &&\int\cos x\,dx=\sin x+C\\
&\int\tan x\,dx=-\ln|\cos x|+C &&\int\cot x\,dx=\ln|\sin x|+C\\
&\int\sec x\,dx=\ln|\sec x+\tan x|+C &&\int\csc x\,dx=\ln|\csc x-\cot x|+C\\
&\int\sec^2x\,dx=\tan x+C &&\int\csc^2x\,dx=-\cot x+C\\
&\int\sec x\tan x\,dx=\sec x+C &&\int\csc x\cot x\,dx=-\csc x+C\\
&\int\frac{dx}{1+x^2}=\arctan x+C &&\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C\\
&\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C &&\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C\\
&\int\sqrt{a^2-x^2}\,dx=\frac x2\sqrt{a^2-x^2}+\frac{a^2}{2}\arcsin\frac xa+C\\
&\int\frac{dx}{a^2-x^2}=\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right|+C=\frac1a\operatorname{artanh}\frac xa+C\\
&\int\frac{dx}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C=-\frac1a\operatorname{artanh}\frac ax+C\\
&\int\frac{dx}{\sqrt{x^2+a^2}}=\ln\left(x+\sqrt{x^2+a^2}\right)+C=\operatorname{arsinh}\frac xa+C\\
&\int\frac{dx}{\sqrt{x^2-a^2}}=\ln\left|x+\sqrt{x^2-a^2}\right|+C=\operatorname{arcosh}\frac xa+C\\
&\int\sinh\,x\,dx=\cosh\,x+C &&\int\cosh\,x\,dx=\sinh\,x+C\\
&\int\tanh\,x\,dx=\ln\cosh\,x+C &&\int\coth\,x\,dx=\ln|\sinh\,x|+C\\
&\int\frac{dx}{\cosh^2x}=\tanh\,x+C &&\int\frac{dx}{\sinh^2x}=-\coth\,x+C
\end{aligned}}
$$

反双曲写法只在主值范围内成立：$\operatorname{artanh}\frac xa$ 要求 $|x|<a$，$\operatorname{artanh}\frac ax$ 要求 $|x|>a$，$\operatorname{arcosh}\frac xa$ 作为原函数时要求 $x>a$。同一行不同原函数可能相差常数，此常数并入各自的 $C$。

## 换元法与分部积分法

**第一类换元积分法（凑微分法）**　第一类换元法来源于复合函数的求导法则。

设 $F'(u)=f(u)$，且 $u=\varphi(x)$ 可导，则

$$
\frac{d}{dx}F[\varphi(x)]=f[\varphi(x)]\varphi'(x).
$$

两边积分，得到

$$
\boxed{\int f[\varphi(x)]\varphi'(x)\,dx=F[\varphi(x)]+C}
$$

由于 $du=\varphi'(x)\,dx$，也可写成

$$
\int f[\varphi(x)]\varphi'(x)\,dx=\int f(u)\,du.
$$

这种方法的关键在于识别被积表达式中同时出现的某个函数及其微分。常见的凑微分形式有

$$
\begin{aligned}
x\,dx&=\tfrac12d(x^2),\\
\frac{dx}{x}&=d(\ln|x|),\\
e^x\,dx&=d(e^x),\\
\cos x\,dx&=d(\sin x),\\
\sin x\,dx&=-d(\cos x),\\
\frac{dx}{1+x^2}&=d(\arctan x).
\end{aligned}
$$

令 $u=f(x)$，分别对 $\frac1u$ 和 $u^\alpha$ 积分，可得

$$
\boxed{\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C}
$$

$$
\boxed{\int[f(x)]^\alpha f'(x)\,dx
=\frac{[f(x)]^{\alpha+1}}{\alpha+1}+C}
$$

第一式要求 $f(x)\ne0$。第二式要求 $\alpha\ne-1$，并在相应幂函数有定义且幂函数求导公式成立的区间内使用。

**第二类换元积分法**　当原被积函数的结构较复杂时，可以主动引入新的变量，将原变量表示为新变量的函数。

令 $x=\varphi(t)$，则 $dx=\varphi'(t)\,dt$，从而

$$
\boxed{\int f(x)\,dx=\int f[\varphi(t)]\varphi'(t)\,dt}
$$

设右端积分得到 $G(t)+C$。若所选区间内 $\varphi$ 存在可导的反函数，则将 $t=\varphi^{-1}(x)$ 代回，得到

$$
\int f(x)\,dx=G[\varphi^{-1}(x)]+C.
$$

第二类换元法常用于消去根式、简化分式或将复杂表达式转化为熟悉的函数形式。常用三角代换如下，其中 $a>0$。

| 根式 | 代换 | 化简结果 |
| --- | --- | --- |
| $\sqrt{a^2-x^2}$ | $x=a\sin t$ | $a\cos t$ |
| $\sqrt{a^2+x^2}$ | $x=a\tan t$ | $a\sec t$ |
| $\sqrt{x^2-a^2}$ | $x=a\sec t$ | $a\lvert\tan t\rvert$ |

前两种代换通常取 $-\frac\pi2<t<\frac\pi2$，此时 $\cos t>0$。第三种代换需要根据 $x$ 的取值范围选择相应的单调区间。例如，$x>a$ 时可取 $0<t<\frac\pi2$，$x<-a$ 时可取 $\frac\pi2<t<\pi$。由于 $\sqrt{\tan^2t}=|\tan t|$，应先判断 $\tan t$ 的符号再去掉绝对值。

这些代换分别利用了三角恒等式

$$
\begin{aligned}
1-\sin^2t&=\cos^2t,\\
1+\tan^2t&=\sec^2t,\\
\sec^2t-1&=\tan^2t.
\end{aligned}
$$

**两类换元法的区别**　第一类换元法取 $u=\varphi(x)$，把已有的复合结构整体替换，常用于凑微分。第二类换元法取 $x=\varphi(t)$，根据希望消去的根式或其他复杂结构来构造代换。

**分部积分法**

分部积分法来源于两个函数乘积的求导法则。设 $u=u(x),v=v(x)$ 连续可导，则

$$
(uv)'=u'v+uv'.
$$

移项得 $uv'=(uv)'-u'v$。两边积分，得到

$$
\boxed{\int u(x)v'(x)\,dx=u(x)v(x)-\int u'(x)v(x)\,dx}
$$

利用微分记号，可简写为

$$
\boxed{\int u\,dv=uv-\int v\,du}
$$

分部积分的目的在于通过对一个因子求导、对另一个因子积分，将原积分转化为更容易计算的积分。

**因子的选取**　通常希望 $u$ 求导后表达式有所简化，同时 $dv$ 容易积分得到 $v$。常用的 LIATE 选取顺序为

$$
\text{对数}\to\text{反三角}\to\text{幂}\to\text{三角}\to\text{指数}.
$$

通常优先选择靠前的函数作为 $u$。这一顺序属于经验法则，实际选择还应考虑变换后的积分是否更加简单。

**连续分部积分**　当被积函数为多项式与指数函数或三角函数的乘积时，通常取多项式为 $u$。每进行一次分部积分，多项式的次数便降低一次。

例如，设 $I_n=\int x^ne^x\,dx$，其中 $n$ 为正整数。取 $u=x^n$，$dv=e^x\,dx$，则 $du=nx^{n-1}\,dx$，$v=e^x$，得到

$$
\boxed{I_n=x^ne^x-nI_{n-1}}
$$

反复使用该关系，最终可将积分化为 $I_0=\int e^x\,dx$。

**循环积分**　某些积分经过若干次分部积分后，会重新出现原积分。此时可以通过移项解出待求积分。

设 $I=\int e^x\sin x\,dx$。计算中暂时省略积分常数，最后统一补上。第一次分部积分得

$$
I=e^x\sin x-\int e^x\cos x\,dx.
$$

再次分部积分，

$$
\int e^x\cos x\,dx=e^x\cos x+\int e^x\sin x\,dx.
$$

代回原式，得到 $I=e^x\sin x-e^x\cos x-I$。将右端的 $-I$ 移至左端，两边除以 $2$，得

$$
\boxed{\int e^x\sin x\,dx=\frac{e^x}{2}(\sin x-\cos x)+C}
$$

## 递推公式

（把幂次逐步降低，直到能用基本公式收尾）：

$$
\boxed{
\begin{aligned}
&\int\sin^n x\,dx=-\frac{\sin^{n-1}x\cos x}{n}+\frac{n-1}{n}\int\sin^{n-2}x\,dx\quad(n\ge2)\\
&\int\cos^n x\,dx=\frac{\cos^{n-1}x\sin x}{n}+\frac{n-1}{n}\int\cos^{n-2}x\,dx\quad(n\ge2)\\
&\int\tan^n x\,dx=\frac{\tan^{n-1}x}{n-1}-\int\tan^{n-2}x\,dx\quad(n\ge2)\\
&\int\cot^n x\,dx=-\frac{\cot^{n-1}x}{n-1}-\int\cot^{n-2}x\,dx\quad(n\ge2)\\
&\int\sec^n x\,dx=\frac{\sec^{n-2}x\tan x}{n-1}+\frac{n-2}{n-1}\int\sec^{n-2}x\,dx\quad(n\ge2)\\
&\int\csc^n x\,dx=-\frac{\csc^{n-2}x\cot x}{n-1}+\frac{n-2}{n-1}\int\csc^{n-2}x\,dx\quad(n\ge2)\\
&\int(\ln x)^n dx=x(\ln x)^n-n\int(\ln x)^{n-1}dx\\
&\int x^ne^x dx=x^ne^x-n\int x^{n-1}e^x dx\\
&\int x^n\sin x\,dx=-x^n\cos x+n\int x^{n-1}\cos x\,dx\\
&\int x^n\cos x\,dx=x^n\sin x-n\int x^{n-1}\sin x\,dx\\
&\int\frac{dx}{(x^2+a^2)^n}=\frac{x}{2a^2(n-1)(x^2+a^2)^{n-1}}+\frac{2n-3}{2a^2(n-1)}\int\frac{dx}{(x^2+a^2)^{n-1}}\quad(n\ge2)
\end{aligned}}
$$

**两个常考递推的推导**

1. **$\int\tan^n x\,dx$**（拆项凑微分，无分部）。取 $\tan^nx=\tan^{n-2}x(\sec^2x-1)$：

   $$
   \int\tan^nx\,dx=\int\tan^{n-2}x\,d(\tan x)-\int\tan^{n-2}x\,dx=\frac{\tan^{n-1}x}{n-1}-\int\tan^{n-2}x\,dx
   $$

   第一项直接凑微分得 $\frac{\tan^{n-1}x}{n-1}$，第二项原样留下，即得递推。

1. **$\int\sin^n x\,dx$**（分部积分 + 恒等式 + 移项回收）。取 $u=\sin^{n-1}x$，$dv=\sin x\,dx$，$v=-\cos x$：

   $$
   \int\sin^nx\,dx=-\sin^{n-1}x\cos x+(n-1)\int\sin^{n-2}x\cos^2x\,dx
   $$

   用 $\cos^2x=1-\sin^2x$ 拆开：

   $$
   \int\sin^nx\,dx=-\sin^{n-1}x\cos x+(n-1)\int\sin^{n-2}x\,dx-(n-1)\int\sin^nx\,dx
   $$

   右端出现待求积分本身，移到左边合并（系数 $1+(n-1)=n$），两边除以 $n$ 即得。$\int\cos^n$、$\int\sec^n$、$\int(\ln x)^n$、$\int x^ne^x$ 全是这同一套路——**把待求积分"回收"到等式左边**。

## 几类常见函数的积分

**有理函数的积分（部分分式分解与留数法）**

两个多项式之比 $R(x)=\dfrac{P(x)}{Q(x)}$ 称为**有理函数**；$\deg P<\deg Q$ 时称**真分式**，否则称**假分式**。只有真分式才直接分解，假分式先做长除法

$$
R(x)=S(x)+\frac{P_1(x)}{Q(x)},\qquad \deg P_1<\deg Q
$$

$S(x)$ 为多项式，逐项积分即可。分母在实数范围内只能分解为一次因子 $(x-a)$ 与不可约二次因子 $x^2+px+q$（$\Delta=p^2-4q<0$）两类，故分解式共有四种情形：

| 分母中的因子 | 分解式中对应的项 |
| --- | --- |
| $(x-a)$（单根） | $\dfrac{A}{x-a}$ |
| $(x-a)^k$（$k$ 重根） | $\dfrac{A_1}{x-a}+\cdots+\dfrac{A_k}{(x-a)^k}$ |
| $x^2+px+q$（$\Delta<0$，单重） | $\dfrac{Bx+C}{x^2+px+q}$ |
| $(x^2+px+q)^k$ | $\displaystyle\sum_{i=1}^{k}\frac{B_ix+C_i}{(x^2+px+q)^i}$ |

**待定系数法**：按上表写出分解式，通分后两端分子恒等，比较各次幂系数或代入若干 $x$ 值，解出待定系数的线性方程组。

**留数法（单根）**：若 $(x-a)$ 为 $Q$ 的单重因子，对应项为 $\dfrac{A}{x-a}$。两端乘 $(x-a)$ 得 $\dfrac{P(x)}{Q(x)/(x-a)}=A+(x-a)\cdot(\text{其余各项})$，令 $x\to a$，右端其余各项均含因子 $(x-a)$ 而趋于零，于是

$$
\boxed{A=\lim_{x\to a}(x-a)\frac{P(x)}{Q(x)}=\frac{P(a)}{Q'(a)}}
$$

末式因 $\left.\dfrac{Q(x)}{x-a}\right|_{x=a}=Q'(a)$。操作上即把 $(x-a)$ 从分母中约去，再代入 $x=a$。

**重根**：$(x-a)^k$ 的系数不能全部由上式求出（约去一个 $(x-a)$ 后分母仍含 $(x-a)$，代入 $a$ 发散），须用

$$
\boxed{A_{k-j}=\frac{1}{j!}\lim_{x\to a}\frac{d^j}{dx^j}\left[(x-a)^k\frac{P(x)}{Q(x)}\right],\qquad j=0,1,\dots,k-1}
$$

$j=0$ 给出最高次项 $\dfrac{A_k}{(x-a)^k}$，其余系数须逐阶求导；重根各层都要列，不能只写最高次项。

**不可约二次因子**：$\Delta=p^2-4q<0$ 时无实根，上述极限公式失效，两种办法。其一，比较系数/代值补齐——先用留数公式求出一次因子的系数，剩下的 $B,C$ 由代值或比较最高次系数定出。其二，**复留数**，步骤如下：

1. **把二次因子写成复根形式**：$x^2+px+q=(x-z)(x-\bar z)$，其中

   $$
   z=\alpha+i\beta,\qquad \alpha=-\frac p2,\qquad \beta=\frac{\sqrt{-\Delta}}{2}
   $$

   对应项为 $\dfrac{Bx+C}{x^2+px+q}$，$B,C$ 待定且必为实数。
1. **取 $z$ 处的留数**：两端乘 $(x-z)$ 后令 $x\to z$，二次因子只剩另一个因子 $(x-\bar z)$，它在 $x=z$ 处的值为 $z-\bar z=2i\beta$，于是

   $$
   r=\lim_{x\to z}(x-z)R(x)=\frac{Bz+C}{z-\bar z}=\frac{Bz+C}{2i\beta}
   $$

1. **由 $r$ 反解 $B,C$**：把上式改写成 $Bz+C=2i\beta\,r$。记 $w=2i\beta\,r$，与 $Bz+C=(B\alpha+C)+iB\beta$ 比较实部、虚部，得

   $$
   \boxed{B=\frac{\operatorname{Im}w}{\beta},\qquad C=\operatorname{Re}w-B\alpha}\qquad\left(\alpha=-\frac p2\right)
   $$

   等价地直接写成

   $$
   B=2\operatorname{Re}r,\qquad C=-2\bigl(\beta\operatorname{Im}r+\alpha\operatorname{Re}r\bigr)
   $$

1. **共轭根的一致性**：实系数分式在 $\bar z$ 处的留数为 $\bar r$，两个结果互为共轭，故只需算一个根；若反解出的 $B,C$ 不是实数，说明有因子未处理干净或计算有误。
1. **重根情形**：二次因子若是 $(x^2+px+q)^k$，$z$ 为 $k$ 重极点。可先求 $z$ 和 $\bar z$ 的各阶部分分式系数，再将共轭项通分并整理为实二次因子各层的形式；不同阶次在通分时会相互影响，不能逐层直接套用上述单重因子的反解公式。也可直接比较实部分式的系数。

**逐项积分**：

$$
\int\frac{A}{x-a}\,dx=A\ln|x-a|+C
$$

$$
\int\frac{A}{(x-a)^k}\,dx=\frac{A}{(1-k)(x-a)^{k-1}}+C\quad(k\ge2)
$$

$$
\int\frac{Bx+C}{x^2+px+q}\,dx=\frac B2\ln(x^2+px+q)+\frac{2C-Bp}{\sqrt{4q-p^2}}\arctan\frac{2x+p}{\sqrt{4q-p^2}}+C
$$

若遇 $(x^2+px+q)^k$（$k\ge2$），配方后用递推公式 $\displaystyle\int\frac{dx}{(x^2+a^2)^n}$。

**三角有理式的积分**

由 $\sin x,\cos x$ 与常数经四则运算构成的函数记为 $R(\sin x,\cos x)$。按 $R$ 对正弦、余弦的奇偶性选代换：

| 成立的条件 | 所用代换 |
| --- | --- |
| $R(-\sin x,\cos x)=-R(\sin x,\cos x)$ | $u=\cos x$ |
| $R(\sin x,-\cos x)=-R(\sin x,\cos x)$ | $u=\sin x$ |
| $R(-\sin x,-\cos x)=R(\sin x,\cos x)$ | $u=\tan x$ |
| 以上均不成立 | $t=\tan\dfrac x2$ |

第一行中奇次正弦由 $du=-\sin x\,dx$ 吸收，第二行中奇次余弦由 $du=\cos x\,dx$ 吸收，第三行中 $\sin,\cos$ 总次数为偶，除以 $\cos x$ 的幂后化为 $u$ 的有理式。

**万能代换**（最后手段）：

$$
\boxed{t=\tan\frac x2,\qquad \sin x=\frac{2t}{1+t^2},\qquad \cos x=\frac{1-t^2}{1+t^2},\qquad dx=\frac{2\,dt}{1+t^2}}
$$

由此 $R(\sin x,\cos x)dx$ 化为 $t$ 的有理函数，再用部分分式。$t$ 在 $x=\pi+2k\pi$ 处无定义；若原被积函数在该点连续，所得原函数可调整分段常数后连续延拓。若原被积函数在该点本身无定义，须分别讨论各定义区间。

**$\sin^mx\cos^nx$ 的积分**（这里 $m,n$ 为非负整数，按奇偶分两种情况）：

1. **至少一个为奇数**：拆出一次方凑微分，直接换元。若 $m$ 为奇，拆出 $\sin x\,dx=-d(\cos x)$，余下全部化成 $\cos x$；若 $n$ 为奇，拆出 $\cos x\,dx=d(\sin x)$，余下全部化成 $\sin x$。例：$\int\sin^3x\cos^2x\,dx=-\int(1-\cos^2x)\cos^2x\,d(\cos x)=-\frac{\cos^3x}{3}+\frac{\cos^5x}{5}+C$。
1. **全为偶数**：化为 $\sin^nx$ 或 $\cos^nx$ 型，用递推公式 $\displaystyle\int\sin^nx\,dx$、$\displaystyle\int\cos^nx\,dx$ 逐次降 2 次幂。例：$\displaystyle\int\sin^4x\,dx=-\frac{\sin^3x\cos x}{4}+\frac34\int\sin^2x\,dx=-\frac{\sin^3x\cos x}{4}+\frac{3x}{8}-\frac{3\sin2x}{16}+C$。

**无理分式的积分**

可先尝试代换消去根式，把被积函数化为有理函数；能否用初等函数表示还取决于整个被积式，不能只看根号内的次数。

**(1) 根号内为一次式，开任意次均可**：$\sqrt[n]{ax+b}$ 令 $t=\sqrt[n]{ax+b}$，则

$$
x=\frac{t^n-b}{a},\qquad dx=\frac{n\,t^{n-1}}{a}\,dt
$$

若根号内是分式，仍令 $t$ 等于该根式本身，反解 $x$ 得

$$
t=\sqrt[n]{\frac{ax+b}{cx+d}},\qquad x=\frac{b-d\,t^n}{c\,t^n-a},\qquad dx=\frac{n(ad-bc)\,t^{n-1}}{(c\,t^n-a)^2}\,dt
$$

两式右端均为 $t$ 的有理函数。同一式中出现多个不同次根式（如 $\sqrt x$ 与 $\sqrt[3]{x}$）时，取各次数的最小公倍数 $N$，令 $t=\sqrt[N]{ax+b}$，所有根式都化为 $t$ 的整数次幂；若可先化为分数幂直接积分（如 $\sqrt[3]{x}\cdot\sqrt x=x^{5/6}$），则不必代换。

**(2) 根号内为二次式：先配方，再按标准型代换**：

$$
\sqrt{ax^2+bx+c}\ \longrightarrow\ \sqrt{k^2-u^2},\quad \sqrt{u^2+k^2},\quad \sqrt{u^2-k^2}
$$

| 标准型 | 三角代换 | 双曲代换 |
| --- | --- | --- |
| $\sqrt{k^2-u^2}$ | $u=k\sin t$ | --- |
| $\sqrt{u^2+k^2}$ | $u=k\tan t$ | $u=k\,\sinh\,t$ |
| $\sqrt{u^2-k^2}$ | $u=k\sec t$ | $u=k\,\cosh\,t$ |

**欧拉代换**：把根式设为“$t$ 与 $x$ 的一次组合”，平方后令 $x^2$ 项或常数项相消，即可从平方后的等式中反解 $x$ 为 $t$ 的有理函数。

1. **第一种（$a>0$）**：令 $\sqrt{ax^2+bx+c}=t-\sqrt a\,x$，平方后 $ax^2$ 相消，得 $bx+c=t^2-2\sqrt a\,tx$，于是

   $$
   \boxed{x=\frac{t^2-c}{b+2\sqrt a\,t}}
   $$

   根式为 $t-\sqrt a\,x$，$dx$ 由 $x(t)$ 求导得到，均为 $t$ 的有理函数；回代用 $t=\sqrt{ax^2+bx+c}+\sqrt a\,x$。
1. **第二种（$c>0$）**：令 $\sqrt{ax^2+bx+c}=tx+\sqrt c$，平方后 $c$ 相消，两边同除以 $x$（$x\ne0$）得 $ax+b=t^2x+2t\sqrt c$，于是

   $$
   \boxed{x=\frac{b-2t\sqrt c}{t^2-a}}
   $$

   回代用 $t=\dfrac{\sqrt{ax^2+bx+c}-\sqrt c}{x}$。
1. **第三种（$\Delta\ge0$，有实根 $x_1,x_2$）**：令 $\sqrt{ax^2+bx+c}=t(x-x_1)$，平方并约去 $(x-x_1)$ 得 $a(x-x_2)=t^2(x-x_1)$，于是

   $$
   \boxed{x=\frac{a x_2-t^2x_1}{a-t^2}}
   $$

   回代用 $t=\dfrac{\sqrt{ax^2+bx+c}}{x-x_1}$。

选用：$a>0$ 用第一种（若 $c>0$ 亦可第二种，取计算量小者）；$a<0$、$c>0$ 用第二种；$a<0$、$c<0$ 时二次式必有两个实根（否则根式无实值），用第三种。故二次根式的积分总可化为有理函数的积分；但代换后有理函数次数常偏高，手算时先配方用三角代换通常更省事，欧拉代换的作用在于保证可化归。

若分子恰为根号内二次式的导数（或可拆成 $d(\text{二次式})$ 与常数两部分），则先拆项：导数部分直接凑微分，常数部分再作代换。

**(3) 二项式微分：可初等积出的三种类型与对应换元**：某些高次根式积分没有初等原函数，但不能仅凭根式次数判断；它们也可用适当特殊函数表示或数值计算。下面讨论一类标准对象**二项式微分**，假设 $a,b,n\ne0$ 且在所选实数区间上各式有定义：

$$
\int x^m(a+bx^n)^p\,dx\qquad(m,n,p\ \text{为有理数})
$$

记 $p=\dfrac rs$、$n=\dfrac uv$（均为既约分数，$s>0$、$v>0$；$s$ 是 $p$ 的分母，$v$ 是 $n$ 的分母）。它可初等积出的充要条件是下列三条至少一条成立，每条都配有固定的换元：

1. **$p\in\mathbb Z$**：取 $N$ 为 $m,n$ 的既约分母的最小公倍数，令

   $$
   t=\sqrt[N]{x}\ \Longrightarrow\ x=t^{N},\qquad dx=N t^{N-1}dt
   $$

   此时 $x^m,x^n$ 都成为 $t$ 的整数次幂，被积函数化为 $t$ 的有理函数。

1. **$\dfrac{m+1}{n}\in\mathbb Z$**：取 $N=s$（$p$ 的分母），令

   $$
   t=\sqrt[N]{a+bx^n}\ \Longrightarrow\ x^n=\frac{t^N-a}{b}
   $$

   令 $q=(m+1)/n$，则 $x^m\,dx=\frac1n(x^n)^{q-1}d(x^n)$，因此积分化为 $t$ 的有理函数；此式也适用于 $m=-1$。

1. **$\dfrac{m+1}{n}+p\in\mathbb Z$**：取 $N=s$（$p$ 的分母），令

   $$
   t=\sqrt[N]{\frac{a+bx^n}{x^n}}\ \Longrightarrow\ \frac{a+bx^n}{x^n}=t^N,\quad x^n=\frac{a}{t^N-b}
   $$

   由 $a+bx^n=x^nt^N$ 得 $(a+bx^n)^p=(x^nt^N)^{r/N}=x^{np}\,t^{r}$，故

   $$
   x^m(a+bx^n)^p\,dx=\frac{t^r}{n}(x^n)^{(m+1)/n+p-1}\,d(x^n)
   $$

   指数 $(m+1)/n+p-1$ 是整数，$x^n=\dfrac{a}{t^N-b}$ 是 $t$ 的有理函数，故积分化为 $t$ 的有理函数。

$$
\boxed{p\in\mathbb Z;\qquad \frac{m+1}{n}\in\mathbb Z;\qquad \frac{m+1}{n}+p\in\mathbb Z}
$$

三条均不成立时，该积分不可用初等函数表示。第一条的 $N$ 取 $m,n$ 分母的最小公倍数，后两条取 $p$ 的分母 $s$；各换元应在所选区间内检查反解和分母条件。
