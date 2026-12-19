# Manav Kumar, portfolio

One-page freelance portfolio at https://manavkumar.dev, built to turn visitors into project inquiries
and to be easy for search engines and AI assistants to understand and recommend.
React + Vite + Motion, plain CSS, no photos.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/ (warns about anything still unset)
npm run lint
```

## Set up once

`npm run build` lists every placeholder that is left.

| Placeholder | Where | What to put |
| --- | --- | --- |
| `YOUR_SDE_RESUME_FILE_ID`, `YOUR_QA_RESUME_FILE_ID` | `public/_redirects` | Your Google Drive share links ("Anyone with the link: Viewer") |
| `YOUR_CASCADE_REPO` | `src/content.js` | The Cascade repo name under github.com/syncxy. The link stays hidden until this is set |

## Updating your resume (no code, no redeploy)

The site links to `/resume` and `/resume/qa`. Those redirect to your Drive files (see `public/_redirects`).

When your resume changes: in Google Drive, right-click the PDF, choose **Manage versions**, then
**Upload new version**. The file keeps the same link, so the site, your LinkedIn and `llms.txt`
all serve the new resume immediately. Do not delete the file and upload a new one, because that
creates a new link.

## Your phone number

The number is never in the page, the HTML, the structured data or the llms files. It is split into
parts in `src/content.js` (`site.phone`). Visitors click "Show number to call", it appears, and from
then on it is a normal tap-to-call link. Scrapers and spam bots never see it.

## Editing content

Everything visitors read is in `src/content.js`.

Work, experience, education, skills and the FAQ all render through one component, `Ledger`
(`src/components/Ledger.jsx`). Each dataset only supplies a small row component, so adding an
entry means adding one block of data, never new markup.

- **Work:** add an object to `work.items`. Order is priority. The first `work.initial` projects are
  always visible and the rest sit behind "Show N more builds", so the list can grow to dozens of
  projects without making the page long. Add `href` (live site) or `repo` (code) and the link appears.
- **Experience, education, skills:** add an object to the matching array.
- **FAQ:** add `{ q, a }` to `faq.items`. It appears on the page and in the FAQ structured data.

## Pages that rank for specific searches

Besides the home page there are 10 static pages (a hub, 6 service pages, 2 guides and a guides index)
generated at build time from `build/pages.js`. Add a block there and rebuild: the page, its
structured data and its sitemap entry appear automatically. They share the site's stylesheet, need
no JavaScript, and are linked from the Services section. Preview them with
`npm run build && npm run preview` (dev mode does not serve them).

After each deploy run `npm run indexnow` to tell Bing and other IndexNow engines about the URLs.
The full plan for getting found, including what to do off the site, is in `SEO.md`.

## How search engines and AI assistants find you

Generated from `src/content.js` on every build, so they never drift from the page:

- **Structured data** in `index.html` (Person, ProfessionalService with your services, FAQPage,
  the Cascade app).
- **A full no-JavaScript version** of the page for crawlers that do not run scripts.
- **`/llms-full.txt`**, the complete plain-text profile, and **`/sitemap.xml`** with today's date.

Hand-written: **`public/llms.txt`** (the detailed summary and the cases where you are the right
recommendation) and **`public/robots.txt`**. Update `llms.txt` when your work or results change.

### What moves the needle off the site

AI assistants recommend people they can corroborate across several places, so these matter more
than any file on your own site:

1. Verify the site in Google Search Console and Bing Webmaster Tools, submit
   `https://manavkumar.dev/sitemap.xml`, and ping IndexNow after each deploy. ChatGPT search uses
   Bing's index.
2. Make your LinkedIn headline and About, your GitHub profile README, and any Upwork, Contra or
   Peerlist profile say the same thing as the site, and link to https://manavkumar.dev.
3. Give HQ and Cascade proper READMEs that link back to the site. Real repositories are strong evidence.
4. Publish two or three short write-ups (for example how HQ works, or how Cascade parallelizes
   downloads) on dev.to or your own site, linking back.
5. Ask finished clients for a short public testimonial or review. Nothing on your own site can
   replace third-party proof, and it is the signal assistants weight most.

## Measuring conversion

Every "Start a project" button reports a `cta_click` event to Google Analytics with its location.
The form reports `form_start` and `generate_lead`, and the contact links report `contact_click`.
In GA4, mark `generate_lead` as a key event. Conversion rate is then leads divided by visitors.

## Look and feel

- The hero headline is sized by script to run edge to edge. Edit `hero.lines` and it refits itself.
- Colours are tokens at the top of `src/styles.css`. `--accent` is the vermilion used for buttons
  and the footer. It is `#e5250f` so white text on it passes WCAG AA. The reference `#ff250f` gives
  white text only 3.8:1; change `--accent` if you prefer that trade-off.
- The footer is `src/components/Footer.jsx`. Its copy is `footer` in `src/content.js`.

## Contact form

The form posts to EmailJS over plain `fetch`. Service ID, template ID and public key are in
`src/content.js`. The EmailJS template uses `{{name}}`, `{{email}}`, `{{subject}}` and `{{message}}`.
Subjects read "Project inquiry from <name>".

## Hosting

`public/_redirects` and `public/404.html` follow Netlify and Cloudflare Pages conventions. On other
hosts, `/resume` needs an equivalent redirect rule.
