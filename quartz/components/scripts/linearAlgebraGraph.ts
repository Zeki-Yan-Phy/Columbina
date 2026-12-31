// Adapter for @quartz-community/graph 1.0.10. The plugin exposes configuration
// but no custom data or edge hit-test hooks. Keep its simulation and gestures.
const dataHook = String.raw`
const pilotRoot = d.closest("[data-la-graph]");
const graphData = pilotRoot ? JSON.parse(pilotRoot.dataset.laGraph) : null;
const pilotGlobal = !!pilotRoot && d.classList.contains("global-graph-container");
const pilotHome = !pilotGlobal && graphData?.localCourse === null;
const pilotFilter = pilotGlobal ? pilotRoot.dataset.laFilter || "" : graphData?.localCourse;
const courseOfPilotNode = (id) => id.slice(0, id.lastIndexOf("/") + 1);
const pilotEdgeIds = new Map();
const pilotColors = new Map();
const homePositions = new Map();
let pilotToolbar = null;
if (pilotHome) {
  // Follow the published directory links from the homepage for two levels.
  const directories = (id) => (tu.get(id)?.links ?? []).filter(link =>
    link.endsWith("/") && tu.has($(link))
  );
  const hierarchy = new Map();
  const addDirectory = (id, links) => hierarchy.set(id, {...tu.get(id), links, tags: []});
  const subjects = directories(C);
  const polar = (angle, radius) => ({x:Math.cos(angle)*radius, y:Math.sin(angle)*radius});
  addDirectory(C, subjects);
  homePositions.set(C, {x:0, y:0});
  subjects.map($).forEach((id, index) => {
    const courses = directories(id);
    const angle = Math.PI + 0.42 + index * 2 * Math.PI / subjects.length;
    addDirectory(id, courses);
    homePositions.set(id, polar(angle, 0.26));
    const spread = Math.min(1.35, Math.PI / subjects.length);
    courses.map($).forEach((course, offset) => {
      addDirectory(course, []);
      const turn = courses.length === 1 ? 0.32 : spread * (offset / (courses.length - 1) - 0.5);
      homePositions.set(course, polar(angle + turn, 0.40));
    });
  });
  tu = hierarchy;
} else if (pilotRoot) {
  const {chapters, edges, courses} = graphData;
  const edgeScope = edges.filter(([from,to]) => pilotGlobal
    ? !pilotFilter || courseOfPilotNode(from) === pilotFilter || courseOfPilotNode(to) === pilotFilter
    : from === C || to === C
  );
  const endpoints = new Set(edgeScope.flatMap(([from,to]) => [from,to]));
  const nativeData = tu;
  tu = new Map(chapters.filter(([id]) => nativeData.has(id) &&
    (!pilotFilter || courseOfPilotNode(id) === pilotFilter || endpoints.has(id))
  ).map(([id, title]) => [
    id, {...nativeData.get(id), title, tags: [], links: []}
  ]));
  for (const [source, target, relation] of edgeScope) {
    if (!tu.has(source) || !tu.has(target)) continue;
    tu.get(source).links.push(target);
    pilotEdgeIds.set(source + " " + target, relation);
  }
  if (pilotGlobal) {
    const colors = getComputedStyle(pilotRoot);
    for (const [id,,property] of courses) pilotColors.set(id, colors.getPropertyValue(property).trim());
  }
}
let pilotHoveredEdge = null;
`

// The native frame positions each PIXI text object first. A pilot-only second
// pass suppresses the labels whose screen-space rectangles would overlap.
const labelHook = String.raw`
if (pilotRoot) {
  const placed = [];
  const priority = (item) => item.simulationData.id === Q ? 3 : item.simulationData.id === C ? 2 :
    Number(pilotFilter && courseOfPilotNode(item.simulationData.id) === pilotFilter);
  const ordered = [..._e].sort(
    (a,b) => priority(b) - priority(a)
  );
  const top = pilotToolbar ? pilotToolbar.offsetHeight + 12 : 0;
  for (const item of ordered) {
    const label = item.label;
    if (!label || !label.visible) continue;
    const width = label.width * B.k;
    const height = label.height * B.k;
    const x = B.applyX(label.x) - width * label.anchor.x;
    const y = B.applyY(label.y) - height * label.anchor.y;
    const overlaps = placed.some(box =>
      x < box.x + box.width + 3 && x + width + 3 > box.x &&
      y < box.y + box.height + 3 && y + height + 3 > box.y
    );
    label.visible = !overlaps && x >= 0 && y >= top && x + width <= M && y + height <= O;
    if (label.visible) placed.push({x,y,width,height});
  }
}
`

const pointerHook = String.raw`
if (pilotHome) I.canvas.setAttribute("aria-label", "站点、学科与课程图谱");
if (pilotRoot && !pilotHome) {
  const canvas = I.canvas;
  let pressed = null;
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", pilotGlobal ? "全站知识图谱" : "章节知识图谱");
  if (pilotGlobal) {
    pilotToolbar = document.createElement("div");
    pilotToolbar.className = "la-filter-toolbar";
    pilotToolbar.setAttribute("role", "group");
    pilotToolbar.setAttribute("aria-label", "按课程筛选图谱");
    for (const [id,title,property] of [["","全部",""], ...graphData.courses]) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-pressed", String(id === pilotFilter));
      if (property) {
        const dot = document.createElement("span");
        dot.className = "la-course-dot";
        dot.style.setProperty("--la-course-color", "var(" + property + ")");
        dot.setAttribute("aria-hidden", "true");
        button.appendChild(dot);
      }
      button.append(title);
      button.addEventListener("click", event => {
        event.stopPropagation();
        if (id === pilotFilter) return;
        pilotRoot.dataset.laFilter = id;
        pilotRoot.setAttribute("data-la-focus-filter", "");
        je();
      });
      pilotToolbar.appendChild(button);
    }
    d.appendChild(pilotToolbar);
    if (pilotRoot.hasAttribute("data-la-focus-filter")) {
      pilotRoot.removeAttribute("data-la-focus-filter");
      pilotToolbar.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
    }
  }
  const edgeAt = (event) => {
    const bounds = canvas.getBoundingClientRect();
    const mouseX = (event.clientX - bounds.left) * M / bounds.width;
    const mouseY = (event.clientY - bounds.top) * O / bounds.height;
    const project = (node) => [B.applyX(node.x + M / 2), B.applyY(node.y + O / 2)];
    // Give native node drag and navigation priority in the same hit area.
    if (te.some(node => {
      const [x,y] = project(node);
      return Math.hypot(x - mouseX, y - mouseY) <= Oe(node) * B.k + 5;
    })) return null;
    let closest = null;
    let distance = 7;
    for (const edge of ne) {
      const id = pilotEdgeIds.get(edge.source.id + " " + edge.target.id);
      if (!id) continue;
      const [x1,y1] = project(edge.source);
      const [x2,y2] = project(edge.target);
      const dx = x2 - x1, dy = y2 - y1;
      const lengthSquared = dx * dx + dy * dy;
      if (!lengthSquared) continue;
      const fraction = ((mouseX - x1) * dx + (mouseY - y1) * dy) / lengthSquared;
      if (fraction <= 0 || fraction >= 1) continue;
      const next = Math.hypot(mouseX - x1 - fraction * dx, mouseY - y1 - fraction * dy);
      if (next < distance) { closest = {id, edge}; distance = next; }
    }
    return closest;
  };
  const hover = (hit) => {
    if (hit?.edge === pilotHoveredEdge || (!hit && !pilotHoveredEdge)) return;
    pilotHoveredEdge = hit?.edge ?? null;
    if (hit) canvas.dataset.laEdge = hit.id;
    else delete canvas.dataset.laEdge;
    Ee();
  };
  canvas.addEventListener("pointermove", (event) => {
    if (pressed && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > 5) {
      pressed.moved = true;
    }
    hover(event.buttons ? null : edgeAt(event));
  });
  canvas.addEventListener("pointerleave", () => hover(null));
  canvas.addEventListener("pointercancel", () => { pressed = null; hover(null); });
  canvas.addEventListener("pointerdown", (event) => {
    pressed = event.isPrimary && event.button === 0
      ? {id: edgeAt(event)?.id, x: event.clientX, y: event.clientY, moved: false}
      : null;
  });
  canvas.addEventListener("click", (event) => {
    const click = pressed;
    pressed = null;
    if (!click?.id || click.moved || edgeAt(event)?.id !== click.id) return;
    openColumbinaRelation(pilotRoot, click.id, canvas);
  });
}
`

const details = String.raw`
function openColumbinaRelation(root, id, trigger) {
  const detail = root.querySelector('[id="la-relation-' + id + '"]');
  if (!(detail instanceof HTMLDialogElement) || detail.open) return;
  detail.onclick = (event) => {
    // Native global graph closes on outside clicks. Keep it behind the dialog.
    event.stopPropagation();
    if (event.target instanceof Element && event.target.closest("[data-la-source]")) {
      detail.close();
    }
  };
  detail.onkeydown = (event) => {
    if (event.key === "Escape") event.stopPropagation();
  };
  detail.addEventListener("close", () => trigger.focus({preventScroll:true}), {once:true});
  detail.showModal();
}
document.addEventListener("click", (event) => {
  const button = event.target instanceof Element && event.target.closest("button[data-la-open]");
  if (button) openColumbinaRelation(button.closest("[data-la-graph]"), button.dataset.laOpen, button);
});
`

export function extendNativeGraph(script: string): string | undefined {
  const replacements = [
    ["var M=d.offsetWidth", dataHook + "var M=d.offsetWidth"],
    [
      "Re=Wu(tu,C,{depth:Ce,showTags:Vu,removeTags:$u})",
      "Re=Wu(tu,C,{depth:pilotGlobal?-1:pilotHome?2:Ce,showTags:Vu,removeTags:$u,keepIsolates:pilotGlobal})",
    ],
    ["o.forceLink(ne).distance(Iu)", "o.forceLink(ne).distance(pilotHome?70:Iu)"],
    ["o.forceCenter().strength(Nu)", "o.forceCenter().strength(pilotHome?0:Nu)"],
    [
      "if(Xu){var at=Math.min(M,O)",
      'if(pilotHome){const size=Math.min(M,O);oe.force("home-x",o.forceX(node=>homePositions.get(node.id).x*size).strength(.55)).force("home-y",o.forceY(node=>homePositions.get(node.id).y*size).strength(.55));}if(Xu){var at=Math.min(M,O)',
    ],
    // Leave space between node centers for visible edge segments, even in dense clusters.
    // Scale the extra collision radius with the smaller canvas dimension.
    [
      "o.forceCollide().radius(Oe).iterations(3)",
      "o.forceCollide().radius(pilotGlobal ? node => Oe(node) + Math.max(12,Math.min(22,Math.min(M,O)*0.04)) : Oe).iterations(pilotGlobal ? 6 : 3)",
    ],
    [
      "var g=D.id===C;return g?nt:",
      "var g=D.id===C;if(pilotGlobal){const color=pilotColors.get(courseOfPilotNode(D.id));if(color)return {color,alpha:!pilotFilter||courseOfPilotNode(D.id)===pilotFilter||g?1:.5}}return g?nt:",
    ],
    [
      'U.eventMode="static",U.cursor="pointer"',
      'pilotGlobal&&ie.id===C&&U.circle(0,0,Oe(ie)+2).stroke({color:me.color,width:1,alpha:1}),U.eventMode="static",U.cursor="pointer"',
    ],
    [
      "Y=Q!==null&&(j.source.id===Q||j.target.id===Q)",
      "Y=j===pilotHoveredEdge||Q!==null&&(j.source.id===Q||j.target.id===Q)",
    ],
    ["fu=Fu?1:su", "fu=pilotRoot?1:Fu?1:su"],
    ["}Dt(),I.render()}", "}" + labelHook + "Dt(),I.render()}"],
    [
      "lu=Date.now(),ve=!0,Ae(D.subject.id)",
      "lu=Date.now(),ve=!0,Ae(D.subject.id);if(pilotRoot)D.subject.pilotDragStart=[D.x,D.y]",
    ],
    [
      "Date.now()-lu<500",
      "Date.now()-lu<500&&(!pilotRoot||Math.hypot(D.x-D.subject.pilotDragStart[0],D.y-D.subject.pilotDragStart[1])<=5)",
    ],
    ['return oe.on("tick",Ee)', pointerHook + 'return oe.on("tick",Ee)'],
  ] as const
  for (const [marker] of replacements) {
    if (script.split(marker).length !== 2) {
      console.warn("Columbina logical graph disabled: Quartz Graph hook changed: " + marker)
      return
    }
  }
  return replacements.reduce<string>(
    (result, [marker, replacement]) => result.replace(marker, () => replacement),
    script + "\n" + details,
  )
}
