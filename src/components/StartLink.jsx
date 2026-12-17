import { track } from "../analytics"
import { ArrowRight } from "./Icons"

// The one call to action. Every "Start a project" button on the page is this
// component, so each click is tagged with where it happened.
export default function StartLink({ where, className = "btn btn-primary", arrow = true, children = "Start a project" }) {
  return (
    <a className={className} href="#contact" onClick={() => track("cta_click", { location: where })}>
      {children}
      {arrow && <ArrowRight />}
    </a>
  )
}
