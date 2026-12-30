# 线性代数 PDF 导出

此流程读取 `content/mathematics/linear-algebra/index.md` 的原有目录，依次处理所有章节。不需要运行 Quartz、修改 Markdown 或维护另一套 TeX 正文。

## 环境

- Python 3.9+
- Pandoc 3+
- Inkscape（用于 SVG 到矢量 PDF）
- XeLaTeX（完整 TeX Live，或包括 LaTeX recommended、extra、fonts recommended、XeTeX 的发行版）
- Noto Serif CJK SC、Noto Sans CJK SC 字体

Debian/Ubuntu 可安装 `pandoc inkscape texlive-xetex texlive-latex-extra texlive-fonts-recommended fonts-noto-cjk`；若系统 Pandoc 版本过旧，另行安装 Pandoc 3+。

## 使用方法

在仓库根目录运行：

```bash
python3 scripts/export-linear-algebra.py --output output/pdf/linear-algebra.pdf
```

也可通过 `--source` 指向另一份线代源目录。输出文件夹自动创建；构建中间文件在系统临时目录，退出后自动清理。

## 保留规则

- 章节顺序由原目录控制；若目录和实际 Markdown 文件不一致则中止。
- Pandoc 保留 Markdown 的数学表达式，由 XeLaTeX 排版；不改原文。
- 所有 SVG 转成矢量 PDF 嵌入，图中标签保留。
- 正文锚点及 PDF 目录页、章节书签可跳转；链接到线代以外的章节保持网站链接。
- 源文中少数指向加粗小标题的锚点显式映射到对应段落；当这些标题变更时，应同步校验映射。
- 未解析的内部链接、未知 HTML 或缺失图形将导致导出失败。
- 目录页显示页码，A4 每章另页起始。PDF 不包括网站侧栏、搜索、关系图等导航组件。

## 检查

脚本输出章节、公式节点、SVG、内部链接及网站链接的数量，并报告 LaTeX 溢出/缺字等警告。发布前可使用 `pdfinfo`、`pdftoppm` 检查尺寸、页数和分页，通过 PDF 阅读器检查目录/交叉引用。导出文件不需提交到笔记目录。

截至源提交 `8703d27386c7941383926b1a12431be404a05085`：9 章、2144 个数学节点、17 张 SVG、23 个 PDF 内部链接、1 个指向站外导出范围的站内网页链接，生成 62 页 A4 PDF；73 条书签。实际输出页数可因字体及 TeX 版本而变化。
