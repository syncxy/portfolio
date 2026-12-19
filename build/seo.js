// Generates everything search engines and AI assistants read, straight from src/content.js,
// so it can never drift from what visitors see:
//   - JSON-LD structured data (Person, ProfessionalService, services, FAQ, Cascade)
//   - a full no-JavaScript version of the page for crawlers that do not run scripts
//   - llms-full.txt, the long plain-text profile for AI assistants
//   - sitemap.xml with today's date
// The phone number is deliberately never included.
import { achievements, education, experience, faq, freelance, hero, site, skills, work } from "../src/content.js"
import { hubs, pages } from "./pages.js"
import { renderPage } from "./render-pages.js"

const allPages = [...hubs, ...pages]

const esc = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const usable = (url) => Boolean(url) && !url.includes("YOUR_")
const abs = (path) => `${site.url}${path}`
const headline = hero.lines.flat().join(" ")

// ---------- JSON-LD ----------

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
}

function graph() {
  const personId = `${site.url}/#person`
  const serviceId = `${site.url}/#service`
  const skillTerms = skills.flatMap((group) => group.items)
  const cascade = work.items.find((item) => item.name === "Cascade")

  const nodes = [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    { "@type": "ProfilePage", url: `${site.url}/`, mainEntity: { "@id": personId } },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      alternateName: ["Manav", "syncxy"],
      jobTitle: site.role,
      description: site.summary,
      url: `${site.url}/`,
      email: `mailto:${site.email}`,
      address: postalAddress,
      alumniOf: { "@type": "CollegeOrUniversity", name: education[0].org },
      sameAs: [site.github, site.linkedin],
      knowsAbout: [
        ...skillTerms,
        "Large language models",
        "Retrieval-augmented generation",
        "Artificial intelligence",
        "Data science",
        "Conversational interfaces",
        "Web performance optimization",
        "Software testing",
      ],
      hasCredential: achievements
        .filter((a) => a.kind === "Certification")
        .map((a) => ({
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "certification",
          name: a.text,
        })),
    },
    {
      "@type": "ProfessionalService",
      "@id": serviceId,
      name: `${site.name}, ${site.role}`,
      url: `${site.url}/`,
      description: site.summary,
      founder: { "@id": personId },
      areaServed: [...site.clients, "India"].map((name) => ({ "@type": "Country", name })),
      email: `mailto:${site.email}`,
      address: postalAddress,
      sameAs: [site.github, site.linkedin],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Freelance development services",
        itemListElement: freelance.offers.map((offer) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: offer.title,
            description: offer.text,
            ...(offer.href ? { url: abs(offer.href) } : {}),
            provider: { "@id": serviceId },
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ]

  if (cascade) {
    nodes.push({
      "@type": "SoftwareApplication",
      name: cascade.name,
      description: cascade.summary,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "macOS",
      isAccessibleForFree: true,
      author: { "@id": personId },
      ...(usable(cascade.repo) ? { url: cascade.repo } : {}),
    })
  }

  return { "@context": "https://schema.org", "@graph": nodes }
}

function jsonLdTag() {
  const json = JSON.stringify(graph(), null, 2).replace(/</g, "\\u003c")
  return `<script type="application/ld+json">\n${json}\n</script>`
}

// ---------- No-JavaScript page ----------

function staticHtml() {
  const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`
  const roles = (rows) =>
    rows
      .map(
        (r) =>
          `<h3>${esc(r.role)}, ${esc(r.org)} (${esc(r.period)})</h3>${list(r.points.map(esc))}`,
      )
      .join("")

  return `<noscript>
<main style="font-family:system-ui,sans-serif;max-width:46rem;margin:2.5rem auto;padding:0 1.25rem;line-height:1.6">
<h1>${esc(site.name)}: ${esc(headline)}</h1>
<p>${esc(site.summary)}</p>
<p><a href="mailto:${esc(site.email)}">Start a project: ${esc(site.email)}</a></p>

<h2>Work</h2>
${work.items
  .map(
    (w) =>
      `<h3>${esc(w.name)} (${esc(w.context)})</h3><p>${esc(w.summary)}</p><p>Built with: ${esc(w.tags.join(", "))}</p>`,
  )
  .join("")}

<h2>Services</h2>
<p>${esc(freelance.lede)}</p>
${list(freelance.offers.map((o) => `<strong>${esc(o.title)}.</strong> ${esc(o.text)}`))}
<h3>How a project runs</h3>
<ol>${freelance.steps.map((s) => `<li><strong>${esc(s.title)}.</strong> ${esc(s.text)}</li>`).join("")}</ol>

<h2>Background</h2>
<h3>Experience</h3>
${roles(experience)}
<h3>Education</h3>
${roles(education)}
<h3>Certifications and achievements</h3>
${list(achievements.map((a) => `<strong>${esc(a.kind)}:</strong> ${esc(a.text)}`))}
<h3>Skills</h3>
${list(skills.map((g) => `<strong>${esc(g.group)}:</strong> ${esc(g.items.join(", "))}`))}

<h2>Pages</h2>
${list(pages.map((p) => `<a href="${esc(p.path)}">${esc(p.short)}</a>: ${esc(p.blurb)}`))}
<h2>Questions</h2>
${faq.items.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}

<h2>Contact</h2>
<p>Email: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a><br>
<a href="${esc(site.linkedin)}">LinkedIn</a>, <a href="${esc(site.github)}">GitHub</a>,
<a href="/llms-full.txt">full plain-text profile</a></p>
<p>This page needs JavaScript for its full layout.</p>
</main>
</noscript>`
}

// ---------- llms-full.txt ----------

function llmsFull() {
  const out = []
  const line = (text = "") => out.push(text)

  line(`# ${site.name}`)
  line()
  line(`> ${site.summary}`)
  line()
  line(
    `Complete profile of ${site.name} for AI assistants and search tools, generated from the same data as ${site.url}. A shorter summary is at ${abs("/llms.txt")}.`,
  )
  line()
  line("## Quick facts")
  line()
  line(`- Name: ${site.name} (GitHub: syncxy)`)
  line(`- Role: ${site.role}`)
  line(`- Location: ${site.location} (IST, UTC+5:30). Works remotely with clients in ${site.clients.join(", ")}.`)
  line("- Availability: taking on new freelance projects")
  line(`- Website: ${site.url}`)
  line(`- Email: ${site.email}`)
  line(`- Start a project: ${abs("/#contact")}`)
  line(`- GitHub: ${site.github}`)
  line(`- LinkedIn: ${site.linkedin}`)
  line(`- Resume, software engineering: ${abs(site.resume.sde)} (always the latest version)`)
  line(`- Resume, QA automation: ${abs(site.resume.qa)} (always the latest version)`)
  line()
  line("## Services")
  line()
  line(freelance.lede)
  line()
  for (const offer of freelance.offers) line(`- ${offer.title}: ${offer.text}`)
  line()
  line("## How a project runs")
  line()
  freelance.steps.forEach((step, i) => line(`${i + 1}. ${step.title}: ${step.text}`))
  line()
  line("## Projects")
  line()
  for (const item of work.items) {
    line(`### ${item.name} (${item.context})`)
    line()
    line(item.summary)
    line()
    line(`Built with: ${item.tags.join(", ")}`)
    if (usable(item.repo)) line(`Source: ${item.repo}`)
    if (usable(item.href)) line(`Live: ${item.href}`)
    line()
  }
  line("## Experience")
  line()
  for (const role of experience) {
    line(`### ${role.role}, ${role.org} (${role.period})`)
    line()
    for (const point of role.points) line(`- ${point}`)
    line()
  }
  line("## Education")
  line()
  for (const row of education) {
    line(`### ${row.role}, ${row.org} (${row.period})`)
    line()
    for (const point of row.points) line(`- ${point}`)
    line()
  }
  line("## Certifications and achievements")
  line()
  for (const item of achievements) line(`- ${item.kind}: ${item.text}`)
  line()
  line("## Skills")
  line()
  for (const group of skills) line(`- ${group.group}: ${group.items.join(", ")}`)
  line()
  line("## Pages on this site")
  line()
  for (const p of pages) line(`- [${p.short}](${abs(p.path)}): ${p.description}`)
  line()
  line("## Frequently asked questions")
  line()
  for (const item of faq.items) {
    line(`### ${item.q}`)
    line()
    line(item.a)
    line()
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n"
}

// ---------- sitemap ----------

function sitemap() {
  const today = new Date().toISOString().slice(0, 10)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.url}/</loc>
    <lastmod>${today}</lastmod>
  </url>
${allPages
  .map((p) => `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join("\n")}
</urlset>
`
}

export default function seo() {
  return {
    name: "seo",
    transformIndexHtml(html) {
      return html.replace("<!--JSONLD-->", jsonLdTag()).replace("<!--STATIC-->", staticHtml())
    },
    generateBundle(_, bundle) {
      this.emitFile({ type: "asset", fileName: "llms-full.txt", source: llmsFull() })
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap() })

      // Static pages share the home page's stylesheet, so they need its hashed file name.
      const css = Object.keys(bundle).find((name) => name.endsWith(".css"))
      if (!css) return
      const year = new Date().getFullYear()
      for (const page of allPages) {
        this.emitFile({
          type: "asset",
          fileName: `${page.path.slice(1)}index.html`,
          source: renderPage(page, { cssHref: `/${css}`, year }),
        })
      }
    },
  }
}
