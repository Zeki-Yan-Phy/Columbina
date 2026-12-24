# Columbina 可选内容 PDF 导出

原 Markdown、SVG、Quartz 页面均不改正文。功能分为独立编译任务及网站工具栏入口，沿用已审阅的 UI 原型。默认仅导出微积分、线性代数和力学目录中列出的公开章节；带密码/私密/草稿/不公开标记的文件不生成资源。

## 构建

依赖 Pandoc 3、Inkscape、XeLaTeX、Noto CJK SC、Python 3.12（PyMuPDF、PyYAML）。从仓库根目录执行：

```sh
python scripts/build-pdf-library.py --jobs 4
```

各章同时生成连续排版的整章 PDF 和以 Markdown H2 为边界的小节 PDF。章首非空前言作为“导读”。章节顺序来自原学科目录。正文交叉引用仅保留显示文字，无跳转。所有公式由 XeLaTeX 原生排版，SVG 嵌为矢量 PDF。编译失败不会替换现有发布文件。

`pdf-output/manifest.json` 描述目录树、版本、独立 PDF 对象地址、整章小节起始页及目录标签页。内容哈希包含编译器、工具版本、章节和引用图形；缓存只用于完全一致的章节。编译产物不提交到 Git。目录中文采用编译好的矢量文字标签，浏览器不需要下载整套字体。

## 发布（需一次性配置）

工作流 `Build PDF export assets` 在主分支每次更新后运行（未改动章节直接复用缓存），亦可手动触发；不依赖 Quartz/Cloudflare 网站构建流程。每次生成完整可下载 artifact。R2 未配置时不会尝试发布，不改变正式站点。

推荐独立 R2 bucket 和自定义域名 `pdf.columbina.ink`（这是建议名称，需本人配置后才可用）。设置 bucket CORS 允许 `https://columbina.ink` 的 GET/HEAD 请求，预览域名如需访问也需明确加入。仅该专用 bucket 的 API token：
- GitHub Actions variables: `PDF_R2_BUCKET`、`PDF_R2_ENDPOINT`（R2 S3 API endpoint）。
- GitHub Actions secrets: `PDF_R2_ACCESS_KEY_ID`、`PDF_R2_SECRET_ACCESS_KEY`。
- 若使用其他公开资源域名，修改 `quartz/static/pdf-export/config.json` 的 manifestUrl。

发布先同步不可变文件，再更新禁止长时间缓存的 manifest。旧版对象暂留，避免正在使用旧索引的客户端断链；如果曾公开的章节转为私密或删除，管理员应先从发布桶撤销对应历史对象，并清理 CDN 缓存。请勿把此桶用于私人笔记。

本地或不使用 R2 的小型部署可把完整 workflow artifact 复制至 `quartz/static/pdf-export/data/`，Quartz 的静态资源 emitter 会复制到站点；这种方式应在生成产物前检查存储和单文件限制。网站入口仅在使用时加载 UI 和 PDF 引擎。

## 客户端

选择树的最小单位为小节；任意顺序跨学科选取。完整且连续、原顺序的章节自动选择整章 PDF。若打乱顺序则保留用户顺序并使用小节 PDF。浏览器生成可选目录、四级 PDF 书签及连续数字页码。目录跳到相应页面（非正文交叉跳转）。独立小节不可重新流式分页。超过 100 MiB 输入或 1200 页的任务需分批，低内存手机可能需要更小批次。生成完成后用单独的下载按钮，可兼容移动端用户手势；在 iPad 可通过分享菜单导入 Notability。

网站提交 ID 与资源 manifest 的提交 ID 不同即显示版本不一致警告；这是一项保守提示，不代表每个所选章节都更新。默认需确认才能使用旧版。

## 验证

`scripts/test-pdf-export.mjs` 使用本地已安装的 pdf-lib 1.17.1 测试真正的跨学科合并、整章优化、乱序、重复选项防护、目录/书签关闭。工作流另用 PyMuPDF 检查 A4 尺寸和 PDF 链接及书签。发布前请在实际手机/iPad Safari 和 Notability 中验证下载、目录跳转与大纲显示。
