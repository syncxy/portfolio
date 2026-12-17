import { memo } from "react"

// One list pattern for every repetitive dataset: work, experience, education, skills.
//
// - Data in, rows out: each dataset supplies a small row component, never copy-pasted markup.
// - Rows are memoized, so re-renders elsewhere never repaint a long list.
// - `initial` keeps long lists short: the first rows are always visible and the rest sit
//   behind a native <details>. Closed content is skipped by layout, works without any
//   JavaScript, stays searchable, and the list can grow to dozens of items for free.
function Ledger({ items, row: Row, getKey, initial = items.length, moreLabel, className = "" }) {
  const head = items.slice(0, initial)
  const tail = items.slice(initial)

  return (
    <>
      <ul className={`ledger ${className}`}>
        {head.map((item) => (
          <Row key={getKey(item)} item={item} />
        ))}
      </ul>

      {tail.length > 0 && (
        <details className="more">
          <summary>
            <span className="more-closed">{moreLabel(tail.length)}</span>
            <span className="more-open">Show fewer</span>
          </summary>
          <ul className={`ledger ledger--tail ${className}`}>
            {tail.map((item) => (
              <Row key={getKey(item)} item={item} />
            ))}
          </ul>
        </details>
      )}
    </>
  )
}

export default memo(Ledger)
