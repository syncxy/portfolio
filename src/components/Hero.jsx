import { m } from "framer-motion"
import { hero, site } from "../content"
import CheckRun from "./CheckRun"
import { FitLine } from "./FitLine"
import useMediaQuery from "./useMediaQuery"
import StartLink from "./StartLink"

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}
const slideUp = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.7, ease } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

export default function Hero() {
  const narrow = useMediaQuery("(max-width: 640px)")

  // Wide screens: one edge-to-edge row per line. Phones: one row per part, so the type stays huge.
  const rows = narrow ? hero.lines.flat() : hero.lines.map((parts) => parts.join(" "))

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <m.div variants={container} initial="hidden" animate="show">
        <div className="hero-type">
          <h1 id="hero-title" className="giant">
            {rows.map((row) => (
              <FitLine key={row} variants={slideUp}>
                {row}
              </FitLine>
            ))}
          </h1>
        </div>

        <div className="wrap hero-row">
          <div className="hero-copy">
            <m.p className="lede" variants={fadeUp}>
              {hero.lede}
            </m.p>

            <m.div className="actions" variants={fadeUp}>
              <StartLink where="hero" />
              <a className="btn btn-outline" href="#work">
                See what I've built
              </a>
            </m.div>

            <m.p className="aside" variants={fadeUp}>
              Hiring instead?{" "}
              <a href={site.resume.sde} target="_blank" rel="noopener noreferrer">
                Read my resume
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </m.p>
          </div>

          <CheckRun />
        </div>
      </m.div>
    </section>
  )
}
