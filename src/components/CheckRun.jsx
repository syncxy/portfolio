import { useEffect, useState } from "react"
import { m, useReducedMotion } from "framer-motion"
import { checks } from "../content"

const START_MS = 900 // wait for the headline to land first
const STEP_MS = 430

// The signature: a short test report that runs when the page loads.
// Every row's text is in the DOM from the first frame, so nothing shifts
// and crawlers, screen readers and reduced-motion users get the final report.
export default function CheckRun() {
  const reduce = useReducedMotion()
  const total = checks.length
  const [run, setRun] = useState(0)
  const [done, setDone] = useState(-1) // -1 not started, 0..total rows finished

  useEffect(() => {
    if (reduce) {
      setDone(total)
      return undefined
    }
    setDone(-1)
    const timers = []
    for (let i = 0; i <= total; i += 1) {
      timers.push(setTimeout(() => setDone(i), START_MS + i * STEP_MS))
    }
    return () => timers.forEach(clearTimeout)
  }, [reduce, run, total])

  const finished = done >= total
  const passed = checks.filter((c) => !c.open).length
  const open = total - passed

  return (
    <m.section
      className="report"
      aria-labelledby="report-title"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="report-head">
        <p id="report-title" className="report-title">
          manav-kumar / checks
        </p>
        {!reduce && (
          <button
            type="button"
            className="report-again"
            onClick={() => setRun((r) => r + 1)}
          >
            Run again
          </button>
        )}
      </header>

      <ul className="report-rows">
        {checks.map((check, i) => {
          const state = i < done ? "done" : i === done ? "running" : "queued"
          const label =
            state === "done" ? (check.open ? "open" : "pass") : state
          return (
            <li key={check.what} className="report-row" data-state={state} data-open={check.open || undefined}>
              <span className="report-mark" aria-hidden="true">
                {state === "done" && !check.open && (
                  <m.svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <m.path
                      d="M3 8.5l3.2 3.2L13 4.5"
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                    />
                  </m.svg>
                )}
                {state === "done" && check.open && <span className="report-dot" />}
                {state === "running" && <span className="report-spin" />}
                {state === "queued" && <span className="report-ring" />}
              </span>
              <div className="report-text">
                <p className="report-what">{check.what}</p>
                <p className="report-detail">{check.detail}</p>
              </div>
              <span className="report-status">
                <span className="sr-only">Status: </span>
                {label}
              </span>
            </li>
          )
        })}
      </ul>

      <footer className="report-foot">
        <span>
          {finished ? `Checks: ${passed} passed, ${open} open` : "Running checks"}
        </span>
        <span className="report-cursor" aria-hidden="true" />
      </footer>
    </m.section>
  )
}

