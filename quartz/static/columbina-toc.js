(() => {
  let entries = []
  let current
  let frame
  const narrow = window.matchMedia("(width < 1200px)")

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
    const sidebar = document.querySelector("aside.right.sidebar")
    const article = document.querySelector("main.center > article.columbina-note")
    const inline = article?.previousElementSibling
    const toc = sidebar?.querySelector(":scope > .toc") ??
      (inline?.classList.contains("columbina-inline-toc") ? inline : null)
    if (toc && article) {
      if (narrow.matches && toc.parentElement === sidebar) {
        toc.classList.add("columbina-inline-toc")
        article.before(toc)
      } else if (!narrow.matches && toc === inline && sidebar) {
        toc.classList.remove("columbina-inline-toc")
        sidebar.prepend(toc)
      }
    }

    entries = Array.from(document.querySelectorAll(".toc a[data-for]"), (link) => ({
      link,
      heading: document.getElementById(link.dataset.for),
    })).filter(({ heading }) => heading)
    schedule()
  }

  document.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule)
  narrow.addEventListener("change", refresh)
  document.addEventListener("nav", refresh)
  document.addEventListener("render", refresh)
  refresh()
})()
