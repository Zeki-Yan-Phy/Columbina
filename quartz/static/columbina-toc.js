(() => {
  let entries = []
  let current
  let frame

  function update() {
    frame = undefined
    let previous
    let visible
    for (const entry of entries) {
      const bounds = entry.heading.getBoundingClientRect()
      if (!bounds.height) continue
      if (bounds.bottom <= 0) previous = entry
      else if (bounds.top < window.innerHeight) {
        visible = entry
        break
      }
    }

    const next = (visible ?? previous)?.link
    if (next === current) return
    current?.removeAttribute("aria-current")
    next?.setAttribute("aria-current", "location")
    current = next
  }

  function schedule() {
    frame ??= requestAnimationFrame(update)
  }

  function refresh() {
    entries = Array.from(document.querySelectorAll(".toc a[data-for]"), (link) => ({
      link,
      heading: document.getElementById(link.dataset.for),
    })).filter(({ heading }) => heading)
    schedule()
  }

  document.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule)
  document.addEventListener("nav", refresh)
  document.addEventListener("render", refresh)
  refresh()
})()
