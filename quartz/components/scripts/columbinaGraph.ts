export function configureColumbinaGraph(script: string): string {
  //  The Graph component exposes no isolate filter. Its node degrees already account for
  //  the visible edges, so apply the filter after computing them, only on the global graph.
  const graphResult = "return{nodes:s,links:f,degree:a}"
  if (script.includes(graphResult)) {
    script = script.replace(
      graphResult,
      "return{nodes:t.depth<0&&!t.keepIsolates?s.filter(c=>a.has(c.id)):s,links:f,degree:a}",
    )
  } else {
    console.warn("Columbina graph filtering was skipped: the Quartz Graph bundle has changed.")
  }

  // Add a small screen-space buffer around each node for pointer hover.
  const pointerHandler = '(function(D){U.on("pointerover"'
  if (script.includes(pointerHandler)) {
    script = script.replace(
      pointerHandler,
      '(function(D){U.hitArea={contains:(x,y)=>Math.hypot(x,y)<=Oe(D)+5/B.k};U.on("pointerover"',
    )
  } else {
    console.warn("Columbina graph hover padding was skipped: the Quartz Graph bundle has changed.")
  }

  const labelStyle = "fontSize:Hu*15,fill:ot.color,fontFamily:et"
  const graphInit = "await I.init({"
  const labelScale = "xe.scale.set(Fu?cu*1.1:cu)"
  if (!script.includes(labelStyle) || !script.includes(graphInit) || !script.includes(labelScale)) {
    console.warn("Columbina graph label font was skipped: the Quartz Graph bundle has changed.")
    return script
  }

  // The graph draws labels on canvas, so wait for the webfont before creating any labels.
  return script
    .replace(
      labelStyle,
      'fontSize:parseFloat(explorerLabelStyle.fontSize),fontWeight:graphLabelWeight,fill:Z.getPropertyValue("--darkgray").trim()||ot.color,fontFamily:explorerLabelStyle.fontFamily',
    )
    .replace(
      graphInit,
      'const explorerLabel=document.querySelector(".explorer-content li > a");const explorerLabelStyle=getComputedStyle(explorerLabel??document.body);const graphLabelWeight=explorerLabel?explorerLabelStyle.fontWeight:"600";const explorerLabelFont=graphLabelWeight+" "+explorerLabelStyle.fontSize+" "+explorerLabelStyle.fontFamily;await document.fonts?.load(explorerLabelFont,te.map(node=>node.text).join("")).catch(()=>{});await I.init({',
    )
    .replace(labelScale, "xe.scale.set(1/G)")
}
