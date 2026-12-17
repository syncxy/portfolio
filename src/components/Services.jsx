import { freelance } from "../content"
import StartLink from "./StartLink"

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <div className="services-grid">
          <div className="services-intro">
            <h2 id="services-title">Services</h2>
            <p>{freelance.lede}</p>
            <StartLink where="services" />
          </div>

          <dl className="offers">
            {freelance.offers.map((offer) => (
              <div key={offer.title} className="offer">
                <dt>{offer.title}</dt>
                <dd>{offer.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="subhead">How a project runs</h3>
        <ol className="steps">
          {freelance.steps.map((step, i) => (
            <li key={step.title} className="step">
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
