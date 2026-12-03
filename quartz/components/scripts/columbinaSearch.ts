type SearchEntry = {
  title?: string
  content?: string
  searchHeadings?: string[]
}

export function rankChineseSearch(
  query: string,
  slugs: string[],
  entries: Record<string, SearchEntry> | null,
  fallbackIds: number[],
): number[] {
  const phrase = query.trim().normalize("NFKC").toLowerCase()
  if (!/\p{Script=Han}/u.test(phrase)) return fallbackIds
  if (!entries) return []

  const titles: number[] = []
  const headings: number[] = []
  const bodies: number[] = []
  // Preserve Quartz's ordering within each tier, while checking pages outside its result limit.
  for (const id of new Set([...fallbackIds, ...slugs.keys()])) {
    const entry = entries[slugs[id]]
    if (!entry) continue
    if (entry.title?.normalize("NFKC").toLowerCase().includes(phrase)) {
      titles.push(id)
    } else if (
      entry.searchHeadings?.some((heading) =>
        heading.normalize("NFKC").toLowerCase().includes(phrase),
      )
    ) {
      headings.push(id)
    } else if (entry.content?.normalize("NFKC").toLowerCase().includes(phrase)) {
      bodies.push(id)
    }
  }

  return [...titles, ...headings, ...bodies]
}

export function withColumbinaSearchRanking(script: string): string {
  // Search 1.1.5 bundles its client code as a string and exposes no ranking hook.
  // Keep its rendering, preview, tag filtering and keyboard handling around this result list.
  const candidateList = "[...new Set(du(Y,a))].filter"
  if (!script.includes(candidateList)) {
    console.warn("Columbina search ranking was skipped: the Quartz Search bundle has changed.")
    return script
  }

  const rankedList = "columbinaRankSearch(P.query,Ge,le,du(Y,a)).filter"
  return `const columbinaRankSearch = ${rankChineseSearch.toString()};\n${script.replace(candidateList, rankedList)}`
}
