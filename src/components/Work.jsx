import { work } from "../content"
import Ledger from "./Ledger"
import { WorkRow } from "./rows"
import StartLink from "./StartLink"

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-title">Work</h2>
          <p>
            AI assistants, private systems, open-source tools and platforms used across 74+ branches. Real things, built and shipped.
          </p>
        </div>

        <Ledger
          items={work.items}
          row={WorkRow}
          getKey={(item) => item.name}
          initial={work.initial}
          moreLabel={(n) => `Show ${n} more builds`}
        />

        <div className="work-cta">
          <p>Have something like this in mind?</p>
          <StartLink where="work" />
        </div>
      </div>
    </section>
  )
}
