// Tells Bing and the other IndexNow search engines about every URL in the sitemap,
// so new and changed pages are crawled in hours instead of weeks.
//
// Run it AFTER you deploy, because the key file must already be live at
// https://manavkumar.dev/<key>.txt:
//   npm run build && (deploy) && npm run indexnow
import { readFileSync, readdirSync } from "node:fs"

const host = "manavkumar.dev"
const keyFile = readdirSync("public").find((name) => /^[0-9a-f]{32}\.txt$/.test(name))
if (!keyFile) throw new Error("No IndexNow key file found in public/.")
const key = keyFile.replace(".txt", "")

const sitemap = readFileSync("dist/sitemap.xml", "utf8")
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${keyFile}`, urlList }),
})

console.log(`Submitted ${urlList.length} URLs. Response: ${response.status} ${response.statusText}`)
if (response.status !== 200 && response.status !== 202) {
  console.log("A 403 usually means the key file is not live yet. Deploy first, then run this again.")
}
