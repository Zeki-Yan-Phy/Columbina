(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
  let emblem
  let flight

  function stop() {
    flight?.cancel()
    flight = undefined
  }

  function play() {
    if (reducedMotion.matches) return
    const dove = emblem?.querySelector(".columbina-flight-dove")
    if (!dove?.animate) return

    stop()
    const currentFlight = dove.animate(
      [
        { transform: "translate(-71%, 59%) rotate(-21deg) scale(.65)", opacity: 0 },
        { transform: "translate(-49%, 36%) rotate(-13deg) scale(.79)", opacity: 1, offset: 0.28 },
        { transform: "translate(-21%, 8%) rotate(-5deg) scale(.94)", offset: 0.62 },
        { transform: "translate(0, 0) rotate(0) scale(1)", opacity: 1 },
      ],
      { duration: 1450, easing: "cubic-bezier(.33,.14,.25,1)", fill: "both" },
    )
    flight = currentFlight
    currentFlight.finished.then(() => {
      if (flight === currentFlight) stop()
    }, () => {})
  }

  function setup() {
    const current = document.querySelector(".columbina-hero .columbina-emblem")
    if (current === emblem) return

    stop()
    emblem?.removeEventListener("click", play)
    emblem = current
    emblem?.addEventListener("click", play)
    play()
  }

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) stop()
  })
  document.addEventListener("nav", setup)
  setup()
})()
