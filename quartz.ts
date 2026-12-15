import type { ExplorerOptions } from "@quartz-community/explorer"
import type { FolderPageOptions } from "@quartz-community/folder-page"
import { componentRegistry } from "./quartz/components/registry"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

const studySequence = [
  "mathematics/index",
  "mathematics/calculus/index",
  "mathematics/calculus/functions-limits-continuity",
  "mathematics/calculus/differential-calculus",
  "mathematics/calculus/indefinite-integral",
  "mathematics/calculus/integral-calculus",
  "mathematics/calculus/concept-relations",
  "mathematics/calculus/ordinary-differential-equations",
  "mathematics/calculus/ordinary-differential-equations-2",
  "mathematics/calculus/space-geometry",
  "mathematics/linear-algebra/index",
  "mathematics/linear-algebra/linear-systems",
  "mathematics/linear-algebra/matrix-operations",
  "mathematics/linear-algebra/elementary-matrices-and-rank",
  "mathematics/linear-algebra/determinants",
  "mathematics/linear-algebra/vector-spaces",
  "mathematics/linear-algebra/mappings",
  "mathematics/linear-algebra/eigenvalues",
  "mathematics/linear-algebra/linear-geometry",
  "mathematics/linear-algebra/quadratic-forms",
  "physics/index",
  "physics/mechanics/index",
  "physics/mechanics/kinematics",
  "physics/mechanics/particle-dynamics",
  "physics/mechanics/work-and-energy",
  "physics/mechanics/particle-systems",
  "physics/mechanics/variable-mass",
  "physics/mechanics/collisions",
  "physics/mechanics/gravitation",
  "physics/mechanics/rigid-body-dynamics",
  "physics/mechanics/oscillations-and-waves",
]

const studyOrder = new Map(studySequence.map((slug, index) => [slug, index]))

componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  // Quartz serializes this function for the browser, so it must be self-contained.
  sortFn: (a, b) => {
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1

    const first = Number(a.data?.studyOrder ?? Number.MAX_SAFE_INTEGER)
    const second = Number(b.data?.studyOrder ?? Number.MAX_SAFE_INTEGER)
    return (
      first - second ||
      (a.displayName ?? "").localeCompare(b.displayName ?? "", undefined, {
        numeric: true,
        sensitivity: "base",
      })
    )
  },
} satisfies Pick<ExplorerOptions, "sortFn">)

componentRegistry.setOptionOverrides("@quartz-community/folder-page", {
  sort: (a, b) => {
    const first = studyOrder.get(a.slug ?? "") ?? Number.MAX_SAFE_INTEGER
    const second = studyOrder.get(b.slug ?? "") ?? Number.MAX_SAFE_INTEGER
    return (
      first - second ||
      (a.frontmatter?.title ?? "").localeCompare(b.frontmatter?.title ?? "", "zh-CN", {
        numeric: true,
      })
    )
  },
} satisfies Pick<FolderPageOptions, "sort">)

const config = await loadQuartzConfig()
config.plugins.transformers.push({
  name: "StudyOrder",
  extendContentIndex({ fileData }) {
    const order = studyOrder.get(fileData.slug ?? "")
    if (order !== undefined) return { studyOrder: order }
  },
})
export default config
export const layout = await loadQuartzLayout()
