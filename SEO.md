# SEO playbook for manavkumar.dev

The site now has 11 indexable pages and the technical basics done. This file is the part only you
can do, in the order that matters most. Rankings come from authority and trust, which are built
off the site.

## Expectations, honestly

- Broad searches like "freelancer hire" or "hire developer" are held by Upwork, Fiverr and Toptal.
  Do not plan around them.
- Specific searches are winnable, because those marketplaces serve them poorly. Each page below
  targets one. With the steps in this file, expect your own name and brand to rank within weeks,
  and specific searches like "RAG chatbot developer" or "OpenAI integration freelancer" to move up
  over roughly 2 to 6 months. Nobody can promise exact positions or dates.
- The one thing that cannot be faked, and that assistants and Google both weight most, is proof
  from other people: links, reviews, recommendations.

## What each page targets

| Page | Searches it is built to win |
| --- | --- |
| `/hire/ai-integration-developer/` | hire AI integration developer, OpenAI integration freelancer, add AI to my app |
| `/hire/rag-chatbot-developer/` | RAG chatbot developer, build a RAG chatbot, chatbot from my documents |
| `/hire/react-nextjs-developer/` | hire React developer, freelance Next.js developer |
| `/hire/nodejs-mern-developer/` | hire Node.js developer, MERN stack freelancer |
| `/hire/aws-serverless-developer/` | AWS Lambda developer, freelance AWS serverless developer |
| `/hire/freelance-developer-bangalore/` | freelance developer Bangalore, hire full-stack developer Bangalore |
| `/guides/how-to-hire-a-freelance-developer/` | how to hire a freelance developer, freelancer hiring checklist |
| `/guides/what-is-a-rag-chatbot/` | what is a RAG chatbot, RAG vs fine-tuning |
| `/` | Manav Kumar, Manav Kumar developer, syncxy |

## Do this week, in this order

1. **Deploy, then check every page loads** (the home page, `/hire/`, `/guides/` and the 8 pages
   under them). Fill in the two Drive links in `public/_redirects` first.
2. **Google Search Console.** Add `manavkumar.dev` as a Domain property (verify with a DNS record),
   submit `https://manavkumar.dev/sitemap.xml`, then use "Request indexing" on each of the 11 URLs.
3. **Bing Webmaster Tools.** Import the site from Search Console and submit the sitemap. ChatGPT
   search and several answer engines lean on Bing's index. Then run `npm run indexnow` after a deploy
   (the key file is already in `public/`).
4. **Google Business Profile.** Create a service-area business for Bangalore under your real name,
   pick the closest web or software development category, and verify it. This is what can put you in
   the local results for "freelance developer Bangalore". Do not put keywords in the business name:
   that breaks Google's rules and gets the profile suspended.
5. **LinkedIn.** Make the headline say what the site says ("Freelance full-stack and AI integration
   developer | React, Node.js, OpenAI, Claude, Gemini"), paste the About from `site.summary`, put
   `https://manavkumar.dev/hire/` in Featured, add a Services entry for AI integration, and ask three
   people you have worked with for recommendations.
6. **GitHub.** Fill in the website field, add a profile README that links to the site, and give
   Cascade a proper README with a link back to the site.

## Next 30 days

- **Publish the guides elsewhere.** Post each guide on dev.to or Hashnode as a shorter version and
  set the canonical URL to your own page, so the credit comes back to your site.
- **Launch Cascade.** Share it on Show HN, Product Hunt and the macOS app communities, and ask for
  inclusion in relevant awesome-lists. A genuine open-source project is the best natural link source you have.
- **Create profiles** on Upwork, Contra, Peerlist and Wellfound, with the same description and a
  link to your site. They send traffic and are corroborating evidence.
- **Answer real questions** on Stack Overflow, Reddit and Quora where you genuinely know the
  answer, and link to a guide only when it helps.

## Reviews are the multiplier

Ask every finished client for a short public recommendation on LinkedIn or a Google review.
Only add review markup to the site once real reviews exist. Fake or invented reviews can get a
site penalized and would damage the trust the whole site is built on.

## Next 90 days

- Write one case study a month about real work: the problem, the constraints, the decisions and
  the measured result. Use only facts you can stand behind.
- Open Search Console, look at the queries you appear for on page 2 or 3, and write or improve the
  page that matches each one.
- Keep each page honest and specific. Thin or copied pages lose rankings.

## Adding or editing pages

Pages live in `build/pages.js`. Add a block, run `npm run build`, and the page, its structured
data and its sitemap entry are generated automatically. Dev mode (`npm run dev`) does not serve
these pages; use `npm run build && npm run preview` to see them.

## What not to do

- Do not buy links, join link networks, or mass-produce pages for every city and technology.
- Do not invent reviews, clients or results.
- Do not stuff keywords into titles, profile names or hidden text.
- Do not promise rankings to anyone, including yourself.

## Measuring

- **Search Console:** impressions, clicks and average position per page and per query.
- **Google Analytics:** `cta_click` shows which page and button drive interest, `form_start` and
  `generate_lead` show conversion. Mark `generate_lead` as a key event.
- Check once a month. SEO moves slowly, and changing things weekly hides what works.
