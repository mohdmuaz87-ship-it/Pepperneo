# Pepperneo website

Prepared 17 December 2026. Working brand name: **Pepperneo**.

Next.js (App Router) + TypeScript strict + Tailwind. Read `AGENTS.md` first.

```bash
npm install
npm run typecheck && npm run lint && npm test && npm run build
npm run dev
```

Copy `.env.example` to `.env.local` for local env vars. Keep `SITE_INDEXABLE=false` until launch is approved.

## Start here

1. Open this project in Cursor.
2. Run the prompts below one at a time. Review the result before moving on.
3. When the factory returns the questionnaire, fill in `content/facts.json`. The hidden parts of the site then appear.

You can build the whole site before the factory replies. You cannot launch it before then.

## Prompts for Cursor

**Step 1: foundation**

> Read AGENTS.md and every file in docs/ and content/. Summarise the rules in ten lines and list any conflicts. Then set up the Next.js project described in docs/04-technical-spec.md, with the design tokens from docs/05-design-direction.md. Build typed loaders for pages.json and facts.json, the header, the footer and the fact-gating helper. Write tests for the helper. Do not build pages yet.

**Step 2: launch pages**

> Build every page in content/pages.json with phase 1, using docs/03-page-copy.md. Respect the publish conditions and the [IF] blocks. Add metadata, canonical URLs, breadcrumbs and internal links from docs/02-sitemap.md.

**Step 3: quote form**

> Build the quote form in English and Malay as described in docs/04-technical-spec.md, using supabase/migrations/0001_leads.sql. Test success, validation errors, spam and a webhook failure.

**Step 4: SEO and tracking**

> Add the XML sitemap, robots rules, structured data, redirects and analytics events from docs/04-technical-spec.md. Keep SITE_INDEXABLE false. Show me the rendered HTML head for three pages.

**Step 5: check**

> Run the launch checklist in docs/04-technical-spec.md. Report each item as pass, fail or waiting for the owner, with evidence. Fix the failures.

**Step 6: guides, after launch**

> Write the first two guides from docs/07-guide-briefs.md as drafts. Cite official sources for any legal or regulatory statement. Do not publish them.

## What only you can supply

| Needed | Blocks |
| --- | --- |
| Final brand name, after trademark, SSM and domain checks | Launch |
| Legal company name, registration number and address | Launch |
| Business WhatsApp number and email | Launch |
| Signed agreement with the factory | Launch |
| Factory answers and certificate copies | Quality, export and order details |
| Confirmation that black pepper can be supplied | Black pepper page |
| Malaysian Pepper Board guidance on using the "Sarawak Pepper" name | Both Sarawak pepper pages |
| Your true founder story | Founder section on the About page |
| Review of the Malay copy by a native speaker | Malay pages |

## If the name changes

Change `brand.name` in `content/facts.json`, then search the project for "Pepperneo" and "pepperneo.com".
