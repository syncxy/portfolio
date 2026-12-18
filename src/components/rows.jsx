import { memo } from "react"
import { ArrowUpRight } from "./Icons"

// Links that still hold a YOUR_ placeholder stay hidden, so nothing broken ships.
const usable = (url) => Boolean(url) && !url.includes("YOUR_")

export const WorkRow = memo(function WorkRow({ item }) {
  return (
    <li className="ledger-row">
      <div className="cell-label">
        <h3>{item.name}</h3>
        <p>{item.context}</p>
      </div>
      <div className="cell-body">
        <p>{item.summary}</p>
        {(usable(item.href) || usable(item.repo)) && (
          <p className="cell-links">
            {usable(item.href) && (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                Live site <ArrowUpRight />
              </a>
            )}
            {usable(item.repo) && (
              <a href={item.repo} target="_blank" rel="noopener noreferrer">
                Source code <ArrowUpRight />
              </a>
            )}
          </p>
        )}
      </div>
      <p className="cell-meta">
        <span className="sr-only">Tags: </span>
        {item.tags.join(", ")}
      </p>
    </li>
  )
})

export const RoleRow = memo(function RoleRow({ item }) {
  return (
    <li className="ledger-row">
      <p className="cell-label cell-period">{item.period}</p>
      <div className="cell-body cell-wide">
        <h3>{item.role}</h3>
        <p className="cell-org">{item.org}</p>
        <ul>
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </li>
  )
})

export const SkillRow = memo(function SkillRow({ item }) {
  return (
    <li className="ledger-row ledger-row--skill">
      <p className="cell-label cell-group">{item.group}</p>
      <p className="cell-body cell-wide">{item.items.join(", ")}</p>
    </li>
  )
})

export const FactRow = memo(function FactRow({ item }) {
  return (
    <li className="ledger-row ledger-row--skill">
      <p className="cell-label cell-group">{item.kind}</p>
      <p className="cell-body cell-wide">{item.text}</p>
    </li>
  )
})

export const FaqRow = memo(function FaqRow({ item }) {
  return (
    <li className="faq-row">
      <details>
        <summary>{item.q}</summary>
        <p>{item.a}</p>
      </details>
    </li>
  )
})
