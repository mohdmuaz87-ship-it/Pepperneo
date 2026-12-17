# Sitemap and internal links

Page data comes from `content/pages.json`. Full demand data is in `content/keyword-map.csv`.

## Phase 1: launch

| URL | Page | Main keyword (searches/month) | Publish only when verified |
| --- | --- | --- | --- |
| `/` | Private label products made with Sarawak pepper and honey | – | – |
| `/oem-skincare-malaysia` | OEM skincare and cosmetic manufacturing in Malaysia | cosmetic manufacturer malaysia (140 Malaysia) | – |
| `/private-label-balm` | Private label balm and lip balm | private label lip balm (140 Worldwide) | – |
| `/private-label-pepper-and-spices` | Private label pepper and spices | private label spices (170 Worldwide) | – |
| `/sarawak-white-pepper` | Sarawak white pepper in bulk | sarawak white pepper (1,600 Worldwide) | `gi_name_use` |
| `/sarawak-black-pepper` | Sarawak black pepper from Borneo | sarawak pepper (3,600 Worldwide) | `gi_name_use` and `black_pepper_supplied` |
| `/how-it-works` | How it works | – | – |
| `/quality-and-certificates` | Quality and certificates | – | any of `gmp_cosmetic`, `gmp_food`, `halal`, `haccp` |
| `/export` | Private label products for export | – | – |
| `/about` | About Pepperneo | – | – |
| `/request-a-quote` | Request a quote | – | – |
| `/ms/kilang-oem` | Kilang OEM untuk produk jenama anda | kilang oem (480 Malaysia) | – |
| `/ms/minta-sebut-harga` | Minta sebut harga | – | – |
| `/thank-you` | Thank you | – | – |
| `/privacy` | Privacy notice | – | `legal_entity` |
| `/ms/privasi` | Notis privasi | – | `legal_entity` |
| `/terms` | Website terms | – | `legal_entity` |

`/thank-you` is never indexed.

## Phase 2: guides, two a month

| URL | Page | Main keyword (searches/month) | Publish only when verified |
| --- | --- | --- | --- |
| `/guides` | Guides | – | – |
| `/guides/oem-vs-odm` | OEM vs ODM: what is the difference? | oem vs odm (8,100 Worldwide) | – |
| `/guides/private-label-vs-white-label` | Private label vs white label | private label vs white label (1,300 Worldwide) | – |
| `/guides/how-to-start-a-skincare-line` | How to start a skincare line | how to start a skincare line (210 Worldwide) | – |
| `/guides/npra-cosmetic-notification` | NPRA cosmetic notification explained | npra cosmetic (50 Malaysia) | – |
| `/guides/black-pepper-vs-white-pepper` | Black pepper vs white pepper | black pepper vs white pepper (14,800 Worldwide) | – |
| `/guides/sarawak-vs-muntok-pepper` | Sarawak vs Muntok white pepper | muntok pepper (70 Worldwide) | `gi_name_use` |
| `/guides/types-of-peppercorns` | Types of peppercorns | types of peppercorns (590 Worldwide) | – |
| `/ms/panduan/cara-buat-produk-sendiri` | Cara buat produk sendiri | cara buat produk sendiri (40 Malaysia) | – |

Two averages are inflated by short spikes. "Sarawak white pepper" is usually 600–900 a month, not 1,600. See the notes in the CSV.

## Why it is built this way

- **One page per buying need.** The cosmetics OEM terms mean the same thing, so one page targets them all.
- **Malay has its own page.** "Kilang oem" has more searches than any English OEM term we checked for Malaysia. It is not a translation of the English page.
- **Pepper and personal care are separate.** They have different buyers, questions and documents.
- **No country pages yet.** Separate US, UK and Japan pages would repeat each other until there is real detail for each.

## Header menu

1. Private label: OEM skincare, Balm and lip balm, Pepper and spices
2. Sarawak pepper: White pepper, Black pepper
3. How it works
4. Quality
5. About
6. Bahasa Melayu → `/ms/kilang-oem`
7. Button: Request a quote

Add Guides after the first two are published. Hide any page whose condition is not met. If neither Sarawak pepper page is published, hide that menu.

On Malay pages, show a short header: Kilang OEM, English, and the button Minta sebut harga.

## Footer

Service pages · How it works · Export · About · Guides · Privacy (Privasi on Malay pages) · Terms · company name, registration number, address, email and WhatsApp, each only when verified in `facts.json`

## Internal links

| From | To | Link text |
| --- | --- | --- |
| `/` | Four service pages | Product names |
| `/oem-skincare-malaysia` | `/private-label-balm` | private label balm |
| `/oem-skincare-malaysia` | `/how-it-works` | see the five steps |
| `/private-label-balm` | `/export` | selling in the US or UK |
| `/private-label-balm` | `/oem-skincare-malaysia` | other skincare products |
| `/sarawak-white-pepper` | `/private-label-pepper-and-spices` | pepper under your own brand |
| `/sarawak-white-pepper` | `/sarawak-black-pepper` | Sarawak black pepper |
| `/sarawak-black-pepper` | `/sarawak-white-pepper` | Sarawak white pepper |
| `/private-label-pepper-and-spices` | `/sarawak-white-pepper` | Sarawak white pepper |
| `/export` | `/quality-and-certificates` | certificates |
| Every guide | Its service page in `07-guide-briefs.md` | Natural description |
| Every page | Its quote page | Request a quote |

If a linked page is not published, show the text without the link.
