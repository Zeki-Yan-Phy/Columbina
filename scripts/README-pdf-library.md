# Columbina 可选内容 PDF 导出

原 Markdown、SVG、Quartz 页面均不改正文。功能分为独立编译任务及网站工具栏入口，沿用已审阅的 UI 原型。自动沿首页 frontmatter 的 links、学科 index.md 中的课程列表、课程 index.md 中的章节目录逐级发现公开内容；带密码/私密/草稿/不公开标记的文件及其下级不生成资源。

## 构建

依赖 Pandoc 3、Inkscape、XeLaTeX、Noto CJK SC、Python 3.12（PyMuPDF、PyYAML）。从仓库根目录执行：

```sh
python scripts/build-pdf-library.py --jobs 4
```

各章同时生成连续排版的整章 PDF 和以 Markdown H2 为边界的小节 PDF。章首非空前言作为“导读”。学科、课程、章节顺序均来自现有目录。正文交叉引用仅保留显示文字，无跳转。所有公式由 XeLaTeX 原生排版，SVG 嵌为矢量 PDF。编译失败不会替换现有发布文件。

`pdf-output/manifest.json` 描述目录树、版本、独立 PDF 对象地址、整章小节起始页及目录标签页。内容哈希包含编译器、工具版本、章节路径、正文和引用图形；缓存只用于完全一致的章节。编译产物不提交到 Git。目录中文采用编译好的矢量文字标签，浏览器不需要下载整套字体。

### 新增学科与课程

沿用既有知识库结构，无需修改脚本或另写 PDF 配置：

- 首页 YAML 的 `links` 列出学科的 `./学科/index.md` 链接。
- 学科目录使用 Markdown 列表，链接到直接下级课程的 `./课程/index.md`。
- 课程目录使用 `## 章节目录` 下的 Markdown 列表（或简洁的有序列表），按顺序列出直接下级 `./章节.md`。只识别已索引的章节；空课程不会出现在导出树。
- 所有层级均使用 frontmatter 的 title；失效、重复、越级及符号链接目标会中止构建。未纳入目录的文件不参与导出；Quartz 的 ignorePatterns 和保守隐私目录规则也适用。SVG 图形须为自包含文件，不允许引用外部文件或网络资源。

目录修改不影响章节缓存；缓存还绑定章节文件路径，防止内容相同的不同章节混用 ID。此次缓存规则升级首次会重新编译，之后仍按内容变化增量复用。

## 发布（需一次性配置，无需开通 R2）

工作流 `Build PDF export assets` 在主分支和审核分支 `feature/custom-pdf-export` 更新后运行（未改动章节直接复用缓存），亦可手动触发；不依赖 Quartz/Cloudflare 网站构建流程。每次生成完整可下载 artifact。默认关闭发布；现有网站 Worker 不受影响。

独立资源 Worker 名为 `columbina-pdf`，配置位于 `scripts/pdf-worker.wrangler.toml`。第一次获准发布的构建会自动部署此 Worker，并尝试绑定自定义域名 `pdf.columbina.ink`。先确认该名称和域名未被其他项目占用。它只服务公开的 PDF、索引和浏览器合并组件，不运行应用脚本，也不会调用 XeLaTeX。静态资源允许跨域读取（包括网站预览），因为发布的内容本来就是公开的；不得上传私密文件。

1. 在 Cloudflare 的 API Tokens 中选择 Edit Cloudflare Workers 模板，仅授权持有 `columbina.ink` 的账户和该 Zone。部署及自动绑定自定义域名需要 Workers Scripts 编辑权和相应 Zone 的路由权限；使用最小必要范围。不要分享 token 或放在仓库正文中。
2. 在 GitHub 仓库 Settings > Secrets and variables > Actions > Secrets 中新增 `PDF_WORKER_API_TOKEN`（生成的 token）、`PDF_WORKER_ACCOUNT_ID`（Cloudflare Account ID）。
3. 在 Actions 的 Variables 中新增 `PDF_WORKER_PUBLISH_REF`，首次审核部署设为 `feature/custom-pdf-export`，仅发布独立的 PDF 资源 Worker；主分支保持不变。没有指定合法分支时只编译和测试，不部署。
4. 验证通过后、合并之前将变量值改为 `main`，之后每次主分支更新自动部署。同一仓库的原网站 Worker 保持原配置。如域名改用其他名称，需同步调整 Worker 路由配置、在线检查脚本及 `quartz/static/pdf-export/config.json` 中的 manifestUrl。

发布前检查 25 MiB 单文件和 20,000 资源文件上限，超限会阻止部署而非覆盖现有发布。Worker 部署一次切换整套静态资源与 manifest，不会把半成品发布出去。已打开旧版索引的客户端遇到部署切换时，部分旧内容可能不可用，需刷新重试；已下载的 PDF 不受影响。历史 Worker 版本和缓存仍可能短期存在；曾公开的内容若变为私有，须另行检查历史版本访问及清理缓存。

本地测试也可把完整 workflow artifact 复制至 `quartz/static/pdf-export/data/`；网站入口仅在使用时加载 UI 和 PDF 引擎。

## 客户端

选择树的最小单位为小节；任意顺序跨学科选取。完整且连续、原顺序的章节自动选择整章 PDF。若打乱顺序则保留用户顺序并使用小节 PDF。浏览器生成可选目录、四级 PDF 书签及连续数字页码。目录跳到相应页面（非正文交叉跳转）。独立小节不可重新流式分页。超过 100 MiB 输入或 1200 页的任务需分批，低内存手机可能需要更小批次。生成完成后用单独的下载按钮，可兼容移动端用户手势；在 iPad 可通过分享菜单导入 Notability。

网站提交 ID 与资源 manifest 的提交 ID 不同即显示版本不一致警告；这是一项保守提示，不代表每个所选章节都更新。默认需确认才能使用旧版。

## 验证

`scripts/test-pdf-catalog.py` 使用独立临时知识库验证新学科、新课程、顺序、隐私、编码文件名、异常链接、真实 PDF 预编译和缓存复用；不会发布测试笔记。

`scripts/test-pdf-export.mjs` 使用本地已安装的 pdf-lib 1.17.1 测试真正的跨学科合并、整章优化、乱序、重复选项防护、目录/书签关闭。工作流另用 PyMuPDF 检查 A4 尺寸和 PDF 链接及书签。发布前请在实际手机/iPad Safari 和 Notability 中验证下载、目录跳转与大纲显示。

## 主站非生产分支的预览

Cloudflare Workers Builds 的主站项目 `columbina` 使用 Quartz 生成 `public/`。如果其非生产分支使用新版 `wrangler preview` 并报缺少 `previews`，将主站 **Preview command** 改为：

```sh
npx wrangler preview --config scripts/site-preview.wrangler.toml
```

该配置只用于主站预览，不用于正式 Deploy command；它指定 Quartz 的静态输出与空的 `previews` 块。保持原正式构建和部署命令不变，也不改变独立 PDF 资源 Worker 的配置。预览必须使用已审核的公开内容。

保存 Preview command 后，请在新的非生产分支构建日志中确认 `Executing user deploy command` 显示完整的 `npx wrangler preview --config scripts/site-preview.wrangler.toml`。如果仍显示默认命令，先检查保存范围并启动一次新构建；不要将仅供预览的根目录 Wrangler 配置合并到正式分支。

若 Cloudflare 已保存 Preview command 但新构建日志仍执行默认 `npx wrangler preview`，可保留默认预览命令并在主站的 **Build command** 使用以下兼容方式：

```sh
npx quartz build -d content && if [ -n "$WORKERS_CI_BRANCH" ] && [ "$WORKERS_CI_BRANCH" != main ]; then node scripts/prepare-site-preview.mjs; fi
```

该辅助脚本仅在 Workers Builds 的非 main 构建中创建临时根目录 `wrangler.toml`，不会写入 Git，也不会覆盖已有配置。正式 main 分支仍只运行原来的 Quartz 构建，正式 Deploy command 不变。执行 `node scripts/test-site-preview.mjs` 验证主分支和本地跳过、预览生成及拒绝覆盖。若主站未来更改生产分支名称，请同时调整上述条件和脚本中的生产分支限制。

兼容方案生效时，新的预览构建日志应显示 `Prepared temporary preview configuration for <branch>; production is unaffected`，随后默认的 `npx wrangler preview` 即可使用临时配置。请以新提交对应的构建日志为准，不要使用修改设置前已启动的构建判断结果。
