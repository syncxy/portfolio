import { faq } from "../content"
import Ledger from "./Ledger"
import { FaqRow } from "./rows"

// The same questions are published as FAQPage data in the page head, so what search engines
// and AI assistants read always matches what visitors see.
export default function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="faq-title">Questions</h2>
          <p>What people usually ask before they start a project.</p>
        </div>

        <Ledger
          items={faq.items}
          row={FaqRow}
          getKey={(item) => item.q}
          initial={faq.initial}
          moreLabel={(n) => `Show ${n} more questions`}
        />
      </div>
    </section>
  )
}
