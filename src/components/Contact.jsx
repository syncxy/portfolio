import { useEffect, useRef, useState } from "react"
import { contact, site } from "../content"
import { track } from "../analytics"
import ContactForm from "./ContactForm"
import { ArrowUpRight } from "./Icons"

// The number is not in the page until someone asks for it, so scrapers and spam bots never
// see it. One click reveals it, and it is a normal tap-to-call link from then on.
function PhoneReveal() {
  const [shown, setShown] = useState(false)
  const link = useRef(null)

  useEffect(() => {
    if (shown) link.current?.focus()
  }, [shown])

  if (!shown) {
    return (
      <button
        type="button"
        className="reveal"
        onClick={() => {
          setShown(true)
          track("contact_click", { channel: "phone_reveal" })
        }}
      >
        Show number to call
      </button>
    )
  }

  const { country, parts } = site.phone
  return (
    <a
      ref={link}
      href={`tel:${country}${parts.join("")}`}
      onClick={() => track("contact_click", { channel: "phone_call" })}
    >
      {[country, ...parts].join(" ")}
    </a>
  )
}

export default function Contact() {
  const channel = (name) => () => track("contact_click", { channel: name })

  return (
    <section id="contact" className="section section--last" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h2 id="contact-title">Start a project</h2>
          <p className="contact-lede">{contact.lede}</p>
          <p className="contact-note">{contact.reassurance}</p>
        </div>

        <div className="contact-form-area">
          <ContactForm />
        </div>

        <div className="contact-direct">
          <p className="contact-or">Or reach me directly</p>
          <p className="contact-email">
            <a href={`mailto:${site.email}`} onClick={channel("email")}>{site.email}</a>
          </p>

          <dl className="contact-details">
            <div>
              <dt>Phone</dt>
              <dd>
                <PhoneReveal />
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" onClick={channel("linkedin")}>
                  Connect <ArrowUpRight />
                </a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={site.github} target="_blank" rel="noopener noreferrer" onClick={channel("github")}>
                  See my code <ArrowUpRight />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
