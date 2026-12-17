# Manav Kumar, portfolio

One-page freelance portfolio built to turn visitors into project inquiries.
React + Vite + Motion, plain CSS, no photos.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/ (warns about placeholders)
npm run lint
```

## Set up once

`npm run build` lists every placeholder that is left.

| Placeholder | Where | What to put |
| --- | --- | --- |
| `YOUR_SDE_RESUME_FILE_ID`, `YOUR_QA_RESUME_FILE_ID` | `public/_redirects` | Your Google Drive share links ("Anyone with the link: Viewer") |
| `YOUR-DOMAIN.com` | `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt` | Your live domain. A project-wide find and replace does it |
| `YOUR_CASCADE_REPO` | `src/content.js` | The Cascade GitHub repo name. The link stays hidden until this is set |

## Updating your resume (no code, no redeploy)

The site links to `/resume` and `/resume/qa`. Those redirect to your Drive files (see `public/_redirects`).

When your resume changes: in Google Drive, right-click the PDF, choose **Manage versions**, then
**Upload new version**. The file keeps the same link, so the site, your LinkedIn and `llms.txt`
all serve the new resume immediately. Do not delete the file and upload a new one, because that
creates a new link.

## Adding a project, a job or a skill

Everything visitors read is in `src/content.js`.

Work, experience, education and skills all render through one component, `Ledger`
(`src/components/Ledger.jsx`). Each dataset only supplies a small row component, so adding an
entry means adding one block of data, never new markup.

- **Work:** add an object to `work.items`. Order is priority. The first `work.initial` projects
  are always visible and the rest sit behind a "Show N more builds" control, so the list can grow
  to dozens of projects without making the page long. Add `href` (live site) or `repo` (code) and
  the link appears.
- **Experience, education, skills:** add an object to the matching array.

## Look and feel

- The hero headline is sized by script to run edge to edge. Edit `hero.lines` in `src/content.js`
  and it refits itself. Each line is split into parts; on phones every part becomes its own
  edge-to-edge row.
- Colours are tokens at the top of `src/styles.css`. `--accent` is the vermilion used for buttons
  and the footer. It is `#e5250f` so that white text on it passes WCAG AA. The exact `#ff250f` from
  the reference gives white text only 3.8:1; change `--accent` if you prefer that trade-off.
- The footer is `src/components/Footer.jsx`. Its copy (nav, wordmark, tagline) is `footer` in
  `src/content.js`.

## Measuring conversion

Every "Start a project" button reports a `cta_click` event to Google Analytics, with its location
(nav, hero, work, services). The form reports `form_start` when someone begins it and
`generate_lead` when a message is sent. In GA4, mark `generate_lead` as a key event. Your
conversion rate is then leads divided by visitors, and the three events show where people drop off.

## Contact form

The form posts to EmailJS over plain `fetch`. Service ID, template ID and public key are in
`src/content.js`. The EmailJS template uses `{{name}}`, `{{email}}`, `{{subject}}` and `{{message}}`.
Subjects read "Project inquiry from <name>".

## For AI assistants and search

- `public/llms.txt` is a plain-text summary written for LLMs. Update it when your work changes.
- `index.html` carries JSON-LD (`Person`, `ProfilePage`, offered services).
- `public/robots.txt` allows search and AI crawlers. `public/sitemap.xml` lists the page.

## Hosting

`public/_redirects` and `public/404.html` follow Netlify and Cloudflare Pages conventions. On other
hosts, `/resume` needs an equivalent redirect rule.
