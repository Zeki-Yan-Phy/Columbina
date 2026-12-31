export const calculusGraphRelations = {
  internal: {
    "C1—C2": [
      [
        "C1 → C2",
        "最值定理证明罗尔定理。函数在闭区间连续、内部可导且两端函数值相等。非常值情形下至少有一个最值在内部取得，再利用内部极值处导数为零。",
        [
          [
            "闭区间连续函数性质",
            "mathematics/calculus/functions-limits-continuity",
            "连续性与闭区间性质",
          ],
          ["罗尔定理证明", "mathematics/calculus/differential-calculus", "微分中值定理"],
        ],
      ],
    ],
    "C1—C4": [
      [
        "C1 → C4",
        "一致连续证明连续函数可积。闭有界区间上的连续函数一致连续，使足够细分割中各小区间的振幅能够统一控制，进而使达布上下和之差任意小。",
        [
          ["一致连续定理", "mathematics/calculus/functions-limits-continuity", "一致连续"],
          ["可积性判据", "mathematics/calculus/integral-calculus", "定积分的定义与可积性"],
        ],
      ],
    ],
    "C2—C3": [
      [
        "C2 → C3",
        "原函数唯一到常数与换元积分。在同一区间上，两个原函数之差导数为零，由拉格朗日中值定理推出只差常数。复合函数求导法则反向构成第一类换元积分法。",
        [
          ["中值定理推论", "mathematics/calculus/differential-calculus", "微分中值定理"],
          ["原函数性质", "mathematics/calculus/indefinite-integral", "不定积分定义"],
          ["链式法则", "mathematics/calculus/differential-calculus", "导数的定义与求导法则"],
          ["换元法", "mathematics/calculus/indefinite-integral", "换元法与分部积分法"],
        ],
      ],
    ],
    "C2—C5": [
      [
        "C2 → C5",
        "费马引理参与达布定理证明。对导函数两端值之间的数 $\\mu$，构造 $g(x)=f(x)-\\mu x$。端点导数符号排除端点最小值，再由内点极值的必要条件得到 $f'(\\xi)=\\mu$。",
        [
          [
            "中值定理中的内点极值论证",
            "mathematics/calculus/differential-calculus",
            "微分中值定理",
          ],
          ["达布定理证明", "mathematics/calculus/concept-relations", "达布定理导函数的介值定理"],
        ],
      ],
    ],
    "C3—C5": [
      [
        "C5 → C3",
        "利用导函数介值性排除原函数。导函数具有介值性，因此在区间内部存在跳跃或可去间断点的函数不能是某个函数的导数。介值性只是必要条件。",
        [
          ["达布定理及推论", "mathematics/calculus/concept-relations", "达布定理导函数的介值定理"],
          ["原函数定义与存在性", "mathematics/calculus/indefinite-integral", "不定积分定义"],
        ],
      ],
    ],
    "C4—C5": [
      [
        "C4 → C5",
        "变上限积分判定原函数存在性。对黎曼可积函数，变上限积分的导数是否处处等于被积函数，是判断其是否有原函数的关键。仅知道变上限积分可导并不充分。",
        [
          ["基本定理适用范围", "mathematics/calculus/integral-calculus", "微积分基本定理"],
          ["判据与反例", "mathematics/calculus/concept-relations", "概念之间的关系"],
        ],
      ],
    ],
    "C2—C6": [
      [
        "C2 → C6",
        "链式法则将二阶方程降阶。对不显含自变量 $x$ 的二阶方程，局部以 $y$ 为自变量，令 $p=y'$，得到 $y''=p\\,dp/dy$。需注意常值解及 $y'=0$ 的转折点。",
        [
          ["链式法则", "mathematics/calculus/differential-calculus", "导数的定义与求导法则"],
          [
            "可降阶方程",
            "mathematics/calculus/ordinary-differential-equations",
            "可降阶的高阶方程",
          ],
        ],
      ],
    ],
    "C3—C6": [
      [
        "C3 → C6",
        "求原函数解决变量分离和积分因子问题。对 $y'=f(x)g(y)$，在 $g(y)\\ne0$ 的区间分离变量后积分，另查被除掉的常值解。一阶线性方程的积分因子也需要求原函数。",
        [
          ["不定积分", "mathematics/calculus/indefinite-integral", "不定积分定义"],
          [
            "变量分离",
            "mathematics/calculus/ordinary-differential-equations",
            "一阶方程的变量分离与换元",
          ],
          [
            "积分因子",
            "mathematics/calculus/ordinary-differential-equations",
            "一阶线性方程与伯努利方程",
          ],
        ],
      ],
    ],
    "C4—C6": [
      [
        "C4 → C6",
        "定积分构造全微分方程的势函数。在矩形区域内，$M,N$ 有连续一阶偏导且 $M_y=N_x$，利用两段定积分构造 $u(x,y)$，再由微积分基本定理验证 $u_x=M,u_y=N$。",
        [
          ["微积分基本定理", "mathematics/calculus/integral-calculus", "微积分基本定理"],
          ["势函数构造", "mathematics/calculus/ordinary-differential-equations", "全微分方程"],
        ],
      ],
    ],
    "C4—C8": [
      [
        "C4 → C8",
        "固定下限的积分为何不能随意与求导约去。取 $D^{-1}f=\\int_{x_0}^x f(t)\\,dt$。连续 $f$ 满足 $DD^{-1}f=f$，而 $f\\in C^1$ 时 $D^{-1}Df=f-f(x_0)$，积分无法恢复被消去的常数。",
        [
          ["基本定理", "mathematics/calculus/integral-calculus", "微积分基本定理"],
          ["基本逆算子", "mathematics/calculus/ordinary-differential-equations-3", "逆微分算子"],
        ],
      ],
    ],
    "C6—C7": [
      [
        "C7 → C6",
        "在系数连续的区间，二阶齐次方程的两个独立解具有非零朗斯基行列式。这保证用常数变易法求两个待定函数的导数时，系数方程有唯一解。",
        [
          [
            "朗斯基行列式",
            "mathematics/calculus/ordinary-differential-equations-2",
            "齐次线性微分方程组的解空间",
          ],
          [
            "常数变易法",
            "mathematics/calculus/ordinary-differential-equations",
            "二阶变系数方程与解法",
          ],
        ],
      ],
      [
        "C6 → C7",
        "对三角形的一阶系统，可以先求独立的一阶方程，再把解代入下一行，依次用一阶线性方程的积分因子法求解。",
        [
          [
            "积分因子",
            "mathematics/calculus/ordinary-differential-equations",
            "一阶线性方程与伯努利方程",
          ],
          [
            "三角系统",
            "mathematics/calculus/ordinary-differential-equations-2",
            "变系数线性微分方程组的求解",
          ],
        ],
      ],
    ],
    "C7—C8": [
      [
        "C7 → C8",
        "初值唯一性与解空间维数保证算子法完备。将高阶方程写成一阶系统。最高阶系数非零、标准化后的系数与右端连续时，初值问题唯一，齐次解空间为 $n$ 维，因此 $n$ 个独立解构成完整通解。",
        [
          [
            "存在唯一性",
            "mathematics/calculus/ordinary-differential-equations-2",
            "线性微分方程组",
          ],
          [
            "解空间维数",
            "mathematics/calculus/ordinary-differential-equations-2",
            "齐次线性微分方程组的解空间",
          ],
          ["零初值", "mathematics/calculus/ordinary-differential-equations-3", "逆微分算子"],
          ["齐次通解", "mathematics/calculus/ordinary-differential-equations-3", "指数移位定理"],
        ],
      ],
    ],
  },
  cross: {
    X11: {
      pair: ["L7", "C7"],
      details: [
        [
          "L7 → C7",
          "对实常系数齐次系统 $\\mathbf{x}^{\\prime}=A\\mathbf{x}$，若 $A$ 具有完整的实特征向量基，将这些特征向量组成可逆常矩阵 $P$。作换元 $\\mathbf{x}=P\\mathbf{z}$，便有：\n\n$$\\mathbf{z}^{\\prime}=(P^{-1}AP)\\mathbf{z}=D\\mathbf{z}.$$\n\n$D$ 为对角矩阵，各分量可以独立求解。缺少完整特征基时，不能直接使用这种对角解耦方法。",
          [
            ["可对角化条件及步骤", "mathematics/linear-algebra/eigenvalues", "可对角化的充要条件"],
            [
              "换基与解耦",
              "mathematics/calculus/ordinary-differential-equations-2",
              "常系数齐次线性微分方程组的求解",
            ],
          ],
        ],
      ],
    },
    X12: {
      pair: ["L9", "C9"],
      details: [
        [
          "L9 → C9",
          "二次曲面方程的二次部分可用实对称矩阵表示。用标准正交特征基选择坐标轴，二次部分就没有交叉项，坐标轴给出主轴方向。\n\n化简整个曲面方程仍需考虑一次项和常数项。沿零特征值方向的一次项一般不能靠平移该方向的坐标消去。",
          [
            ["正交变换法", "mathematics/linear-algebra/quadratic-forms", "二次型的标准形"],
            ["二次曲面坐标变换", "mathematics/calculus/space-geometry", "坐标变换"],
            ["零特征值方向", "mathematics/calculus/space-geometry", "坐标变换"],
          ],
        ],
      ],
    },
  },
}
