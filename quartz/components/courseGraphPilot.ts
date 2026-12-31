export const courseGraphPilot = {
  chapters: {
    C1: [
      "mathematics/calculus/functions-limits-continuity",
      "函数、极限与连续",
      "函数、极限与连续",
    ],
    C2: ["mathematics/calculus/differential-calculus", "一元微分学", "一元微分学"],
    C3: ["mathematics/calculus/indefinite-integral", "不定积分", "一元积分学·不定积分"],
    C4: ["mathematics/calculus/integral-calculus", "定积分", "一元积分学·定积分"],
    C5: [
      "mathematics/calculus/concept-relations",
      "微积分概念关系",
      "概念关系总览：连续、可导、可积、光滑、原函数",
    ],
    C6: ["mathematics/calculus/ordinary-differential-equations", "常微分方程Ⅰ", "常微分方程Ⅰ"],
    C7: ["mathematics/calculus/ordinary-differential-equations-2", "常微分方程Ⅱ", "常微分方程Ⅱ"],
    C8: ["mathematics/calculus/ordinary-differential-equations-3", "常微分方程Ⅲ", "常微分方程Ⅲ"],
    C9: ["mathematics/calculus/space-geometry", "空间几何与矢量代数", "空间解析几何与矢量代数"],
    M1: ["physics/mechanics/kinematics", "质点运动学", "质点运动学"],
    M2: ["physics/mechanics/particle-dynamics", "质点动力学", "质点动力学与非惯性系"],
    M3: ["physics/mechanics/work-and-energy", "功与能", "功、能与保守力"],
    M4: ["physics/mechanics/particle-systems", "质点系与质心", "质点系动力学与质心系"],
    M5: ["physics/mechanics/variable-mass", "变质量与连续体", "变质量系统与连续体"],
    M6: ["physics/mechanics/collisions", "碰撞理论", "碰撞理论"],
    M7: ["physics/mechanics/gravitation", "引力与开普勒定律", "万有引力与开普勒定律"],
    M8: ["physics/mechanics/rigid-body-dynamics", "刚体力学", "刚体力学"],
    M9: ["physics/mechanics/oscillations-and-waves", "振动与波", "振动与波"],
    M10: ["physics/mechanics/elasticity-and-fluids", "弹性体与流体", "弹性体力学与流体力学"],
  },
  internal: {
    "C3—C4": [
      [
        "C4 → C3",
        "连续函数的变上限积分提供一个原函数。由微积分基本定理，变上限积分的导数等于被积函数。",
        [
          ["原函数存在性", "mathematics/calculus/indefinite-integral", "不定积分定义"],
          ["基本定理", "mathematics/calculus/integral-calculus", "微积分基本定理"],
        ],
      ],
      [
        "C3 → C4",
        "同一函数的原函数只差一个常数。在牛顿—莱布尼茨公式中，任取一个原函数计算两端的函数值之差，常数项会相消。",
        [
          ["原函数之差", "mathematics/calculus/indefinite-integral", "不定积分定义"],
          ["端值公式", "mathematics/calculus/integral-calculus", "微积分基本定理"],
        ],
      ],
    ],
    "C6—C8": [
      [
        "C8 → C6",
        "微分算子解释共振修正。常系数方程右端为 $e^{ax}Q_r(x)$，若 $a$ 是特征多项式的 $m$ 重根，移位后出现 $D^m$，说明待定系数试解为何需要额外乘 $x^m$",
        [
          [
            "共振修正的理由",
            "mathematics/calculus/ordinary-differential-equations-3",
            "微分算子法与待定系数法的联系",
          ],
          [
            "待定系数法",
            "mathematics/calculus/ordinary-differential-equations",
            "二阶常系数线性方程",
          ],
        ],
      ],
    ],
    "M2—M3": [
      [
        "M2 → M3",
        "牛顿第二定律推导动能定理。对惯性系中的恒质量质点，将合力与位移元点乘，得到 $\\mathbf F\\cdot d\\mathbf r=d(mv^2/2)$，积分后得到合力功等于动能变化",
        [
          ["牛顿第二定律", "physics/mechanics/particle-dynamics", "牛顿运动定律"],
          ["动能定理", "physics/mechanics/work-and-energy", "功功率与动能定理"],
        ],
      ],
    ],
    "M3—M9": [
      [
        "M3 → M9",
        "势能曲率确定小振动的等效刚度。若 $U'(x_0)=0$ 且 $U''(x_0)>0$，小位移下可取 $k=U''(x_0)$。",
        [
          ["小振动", "physics/mechanics/work-and-energy", "平衡点与稳定性"],
          ["平衡附近振动", "physics/mechanics/oscillations-and-waves", "简谐振动的描述与能量"],
        ],
      ],
      [
        "M3 → M9",
        "有阻尼的受迫振动达到稳态后，驱动力的周期平均功率补偿阻尼耗散。",
        [
          ["功率", "physics/mechanics/work-and-energy", "功功率与动能定理"],
          ["稳态功率", "physics/mechanics/oscillations-and-waves", "受迫振动稳态解与共振"],
        ],
      ],
    ],
    "M4—M8": [
      [
        "M4 → M8",
        "冲量矩定理与柯尼希定理应用于刚体。固定轴情况下，将角动量定理在时间上积分并投影到转轴，得到定轴冲量矩定理。平面运动时，将刚体动能分为质心平动和绕质心转动两部分",
        [
          ["冲量矩定理", "physics/mechanics/particle-systems", "角动量力矩与守恒定律"],
          ["定轴形式", "physics/mechanics/rigid-body-dynamics", "定轴冲量矩定理"],
          ["柯尼希定理", "physics/mechanics/particle-systems", "质心系与柯尼希定理"],
          ["平面运动", "physics/mechanics/rigid-body-dynamics", "平面运动与纯滚动"],
        ],
      ],
    ],
  },
  cross: {
    X02: {
      pair: ["C2", "M3"],
      details: [
        [
          "C2 → M3",
          "对一维保守系统，在平衡点 $x_0$ 有 $U\\prime(x_0)=0$。势能可作二阶泰勒展开时，令 $\\xi=x-x_0$，得到：\n\n$$U(x_0+\\xi)=U(x_0)+\\tfrac12U^{\\prime\\prime}(x_0)\\xi^2+o(\\xi^2).$$\n\n二阶导数大于零时是稳定平衡，小于零时是不稳定平衡。二阶导数为零时，这个判据无法确定稳定性。",
          [
            ["泰勒公式", "mathematics/calculus/differential-calculus", "泰勒公式"],
            ["势能展开与稳定性", "physics/mechanics/work-and-energy", "平衡点与稳定性"],
          ],
        ],
      ],
    },
    X03: {
      pair: ["C4", "M9"],
      details: [
        [
          "C4 → M9",
          "取平衡位置为势能零点，理想弹簧的回复力为 $F(s)=-ks$，其中 $k$ 为常量。通过变力功积分求势能：\n\n$$U(x)=-\\int_0^x F(s)\\,ds=\\tfrac12 kx^2.$$",
          [
            ["定积分的定义", "mathematics/calculus/integral-calculus", "定积分的定义与可积性"],
            ["牛顿—莱布尼茨公式", "mathematics/calculus/integral-calculus", "微积分基本定理"],
            ["谐振子势能积分", "physics/mechanics/oscillations-and-waves", "简谐振动的描述与能量"],
            ["保守力与势能", "physics/mechanics/work-and-energy", "保守力与势能"],
          ],
        ],
      ],
    },
    X04: {
      pair: ["C6", "M9"],
      details: [
        [
          "C6 → M9",
          "对线性回复力、线性阻尼、没有外部驱动的振子，运动方程和特征根为：\n\n$$\\ddot x+2\\gamma\\dot x+\\omega_0^2x=0,\\qquad r=-\\gamma\\pm\\sqrt{\\gamma^2-\\omega_0^2}.$$\n\n当 $0<\\gamma<\\omega_0$ 时，共轭复根对应欠阻尼振荡。$\\gamma=\\omega_0$ 时，二重实根对应临界阻尼。$\\gamma>\\omega_0$ 时，两个不同的负实根对应过阻尼。",
          [
            [
              "二阶常系数线性方程",
              "mathematics/calculus/ordinary-differential-equations",
              "二阶常系数线性方程",
            ],
            ["阻尼振动", "physics/mechanics/oscillations-and-waves", "阻尼振动"],
          ],
        ],
      ],
    },
    X05: {
      pair: ["C9", "M4"],
      details: [
        [
          "C9 → M4",
          "力矩是位矢和力的叉积。其模长由叉积公式得到 $|\\boldsymbol\\tau|=rF\\sin\\theta=Fd$，其中 $d$ 是参考点到力的作用线的垂直距离。方向由右手定则确定。",
          [
            ["矢量积", "mathematics/calculus/space-geometry", "矢量的矢量积"],
            ["角动量、力矩与力臂", "physics/mechanics/particle-systems", "角动量力矩与守恒定律"],
          ],
        ],
        [
          "C9 → M4",
          "计算连续分布的质心时，半球可用球坐标表示边界，圆锥可用柱坐标表示边界。使用数学章节给出的坐标变换时，需要核对原点、极轴和角度约定。",
          [
            ["柱坐标", "mathematics/calculus/space-geometry", "柱坐标定义"],
            ["球坐标", "mathematics/calculus/space-geometry", "球坐标定义"],
            ["实心半球质心", "physics/mechanics/particle-systems", "质心及其运动"],
            ["实心圆锥质心", "physics/mechanics/particle-systems", "质心及其运动"],
          ],
        ],
      ],
    },
    X08: {
      pair: ["L7", "M8"],
      details: [
        [
          "L7 → M8",
          "刚体的角动量由惯量张量作用在角速度上。当非零角速度与角动量平行时，该方向是惯量张量的特征向量方向，对应的特征值就是主惯量。惯量张量为实对称矩阵，可选取三个互相正交的主轴。重特征值对应空间中的主轴选择可能不唯一。",
          [
            ["特征值定义", "mathematics/linear-algebra/eigenvalues", "特征值特征向量与特征方程"],
            [
              "实对称矩阵正交对角化",
              "mathematics/linear-algebra/eigenvalues",
              "正交化与实对称矩阵的对角化",
            ],
            ["主轴与主惯量", "physics/mechanics/rigid-body-dynamics", "惯量张量与惯性主轴"],
            ["惯量张量正交对角化", "physics/mechanics/rigid-body-dynamics", "惯量张量与惯性主轴"],
          ],
        ],
      ],
    },
    X09: {
      pair: ["L7", "M9"],
      details: [
        [
          "L7 → M9",
          "对正文中的无阻尼等质量双振子，代入共同频率的振动形式得到：\n\n$$K\\mathbf{a}=m\\omega^2\\mathbf{a},\\qquad \\det(K-m\\omega^2 I)=0.$$\n\n特征值给出 $m\\omega^2$，非零特征向量 $\\mathbf{a}$ 给出两个物块的相对振幅和运动方向。正文得到同相模态与反相模态。",
          [
            ["特征方程", "mathematics/linear-algebra/eigenvalues", "特征值特征向量与特征方程"],
            ["求特征向量", "mathematics/linear-algebra/eigenvalues", "特征值与特征向量的性质"],
            ["二自由度振动", "physics/mechanics/oscillations-and-waves", "二自由度振动"],
            ["同相与反相模态", "physics/mechanics/oscillations-and-waves", "二自由度振动"],
          ],
        ],
      ],
    },
    X10: {
      pair: ["L7", "M10"],
      details: [
        [
          "L7 → M10",
          "截面切应力为零时，应力矢量平行于截面单位法向 $\\mathbf{n}$，满足 $\\boldsymbol{\\sigma}\\mathbf{n}=\\lambda\\mathbf{n}$。特征值是主应力，特征向量方向是主方向。实对称应力张量可正交对角化，重特征值对应的主方向可能不唯一。",
          [
            ["正交对角化", "mathematics/linear-algebra/eigenvalues", "正交化与实对称矩阵的对角化"],
            ["主应力与主方向", "physics/mechanics/elasticity-and-fluids", "应力张量与主应力"],
            ["纯剪切", "physics/mechanics/elasticity-and-fluids", "应力矩阵与主应力-纯剪切"],
          ],
        ],
      ],
    },
  },
}
