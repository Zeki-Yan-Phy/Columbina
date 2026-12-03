import assert from "node:assert/strict"
import { test } from "node:test"
import { Search } from "@quartz-community/search/components"
import { rankChineseSearch, withColumbinaSearchRanking } from "./columbinaSearch"

const slugs = ["unrelated", "mention", "title", "chapter"]
const entries = {
  unrelated: { title: "一元积分学", content: "向内收缩，计算积分。" },
  mention: { title: "矩阵及其运算", content: "各项来自向量的内积。" },
  title: { title: "内积" },
  chapter: {
    title: "向量空间",
    searchHeadings: ["内积与欧几里得空间", "三维向量的叉积与混合积"],
  },
}

test("ranks complete Chinese matches by page title, heading and body", () => {
  assert.deepEqual(rankChineseSearch("内积", slugs, entries, [0, 1, 2]), [2, 3, 1])
  assert.deepEqual(rankChineseSearch("叉积", slugs, entries, [1, 0]), [3])
  assert.deepEqual(rankChineseSearch("欧几里得", slugs, entries, []), [3])
})

test("returns no Chinese results when no page contains the complete query", () => {
  assert.deepEqual(rankChineseSearch("内分", slugs, entries, [0]), [])
  assert.deepEqual(rankChineseSearch("欧氏空间", slugs, entries, [3]), [])
})

test("keeps Quartz results for English and tag-only queries", () => {
  const fallback = [1, 0]
  assert.equal(rankChineseSearch("Schmidt", slugs, entries, fallback), fallback)
  assert.equal(rankChineseSearch("", slugs, entries, fallback), fallback)
})

test("the installed Quartz search script uses the enhanced result list", () => {
  const script = Search({}).afterDOMLoaded
  assert.equal(typeof script, "string")
  assert.match(withColumbinaSearchRanking(script as string), /columbinaRankSearch\(P\.query/)
})
