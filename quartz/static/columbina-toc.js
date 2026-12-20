;(() => {
  let entries = []
  let current
  let frame
  const narrow = window.matchMedia("(width < 1100px)")
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
  const directoryAnimations = new WeakMap()

  // Quartz toggles the collapsed state itself. Animate the measured list height
  // after its click handler, including the margins that disappear on collapse.
  document.addEventListener("click", (event) => {
    const button = event.target.closest?.(".toc-header, .desktop-explorer")
    const list = button?.matches(".desktop-explorer")
      ? button.closest(".explorer")?.querySelector(".explorer-content")
      : button?.nextElementSibling
    if (!list?.matches(".toc-content, .explorer-content") || reducedMotion.matches) return

    const measure = () => {
      const style = getComputedStyle(list)
      return {
        height: list.getBoundingClientRect().height + "px",
        marginTop: style.marginTop,
        marginBottom: style.marginBottom,
      }
    }
    const start = measure()
    const previous = directoryAnimations.get(list)
    previous?.cancel()
    requestAnimationFrame(() => {
      if (!list.isConnected) return
      const end = measure()
      const animation = list.animate(
        [{ ...start, visibility: "visible" }, { ...end, visibility: "visible" }],
        { duration: 300, easing: "ease-in-out" },
      )
      directoryAnimations.set(list, animation)
      animation.onfinish = () => {
        if (directoryAnimations.get(list) === animation) directoryAnimations.delete(list)
      }
    })
  }, true)

  const owners = new WeakMap()
  const oldLabels = new Set([
    "导数定义",
    "求导法则",
    "隐函数求导",
    "参数方程求导",
    "函数",
    "反函数",
    "隐函数",
    "参数方程",
    "常用初等函数",
    "常用恒等式",
    "极限的性质",
    "极限存在准则",
    "极限运算法则",
    "连续与间断",
    "闭区间连续函数性质",
    "函数列与逐点收敛",
    "函数列的一致收敛",
    "换元积分法",
    "分部积分法",
    "有理函数的积分（部分分式分解与留数法）",
    "三角有理式的积分",
    "无理分式的积分",
    "定积分定义",
    "达布可积性判据（上下和）",
    "定积分的换元法",
    "定积分的分部积分",
    "一阶·可分离变量方程",
    "一阶·齐次方程",
    "一阶·可化为可分离变量方程的换元",
    "一阶·线性方程",
    "伯努利方程",
    "二阶常系数齐次方程",
    "二阶常系数非齐次方程：待定系数法",
    "二阶变系数线性微分方程",
    "常数变易法",
    "欧拉方程",
    "余子式与代数余子式",
    "伴随矩阵",
    "七条性质",
    "异乘变零定理",
    "计算方法",
    "行列式为零的常用判据",
    "特征值与特征向量的定义",
    "特征多项式与特征方程",
    "特征值的性质",
    "特征向量的求法与性质",
    "特殊矩阵的特征值",
    "秩亏矩阵的特征值",
    "Schmidt 正交化",
    "实对称矩阵的对角化",
    "初等矩阵",
    "左乘与右乘规则",
    "秩的定义",
    "矩阵秩的性质",
    "线性方程组",
    "系数矩阵与增广矩阵",
    "初等行变换",
    "行阶梯形与行最简形",
    "主元与自由未知量",
    "高斯消元五步",
    "解的判定（秩条件）",
    "超定与亚定方程组",
    "齐次方程组的解结构",
    "非齐次方程组的解结构",
    "线性组合与线性表示",
    "张成空间（span）",
    "向量组等价",
    "向量空间（线性空间）",
    "子空间",
    "基、维数、坐标",
    "基变换与坐标变换",
    "极大线性无关组与向量组的秩",
    "定理：初等行变换不改变列向量组的线性关系",
    "内积与欧几里得空间",
    "长度、距离与夹角",
    "正交向量组与正交基",
    "正交投影与正交补",
    "恢复系数",
    "一维对心碰撞速度公式",
    "椭圆的几何描述",
    "轨道方程（比内公式）",
    "有效势能与径向等效一维运动",
    "拱点方程与拱点解",
    "轨道形状与能量的对应关系",
    "圆轨道",
    "圆轨道的径向小振动频率",
    "周期定律推导",
    "直角坐标系分解",
    "自然坐标系",
    "平面极坐标系",
    "简谐振动与准弹性力",
    "简谐振动的描述方法",
    "谐振子的能量",
    "机械波与简谐行波",
    "从波的运动学方程到波动方程",
    "平动非惯性系",
    "旋转非惯性系的惯性力",
    "动量",
    "动量定理",
    "动量守恒",
    "质心",
    "质心运动定理",
    "角动量与力矩",
    "对轴的角动量",
    "平面运动的角动量（标量式）",
    "角动量守恒",
    "质点系角动量",
    "角动量分解与质心角动量定理",
    "对运动参考点的角动量定理",
    "质心系性质",
    "柯尼希定理",
    "刚体与自由度",
    "广义坐标与运动学约束",
    "转动惯量",
    "常见刚体的转动惯量",
    "力矩与定轴转动定律",
    "定轴转动的功与能",
    "角动量与角动量定理",
    "平面运动的动力学",
    "纯滚动",
    "功与功率",
    "动能定理",
  ])
  const aliases = {
    "有理函数的积分（部分分式分解与留数法）": "有理函数的积分部分分式分解与留数法",
    "达布可积性判据（上下和）": "达布可积性判据上下和",
    "一阶·可分离变量方程": "一阶可分离变量方程",
    "一阶·齐次方程": "一阶齐次方程",
    "一阶·可化为可分离变量方程的换元": "一阶可化为可分离变量方程的换元",
    "一阶·线性方程": "一阶线性方程",
    "二阶常系数非齐次方程：待定系数法": "二阶常系数非齐次方程待定系数法",
    "Schmidt 正交化": "schmidt-正交化",
    "解的判定（秩条件）": "解的判定秩条件",
    "张成空间（span）": "张成空间span",
    "向量空间（线性空间）": "向量空间线性空间",
    "基、维数、坐标": "基维数坐标",
    "定理：初等行变换不改变列向量组的线性关系": "定理初等行变换不改变列向量组的线性关系",
    "长度、距离与夹角": "长度距离与夹角",
    "轨道方程（比内公式）": "轨道方程比内公式",
    "平面运动的角动量（标量式）": "平面运动的角动量标量式",
  }
  // Use the structure of the note, so a new bold topic needs no navigation edit.
  // These lead-ins describe proof steps, examples or editorial remarks.
  const steps = new Set(
    (
      "特点 另注 用途 效果 理由 要点 区分 应用 碰前 碰后 作差 基矢随转动变化 再求一次导 移项 " +
      "取两个时刻的状态 写动量守恒 展开并略去二阶小量 加入合外力 总动量写成质心速度 对时间求导 内力成对抵消 换参考点 向轴投影 混合积为零 代入分解式 交叉项为零 得分解式 公转项求导 相减 代入速度分解 中间项为零 " +
      "写出两体的牛顿方程 各除以质量后相减 用约化质量收尾 列出两个守恒/运动方程 代入径向方程 解线性方程 回代得轨道方程 守恒量与它的点乘 化简左边 在拱点写能量 合并两项 用角动量表示 得面积定律 把能量拆成三块 并入势能 写径向方程 解出速度 展开有效势能 线性化径向方程 算二阶导数 代入圆轨道条件 代换长度量 对定义式求导 第二项为零 算第一项 算第三项 " +
      "必要性 充分性 相交 平行且不重合 重合 为什么可以附加一个条件 求两个待定函数 记号并用对称性 积恒等式 左端换元 先找反常端点 与递推表那一行的对应 把二次因子写成复根形式 逐项积分 （以可积为前提） 从缺少一条解的情形入手 消项 定号 放缩"
    ).split(" "),
  )
  const inlineTerms = new Set(
    "自由度 完整约束 球体 相对质心的角动量 准弹性力 固有角频率 瞬态解 稳态解 简正模态 波动方程 群速度 线性相关 线性无关 极大线性无关组 向量组的秩 欧几里得空间 正交基 标准正交基 正惯性指数 负惯性指数 基础解系 最小二乘解 下三角矩阵 代数重数 几何重数 秩—零度定理 Heine–Cantor_定理 Lipschitz_条件 成立的蕴含"
      .split(" ")
      .map((t) => t.replaceAll("_", " ")),
  )
  const plainLists = {
    导数应用: ["单调性", "极值", "凹凸性", "渐近线"],
  }
  function topicLabel(el, labels) {
    const t = el.textContent.trim()
    if (el.matches("p")) {
      if (t.startsWith("积分中值定理（")) return "积分中值定理"
      if (t.startsWith("定轴转动的动能定理：")) return "定轴转动的动能定理"
      if (t.startsWith("（牛顿—莱布尼茨公式")) return "牛顿—莱布尼茨公式"
      return
    }
    if (el.matches("li")) return labels.find((x) => t.startsWith(x))
    if (
      !t ||
      t.length > 32 ||
      steps.has(t) ||
      /^(推导|证明|例[：子（]|例$|换元并|解出|代入 r|横向动能化|写出 r|两边乘|面积 ×|消去 b|取 z|由 r|进阶：另证)|[。；]$/.test(
        t,
      )
    )
      return
    if (el.parentElement.firstChild !== el && !inlineTerms.has(t) && t !== "区间可加性") return
    if (el.querySelector(".katex")) {
      if (/^秩 1|^Γ |^p 积分|^x—t|^为什么解空间|^max\/min|⇏/.test(t)) return t
      if (t.startsWith("sin")) return "正弦与余弦幂的乘积积分"
      if (t.startsWith("(3) 二项式")) return "二项式微分"
      return
    }
    return t
  }
  // Keep anchors for details that belong to the preceding topic.
  const sectionDetails = {
    微分中值定理: "几何意义|常用推论|三个定理之间的关系",
    两个重要极限: "几何推导",
    洛必达法则: "洛必达法则",
    "海涅定理（归结原则）": "定理",
    质心及其运动: "结论",
    质心系与柯尼希定理: "结论",
    "角动量、力矩与守恒定律": "符号与分量|极坐标形式",
    刚体的自由度与约束: "自由度|运动学约束与自由度",
    转动惯量及常见结果: "细杆|圆环|圆盘|圆柱|球壳|球体",
    碰撞能量损失: "损失只来自相对质心动能",
    简谐振动的描述与能量: "准弹性力|简谐振动|典型模型|x—t 图像法|振幅矢量法|复数法",
    振动的合成与分解: "合成|同方向同频率",
    "受迫振动、稳态解与共振": "模型与定义",
    机械波与波动方程: "波动方程|由行波得到波动方程|由弦元受力推导",
    二体问题与约化质量: "定义|性质|引力情形（本节的用法）",
    "圆轨道、小振动与周期定律": "动力学条件（推导）|性质",
    "龙格—楞次矢量": "性质",
    "基、维数与坐标变换": "维数",
    向量组的秩与初等行变换: "极大线性无关组|向量组的秩",
    实内积与度量: "线性|对称性|正定性|欧几里得空间",
    "正交基、正交投影与正交补":
      "正交基|正交补|正交投影|投影到一维子空间|投影到一般子空间|瑞利商的几何意义",
    二次型及其矩阵表示: "定义|系数对应",
    线性换元与矩阵合同: "定义",
    二次型的标准形: "定义",
    规范形与惯性定理: "定义",
    线性映射: "定义",
    常见特殊矩阵:
      "对角矩阵的性质|三角矩阵的性质|对称矩阵的性质|厄米矩阵的性质|反对称矩阵的性质|反厄米矩阵的性质|正交矩阵的性质|酉矩阵的性质",
    解的判定与方程组的类型: "超定方程组|亚定方程组",
    "三、矩阵分解的几何意义": "从单位圆的变形理解|奇异值分解的三个步骤",
    矩阵秩的定义与性质: "（1）取值范围与判定|（2）运算规律|（3）与线性方程组的关系",
    异乘变零定理与伴随矩阵: "推论",
    矩阵等价与标准形: "化简过程",
    特殊矩阵与秩亏矩阵的特征值:
      "幂等|对合|幂零|秩 1 矩阵|几何重数|三角矩阵|正交矩阵|厄米矩阵的特征值|其伴随矩阵的特征值",
    一阶方程的变量分离与换元:
      "适用场景|识别方法|（一）线性组合型|（二）一次式比值型|（三）乘积组合型|（四）广义齐次型",
    二阶线性方程解的结构: "线性无关",
    二阶变系数方程与解法: "标准形式|怎样选择解法|适用条件|定义|对数换元|齐次通解|非齐次方程",
    定积分的定义与可积性: "判据|连续|单调|只有有限个间断点",
    不定积分定义: "原函数之间的关系",
    换元法与分部积分法: "两类换元法的区别|因子的选取",
    定积分性质: "非负性|单调性|保号性",
    微积分基本定理: "几何意义",
    定积分的计算方法: "换元必须同时换限|单调性|奇偶性|周期性",
    特殊定积分的常用结果: "边界项|含参绝对值|max/min 型|取整型",
    反常积分: "方法选择|收敛性|递推|整数值|半整数",
    线性微分方程组: "从方程得到多项式|从方程得到矩阵|变系数的情形",
    齐次线性微分方程组的解空间:
      "线性无关|线性相关|为什么只检查一个时刻就够了|为什么解空间的维数是 n",
    常系数齐次线性微分方程组的求解:
      "代数重数|几何重数|矩阵不能对角化时，怎样补足独立解？|为什么一条链对应一个块",
    矩阵指数: "定义",
    变系数线性微分方程组的求解: "用常数变易法核对|一般情形",
    二维相图与稳定性: "中心|稳定螺旋点|不稳定螺旋点",
    矢量的混合积: "定义",
    常见的二次曲面: "椭圆柱面|双曲柱面|抛物柱面",
    坐标变换: "怎样选取新轴|从方程求出新轴方向",
    柱坐标系与球坐标系: "直角坐标|柱坐标下的空间区域|球坐标下的空间区域",
    递推公式: "两个常考递推的推导",
    几类常见函数的积分:
      "重根|不可约二次因子|共轭根的一致性|重根情形|至少一个为奇数|全为偶数|(1) 根号内为一次式，开任意次均可|(2) 根号内为二次式：先配方，再按标准型代换",
    导数的定义与求导法则: "四则",
    泰勒公式: "佩亚诺（Peano）余项|拉格朗日（Lagrange）余项",
    常用初等函数与恒等式:
      "三角平方关系|和差角|倍角与半角|积化和差|和差化积|对数与指数运算|双曲函数|反三角函数|反双曲函数",
    "极限的性质、存在准则与运算": "唯一性|局部有界性|局部保号性|保不等式性",
    一致连续: "Heine–Cantor 定理",
    函数列与收敛方式: "函数列的定义|逐点收敛的定义|定义|极限式",
    概念之间的关系: "可积 ⇏ 有原函数|有原函数 ⇏ 可积|连续点|跳跃间断点|可去间断点|振荡间断点",
    "达布定理（导函数的介值定理）":
      "定理|推论|导函数无第一类间断点|导函数可以有第二类间断点|介值性只是必要条件",
  }
  function setup() {
    if (!/^\/(mathematics|physics)\/[^/]+\/[^/]+$/.test(location.pathname)) return
    const ul = document.querySelector(".toc ul.toc-content")
    if (!ul || ul.dataset.ready || !document.querySelector("article .note-section")) return
    ul.dataset.ready = "1"

    // Keep bookmarks to sections that were split or renamed.
    for (const [previous, current] of [
      ["余子式与伴随矩阵", "余子式与代数余子式"],
      ["等价与标准形", "矩阵等价与标准形"],
    ]) {
      const heading = document.getElementById(current)
      if (!heading?.matches("article h2") || heading.parentElement.id) continue
      heading.parentElement.id = previous
      heading.parentElement.dataset.topic = "1"
      if (location.hash.slice(1) === encodeURIComponent(previous))
        requestAnimationFrame(() => heading.scrollIntoView())
    }

    for (const a of ul.querySelectorAll("a[data-for]")) {
      let h = document.getElementById(a.dataset.for),
        box = h?.parentElement.nextElementSibling
      if (!box) continue
      // The numbered laws and the steps of the area-rate derivation belong to their headings.
      if (["开普勒三定律", "面积速率与面积定律"].includes(h.id)) continue
      const labels = plainLists[a.textContent.trim()] || []
      const details = new Set(sectionDetails[a.textContent.trim()]?.split("|"))
      const seen = new Set()
      let row = a.closest("li"),
        items = []
      for (const el of box.querySelectorAll(".el-p>p,p>strong,li>strong,ol>li")) {
        // A list of properties describes one object, not separate topics.
        if (["圆轨道小振动与周期定律", "龙格--楞次矢量"].includes(h.id) && el.closest("li"))
          continue
        let name = topicLabel(el, labels)
        if (name && h.id === "常见特殊矩阵" && seen.has("常用性质")) name += "的性质"
        if (seen.has("用坐标表示空间区域") && ["柱坐标", "球坐标"].includes(name))
          name += "下的空间区域"
        if (!name || seen.has(name)) continue
        const legacy = oldLabels.has(name) && el.parentElement.textContent.trim() === name
        if (
          !legacy &&
          oldLabels.has(name) &&
          [...box.querySelectorAll("p>strong:only-child")].some(
            (n) => n.parentElement.textContent.trim() === name,
          )
        )
          continue
        seen.add(name)
        let id = legacy ? aliases[name] || name : h.id + "-" + name.replaceAll(" ", "-")
        if (h.id === "极限定义") {
          if (name === "函数在有限点的极限") id = "极限定义-函数在有限点极限"
          if (name === "函数在无穷远处的极限") id = "极限定义-函数在正无穷远极限"
        }
        if (name === "第一类换元积分法（凑微分法）") id = "换元积分法"
        if (name === "微积分基本定理第二部分（牛顿—莱布尼茨公式）")
          id = "微积分基本定理-牛顿—莱布尼茨公式"
        if (document.getElementById(id)) continue
        const target = name === "牛顿—莱布尼茨公式"
          ? (el.parentElement.previousElementSibling ?? el) : el
        if (target.id) continue
        target.id = id
        target.dataset.topic = "1"
        if (location.hash.slice(1) === encodeURIComponent(id))
          requestAnimationFrame(() => target.scrollIntoView())
        if (!legacy && details.has(name)) continue
        let li = document.createElement("li"),
          l = document.createElement("a")
        li.className = "sub"
        l.dataset.for = id
        l.href = "#" + encodeURIComponent(id)
        l.textContent = name.startsWith("(3) 二项式微分") ? "二项式微分" : name
        owners.set(l, a)
        li.append(l)
        items.push(li)
        l.onclick = (e) => {
          if (e.ctrlKey || e.metaKey || e.shiftKey) return
          e.preventDefault()
          e.stopPropagation()
          if (!target.getBoundingClientRect().height)
            h.querySelector(".heading-collapse-indicator")?.click()
          history.pushState(history.state, "", l.hash)
          target.scrollIntoView()
          schedule()
        }
      }
      if (!items.length) continue
      const group = document.createElement("li")
      const sublist = document.createElement("ul")
      group.className = "sub-group"
      group.hidden = true
      sublist.className = "sub-list"
      sublist.append(...items)
      group.append(sublist)
      row.after(group)
      let b = document.createElement("button")
      b.className = "branch"
      b.type = "button"
      b.setAttribute("aria-label", a.textContent + "子目录")
      b.setAttribute("aria-expanded", "false")
      b.innerHTML =
        '<svg width="13" height="13" viewBox="0 0 16 16"><path d="M5 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      row.prepend(b)
      b.onclick = () => {
        let open = group.hidden
        group.hidden = !open
        b.setAttribute("aria-expanded", String(open))
        refresh()
      }
    }
    refresh()
  }
  // Restore the original list before Quartz morphs it into the next page.
  document.addEventListener("prenav", () => {
    const list = document.querySelector(".toc ul[data-ready]")
    if (!list) return
    list.querySelectorAll(".sub-group, .branch").forEach((node) => node.remove())
    delete list.dataset.ready
    document.querySelectorAll("article [data-topic]").forEach((node) => {
      node.removeAttribute("id")
      delete node.dataset.topic
    })
  })
  for (let ev of ["nav", "render", "DOMContentLoaded"])
    document.addEventListener(ev, () => requestAnimationFrame(setup))
  requestAnimationFrame(setup)

  function update() {
    frame = undefined
    let previous
    let visible
    for (const entry of entries) {
      const bounds = entry.heading.getBoundingClientRect()
      if (!bounds.height) continue
      if (bounds.bottom <= 0) previous = entry
      else if (bounds.top < window.innerHeight) {
        visible = entry
        break
      }
    }

    const next = (visible ?? previous)?.link
    if (next === current) return
    current?.removeAttribute("aria-current")
    next?.setAttribute("aria-current", "location")
    current = next
  }

  function schedule() {
    frame ??= requestAnimationFrame(update)
  }

  function refresh() {
    const sidebar = document.querySelector("aside.right.sidebar")
    const article = document.querySelector("main.center > article.columbina-note")
    const inline = article?.previousElementSibling
    const toc =
      sidebar?.querySelector(":scope > .toc") ??
      (inline?.classList.contains("columbina-inline-toc") ? inline : null)
    if (toc && article) {
      if (narrow.matches && toc.parentElement === sidebar) {
        toc.classList.add("columbina-inline-toc")
        article.before(toc)
      } else if (!narrow.matches && toc === inline && sidebar) {
        toc.classList.remove("columbina-inline-toc")
        sidebar.prepend(toc)
      }
    }

    entries = Array.from(document.querySelectorAll(".toc a[data-for]"), (link) => ({
      link: link.closest(".sub-group[hidden]") ? owners.get(link) : link,
      heading: document.getElementById(link.dataset.for),
    })).filter(({ heading }) => heading)
    schedule()
  }

  document.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule)
  narrow.addEventListener("change", refresh)
  document.addEventListener("nav", refresh)
  document.addEventListener("render", refresh)
  refresh()
})()
