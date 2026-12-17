# Page copy: launch pages

Titles, descriptions and H1s are in `content/pages.json`.

**How to read this file**

- `[IF key]` … `[END]`: show the block only when that fact is verified in `facts.json`. Two keys joined by `+` must both be verified.
- `{{key}}`: insert the fact's `value`.
- **CTA** = button. Every "Request a quote" button passes the current page path to the form.

---

## Home `/`

**Intro:** Pepperneo develops balms, personal care and pepper products for brands that want a real ingredient story. You bring the brand. We handle the product with our manufacturing partner.

**CTA:** Request a quote · **Second CTA:** See how it works

### What would you like to make?

- **Balms and lip balms.** Pepper and honey balms under your label. → `/private-label-balm`
- **Skincare and personal care.** Develop a range for the Malaysian market or for export. → `/oem-skincare-malaysia`
- **Sarawak white pepper.** In bulk or packed for your brand. → `/sarawak-white-pepper`
- **Private label pepper.** Your label, your pack size. → `/private-label-pepper-and-spices`

### One vine, two ingredients

Black and white pepper come from the same plant. Berries dried with their skin on become black pepper. Ripe berries with the skin removed become white pepper. That simple story gives your product something a generic formula cannot: a place, a plant and a reason to exist.

### From brief to shipment

1. **Brief.** Tell us the product, market and quantity.
2. **Sample.** Test it before you commit.
3. **Approve.** Agree the formula, label, price and documents.
4. **Produce.** Our manufacturing partner makes your order.
5. **Ship.** We arrange collection or export.

[IF gmp_cosmetic]
### Made under recognised standards
Our manufacturing partner holds {{gmp_cosmetic}}. Ask us for the certificate and what it covers.
[END]

[IF export_history]
### Export experience
{{export_history}}
[END]

### Have a product in mind?

Send us a short brief. If it isn't something we can make well, we'll tell you.

**CTA:** Request a quote

---

## OEM skincare Malaysia `/oem-skincare-malaysia`

**Intro:** Looking for a cosmetic manufacturer in Malaysia? Pepperneo manages your skincare or personal care product from first brief to finished stock, and our manufacturing partner makes it. You deal with one contact throughout.

**CTA:** Request a quote

### What we can develop

[IF personal_care_range]
{{personal_care_range}}
[END]

Balms are our strongest starting point. If you need something else, send the brief and we'll confirm whether we can do it.

### OEM, ODM or private label?

| Option | What it means | Suits you if |
| --- | --- | --- |
| Private label | An existing formula with your brand on it | You want to launch sooner |
| ODM | We adapt or develop a formula for you | You want something different |
| OEM | We have your own formula made | You already have a formula |

Read the full guide: OEM vs ODM → `/guides/oem-vs-odm`

[IF moq_skincare + lead_time_production]
### Minimum order and timing
Orders start from {{moq_skincare}}. Production usually takes {{lead_time_production}} after you approve the sample and label.
[END]

### Selling in Malaysia

Cosmetic products must be notified with the National Pharmaceutical Regulatory Agency (NPRA) before they are sold. The company that places the product on the market, called the notification holder, is responsible for it. We'll agree at the start who that will be.

[IF npra_support]
{{npra_support}}
[END]

### Questions

**Are you the factory?**
No. We develop and manage the product, and a manufacturing partner makes it. You get one contact, one quotation and one person responsible for answers.

**Can I use my own formula?**
Send us the ingredient list and target market. We'll check whether our partner can make it. We can sign a confidentiality agreement first.

**Can I visit the factory?**
Tell us about your project first. Visits and audits are arranged case by case under a confidentiality agreement.

[IF halal]
**Is it halal?**
{{halal}}
[END]

**CTA:** Request a quote

---

## Private label balm `/private-label-balm`

**Intro:** Put your brand on a balm with a story people remember: pepper from Sarawak, blended with honey.

**CTA:** Ask for a sample

### Balms for your range

- **Body balm.** A warming scent and feel, with pepper as the lead ingredient.
- **Lip balm.** A honey-led balm for everyday care.
- **Gift and travel sizes.** For hotels, spas and souvenir shops.

[IF balm_packaging]
### Packaging
{{balm_packaging}}
[END]

[IF moq_balm + sample_time]
### Start small, then scale
Samples take {{sample_time}}. Orders start from {{moq_balm}}.
[END]

### What you can change

Scent, size, container, label and box. Changing the formula itself takes longer, because the product needs to be tested again.

### What we won't print on your label

A balm sold as a cosmetic cannot claim to treat pain or illness. If you want a medicated balm, the product category, approvals and cost are different. Tell us early and we'll explain what is possible.

### Questions

**Can I combine pepper and honey in one balm?**
Yes, that is our speciality. We'll send a sample so you can judge the scent and feel.

**Is it suitable for vegans?**
Honey and beeswax are not vegan. Ask us about an option without them.

**Can I sell it in the US or UK?**
It depends on the formula, label and claims. Tell us your market first, so this is checked before production. → `/export`

**CTA:** Request a quote

---

## Sarawak white pepper `/sarawak-white-pepper`

**Intro:** White pepper from Sarawak, Malaysia, supplied in bulk or packed under your own brand.

**CTA:** Request a specification and price

### What makes it different

White pepper is made from ripe berries. The outer skin is softened in water and removed, then the seed is dried. The result is pale, clean-looking and milder in aroma than black pepper, with its own steady heat. It suits soups, sauces, marinades and dishes where dark specks would show.

"Sarawak Pepper" is a registered geographical indication in Malaysia. The name tells buyers where the pepper was grown.

[IF white_pepper_spec]
### Specification
{{white_pepper_spec}}
[END]

[IF pepper_origin_trace]
### Origin
{{pepper_origin_trace}}
[END]

### How we supply it

- Whole or ground
- Bulk packs for food producers and importers
- Retail packs under your brand → `/private-label-pepper-and-spices`

[IF moq_pepper_kg]
Orders start from {{moq_pepper_kg}}.
[END]

### Information to include in your enquiry

Whole or ground, quantity, destination country, pack size and any test or certificate you need.

**CTA:** Request a specification and price

---

## Sarawak black pepper `/sarawak-black-pepper`

Publish only when `black_pepper_supplied` is verified.

**Intro:** Black pepper grown in Sarawak, on the island of Borneo. Available in bulk or packed for your brand.

**CTA:** Request a specification and price

### What is Sarawak pepper?

Sarawak pepper is *Piper nigrum* grown in the Malaysian state of Sarawak. The name is a registered geographical indication in Malaysia, so it refers to origin and not only to a style of pepper.

### Black or white?

| | Black pepper | White pepper |
| --- | --- | --- |
| Picked | Before fully ripe | Ripe |
| Skin | Left on, then dried | Removed, then dried |
| Aroma | Bold and woody | Milder and earthy |
| Good for | Steaks, rubs, general seasoning | Soups, pale sauces, marinades |

Compare them in detail → `/guides/black-pepper-vs-white-pepper`

[IF black_pepper_spec]
### Specification
{{black_pepper_spec}}
[END]

**CTA:** Request a specification and price

---

## Private label pepper and spices `/private-label-pepper-and-spices`

**Intro:** Sell pepper under your own brand, packed for shops, restaurants or gifts.

**CTA:** Request a quote

### What you choose

- White pepper, whole or ground
- Pack type and size
- Label design and language
- Outer carton and barcode

[IF black_pepper_supplied]
Black pepper is also available.
[END]

[IF spice_range]
### Other spices
{{spice_range}}
[END]

### Who it suits

Grocery brands, gift companies, hotels, restaurants and importers who want a named origin on the pack.

### What we need from you

Your logo, target country, pack size and first order quantity. We'll reply with a suggested pack and price.

**CTA:** Request a quote

---

## How it works `/how-it-works`

**Intro:** Five steps, one contact, and no production until you approve the sample.

### 1. Brief
You tell us the product, target price, quantity and country. We tell you whether it's a good fit.

### 2. Sample
[IF sample_time + sample_cost]
Samples take {{sample_time}} and cost {{sample_cost}}.
[END]
You test the product and send comments. We adjust where possible.

### 3. Approve
You approve the formula, packaging, label wording, price and documents in writing.

### 4. Produce
Our manufacturing partner makes your order. We check progress and tell you about any change early.
[IF lead_time_production]
Production usually takes {{lead_time_production}}.
[END]

### 5. Ship
We arrange local delivery or export.
[IF incoterms]
Terms available: {{incoterms}}.
[END]

### What is yours

Your brand, artwork and customer details belong to you. Who owns the formula depends on the project, so we put it in writing before work starts.

**CTA:** Start with a brief

---

## Quality and certificates `/quality-and-certificates`

Publish only when at least one of `gmp_cosmetic`, `gmp_food`, `halal` or `haccp` is verified.

**Intro:** The certificates below belong to our manufacturing partner. Each covers certain products and sites, so ask us which ones apply to yours.

[IF gmp_cosmetic]
**Cosmetic GMP:** {{gmp_cosmetic}}
[END]
[IF gmp_food]
**Food GMP:** {{gmp_food}}
[END]
[IF halal]
**Halal:** {{halal}}
[END]
[IF haccp]
**HACCP:** {{haccp}}
[END]

[IF batch_testing]
### Testing
{{batch_testing}}
[END]

### Ask for documents

Serious buyers can request copies. We share them under a confidentiality agreement because they name our partner.

**CTA:** Ask about certificates

---

## Export `/export`

**Intro:** Planning to sell outside Malaysia? Tell us the country before you choose the formula or print a label.

[IF export_history]
### Experience
{{export_history}}
[END]

### What to settle first

| Market | Ask early about |
| --- | --- |
| United States | Product category, facility and product listing, label wording, who is the responsible person |
| United Kingdom | UK responsible person, safety assessment, product notification |
| Japan | Importer's licence, product category, Japanese label |
| Food products, any market | Importer registration, residue and contaminant limits, label rules |

Rules change and depend on the product. Your importer or regulatory adviser should confirm what applies. We'll supply the product information they need where we can.

[IF export_documents]
### Documents we can provide
{{export_documents}}
[END]

**CTA:** Tell us your market

---

## About `/about`

**Intro:** Pepperneo is a Malaysian private label company built around one ingredient: pepper.

### Why pepper

Use "The story" from `01-brand-story.md`, paragraphs 2 and 3.

### The name

Pepper + Borneo.

### How we work

We develop the product, manage the project and stay your contact. Our manufacturing partner makes the goods. We tell you this openly because you should know who does what.

[IF founder_story]
### Who started it
{{founder_story}}
[END]

[IF legal_entity + registration_no]
### Company details
{{legal_entity}} ({{registration_no}})
[END]

**CTA:** Talk to us

---

## Request a quote `/request-a-quote`

**Intro:** Tell us what you want to make. The more we know about the market and quantity, the more useful our reply will be.

[IF reply_time]
We reply within {{reply_time}}.
[END]

Form fields: see `04-technical-spec.md`.

**Submit button:** Send request
**Under the button:** We use your details only to answer this enquiry. See our privacy notice.

**Success page `/thank-you`:** Thank you. We've received your request and will reply by email or WhatsApp.

**Error:** We couldn't send your request. Your answers are still here. Please try again.

---

## Malay: Kilang OEM `/ms/kilang-oem`

**Intro:** Nak keluarkan produk jenama sendiri? Pepperneo bantu anda dari idea hingga produk siap. Rakan pengilang kami yang membuat produk, dan anda berurusan dengan satu pihak sahaja.

**CTA:** Minta sebut harga

### Produk yang boleh dibangunkan

- Balm badan dan balm bibir
- Produk penjagaan diri dan kosmetik
- Lada putih Sarawak dengan jenama anda

### Apa itu OEM?

OEM bermaksud produk dibuat oleh pengilang, tetapi dijual dengan jenama anda. Anda fokus pada jenama dan jualan. Kami uruskan pembangunan produk bersama rakan pengilang.

### Cara ia berfungsi

1. **Ceritakan idea anda.** Jenis produk, bajet dan kuantiti.
2. **Cuba sampel.** Anda uji dahulu sebelum membuat keputusan.
3. **Sahkan.** Formula, label, harga dan dokumen.
4. **Pengeluaran.** Produk dibuat oleh rakan pengilang kami.
5. **Penghantaran.** Produk dihantar kepada anda.

[IF moq_balm]
### Kuantiti minimum
Tempahan balm bermula dari {{moq_balm}}.
[END]

### Soalan lazim

**Adakah Pepperneo sebuah kilang?**
Tidak. Kami membangunkan dan menguruskan produk anda. Pembuatan dilakukan oleh rakan pengilang kami.

**Perlukah produk kosmetik didaftarkan dengan NPRA?**
Produk kosmetik perlu dinotifikasikan kepada NPRA sebelum dijual di Malaysia. Kami akan bincangkan siapa yang menjadi pemegang notifikasi sejak awal.

**Bolehkah label menyatakan balm ini melegakan sakit?**
Tidak, jika produk dijual sebagai kosmetik. Produk berubat mempunyai kategori dan kelulusan yang berbeza.

**CTA:** Minta sebut harga → `/ms/minta-sebut-harga`

---

## Malay: Quote `/ms/minta-sebut-harga`

**Intro:** Beritahu kami produk yang anda mahu hasilkan. Kami akan semak dan balas dengan cadangan seterusnya.

**Submit button:** Hantar permintaan
**Under the button:** Maklumat anda digunakan untuk menjawab pertanyaan ini sahaja. Lihat notis privasi kami.
**Success (shown in place):** Terima kasih. Permintaan anda telah diterima. Kami akan membalas melalui e-mel atau WhatsApp.
**Error:** Permintaan tidak dapat dihantar. Jawapan anda masih ada di sini. Sila cuba lagi.
