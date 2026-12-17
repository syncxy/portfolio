import { contact, site } from "../content"
import { track } from "../analytics"
import ContactForm from "./ContactForm"
import { ArrowUpRight } from "./Icons"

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
            {site.whatsapp && (
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" onClick={channel("whatsapp")}>
                    Message me <ArrowUpRight />
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} onClick={channel("phone")}>{site.phone}</a>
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
