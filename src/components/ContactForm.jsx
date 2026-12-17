import { useRef, useState } from "react"
import { AnimatePresence, m } from "framer-motion"
import { site } from "../content"
import { track } from "../analytics"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = "Enter your name."
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address."
  if (values.message.trim().length < 10) errors.message = "Write a sentence or two so I know what you need."
  return errors
}

// Same EmailJS service and template as before, called directly over HTTPS
// so the site does not need the EmailJS SDK.
async function sendEmail(values) {
  const { serviceId, templateId, publicKey } = site.emailjs
  const name = values.name.trim()
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        name,
        email: values.email.trim(),
        subject: `Project inquiry from ${name}`,
        message: values.message.trim(),
      },
    }),
  })
  if (!response.ok) throw new Error(await response.text())
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "", trap: "" })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sending | sent | failed
  const started = useRef(false)

  const set = (field) => (event) => {
    const value = event.target.value
    setValues((v) => ({ ...v, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  // Counts people who begin the form, so drop-off is visible in Analytics.
  const onFocus = () => {
    if (started.current) return
    started.current = true
    track("form_start")
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (status === "sending") return
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    // Bots fill the hidden field. Pretend it worked and send nothing.
    if (values.trap) {
      setStatus("sent")
      return
    }

    setStatus("sending")
    try {
      await sendEmail(values)
      track("generate_lead")
      setStatus("sent")
      setValues({ name: "", email: "", message: "", trap: "" })
    } catch {
      setStatus("failed")
    }
  }

  const field = (id) => ({
    id,
    "aria-invalid": errors[id] ? "true" : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  })

  return (
    <form className="form" onSubmit={onSubmit} onFocusCapture={onFocus} noValidate>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input {...field("name")} name="name" type="text" autoComplete="name"
          value={values.name} onChange={set("name")} />
        {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Your email</label>
        <input {...field("email")} name="email" type="email" autoComplete="email"
          value={values.email} onChange={set("email")} />
        {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="message">What do you want built?</label>
        <textarea {...field("message")} name="message" rows="5"
          placeholder="What it should do, who will use it, and any deadline."
          value={values.message} onChange={set("message")} />
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      </div>

      <div className="trap" aria-hidden="true">
        <label htmlFor="trap">Leave this field empty</label>
        <input id="trap" name="trap" type="text" tabIndex={-1} autoComplete="off"
          value={values.trap} onChange={set("trap")} />
      </div>

      <div className="form-foot">
        <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send project details"}
        </button>

        <div className="form-status" role="status" aria-live="polite">
          <AnimatePresence mode="wait">
            {status === "sent" && (
              <m.p key="sent" className="status-ok"
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}>
                Got it. I'll reply to the email you gave with questions or a first plan.
              </m.p>
            )}
            {status === "failed" && (
              <m.p key="failed" className="status-bad"
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}>
                That didn't send. Email me at{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> and I'll pick it up from there.
              </m.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  )
}
