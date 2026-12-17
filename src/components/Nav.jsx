import { useEffect, useState } from "react"
import { AnimatePresence, m } from "framer-motion"
import { nav, site } from "../content"
import useActiveSection from "./useActiveSection"
import StartLink from "./StartLink"

const SECTION_IDS = ["top", ...nav.map((n) => n.id), "contact"]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const links = nav.map((item) => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        className="nav-link"
        aria-current={active === item.id ? "location" : undefined}
        onClick={() => setOpen(false)}
      >
        {item.label}
      </a>
    </li>
  ))

  return (
    <header className="bar">
      <div className="wrap bar-inner">
        <a href="#top" className="brand" aria-label={`${site.name}, back to top`}>
          {site.name}
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          <ul>{links}</ul>
        </nav>

        <div className="bar-end">
          <StartLink where="nav" className="btn btn-primary btn-sm" arrow={false} />
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            className="nav-mobile"
            aria-label="Primary"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <ul className="wrap">{links}</ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
