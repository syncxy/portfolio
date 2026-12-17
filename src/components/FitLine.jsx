import { useLayoutEffect, useRef } from "react"
import { m } from "framer-motion"

// One line of headline text that always spans the full width of its parent.
// It measures the line at a known size, then scales the font to fill the width.
// It re-measures when the container resizes and when the web font arrives.
export function FitLine({ variants, children }) {
  const outer = useRef(null)
  const inner = useRef(null)

  useLayoutEffect(() => {
    const el = outer.current
    const text = inner.current
    const container = el?.parentElement
    if (!el || !text || !container) return undefined

    const fit = () => {
      el.style.fontSize = "100px"
      const ratio = text.getBoundingClientRect().width / 100
      if (!ratio) return
      const target = container.clientWidth * 0.985
      const size = target / ratio
      el.style.fontSize = `${size}px`
      // Font rendering is not perfectly linear, so correct once against the real width.
      const actual = text.getBoundingClientRect().width
      if (actual) el.style.fontSize = `${size * (target / actual)}px`
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(container)
    document.fonts?.ready.then(fit)
    return () => observer.disconnect()
  }, [])

  return (
    <span className="mask" ref={outer}>
      <m.span className="mask-in" variants={variants} ref={inner}>
        {children}
      </m.span>
    </span>
  )
}
