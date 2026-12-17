import { footer, site } from "../content"
import { track } from "../analytics"
import { ArrowUpRight, BrandMark, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="foot">
      <div className="foot-top">
        <nav className="foot-nav" aria-label="Footer">
          <ul>
            {footer.nav.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="foot-mark" href="#top" aria-label={`${site.name}, back to top`}>
          <BrandMark />
        </a>

        <div className="foot-contact">
          <p>&copy; {year} {site.name}</p>
          <a
            className="foot-cta"
            href="#contact"
            onClick={() => track("cta_click", { location: "footer" })}
          >
            Start a project
            <span className="foot-cta-icon" aria-hidden="true">
              <ArrowUpRight width="20" height="20" />
            </span>
          </a>
          <a className="foot-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>

        {/* Pure decoration, drawn with generated content so it is not read as text. */}
        <div className="foot-word" aria-hidden="true" data-word={footer.wordmark}>
          <span className="foot-reg" data-letter="R" />
        </div>
      </div>

      <div className="foot-bottom">
        <ul className="foot-social">
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
              <LinkedInIcon />
            </a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
              <GitHubIcon />
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} aria-label="Email">
              <MailIcon />
            </a>
          </li>
        </ul>
        <p className="foot-tagline">{footer.tagline}</p>
      </div>
    </footer>
  )
}
