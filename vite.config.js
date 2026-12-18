import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react-swc"
import seo from "./build/seo.js"

// Placeholders that must be replaced before going live.
const PLACEHOLDERS = [/YOUR_[A-Z_]+/g]
const SCAN = ["index.html", "src", "public", "build"]
const TEXT = /(\.(html|js|jsx|css|txt|xml|svg|md)|_redirects)$/

function walk(path, out = []) {
  if (statSync(path).isDirectory()) {
    for (const name of readdirSync(path)) walk(join(path, name), out)
  } else if (TEXT.test(path)) {
    out.push(path)
  }
  return out
}

// Warns (never fails) when a placeholder is still in the project.
function placeholderGuard() {
  return {
    name: "placeholder-guard",
    buildStart() {
      const found = new Map()
      for (const root of SCAN) {
        for (const file of walk(root)) {
          const text = readFileSync(file, "utf8")
          for (const re of PLACEHOLDERS) {
            for (const hit of text.match(re) ?? []) {
              found.set(`${file}: ${hit}`, true)
            }
          }
        }
      }
      if (found.size) {
        const lines = [...found.keys()].sort().map((l) => `  - ${l}`).join("\n")
        this.warn(`\nReplace these placeholders before deploying:\n${lines}\n`)
      }
    },
  }
}

// Applies public/_redirects while developing and previewing, so /resume and the
// old page URLs behave locally the way they do on Netlify or Cloudflare Pages.
function localRedirects() {
  const read = () =>
    readFileSync("public/_redirects", "utf8")
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => line.split(/\s+/))
      .filter(([from, to]) => from && to && !from.includes("*"))
      .map(([from, to, status]) => ({ from, to, status: Number(status) || 302 }))

  const handler = (req, res, next) => {
    const path = (req.url ?? "").split("?")[0].replace(/(.)\/$/, "$1")
    const hit = read().find((rule) => rule.from === path)
    if (!hit) return next()
    res.statusCode = hit.status
    res.setHeader("Location", hit.to)
    res.end()
  }

  return {
    name: "local-redirects",
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

export default defineConfig({
  plugins: [react(), seo(), placeholderGuard(), localRedirects()],
  build: { target: "es2020" },
})
