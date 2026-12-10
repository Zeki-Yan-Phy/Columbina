(() => {
  let formulas = []
  let frame
  const narrow = window.matchMedia("(width < 1200px)")

  function update() {
    frame = undefined
    // Ignore the few pixels of overflow produced by KaTeX glyph overhang.
    const scrollable = formulas.map(
      (formula) => narrow.matches && formula.scrollWidth - formula.clientWidth > 4,
    )
    formulas.forEach((formula, index) => {
      formula.classList.toggle("is-scrollable", scrollable[index])
      if (scrollable[index]) formula.setAttribute("tabindex", "0")
      else formula.removeAttribute("tabindex")
    })
  }

  function schedule() {
    frame ??= requestAnimationFrame(update)
  }

  const observer = new ResizeObserver(schedule)
  function refresh() {
    observer.disconnect()
    const article = document.querySelector("main article.columbina-note")
    formulas = Array.from(article?.querySelectorAll(".math-inline") ?? [])
    if (article) observer.observe(article)
    schedule()
  }

  narrow.addEventListener("change", schedule)
  document.fonts.ready.then(schedule)
  document.addEventListener("nav", refresh)
  document.addEventListener("render", refresh)
  refresh()
})()
