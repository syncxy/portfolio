// Turns the page data in pages.js into complete static HTML pages that share the home
// page's stylesheet, header and footer. No JavaScript is needed to read them.
import { site } from "../src/content.js"
import { pages, PUBLISHED } from "./pages.js"

const esc = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

// [text](/path/) becomes a link. Everything else stays plain text.
const inline = (text) => esc(text).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>')
const plain = (text) => String(text).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1")
const abs = (path) => `${site.url}${path}`
const byPath = new Map(pages.map((p) => [p.path, p]))

const arrowRight = `<svg class="icon icon-r" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9 3.5L13.5 8 9 12.5"/></svg>`
const arrowUpRight = `<svg class="icon icon-ur" viewBox="0 0 16 16" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6"/></svg>`
const brandMark = `<svg viewBox="0 0 44 44" width="44" height="44" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 36V9.5l14 17 14-17V36"/></svg>`
const linkedIn = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`
const gitHub = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.921.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`
const mail = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5l8.5 6 8.5-6"/></svg>`

const GA = `<script async src="https://www.googletagmanager.com/gtag/js?id=G-L5SW3SJMVF"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag() { dataLayer.push(arguments); }
      gtag("js", new Date());
      gtag("config", "G-L5SW3SJMVF");
      document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("[data-cta]");
        if (a) gtag("event", "cta_click", { location: a.getAttribute("data-cta") });
      });
    </script>`

function personRef() {
  return { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: `${site.url}/` }
}

function crumbs(page) {
  const trail = [{ name: "Home", path: "/" }]
  if (page.kind === "service") trail.push({ name: "Hire", path: "/hire/" })
  if (page.kind === "guide") trail.push({ name: "Guides", path: "/guides/" })
  if (page.kind === "hub") trail.push({ name: page.crumb, path: null })
  if (page.kind !== "hub") trail.push({ name: page.short, path: null })
  return trail
}

function jsonLd(page) {
  const trail = crumbs(page)
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: trail.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        item: abs(t.path ?? page.path),
      })),
    },
  ]
  if (page.kind === "service") {
    graph.push({
      "@type": "Service",
      name: page.h1,
      description: page.description,
      serviceType: page.short,
      url: abs(page.path),
      provider: { ...personRef(), jobTitle: site.role },
      areaServed: [...site.clients, "India"].map((name) => ({ "@type": "Country", name })),
    })
  }
  if (page.kind === "guide") {
    graph.push({
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      mainEntityOfPage: abs(page.path),
      image: abs("/og.png"),
      datePublished: PUBLISHED,
      dateModified: new Date().toISOString().slice(0, 10),
      author: personRef(),
      publisher: personRef(),
      inLanguage: "en",
    })
  }
  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
      })),
    })
  }
  return `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c")}\n</script>`
}

function head(page, cssHref) {
  const url = abs(page.path)
  return `<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <link rel="canonical" href="${url}" />
    <meta name="author" content="${esc(site.name)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="color-scheme" content="light dark" />
    <meta name="theme-color" content="#f6f6f3" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#151413" media="(prefers-color-scheme: dark)" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="me" href="${site.github}" />
    <link rel="me" href="${site.linkedin}" />
    <meta property="og:type" content="${page.kind === "guide" ? "article" : "website"}" />
    <meta property="og:site_name" content="${esc(site.name)}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${abs("/og.png")}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preload" href="/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="${cssHref}" />
    ${jsonLd(page)}
    ${GA}
  </head>`
}

const header = `<header class="bar">
      <div class="wrap bar-inner">
        <a href="/" class="brand" aria-label="${esc(site.name)}, home">${esc(site.name)}</a>
        <nav class="nav-desktop" aria-label="Primary">
          <ul>
            <li><a class="nav-link" href="/#work">Work</a></li>
            <li><a class="nav-link" href="/#services">Services</a></li>
            <li><a class="nav-link" href="/hire/">Hire</a></li>
            <li><a class="nav-link" href="/#faq">FAQ</a></li>
          </ul>
        </nav>
        <div class="bar-end">
          <a class="btn btn-primary btn-sm" href="/#contact" data-cta="nav">Start a project</a>
        </div>
      </div>
    </header>`

function footer(year) {
  return `<footer class="foot">
      <div class="foot-top">
        <nav class="foot-nav" aria-label="Footer">
          <ul>
            <li><a href="/#work">Work</a></li>
            <li><a href="/#services">Services</a></li>
            <li><a href="/hire/">Hire</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </nav>
        <a class="foot-mark" href="/" aria-label="${esc(site.name)}, home">${brandMark}</a>
        <div class="foot-contact">
          <p>&copy; ${year} ${esc(site.name)}</p>
          <a class="foot-cta" href="/#contact" data-cta="footer">Start a project<span class="foot-cta-icon" aria-hidden="true">${arrowUpRight}</span></a>
          <a class="foot-email" href="mailto:${esc(site.email)}">${esc(site.email)}</a>
        </div>
        <div class="foot-word" aria-hidden="true" data-word="manav"><span class="foot-reg" data-letter="R"></span></div>
      </div>
      <div class="foot-bottom">
        <ul class="foot-social">
          <li><a href="${site.linkedin}" rel="noopener noreferrer" aria-label="LinkedIn">${linkedIn}</a></li>
          <li><a href="${site.github}" rel="noopener noreferrer" aria-label="GitHub">${gitHub}</a></li>
          <li><a href="mailto:${esc(site.email)}" aria-label="Email">${mail}</a></li>
        </ul>
        <p class="foot-tagline">Full-stack and AI integration for web apps, dashboards &amp; APIs.</p>
      </div>
    </footer>`
}

const list = (items, tag = "ul") => `<${tag}>${items.map((i) => `<li>${inline(i)}</li>`).join("")}</${tag}>`

function breadcrumb(page) {
  const trail = crumbs(page)
  const parts = trail.map((t, i) =>
    t.path && i < trail.length - 1 ? `<a href="${t.path}">${esc(t.name)}</a>` : `<span aria-current="page">${esc(t.name)}</span>`,
  )
  return `<nav class="crumbs" aria-label="Breadcrumb">${parts.join(" / ")}</nav>`
}

function relatedList(items) {
  return `<ul class="related-list">${items
    .map((p) => `<li><a href="${p.path}">${esc(p.short)}<span>${esc(p.blurb)}</span></a></li>`)
    .join("")}</ul>`
}

function faqBlock(faq) {
  if (!faq?.length) return ""
  return `<h2>Questions</h2>
        <ul class="ledger">${faq
          .map((f) => `<li class="faq-row"><details><summary>${esc(f.q)}</summary><p>${inline(f.a)}</p></details></li>`)
          .join("")}</ul>`
}

function ctaBlock(text) {
  return `<div class="work-cta">
          <p>${esc(text)}</p>
          <a class="btn btn-primary" href="/#contact" data-cta="page-end">Start a project${arrowRight}</a>
        </div>`
}

export function renderPage(page, { cssHref, year }) {
  let body = ""

  if (page.kind === "hub") {
    const main = pages.filter((p) => p.kind === page.group)
    body += `<h2>${esc(page.listHeading)}</h2>${relatedList(main)}`
    if (page.extra) {
      const extra = pages.filter((p) => p.kind === page.extra.group)
      body += `<h2>${esc(page.extra.heading)}</h2>${relatedList(extra)}`
    }
  } else {
    for (const s of page.sections) {
      body += `<h2>${esc(s.h2)}</h2>`
      for (const para of s.p ?? []) body += `<p>${inline(para)}</p>`
      if (s.ul) body += list(s.ul, "ul")
      if (s.ol) body += list(s.ol, "ol")
    }
    body += faqBlock(page.faq)
    const related = (page.related ?? []).map((path) => byPath.get(path)).filter(Boolean)
    if (related.length) body += `<h2>Related</h2>${relatedList(related)}`
  }

  const author =
    page.kind === "guide"
      ? `<p class="byline">By ${esc(site.name)}, ${esc(site.role.toLowerCase())}. <a href="/">About me</a></p>`
      : ""

  return `<!doctype html>
<html lang="en">
  ${head(page, cssHref)}
  <body>
    <a class="skip" href="#main">Skip to content</a>
    ${header}
    <main id="main" class="page">
      <div class="wrap">
        ${breadcrumb(page)}
        <article class="prose">
          <h1>${esc(page.h1)}</h1>
          <p class="intro">${inline(page.intro)}</p>
          ${author}
          <div class="actions">
            <a class="btn btn-primary" href="/#contact" data-cta="page-top">Start a project${arrowRight}</a>
            <a class="btn btn-outline" href="/#work">See what I've built</a>
          </div>
          ${body}
          ${ctaBlock(page.kind === "guide" ? "Planning a project?" : "Ready to talk about your project?")}
        </article>
      </div>
    </main>
    ${footer(year)}
  </body>
</html>
`
}
