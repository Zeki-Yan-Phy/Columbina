import { FullSlug, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentProps } from "./types"
import { relations } from "./linearAlgebraRelations"
import { courseGraphPilot } from "./courseGraphPilot"
import { mechanicsGraphRelations } from "./mechanicsGraphRelations"
import { calculusGraphRelations } from "./calculusGraphRelations"
import { extendNativeGraph } from "./scripts/linearAlgebraGraph"
import { Latex } from "@quartz-community/latex"
import { toHtml } from "hast-util-to-html"
import { unified } from "unified"
import type { Root } from "hast"

const course = "mathematics/linear-algebra/"
const chapters = [
  ["linear-systems", "方程组与消元", "线性方程组与高斯消元"],
  ["matrix-operations", "矩阵运算", "矩阵及其运算"],
  ["elementary-matrices-and-rank", "初等矩阵与秩", "初等矩阵与矩阵的秩"],
  ["determinants", "行列式", "行列式"],
  ["vector-spaces", "向量空间", "向量空间"],
  ["mappings", "线性映射", "映射与线性映射"],
  ["eigenvalues", "特征值", "特征值与特征向量"],
  ["linear-geometry", "变换与分解", "线性变换与矩阵分解的几何意义"],
  ["quadratic-forms", "二次型", "二次型"],
] as const

type Chapter = readonly [slug: string, short: string, title: string]
type Relation = [
  direction: string,
  description: string,
  refs: [label: string, slug: string, anchor: string][],
]

const allChapters = new Map<string, Chapter>(
  chapters.map(([slug, short, title], index) => [
    String(index + 1).padStart(2, "0"),
    [course + slug, short, title],
  ]),
)
for (const [id, chapter] of Object.entries(courseGraphPilot.chapters)) {
  allChapters.set(id, [chapter[0], chapter[1], chapter[2]])
}
allChapters.set("L5", allChapters.get("05")!)
allChapters.set("L7", allChapters.get("07")!)
allChapters.set("L9", allChapters.get("09")!)
const chapterFor = (id: string) => allChapters.get(id)!
const courseOf = (slug: string) => slug.slice(0, slug.lastIndexOf("/") + 1)
const graphCourses = [
  [course, "线性代数", "--la-linear-color"],
  ["mathematics/calculus/", "微积分", "--la-calculus-color"],
  ["physics/mechanics/", "力学", "--la-mechanics-color"],
]

const catalog = [
  ...Object.entries({
    ...Object.fromEntries(
      Object.entries(relations).map(([id, details]) => [
        id,
        details.map(
          ([direction, explanation, refs]) =>
            [
              direction,
              explanation,
              refs.map(([label, slug, anchor]) => [label, course + slug, anchor]),
            ] as Relation,
        ),
      ]),
    ),
    ...courseGraphPilot.internal,
    ...mechanicsGraphRelations.internal,
    ...calculusGraphRelations.internal,
  }).map(([id, details]) => ({
    id,
    pair: id.split("—"),
    details: details as Relation[],
  })),
  ...Object.entries({
    ...courseGraphPilot.cross,
    ...mechanicsGraphRelations.cross,
    ...calculusGraphRelations.cross,
  }).map(([id, { pair, details }]) => ({
    id,
    pair,
    details: details as Relation[],
  })),
]

const renderedMath = new Map<string, string>()

function mathMarkup(part: string, ctx: QuartzComponentProps["ctx"], display = false) {
  const key = display ? "$$" + part : part
  let markup = renderedMath.get(key)
  if (markup === undefined) {
    const mathProcessor = unified().use(Latex({ renderEngine: "katex" }).htmlPlugins!(ctx))
    const tree: Root = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "span",
          properties: { className: ["language-math", display ? "math-display" : "math-inline"] },
          children: [{ type: "text", value: part }],
        },
      ],
    }
    markup = toHtml(mathProcessor.runSync(tree) as Root)
    renderedMath.set(key, markup)
  }
  return { __html: markup }
}

function renderInlineMath(paragraph: string, ctx: QuartzComponentProps["ctx"]) {
  return paragraph.split(/\$([^$\n]+)\$/).map((part, index) => {
    if (index % 2 === 0) return part
    return <span class="math-inline" dangerouslySetInnerHTML={mathMarkup(part, ctx)} />
  })
}

function Graph(props: QuartzComponentProps, original: QuartzComponent) {
  const { fileData, allFiles } = props
  const publicSlugs = new Set(
    allFiles
      .filter((f) => {
        const visibility = f as { unlisted?: boolean; encrypted?: boolean }
        return visibility.unlisted !== true && visibility.encrypted !== true
      })
      .map((f) => f.slug),
  )
  const currentCourse = courseOf(fileData.slug!)
  const publicChapter = (slug: string) => publicSlugs.has(slug as FullSlug)
  const url = (slug: string, fragment = "") =>
    resolveRelative(fileData.slug!, slug as FullSlug) +
    (fragment && `#${encodeURIComponent(fragment)}`)
  const edges = catalog.flatMap(({ id, pair, details: descriptions }) => {
    const [a, b] = pair.map(chapterFor)
    if (!publicChapter(a[0]) || !publicChapter(b[0])) return []
    const details = descriptions.filter(([, , refs]) =>
      refs.every(([, slug]) => publicChapter(slug)),
    )
    return details.length ? [{ id, a, b, details }] : []
  })
  const directionText = (direction: string) =>
    direction.replace(/[CML]\d+|\d{2}/g, (id) => chapterFor(id)[2])
  const visibleChapters = new Map<string, string>()
  for (const [slug, title] of allChapters.values()) {
    if (publicChapter(slug)) visibleChapters.set(slug, title)
  }
  const data = {
    chapters: Array.from(visibleChapters),
    edges: edges.map(({ id, a, b }) => [a[0], b[0], id]),
    courses: graphCourses,
    localCourse: fileData.slug === "index" ? null : currentCourse,
  }

  return (
    <section class="la-graph" aria-label="知识逻辑关系图" data-la-graph={JSON.stringify(data)}>
      {original(props)}
      <div class="la-keyboard" aria-label="键盘查看章节关系">
        {edges.map(({ id, a, b }) => (
          <button key={id} type="button" data-la-open={id}>
            {a[1]}与{b[1]}的关系
          </button>
        ))}
      </div>
      {edges.map(({ id, a, b, details }) => (
        <dialog key={id} id={`la-relation-${id}`} aria-labelledby={`la-title-${id}`}>
          <div class="la-detail">
            <form method="dialog" class="la-return">
              <button type="submit" autoFocus>
                返回图谱
              </button>
            </form>
            <article class="columbina-note">
              <h1 id={`la-title-${id}`}>
                {a[2]} · {b[2]}
              </h1>
              <div class="markdown-preview-view">
                {Array.from(new Set(details.map(([direction]) => direction))).map((direction) => (
                  <section key={direction}>
                    <h2>{directionText(direction)}</h2>
                    {details
                      .filter(([itemDirection]) => itemDirection === direction)
                      .map(([, description, refs]) => (
                        <div class="note-section" key={description}>
                          {description
                            .split("\n\n")
                            .map((paragraph) =>
                              paragraph.startsWith("$$") && paragraph.endsWith("$$") ? (
                                <div
                                  key={paragraph}
                                  class="la-display-math"
                                  dangerouslySetInnerHTML={mathMarkup(
                                    paragraph.slice(2, -2),
                                    props.ctx,
                                    true,
                                  )}
                                />
                              ) : (
                                <p key={paragraph}>{renderInlineMath(paragraph, props.ctx)}</p>
                              ),
                            )}
                          <p class="la-evidence">
                            <strong>查看原文</strong>
                            {refs.map(([label, slug, anchor]) => (
                              <a
                                key={label}
                                class="internal"
                                href={url(slug, anchor)}
                                data-la-source=""
                              >
                                {label}
                              </a>
                            ))}
                          </p>
                        </div>
                      ))}
                  </section>
                ))}
              </div>
            </article>
          </div>
        </dialog>
      ))}
    </section>
  )
}

const styles = `
.la-graph { --la-linear-color:#34649a; --la-calculus-color:#39755e; --la-mechanics-color:#a35b3c; }
:root[saved-theme="dark"] .la-graph { --la-linear-color:#93baf1; --la-calculus-color:#8bc9ac; --la-mechanics-color:#e9a587; }
.la-filter-toolbar { position:absolute; inset-block-start:.5rem; inset-inline:.5rem; z-index:1; display:flex; flex-wrap:wrap; justify-content:center; gap:.25rem; pointer-events:none; }
:is(.la-filter-toolbar, .la-return) button { display:inline-flex; gap:.4em; align-items:center; font:.875rem "Noto Sans SC",sans-serif; color:var(--darkgray); background:var(--light); border:1px solid var(--lightgray); border-radius:.4rem; padding:.35rem .55rem; cursor:pointer; }
.la-filter-toolbar button { pointer-events:auto; }
.la-filter-toolbar button[aria-pressed="true"] { color:var(--tertiary); border-color:var(--secondary); background:var(--highlight); font-weight:600; }
@media (hover: hover) {
  :is(.la-filter-toolbar, .la-return) button:hover { color:var(--secondary); background:color-mix(in srgb,var(--light),var(--secondary) 8%); }
  .la-filter-toolbar button[aria-pressed="true"]:hover { background:color-mix(in srgb,var(--light),var(--secondary) 16%); }
}
:is(.la-filter-toolbar, .la-return) button:focus-visible { outline:2px solid var(--secondary); outline-offset:2px; }
.la-course-dot { width:.55em; height:.55em; border-radius:50%; background:var(--la-course-color); }
.la-keyboard:not(:focus-within) { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
.la-keyboard:focus-within { display:grid; gap:.25rem; }
.la-display-math { overflow-x:auto; }
.la-graph canvas[data-la-edge] { cursor:pointer; }
.la-graph dialog { position:fixed; inset:0; margin:0; width:100%; height:100%; max-width:none; max-height:none; box-sizing:border-box; border:0; padding:0; background:var(--light); color:var(--darkgray); overflow:auto; }
.la-detail { max-width:46rem; margin-inline:auto; padding:clamp(1rem,5vw,3rem); }
.la-detail h1, .la-detail h2 { overflow-wrap:anywhere; }
.la-return { position:sticky; top:0; z-index:1; padding-block:.55rem; background:var(--light); }
.la-evidence { display:flex; flex-wrap:wrap; align-items:baseline; column-gap:.8em; row-gap:.15em; }
:root[saved-theme="dark"] .la-detail .note-section { background:var(--highlight); border-color:var(--lightgray); }
`

export function withLinearAlgebraGraph(original: QuartzComponent): QuartzComponent {
  const script =
    typeof original.afterDOMLoaded === "string" && extendNativeGraph(original.afterDOMLoaded)
  if (!script) return original
  const Pilot: QuartzComponent = (props) =>
    props.fileData.slug === "index" ||
    [...allChapters.values()].some(([slug]) => slug === props.fileData.slug)
      ? Graph(props, original)
      : original(props)
  return Object.assign(Pilot, {
    css: (original.css ?? "") + styles,
    beforeDOMLoaded: original.beforeDOMLoaded,
    afterDOMLoaded: script,
  })
}
