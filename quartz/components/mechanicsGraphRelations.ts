// Remaining mechanics relations approved for the local graph trial.
export const mechanicsGraphRelations = {
  internal: {
    "M1—M2": [
      [
        "M1 → M2",
        "加速度分解建立动力学方程。将极坐标加速度分解代入牛顿第二定律，得到径向与横向方程。要求惯性系、质量恒定、$r>0$。旋转参考系的加速度变换还解释科里奥利项的来源",
        [
          ["平面极坐标", "physics/mechanics/kinematics", "不同坐标系下的运动分解"],
          ["坐标表示", "physics/mechanics/particle-dynamics", "牛顿运动定律"],
          ["旋转参考系", "physics/mechanics/particle-dynamics", "非惯性系与惯性力"],
        ],
      ],
    ],
    "M2—M4": [
      [
        "M2 → M4",
        "单质点动力学推广为质点系动量定理。对固定成员、各质量不变的质点系逐个求和，内力成对抵消，总动量变化由合外力决定",
        [
          ["牛顿定律", "physics/mechanics/particle-dynamics", "牛顿运动定律"],
          ["质点系动量定理", "physics/mechanics/particle-systems", "动量定理与动量守恒"],
        ],
      ],
    ],
    "M2—M7": [
      [
        "M2 → M7",
        "中心力运动方程导出轨道方程和面积定律。中心力横向分量为零，得到 $mr^2\\dot\\theta=L$。对固定引力中心、$r>0$、$L\\ne0$ 的运动，令 $u=1/r$，以极角换元得到轨道方程",
        [
          ["中心力与面积速度", "physics/mechanics/particle-dynamics", "牛顿运动定律"],
          ["比内公式", "physics/mechanics/gravitation", "椭圆与轨道方程"],
          ["面积定律", "physics/mechanics/gravitation", "面积速率与面积定律"],
        ],
      ],
    ],
    "M2—M9": [
      [
        "M2 → M9",
        "牛顿第二定律建立振动和弦波方程。对线性回复力、阻尼与周期驱动力列受迫振动方程。进一步对均匀弦微元进行受力分析，在恒张力、小斜率近似下推导波动方程",
        [
          ["牛顿第二定律", "physics/mechanics/particle-dynamics", "牛顿运动定律"],
          ["受迫振动", "physics/mechanics/oscillations-and-waves", "受迫振动稳态解与共振"],
          ["弦元受力", "physics/mechanics/oscillations-and-waves", "机械波与波动方程"],
        ],
      ],
    ],
    "M2—M10": [
      [
        "M2 → M10",
        "牛顿第二定律建立理想流体欧拉方程。对跟随流体运动的微元，合并压强产生的面力和体力，令其等于质量乘随体加速度。忽略黏性，是否不可压缩需另行判断",
        [
          ["牛顿第二定律", "physics/mechanics/particle-dynamics", "牛顿运动定律"],
          ["欧拉方程", "physics/mechanics/elasticity-and-fluids", "理想流体动力学"],
        ],
      ],
    ],
    "M3—M4": [
      [
        "M3 → M4",
        "逐质点累加得到质点系动能定理。将单质点动能定理相加，区分外力功与内力功。等大反向内力的作用点位移不同，其功一般不能直接抵消",
        [
          ["动能定理", "physics/mechanics/work-and-energy", "功功率与动能定理"],
          ["质点系动能定理", "physics/mechanics/particle-systems", "质点系的动能定理"],
        ],
      ],
    ],
    "M3—M7": [
      [
        "M3 → M7",
        "有效势能判定圆轨道稳定性。固定角动量，将径向运动化为等效的一维保守运动，在有效势极小点附近线性化，得到圆轨道附近的径向小振动频率",
        [
          ["稳定性与小振动", "physics/mechanics/work-and-energy", "平衡点与稳定性"],
          ["有效势", "physics/mechanics/gravitation", "有效势能拱点与轨道形状"],
          ["圆轨道小振动", "physics/mechanics/gravitation", "圆轨道小振动与周期定律"],
        ],
      ],
    ],
    "M3—M10": [
      [
        "M3 → M10",
        "元功积分计算弹性储能。缓慢、无耗散加载且动能变化可忽略时，外力功转化为弹性储能。在线弹性单轴加载中对 $\\sigma\\,d\\varepsilon$ 积分，得到储能密度 $\\sigma\\varepsilon/2$",
        [
          ["元功与功", "physics/mechanics/work-and-energy", "功功率与动能定理"],
          ["弹性储能", "physics/mechanics/elasticity-and-fluids", "弹性势能"],
        ],
      ],
    ],
    "M4—M5": [
      [
        "M4 ↔ M5",
        "固定物质系统推导变质量方程及连续质心。M4→M5，跟踪主体和喷出物构成的同一批物质，计入外力冲量，得到 $m\\dot{\\mathbf v}=\\mathbf F+\\mathbf u\\dot m$，其中流出时 $\\dot m<0$。M5→M4，通过质量微元将质心求和推广为积分",
        [
          ["动量定理", "physics/mechanics/particle-systems", "动量定理与动量守恒"],
          ["变质量方程推导", "physics/mechanics/variable-mass", "变质量方程"],
          ["质量微元", "physics/mechanics/variable-mass", "质量微元定义"],
          ["连续分布质心", "physics/mechanics/particle-systems", "质心及其运动"],
        ],
      ],
    ],
    "M4—M6": [
      [
        "M4 → M6",
        "动量守恒与约化质量解决碰撞问题。碰撞期间外冲量可忽略时，用动量守恒和恢复系数求一维对心碰撞速度；再用质心系动能分解，以约化质量计算相对运动的能量损失",
        [
          ["动量守恒", "physics/mechanics/particle-systems", "动量定理与动量守恒"],
          ["约化质量", "physics/mechanics/particle-systems", "质心系与柯尼希定理"],
          ["碰撞速度", "physics/mechanics/collisions", "恢复系数与碰撞速度"],
          ["能量损失", "physics/mechanics/collisions", "碰撞能量损失"],
        ],
      ],
    ],
    "M4—M7": [
      [
        "M4 → M7",
        "约化质量简化二体问题、角动量守恒证明面积定律。孤立二体系统通过质心和相对坐标，将相对运动写成约化质量对应的单体问题。中心力对力心的力矩为零，角动量守恒给出等面积定律",
        [
          ["约化质量", "physics/mechanics/particle-systems", "质心系与柯尼希定理"],
          ["二体相对运动", "physics/mechanics/gravitation", "二体相对运动方程"],
          ["角动量定理", "physics/mechanics/particle-systems", "角动量力矩与守恒定律"],
          ["面积定律", "physics/mechanics/gravitation", "面积速率与面积定律"],
        ],
      ],
    ],
    "M5—M10": [
      [
        "M5 → M10",
        "质量流量推广为连续性方程。从均匀垂直穿过截面的 $\\rho vS$，推广到有方向的截面质量流量积分。定常、无泄漏时各截面质量流量相等，体积流量相等还需相应密度条件",
        [
          ["质量流量与动量流量", "physics/mechanics/variable-mass", "连续体模型"],
          ["流量与连续性方程", "physics/mechanics/elasticity-and-fluids", "流体运动与质量守恒"],
        ],
      ],
    ],
    "M8—M9": [
      [
        "M8 → M9",
        "定轴转动方程计算复摆与扭摆频率。由定轴转动方程建立角位移方程。复摆使用小角度近似，扭摆要求线性回复力矩，在忽略阻尼时得到简谐振动频率",
        [
          ["定轴转动动力学", "physics/mechanics/rigid-body-dynamics", "定轴转动的动力学与守恒量"],
          ["复摆和扭摆", "physics/mechanics/oscillations-and-waves", "简谐振动的描述与能量"],
        ],
      ],
    ],
  },
  cross: {
    X01: {
      pair: ["C2", "M1"],
      details: [
        [
          "C2 → M1",
          "对速度非零且曲率有定义的光滑平面轨迹，切线方向随弧长变化。用链式法则把切线方向随弧长的变化率换算成随时间的变化率，再得到法向加速度：\n\n$$\\left|\\frac{d\\varphi}{dt}\\right|=\\frac{v}{\\rho},\\qquad a_n=\\frac{v^2}{\\rho}.$$",
          [
            ["链式法则", "mathematics/calculus/differential-calculus", "导数的定义与求导法则"],
            ["曲率", "mathematics/calculus/differential-calculus", "导数应用"],
            ["曲率与自然坐标加速度", "physics/mechanics/kinematics", "不同坐标系下的运动分解"],
          ],
        ],
      ],
    },
    X06: {
      pair: ["C9", "M8"],
      details: [
        [
          "C9 → M8",
          "用叉积的拉格朗日恒等式改写惯量张量的二次型。只要质量非负且惯量积分存在，就有：\n\n$$\\mathbf{a}^{\\mathsf T}\\mathbf{I}_O\\mathbf{a}=\\int|\\mathbf{r}\\times\\mathbf{a}|^2\\,dm\\ge0.$$\n\n某些质量分布和轴方向可取等号，因此这里得到半正定性。",
          [
            ["拉格朗日恒等式", "mathematics/calculus/space-geometry", "矢量的矢量积"],
            ["惯量张量半正定性", "physics/mechanics/rigid-body-dynamics", "惯量张量与惯性主轴"],
          ],
        ],
      ],
    },
    X07: {
      pair: ["L5", "M10"],
      details: [
        [
          "L5 → M10",
          "令 $\\mathbf{n}$ 为截面单位外法向，$\\mathbf{t}$ 为应力矢量。把 $\\mathbf{t}$ 投影到法向得到有符号正应力，减去法向分量得到切应力矢量：\n\n$$\\sigma_n=\\mathbf{t}\\cdot\\mathbf{n},\\qquad \\boldsymbol{\\tau}=\\mathbf{t}-\\sigma_n\\mathbf{n}.$$",
          [
            [
              "一维子空间上的正交投影",
              "mathematics/linear-algebra/vector-spaces",
              "正交基正交投影与正交补",
            ],
            ["正应力与切应力", "physics/mechanics/elasticity-and-fluids", "连续介质与应力"],
          ],
        ],
      ],
    },
  },
}
