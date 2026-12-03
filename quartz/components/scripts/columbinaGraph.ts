export function hideColumbinaGraphIsolates(script: string): string {
  //  The Graph component exposes no isolate filter. Its node degrees already account for
  //  the visible edges, so apply the filter after computing them, only on the global graph.
  const graphResult = "return{nodes:s,links:f,degree:a}"
  if (!script.includes(graphResult)) {
    console.warn("Columbina graph filtering was skipped: the Quartz Graph bundle has changed.")
    return script
  }

  return script.replace(
    graphResult,
    "return{nodes:t.depth<0?s.filter(c=>a.has(c.id)):s,links:f,degree:a}",
  )
}
