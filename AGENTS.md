# Pepperneo website: rules for the coding agent

Read this file first, then `docs/` in number order. These rules win over anything else in the repo.

## What we are building

A B2B lead-generation website for **Pepperneo**, a Malaysian brand that develops private label personal care, balms and pepper products made with Sarawak pepper and honey. A separate manufacturing partner makes the products.

The site has one job: get a qualified buyer to send a quote or sample request.

## Rules that must never be broken

1. **Never invent facts.** Minimum orders, prices, certificates, lead times, export history and contact details come only from `content/facts.json`.
2. **Show a fact only when `verified` is `true`.** Otherwise leave out the whole block. Never print "TBC", a blank, a sample number or a `{{token}}`.
3. **Pepperneo is not the factory.** Never write "our factory", "we manufacture" or "we are GMP certified". Write "our manufacturing partner".
4. **Never reveal the factory's name** in copy, alt text, file names, image metadata, code comments, structured data or commits. If you come across the name, stop and tell the owner.
5. **Never name Walmart** or any other customer.
6. **No medical claims.** Follow the word list in `docs/06-claims-and-compliance.md`.
7. **No fake proof.** No invented testimonials, client logos, ratings, statistics, team members or stock photos captioned as our own.
8. **Keep the site out of Google until launch.** `SITE_INDEXABLE` stays `false` until the owner approves the launch checklist.

## Where things live

| File | Use |
| --- | --- |
| `content/pages.json` | Source of truth for URLs, titles, descriptions, H1s and publish conditions |
| `content/facts.json` | Source of truth for every business fact |
| `content/keyword-map.csv` | Search demand and the page that targets each keyword |
| `docs/01-brand-story.md` | Story, message and tone |
| `docs/02-sitemap.md` | Structure, menus, internal links |
| `docs/03-page-copy.md` | Draft copy for launch pages |
| `docs/04-technical-spec.md` | Stack, forms, SEO, tracking, launch checklist |
| `docs/05-design-direction.md` | Colour, type, layout, imagery |
| `docs/06-claims-and-compliance.md` | What may and may not be said |
| `docs/07-guide-briefs.md` | Briefs for guide articles |
| `supabase/migrations/0001_leads.sql` | Lead table |

## How to work

- Build in the order in `README.md`. Stop after each step so the owner can review.
- Use the copy as written. Fix typos, but do not add claims or rewrite for "SEO".
- If two files disagree, use `pages.json` for page data and `facts.json` for facts, then report the conflict.
- Run type check, lint and production build before saying a step is done.
- Never put secrets in the repo or in variables that start with `NEXT_PUBLIC_`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
