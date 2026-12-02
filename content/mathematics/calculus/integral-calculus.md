---
title: "一元积分学"
cssclasses:
  - castorice-note
modified: 2026-12-01
tags:
  - 数学/微积分
source: calculus_notes.tex
source_start_line: 453
---

### 不定积分与计算方法

（先找原函数，再按被积式选择换元、分部或分解。）

## 不定积分定义

若 $F'(x)=f(x)$，则称 $F(x)$ 为 $f(x)$ 的一个原函数；$f(x)$ 的全体原函数

$$
\boxed{\int f(x)\,dx=F(x)+C}
$$

不定积分与导数互为逆运算：$\frac{d}{dx}\int f(x)\,dx=f(x)$，$\int F'(x)\,dx=F(x)+C$。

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

### 两个常考递推的推导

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

## 换元积分法

1. 第一类（凑微分）：$\int f[\varphi(x)]\varphi'(x)\,dx=\int f(u)\,du$，$u=\varphi(x)$。
1. 第二类：令 $x=\varphi(t)$，则 $\int f(x)\,dx=\int f[\varphi(t)]\varphi'(t)\,dt$，最后回代。常用三角代换：$x=a\sin t$（去 $\sqrt{a^2-x^2}$）、$x=a\tan t$（去 $\sqrt{a^2+x^2}$）、$x=a\sec t$（去 $\sqrt{x^2-a^2}$）。

## 分部积分法

$$
\boxed{\int u\,dv=uv-\int v\,du}
$$

适用：被积函数为两类函数乘积。选 $u$ 的优先级（LIATE）：对数、反三角、幂、三角、指数。

## 有理函数的积分（部分分式分解与留数法）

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

## 三角有理式的积分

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

## 无理分式的积分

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

### 定积分、反常积分与应用

（定积分由积分和定义；反常积分通过极限扩展。）

## 定积分定义

设 $f$ 在 $[a,b]$ 上有界，$\lambda=\max_i\Delta x_i$；若任意分法和各小区间内任意取点的黎曼和，在 $\lambda\to0$ 时都趋于同一个数，记作 $\int_a^b f(x)\,dx$。几何上它是有向面积：$x$ 轴上方计正、下方计负。

## 达布可积性判据（上下和）

设 $f$ 在 $[a,b]$ 上有界，取分法 $T:\,a=x_0<x_1<\cdots<x_n=b$。在每个 $[x_{i-1},x_i]$ 上记

$$
M_i=\sup_{[x_{i-1},x_i]}f,\qquad m_i=\inf_{[x_{i-1},x_i]}f,\qquad \omega_i=M_i-m_i\ (\text{振幅})
$$

则**上和**与**下和**为

$$
S(T)=\sum_{i=1}^n M_i\Delta x_i,\qquad s(T)=\sum_{i=1}^n m_i\Delta x_i
$$

对任意介点 $\xi_i\in[x_{i-1},x_i]$ 都有 $s(T)\le\sum_{i=1}^n f(\xi_i)\Delta x_i\le S(T)$：固定分法时，$S(T)$ 是所有积分和的上确界，$s(T)$ 是下确界（振幅 $\omega_i$ 描述 $f$ 在该小区间上"跳动的幅度"）。

**判据**：有界函数 $f$ 在 $[a,b]$ 上可积的充要条件是：对任意 $\varepsilon>0$，存在分法 $T$ 使

$$
\boxed{\,S(T)-s(T)=\sum_{i=1}^n \omega_i\Delta x_i<\varepsilon\,}
$$

等价说法：$\inf_T S(T)=\sup_T s(T)$（上积分等于下积分）；或者对任意精度，当分割的最大长度 $\lambda$ 充分小时，上下和之差都小于该精度。

适用场景：判定具体函数是否可积、证明"某类函数可积"，比回到定义（须对各种分法、各个介点的取法都作估计）容易得多。

**常用充分条件**：有界函数满足下列任一条即黎曼可积：

1. **连续**：$f$ 在 $[a,b]$ 上一致连续，振幅大的小区间总长度可压小，故 $\sum\omega_i\Delta x_i<\varepsilon$。
1. **单调**：取等分分法，$\sum\omega_i\Delta x_i=\dfrac{b-a}{n}\bigl|f(b)-f(a)\bigr|\to0$。
1. **只有有限个间断点**：含间断点的小区间单独取出，其余区间上连续；各部分的振幅和与含间断点部分的总长度都可压小。

### 例：狄利克雷函数不可积

取 $[0,1]$ 上的

$$
D(x)=\begin{cases}1,& x\in\mathbb Q\\ 0,& x\notin\mathbb Q\end{cases}
$$

它是有界函数，但对 $[0,1]$ 的任何分法 $T$，每个小区间 $[x_{i-1},x_i]$ 内既有有理数又有无理数，故

$$
M_i=1,\qquad m_i=0,\qquad \omega_i=1\quad(\forall i)
$$

于是 $S(T)-s(T)=\sum_{i=1}^n 1\cdot\Delta x_i=1$，与分法无关；取 $\varepsilon=\frac12$ 即找不到满足判据的分法，故 $D$ 在 $[0,1]$ 上不可积。对照"只有有限个间断点"这条充分条件：$D$ 在每一点都间断，每处振幅都是 $1$，故判据失效。

备注：$D$ 在勒贝格意义下可积（积分为 $0$），所以"不可积"只是黎曼意义下的结论。

## 定积分性质

$\int_a^b f=-\int_b^a f$（上下限对调变号）；$\int_a^b(f+g)=\int_a^b f+\int_a^b g$（线性性）；$\int_a^b kf=k\int_a^b f$。
**区间可加性**：对任意 $a,b,c$（不要求 $c$ 在 $[a,b]$ 内），

$$
\boxed{\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx}
$$

**三条推论**：

1. **非负性**（$a<b$）：若 $f\ge0$ 于 $[a,b]$，则

   $$
   \boxed{\int_a^b f(x)\,dx\ge0}
   $$

1. **单调性**（$a<b$）：若 $f\le g$ 于 $[a,b]$，则

   $$
   \boxed{\int_a^b f(x)\,dx\le\int_a^b g(x)\,dx}
   $$

1. **保号性**（$a<b$，需要连续性）：若 $f$ 在 $[a,b]$ 上连续、$f\ge0$，且存在 $x_0\in[a,b]$ 使 $f(x_0)>0$，则

   $$
   \boxed{\int_a^b f(x)\,dx>0}
   $$

   等价说法：$f$ 连续、$f\ge0$ 且 $\int_a^b f=0$，则 $f\equiv0$。

积分中值定理（$f$ 在 $[a,b]$ 上连续）：

$$
\boxed{\int_a^b f(x)\,dx=f(\xi)(b-a),\quad \xi\in[a,b]}
$$

## 微积分基本定理

若 $f$ 在 $[a,b]$ 上连续，则内点 $x$ 处有

$$
\boxed{\frac{d}{dx}\int_a^x f(t)\,dt=f(x)}
$$

$$
\boxed{\int_a^b f(x)\,dx=F(b)-F(a),\quad F'(x)=f(x)}
$$

（牛顿--莱布尼茨公式；也可放宽为 $f$ 黎曼可积且 $F$ 是 $f$ 的原函数，端点导数按单侧理解。）

**变上限积分**：设 $f$ 在 $[a,b]$ 上可积，称

$$
\Phi(x)=\int_a^x f(t)\,dt,\qquad x\in[a,b]
$$

为 $f$ 的**变上限积分**（积分上限函数）。两条性质：

1. **存在且连续**：$f$ 在 $[a,b]$ 上黎曼可积 $\Longrightarrow$ $\Phi$ 在 $[a,b]$ 上存在且连续（在 $f$ 的间断点处只能保证连续，未必可导）。
1. **可导性**：$f$ 在 $[a,b]$ 上连续 $\Longrightarrow$ $\Phi$ 处处可导且 $\Phi'(x)=f(x)$，即 $\Phi$ 是 $f$ 的一个原函数。

## 定积分的换元法

设 $\varphi$ 在包含 $\alpha,\beta$ 的区间上连续可导，$f$ 在 $\varphi$ 的值域上连续，且 $\varphi(\alpha)=a$、$\varphi(\beta)=b$，则

$$
\boxed{\int_a^b f(x)\,dx=\int_\alpha^\beta f[\varphi(t)]\,\varphi'(t)\,dt}
$$

两条要点：

1. **换元必须同时换限**：$x=a$ 对应 $t=\alpha$，$x=b$ 对应 $t=\beta$，下限对下限、上限对上限；若算出 $\beta<\alpha$，直接保留即可，不必调换。
1. **单调性**：在上述连续性条件下，这个有向积分公式不要求 $\varphi$ 单调或一一对应；若为求反函数而换元，或需要按几何区域解释，则通常应选单调区间，必要时分段处理。

由此得到的三个常用技巧：

1. **区间再现（对称换元）**：$\displaystyle\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$。用于 $f(x)$ 与 $f(a+b-x)$ 配对相加后可化简的情形（如 $\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}dx$）。
1. **奇偶性**：$f$ 为奇函数时 $\displaystyle\int_{-a}^{a}f(x)\,dx=0$；$f$ 为偶函数时 $\displaystyle\int_{-a}^{a}f(x)\,dx=2\int_0^{a}f(x)\,dx$。
1. **周期性**：$f$ 以 $T$ 为周期时，$\displaystyle\int_a^{a+T}f(x)\,dx=\int_0^{T}f(x)\,dx$ 对任意 $a$ 成立。

## 定积分的分部积分

设 $u,v$ 在 $[a,b]$ 上连续可导，则

$$
\boxed{\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du,\qquad \int_a^b u(x)v'(x)\,dx=\left[u(x)v(x)\right]_a^b-\int_a^b u'(x)v(x)\,dx}
$$

选 $u$ 的次序与不定积分相同（对数、反三角、幂、三角、指数）。两类典型：

1. 多项式 $\times$ 指数或三角：取多项式为 $u$，每分部一次降一次幂，直至常数。
1. 对数或反三角 $\times$ 多项式：取对数、反三角为 $u$，取多项式为 $dv$。
1. 若分部后重新出现原积分（如 $\int_0^{\pi/2}e^x\sin x\,dx$），把它移到左边合并解出，而不是继续分部。

## 特殊定积分的常用结果

**（一）区间再现族**：均由 $\displaystyle\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$ 派生（$f$ 在所给区间连续）：

1. $\displaystyle\int_0^{\pi}xf(\sin x)\,dx=\frac{\pi}{2}\int_0^{\pi}f(\sin x)\,dx$；
1. $\displaystyle\int_0^{\pi/2}f(\sin x)\,dx=\int_0^{\pi/2}f(\cos x)\,dx$；
1. $\displaystyle\int_0^{a}\frac{f(x)}{f(x)+f(a-x)}\,dx=\frac{a}{2}$（分母处处不为零）；
1. $\displaystyle\int_0^{2a}f(x)\,dx=\int_0^{a}\bigl[f(x)+f(2a-x)\bigr]dx$；
1. $\displaystyle\int_{-a}^{a}f(x)\,dx=\int_0^{a}\bigl[f(x)+f(-x)\bigr]dx$。

**效果**：不改积分值，只改被积函数与端点，使同一积分的两份配对相加。

(1) **消去乘在 $f(\sin x)$ 前的 $x$**：$x+(a+b-x)$ 是常数，两式相加后 $x$ 消失。如 $\displaystyle\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}dx$，由 $x\to\pi-x$ 两式相加得 $2I=\pi\int_0^{\pi}\frac{\sin x}{1+\cos^2x}dx$，再令 $t=\cos x$ 化为 $\pi\int_{-1}^{1}\frac{dt}{1+t^2}=\frac{\pi^2}{2}$，故 $I=\frac{\pi^2}{4}$。

(2) **分式化为常数**：$\dfrac{f(x)}{f(x)+f(a-x)}$ 与其配对式相加恰为 1，结果为 $\dfrac a2$。

(3) **区间折半**：$[0,2a]$ 折成 $[0,a]$ 上两项之和，$[-a,a]$ 折成 $[0,a]$。

(4) $\left[0,\frac{\pi}{2}\right]$ 上$\sin$ 与 $\cos$ 互换，使被积式与已知结论对齐。

(5) **三角函数定积分化到第一象限**：设 $f(x)=F(|\sin x|,|\cos x|)$，且 $f$ 在 $[0,2\pi]$ 上可积。由于在 $\left[0,\frac{\pi}{2}\right]$ 上，$\sin x,\cos x$ 均非负，有

$$
\boxed{\int_0^{2\pi} F(|\sin x|,|\cos x|)\,dx
=4\int_0^{\pi/2} F(\sin x,\cos x)\,dx.}
$$

**推导**　平移 $x\mapsto x+\pi$ 时，正弦和余弦同时变号，故 $f(x+\pi)=f(x)$，前后两个半周的积分相等。在 $[0,\pi]$ 上作对称换元 $x\mapsto\pi-x$，正弦不变、余弦变号，故 $f(\pi-x)=f(x)$，前两个象限的积分也相等。因此

$$
\int_0^{2\pi}f(x)\,dx
=2\int_0^\pi f(x)\,dx
=4\int_0^{\pi/2}f(x)\,dx.
$$

**例**　$\sin^6 x=|\sin x|^6$，所以偶次幂也能消除对应三角函数的符号差异。于是

$$
\int_0^{2\pi}\frac{\sin^6x}{1+|\cos x|}\,dx
=4\int_0^{\pi/2}\frac{\sin^6x}{1+\cos x}\,dx.
$$

**（二）与不定积分递推对应的定积分递推**：与前面“递推公式”一条逐条对应，差别只在**边界项**。

**边界项**指分部积分公式里的 $[uv]_a^b$ 这一项：

$$
\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du,\qquad [uv]_a^b=u(b)v(b)-u(a)v(a)
$$

它只由 $u,v$ 在上下限处的取值决定，与积分内部无关；不定积分中它是含 $x$ 的函数，定积分中是一个数。边界项消失时递推只剩降幂，不为零时递推式多一个常数项。

| 被积函数 | 区间 | 边界项 | 定积分递推式 |
| --- | --- | --- | --- |
| $\sin^n x$（$\cos^n$ 同值） | $\left[0,\frac{\pi}{2}\right]$ | 消失 | $I_n=\dfrac{n-1}{n}I_{n-2}$，$I_0=\dfrac{\pi}{2}$、$I_1=1$ |
| $\tan^n x$ | $\left[0,\frac{\pi}{4}\right]$ | $\dfrac{1}{n-1}$ | $J_n=\dfrac{1}{n-1}-J_{n-2}$ |
| $\cot^n x$ | $\left[\frac{\pi}{4},\frac{\pi}{2}\right]$ | $\dfrac{1}{n-1}$ | $J_n=\dfrac{1}{n-1}-J_{n-2}$ |
| $(\ln x)^n$ | $[0,1]$ | 消失 | $I_n=-nI_{n-1}$，$I_0=1\Rightarrow I_n=(-1)^{n}n!$ |
| $x^{n}e^{x}$ | $[0,1]$ | $e$ | $I_n=e-nI_{n-1}$ |
| $x^{n}\sin x$ | $\left[0,\frac{\pi}{2}\right]$ | 消失 | $n\displaystyle\int_0^{\pi/2}x^{n-1}\cos x\,dx$ |
| $x^{n}\cos x$ | $\left[0,\frac{\pi}{2}\right]$ | $\left(\frac{\pi}{2}\right)^{n}$ | $\left(\frac{\pi}{2}\right)^{n}-n\displaystyle\int_0^{\pi/2}x^{n-1}\sin x\,dx$ |
| $(x^2+a^2)^{-n}$ | $[0,+\infty)$ | 消失 | $I_n=\dfrac{2n-3}{2a^2(n-1)}I_{n-1}$，$I_1=\dfrac{\pi}{2a}$ |

$\tan^n$ 不能取 $\left[0,\frac{\pi}{2}\right]$（$\tan$ 在 $\frac{\pi}{2}$ 处发散），$\cot^n$ 对称地取 $\left[\frac{\pi}{4},\frac{\pi}{2}\right]$。

**（三）点火公式**：由前表第一行 $I_n=\dfrac{n-1}{n}I_{n-2}$（$n\ge2$）反复降幂，降到 $I_0=\dfrac{\pi}{2}$ 或 $I_1=1$，得

$$
\boxed{I_n=\int_0^{\pi/2}\sin^n x\,dx=\int_0^{\pi/2}\cos^n x\,dx=
\begin{cases}
\dfrac{n-1}{n}\cdot\dfrac{n-3}{n-2}\cdots\dfrac{1}{2}\cdot\dfrac{\pi}{2}, & n\ \text{偶}\\[6pt]
\dfrac{n-1}{n}\cdot\dfrac{n-3}{n-2}\cdots\dfrac{2}{3}\cdot 1, & n\ \text{奇}
\end{cases}}
$$

又由 $\sin(\pi-x)=\sin x$ 折半得 $\displaystyle\int_0^{\pi}\sin^n x\,dx=2I_n$。

**（四）对数型定值**：

$\displaystyle\int_0^{\pi/2}\ln\sin x\,dx=\int_0^{\pi/2}\ln\cos x\,dx=-\frac{\pi}{2}\ln2$。

**推导**：

1. **记号并用对称性**：$I=\displaystyle\int_0^{\pi/2}\ln\sin x\,dx$；由 $x\to\frac{\pi}{2}-x$ 得 $\displaystyle\int_0^{\pi/2}\ln\cos x\,dx=I$。
1. **积恒等式**：在 $\left[0,\frac{\pi}{2}\right]$ 上积分 $\ln\sin2x=\ln2+\ln\sin x+\ln\cos x$，得

   $$
   \int_0^{\pi/2}\ln\sin2x\,dx=\frac{\pi}{2}\ln2+2I
   $$

1. **左端换元**：令 $u=2x$，左端 $=\dfrac12\int_0^{\pi}\ln\sin u\,du$，而 $\displaystyle\int_0^{\pi}\ln\sin u\,du=2I$（由 $\sin(\pi-u)=\sin u$ 折半），故左端 $=I$。
1. **解出 $I$**：$I=\dfrac{\pi}{2}\ln2+2I$，即 $I=-\dfrac{\pi}{2}\ln2$。

$\displaystyle\int_0^{\pi/2}\ln\tan x\,dx=0$：因 $\ln\tan x=\ln\sin x-\ln\cos x$，两份积分都等于 $-\dfrac{\pi}{2}\ln2$，相减为零。

$\displaystyle\int_0^{1}\frac{\ln(1+x)}{1+x^2}dx=\frac{\pi}{8}\ln2$：先 $x=\tan t$（此时 $\dfrac{dx}{1+x^2}=dt$）得 $I=\displaystyle\int_0^{\pi/4}\ln(1+\tan t)\,dt$；再令 $t\to\frac{\pi}{4}-t$，用 $1+\tan\left(\frac{\pi}{4}-t\right)=\dfrac{2}{1+\tan t}$ 得 $I=\displaystyle\int_0^{\pi/4}\left[\ln2-\ln(1+\tan t)\right]dt=\frac{\pi}{4}\ln2-I$，故 $I=\dfrac{\pi}{8}\ln2$。

$\displaystyle\int_0^{\pi/2}x\cot x\,dx=\frac{\pi}{2}\ln2$：分部积分

$$
\int_0^{\pi/2}x\cot x\,dx=\left[x\ln\sin x\right]_0^{\pi/2}-\int_0^{\pi/2}\ln\sin x\,dx=-\left(-\frac{\pi}{2}\ln2\right)
$$

边界项在两端的极限为零，结果恰好接上一条 $\ln\sin$ 的定值。

**（五）几何面积型**：

$$
\int_{-r}^{r}\sqrt{r^2-x^2}\,dx=\frac{\pi r^2}{2},\qquad
\int_0^{a}\sqrt{ax-x^2}\,dx=\frac{\pi a^2}{8}\quad(r,a>0)
$$

后者是圆 $\left(x-\frac a2\right)^2+y^2=\left(\frac a2\right)^2$ 的上半部分。

**（六）分段技巧**：被积式含 $|f(x)|$、$\max/\min$、取整 $[x]$，或含参且符号随 $x$ 变化时，先找**变号点与整点**把区间切开，逐段化去绝对值或函数，再按区间可加性相加。

1. **含参绝对值**：设 $0\le x\le1$，被积式对 $t$ 的绝对值在 $t=x$ 处变号，

   $$
   \int_0^1(1-t)|x-t|\,dt=\int_0^{x}(1-t)(x-t)\,dt+\int_x^{1}(1-t)(t-x)\,dt
   $$

   $$
   =\left(\frac{x^2}{2}-\frac{x^3}{6}\right)+\left(\frac16-\frac{x}{2}+\frac{x^2}{2}-\frac{x^3}{6}\right)
   =\frac16-\frac{x}{2}+x^2-\frac{x^3}{3}
   $$

1. **$\max/\min$ 型**：$\sin x-\cos x=\sqrt2\sin\left(x-\frac{\pi}{4}\right)\ge0$ 当且仅当 $x\in\left[\frac{\pi}{4},\frac{5\pi}{4}\right]$，故在 $[0,2\pi]$ 上按此切开，

   $$
   \int_0^{2\pi}\max(\sin x,\cos x)\,dx=\int_0^{\pi/4}\cos x\,dx+\int_{\pi/4}^{5\pi/4}\sin x\,dx+\int_{5\pi/4}^{2\pi}\cos x\,dx
   $$

   $$
   =\frac{\sqrt2}{2}+\sqrt2+\frac{\sqrt2}{2}=2\sqrt2
   $$

1. **取整型**：$[x]$ 在每个整点跳变，按整点切开后每段上 $[x]$ 为常数，

   $$
   \int_0^{n}[x]\,dx=\sum_{k=0}^{n-1}k\cdot1=\frac{n(n-1)}{2}
   $$

## 反常积分

定积分要求积分区间有限且被积函数有界；放宽这两条即得反常积分。

1. **无穷限反常积分**：设 $f$ 在 $[a,+\infty)$ 上有定义，且对任意 $b>a$，$f$ 在 $[a,b]$ 上可积，则定义

   $$
   \int_a^{+\infty}f(x)\,dx=\lim_{b\to+\infty}\int_a^b f(x)\,dx
   $$

   若右端极限存在且有限，称无穷限反常积分**收敛**，否则**发散**。类似地：

   $$
   \int_{-\infty}^b f(x)\,dx=\lim_{a\to-\infty}\int_a^b f(x)\,dx
   $$

   若上下限均为无穷，则任取 $c\in\mathbb{R}$，拆为

   $$
   \int_{-\infty}^{+\infty}f(x)\,dx=\int_{-\infty}^c f(x)\,dx+\int_c^{+\infty}f(x)\,dx
   $$

   两部分都收敛才称原反常积分收敛（收敛性与 $c$ 的选取无关）。
1. **无界函数反常积分（瑕积分）**：设 $f$ 在 $(a,b]$ 上连续，且 $\lim_{x\to a^+}f(x)=\infty$（称 $a$ 为**瑕点**），则定义

   $$
   \int_a^b f(x)\,dx=\lim_{\varepsilon\to0^+}\int_{a+\varepsilon}^b f(x)\,dx
   $$

   若右端极限存在且有限，称瑕积分**收敛**，否则**发散**。瑕点在右端点 $b$ 时类似取 $\lim_{\varepsilon\to0^+}\int_a^{b-\varepsilon}f$。若瑕点 $c$ 在区间内部 $(a,b)$，则拆为

   $$
   \int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx
   $$

   两部分都收敛才称原瑕积分收敛。

**反常积分审敛法**：下文以无穷限端 $x\to+\infty$ 为例，假设所用函数在每个有限闭区间上可积；瑕积分在避开瑕点的闭区间上可积，比较时把极限改为趋近瑕点即可。

1. **先找反常端点**：找出无穷端点或瑕点。若有多个反常端点，先拆成若干积分并分别判断；每部分都收敛，原积分才收敛，不能依靠正负发散互相抵消。

1. **$p$ 积分：基本参照**：

   $$
   \boxed{\begin{aligned}
   &\int_1^{+\infty}\frac{dx}{x^p}\ \begin{cases}\text{收敛},&p>1,\\\text{发散},&p\le1;\end{cases}\\[3pt]
   &\int_0^1\frac{dx}{x^p}\ \begin{cases}\text{收敛},&p<1,\\\text{发散},&p\ge1.\end{cases}
   \end{aligned}}
   $$

   **推导**：$0<u<v$、$p\ne1$ 时，$\displaystyle\int_u^v x^{-p}\,dx=\frac{v^{1-p}-u^{1-p}}{1-p}$。令 $v\to+\infty$，要求 $p>1$；令 $u\to0^+$，要求 $p<1$。$p=1$ 时原函数是 $\ln x$，两端均发散。无穷远端需要衰减足够快，零点端需要增长不太快。

1. **比较判别法**：若充分大的 $x$ 满足 $0\le f(x)\le g(x)$，则

   $$
   \boxed{\begin{aligned}
   &\int_a^{+\infty}g\ \text{收敛}\ \Longrightarrow\ \int_a^{+\infty}f\ \text{收敛},\\
   &\int_a^{+\infty}f\ \text{发散}\ \Longrightarrow\ \int_a^{+\infty}g\ \text{发散}.
   \end{aligned}}
   $$

   即“小于收敛的，大于发散的”。**理由**：非负函数的截断积分随上限增大而不减；较大的有界则较小的有界，较小的无界则较大的无界。反常端点之前的有限区间按可积性假设处理。

   **例**：$x\ge1$ 时 $0<1/(x^2+1)\le1/x^2$。由于 $\int_1^\infty x^{-2}dx$ 收敛，故 $\int_1^\infty dx/(x^2+1)$ 收敛。

1. **极限比较法**：若 $f,g$ 在充分大的 $x$ 上为正，且

   $$
   \lim_{x\to+\infty}\frac{f(x)}{g(x)}=l,\qquad 0<l<+\infty,
   $$

   则 $\int_a^{+\infty}f\,dx$ 与 $\int_a^{+\infty}g\,dx$ **同敛散**。理由是充分大时 $f$ 夹在 $g$ 的两个正常数倍之间，应用比较判别法。特别地，$f\sim g$ 时两者同敛散，称为等价比较。

   若 $f/g\to0$：$\int g$ 收敛可推出 $\int f$ 收敛，但 $\int g$ 发散不能直接判断 $\int f$；若 $f/g\to+\infty$：$\int g$ 发散可推出 $\int f$ 发散，但 $\int g$ 收敛不能直接判断 $\int f$。

   **例**：$x\to+\infty$ 时 $1/(x^2+x)\sim1/x^2$，故 $\int_1^\infty dx/(x^2+x)$ 收敛。瑕点附近同理，将极限改为趋近瑕点并选取非负比较函数。

1. **绝对收敛与条件收敛**：若 $\int_a^{+\infty}|f(x)|\,dx$ 收敛，则称 $\int_a^{+\infty}f(x)\,dx$ **绝对收敛**，并且原积分必收敛；若原积分收敛但绝对值积分发散，则称**条件收敛**。
   对变号函数，可把积分理解为正、负部分的累加：取绝对值后，各部分都按正值计算，不再相互抵消。若这样仍收敛，就是绝对收敛；若取绝对值后发散，而原积分因正负部分抵消仍收敛，就是条件收敛。

   $$
   \boxed{\int_a^{+\infty}|f|\,dx\ \text{收敛}\quad\Longrightarrow\quad\int_a^{+\infty}f\,dx\ \text{收敛}}
   $$

   **理由**：若绝对值积分收敛，则对任意 $\varepsilon>0$，存在足够大的 $M$，使得只要 $B>A>M$，就有 $\int_A^B|f|\,dx<\varepsilon$。也就是说，积分区间整体移到足够远后，不论 $B-A$ 多长，这段绝对值积分都很小。由

   $$
   \left|\int_A^B f\,dx\right|\le\int_A^B|f|\,dx<\varepsilon
   $$

   可知原积分在足够靠后的任意一段上的增量也很小，因而截断积分趋于稳定，原积分收敛。若 $\int|f|$ 发散，不能据此断定原积分发散，还要检查原积分本身。

1. **狄利克雷判别法**：若 $F(A)=\int_a^A f(x)\,dx$ 对充分大的 $A$ 有界，且 $g(x)$ 单调趋于零，则

   $$
   \boxed{\int_a^{+\infty}f(x)g(x)\,dx\ \text{收敛}}
   $$

   即振荡因子的累计积分有界，而另一因子的权重单调趋于零。**例**：$\int_1^A\sin x\,dx=\cos1-\cos A$ 有界，$1/x$ 单调趋零，所以 $\int_1^\infty\sin x/x\,dx$ 收敛；其绝对值积分发散，因此条件收敛。

1. **阿贝尔判别法**：若 $\int_a^{+\infty}f(x)\,dx$ 收敛，且 $g(x)$ 单调有界，则

   $$
   \boxed{\int_a^{+\infty}f(x)g(x)\,dx\ \text{收敛}}
   $$

   与狄利克雷法相比，这里对 $f$ 的要求更强（积分须收敛），对 $g$ 的要求较弱（不必趋于零）。**理由**：单调有界的 $g$ 有有限极限 $L$，写成 $g=L+(g-L)$；第一部分是收敛积分的常数倍，第二部分可用狄利克雷法。

1. **方法选择**：先找端点；非负时优先比较 $p$ 积分或使用极限比较；变号时先试绝对收敛；绝对值积分发散而出现振荡因子时，可考虑狄利克雷或阿贝尔判别法。
   **例**：$|\sin x|/x^2\le1/x^2$，故 $\int_1^\infty\sin x/x^2\,dx$ 绝对收敛。

1. **柯西主值**：对于内部瑕点 $c\in(a,b)$，若对称挖去 $c$ 两侧相同宽度后有有限极限，定义

   $$
   \operatorname{PV}\!\int_a^b f(x)\,dx
   =\lim_{\varepsilon\to0^+}\left(\int_a^{c-\varepsilon}f(x)\,dx+\int_{c+\varepsilon}^b f(x)\,dx\right).
   $$

   主值要求对称方式截断；普通反常积分则要求两侧分别收敛。**例**：

   $$
   \operatorname{PV}\!\int_{-1}^{1}\frac{dx}{x}=0,
   \qquad \int_{-1}^{0}\frac{dx}{x}\ \text{与}\ \int_0^1\frac{dx}{x}\ \text{各自发散}.
   $$

   因此主值存在并不意味着普通反常积分收敛。对于整个实轴，也常用对称截断定义 $\operatorname{PV}\!\int_{-\infty}^{\infty}f=\lim_{R\to\infty}\int_{-R}^R f$；若还有内部瑕点，须另行明确处理。

**常用反常积分的值**：

$$
\int_0^{\infty}e^{-x^2}dx=\frac{\sqrt{\pi}}{2},\qquad
\int_0^{\infty}x^{n}e^{-x}\,dx=n!
$$

含衰减因子的一对（$a>0$）：

$$
\int_0^{\infty}e^{-ax}\cos bx\,dx=\frac{a}{a^2+b^2},\qquad
\int_0^{\infty}e^{-ax}\sin bx\,dx=\frac{b}{a^2+b^2}
$$

后一对与递推公式同法：连续分部两次，待求积分重新出现在右端，移到左边合并解出。

**$\Gamma$ 函数**：把 $\int_0^\infty x^ne^{-x}dx=n!$ 推广到非整数指标，得到

$$
\boxed{\Gamma(s)=\int_0^{\infty}x^{s-1}e^{-x}\,dx\quad(s>0)}
$$

1. **收敛性**：$s>0$ 时收敛。$x\to0$ 端要求 $x^{s-1}$ 可积，即 $s>0$；$x\to\infty$ 端由 $e^{-x}$ 压住幂函数，必收敛。
1. **递推**：$\boxed{\Gamma(s+1)=s\Gamma(s)}$。推导：取 $u=x^{s}$、$dv=e^{-x}dx$ 分部积分，

   $$
   \Gamma(s+1)=\int_0^{\infty}x^{s}e^{-x}dx=\Bigl[-x^{s}e^{-x}\Bigr]_0^{\infty}+s\int_0^{\infty}x^{s-1}e^{-x}dx=s\Gamma(s),
   $$

   边界项为零：$x\to\infty$ 时指数压住幂，$x\to0$ 时由 $s>0$ 保证 $x^{s}\to0$。
1. **整数值**：$\Gamma(1)=\int_0^\infty e^{-x}dx=1$，故 $\Gamma(n+1)=n!$；即上面那条 $\int_0^\infty x^ne^{-x}dx$ 的值就是 $\Gamma(n+1)$。
1. **半整数**：$\boxed{\Gamma\left(\tfrac12\right)=\sqrt{\pi}}$。推导：令 $x=t^2$（$dx=2t\,dt$），

   $$
   \Gamma\left(\tfrac12\right)=\int_0^{\infty}t^{-1}e^{-t^2}\,2t\,dt=2\int_0^{\infty}e^{-t^2}dt=\sqrt{\pi}.
   $$

1. **与递推表那一行的对应**：递推表里 $\int_0^1(\ln x)^n dx$ 那一行不是 $\Gamma$ 的原始形式，但换一个元就化过去了。取 $x=e^{-t}$（即 $t=-\ln x$、$dx=-e^{-t}dt$；$x$ 从 $0$ 变到 $1$ 时 $t$ 从 $+\infty$ 变到 $0$），

   $$
   \int_0^1(\ln x)^n dx=\int_{+\infty}^{0}(-t)^n\bigl(-e^{-t}\bigr)dt=(-1)^n\int_0^{\infty}t^{n}e^{-t}dt=(-1)^n\Gamma(n+1)=(-1)^nn!,
   $$

   其中 $(-t)^n$ 与上下限颠倒各带来一个负号，合起来正好是 $(-1)^n$。于是该行的递推

   $$
   I_n=-nI_{n-1},\qquad I_0=\int_0^1 dx=1
   $$

## 定积分应用

下列面积和体积公式默认区域满足所述几何条件且不重复计数。

1. 平面面积：直角坐标 $S=\int_a^b|f(x)-g(x)|\,dx$；极坐标 $S=\frac{1}{2}\int_\alpha^\beta r^2(\theta)\,d\theta$（区域被不重复扫过一次）；正向（逆时针）简单闭曲线围成 $S=\frac{1}{2}\oint(x\,dy-y\,dx)$，反向时取负或取绝对值。
1. 平行截面已知的立体体积：$V=\int_a^b A(x)\,dx$，$A(x)$ 为垂直于 $x$ 轴的截面面积。
1. 旋转体体积（绕 $x$ 轴）：$V=\pi\int_a^b[f(x)]^2\,dx$，即把截面 $A(x)=\pi f^2(x)$ 代入上一条。
1. 旋转体体积（绕 $y$ 轴，柱壳法）：对 $0\le a<b$、介于 $y=0$ 与 $y=f(x)$ 之间的区域，$V=2\pi\int_a^b x\,|f(x)|\,dx$。窄条转出半径 $x$、高 $|f(x)|$、厚 $dx$ 的薄柱壳，故 $dV=2\pi x|f(x)|dx$；区域跨越旋转轴时应避免重复计算。
1. 旋转曲面面积（绕 $x$ 轴）：$S=2\pi\int_a^b|f(x)|\sqrt{1+[f'(x)]^2}\,dx=2\pi\int_C |y|\,ds$。面积微元是周长 $2\pi|y|$ 与弧长微元 $ds$ 之积。
1. 弧长：直角坐标 $s=\int_a^b\sqrt{1+[f'(x)]^2}\,dx$；参数式 $s=\int_\alpha^\beta\sqrt{x'^2(t)+y'^2(t)}\,dt$；极坐标 $s=\int_\alpha^\beta\sqrt{r^2+r'^2}\,d\theta$。
1. **帕普斯（古尔丁）定理**：平面图形（面积 $A$、形心到旋转轴的距离 $\bar y$）绕同平面内不与它相交的轴旋转，则

   $$
   \boxed{V=2\pi\bar y\,A}
   $$

   边界曲线（长 $L$、形心到轴的距离同为 $\bar y$）转出的曲面面积为

   $$
   \boxed{S=2\pi\bar y\,L}
   $$

   推导：把图形按平行于轴的窄条切开，绕轴转出的正是柱壳，$dV=2\pi y\,dA$，积分即

   $$
   V=2\pi\int_A y\,dA=2\pi\Bigl(\frac{1}{A}\int_A y\,dA\Bigr)A=2\pi\bar y A,
   $$

   中间括号内即形心的纵坐标定义 $\bar y=\frac{1}{A}\int_A y\,dA$。曲面面积同理，把 $dA$ 换成弧长微元 $ds$：$S=2\pi\int_C y\,ds=2\pi\bar y L$。
   用法上是把"积分"换成"周长 $\times$ 形心路径长"：$V=A\cdot 2\pi\bar y$。例：半径 $r$ 的圆（形心距轴 $\bar y=d$）绕轴转出圆环体，$V=2\pi d\cdot\pi r^2=2\pi^2r^2d$。
