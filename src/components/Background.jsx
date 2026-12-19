import { achievements, education, experience, site, skills } from "../content"
import Ledger from "./Ledger"
import { FactRow, RoleRow, SkillRow } from "./rows"
import { ArrowUpRight } from "./Icons"

export default function Background() {
  return (
    <section id="background" className="section" aria-labelledby="background-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="background-title">Background</h2>
          <p className="resume-links">
            Hiring? Resume:{" "}
            <a href={site.resume.sde} target="_blank" rel="noopener noreferrer">
              Software engineering <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {/* <a href={site.resume.qa} target="_blank" rel="noopener noreferrer">
              QA automation <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </a> */}
          </p>
        </div>

        <h3 className="subhead">Experience</h3>
        <Ledger items={experience} row={RoleRow} getKey={(item) => item.period + item.role} />

        <h3 className="subhead">Education</h3>
        <Ledger items={education} row={RoleRow} getKey={(item) => item.role} />

        <h3 className="subhead">Certifications and achievements</h3>
        <Ledger items={achievements} row={FactRow} getKey={(item) => item.text} />

        <h3 className="subhead">Skills</h3>
        <Ledger items={skills} row={SkillRow} getKey={(item) => item.group} />
      </div>
    </section>
  )
}
