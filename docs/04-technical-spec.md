# Technical specification

## Stack

- Next.js (current stable, App Router), TypeScript in strict mode, Tailwind CSS
- Static rendering for all content pages. Core content must be in the HTML without JavaScript.
- MDX for guides
- Supabase for leads only
- Make.com webhook to send each lead to the CRM and alert the team

## Environment variables

| Name | Public? | Use |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical domain, for example `https://pepperneo.com` |
| `SITE_INDEXABLE` | No | `false` until launch is approved |
| `SUPABASE_URL` | No | Server only |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Server only. Never expose it |
| `MAKE_LEAD_WEBHOOK_URL` | No | Server only |
| `NEXT_PUBLIC_GA_ID` | Yes | Analytics, loaded only after consent |

## Fact gating

Build one helper, `getFact(key)`. It returns the value only when `verified === true` and the value is not empty. Every `[IF]` block and publish condition uses it. A page whose publish condition fails returns 404 and is left out of menus, internal links and the XML sitemap.

Add a build check that fails if rendered HTML contains `{{`, `[IF`, `TBC` or a term from `BLOCKED_TERMS`. Keep `BLOCKED_TERMS` as a private environment variable holding the factory's name, so the name is never in the repo. The check reports only that a blocked term was found, never the term itself.

## Quote form

| Field | Type | Required |
| --- | --- | --- |
| Name | Text | Yes |
| Company or brand | Text | No |
| Email | Email | Yes |
| WhatsApp, with country code | Tel | No |
| Country where you will sell | Select + other | Yes |
| Product | Balm, lip balm, skincare, white pepper, black pepper, private label spices, other | Yes |
| Estimated first order | Not sure, under 500, 500–999, 1,000–4,999, 5,000+ units, or quantity in kg | Yes |
| Stage | Idea, existing brand, importer or distributor, retailer | Yes |
| Message | Long text, 2,000 characters | No |

Remove black pepper from the list while `black_pepper_supplied` is unverified.

**Handling**

1. Validate in the browser and again on the server with the same schema.
2. Block spam with a hidden honeypot field, a minimum completion time and a rate limit per IP address. Do not store raw IP addresses.
3. Save to Supabase first, through a server action using the service role key.
4. Then send the webhook with a 5-second timeout. If it fails, keep the lead, set `webhook_status` to `failed` and still show success.
5. Record source page, landing page, referrer and UTM values. Never put personal details in a URL or an analytics event.

The English form goes to `/thank-you`. The Malay form shows its success message in place.

## SEO

- One H1 per page. Title and description from `pages.json`.
- Self-referencing canonical on every page. Lowercase URLs with no trailing slash.
- `lang="en"` for English pages and `lang="ms"` for Malay pages.
- `hreflang` only for true translations. At launch that is `/request-a-quote` and `/ms/minta-sebut-harga`. `/ms/kilang-oem` has no English equivalent, so it gets none.
- XML sitemap lists only published, indexable pages, with real modified dates.
- `robots.txt` allows crawling, including AI crawlers. While `SITE_INDEXABLE` is `false`, send `X-Robots-Tag: noindex` on every response and put staging behind a password. Do not rely on `Disallow`, because it stops Google seeing the noindex.
- `/thank-you` is always noindex.
- Breadcrumbs on every page except Home.

**Structured data (JSON-LD)**

| Page | Type |
| --- | --- |
| Home, About | `Organization`, using verified facts only |
| Service pages | `Service` with `provider` set to Pepperneo |
| Guides | `Article` with real author and dates |
| All except Home | `BreadcrumbList` |

Do not use `LocalBusiness`, `Product`, `AggregateRating` or `Review` at launch. Do not describe Pepperneo as a manufacturer.

## Performance and accessibility

- Mobile targets: LCP under 2.5 s, INP under 200 ms, CLS under 0.1
- Images in AVIF or WebP with fixed dimensions. Strip metadata at build time.
- Self-hosted fonts, two families at most
- WCAG 2.2 AA: visible focus, labels on every field, errors linked to fields, full keyboard use
- Respect reduced-motion settings

## Tracking

| Event | When |
| --- | --- |
| `quote_start` | First field changed |
| `quote_submit` | Server confirms the lead is saved |
| `whatsapp_click` | WhatsApp link clicked |
| `sample_cta_click` | "Ask for a sample" clicked |

Send `page_path`, `product` and `language` only. Mark `quote_submit` as the key event. The main measure is **qualified enquiries**, marked by a person in the CRM.

## Privacy

Write the privacy notice for Malaysia's Personal Data Protection Act, in English and Malay. State what is collected, why, who receives it (Supabase, Make.com, the CRM, the manufacturing partner when needed), how long it is kept and how to ask for access or deletion. Have it reviewed before launch.

## Launch checklist

- [ ] Brand name cleared: trademark, SSM and domain
- [ ] Factory agreement signed
- [ ] Company details, WhatsApp and email verified in `facts.json`
- [ ] Each certificate seen, in date, and its scope matches the wording
- [ ] Wording for "Sarawak Pepper" confirmed with the Malaysian Pepper Board
- [ ] Claims reviewed by a regulatory person
- [ ] Malay copy reviewed by a native speaker
- [ ] No factory name, customer name, token or placeholder in the rendered site
- [ ] Form tested in both languages, and the lead reaches the CRM
- [ ] Privacy notice and terms published
- [ ] Core Web Vitals targets met on a mid-range phone
- [ ] No broken links, and unpublished pages return 404
- [ ] `SITE_INDEXABLE` set to `true`, then Search Console verified and sitemap submitted
