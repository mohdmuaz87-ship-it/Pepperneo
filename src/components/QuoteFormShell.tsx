"use client";

import { useRef, type ReactNode } from "react";
import { trackQuoteStart, trackQuoteSubmit } from "@/lib/analytics";

/**
 * Static quote form markup for Step 2.
 * Step 3 wires validation, Supabase insert, Make webhook, and spam controls.
 * Step 4: quote_start on first field change; quote_submit after server save
 * (exported helper below for the wired form to call).
 */

type QuoteFormShellProps = {
  lang?: "en" | "ms";
  sourcePath?: string;
};

/** Call from the live form after the server confirms the lead is saved. */
export function fireQuoteSubmit(params: {
  page_path: string;
  product: string | null;
  language: "en" | "ms";
}): void {
  trackQuoteSubmit(params);
}

const PRODUCTS_EN = [
  { value: "balm", label: "Balm" },
  { value: "lip_balm", label: "Lip balm" },
  { value: "skincare", label: "Skincare" },
  { value: "white_pepper", label: "White pepper" },
  // black_pepper omitted while black_pepper_supplied is unverified
  { value: "private_label_spices", label: "Private label spices" },
  { value: "other", label: "Other" },
] as const;

const PRODUCTS_MS = [
  { value: "balm", label: "Balm" },
  { value: "lip_balm", label: "Balm bibir" },
  { value: "skincare", label: "Penjagaan kulit" },
  { value: "white_pepper", label: "Lada putih" },
  { value: "private_label_spices", label: "Rempah jenama sendiri" },
  { value: "other", label: "Lain-lain" },
] as const;

const QUANTITIES = [
  "Not sure",
  "Under 500",
  "500–999",
  "1,000–4,999",
  "5,000+ units",
  "Quantity in kg",
] as const;

const STAGES_EN = [
  { value: "idea", label: "Idea" },
  { value: "existing_brand", label: "Existing brand" },
  { value: "importer", label: "Importer or distributor" },
  { value: "retailer", label: "Retailer" },
] as const;

const STAGES_MS = [
  { value: "idea", label: "Idea" },
  { value: "existing_brand", label: "Jenama sedia ada" },
  { value: "importer", label: "Pengimport atau pengedar" },
  { value: "retailer", label: "Peruncit" },
] as const;

export function QuoteFormShell({
  lang = "en",
  sourcePath = "/request-a-quote",
}: QuoteFormShellProps) {
  const isMs = lang === "ms";
  const products = isMs ? PRODUCTS_MS : PRODUCTS_EN;
  const stages = isMs ? STAGES_MS : STAGES_EN;
  const startedRef = useRef(false);

  function onFirstChange() {
    if (startedRef.current) {
      return;
    }
    startedRef.current = true;
    trackQuoteStart({
      page_path: sourcePath,
      product: null,
      language: lang,
    });
  }

  const labels = isMs
    ? {
        name: "Nama",
        company: "Syarikat atau jenama",
        email: "E-mel",
        whatsapp: "WhatsApp (dengan kod negara)",
        country: "Negara jualan",
        product: "Produk",
        quantity: "Anggaran tempahan pertama",
        stage: "Peringkat",
        message: "Mesej",
        submit: "Hantar permintaan",
        privacy: "Maklumat anda digunakan untuk menjawab pertanyaan ini sahaja. Lihat notis privasi kami.",
        // TODO(Step 3): wire server action + in-place success for Malay
        note: "Borang ini akan dihantar dalam langkah seterusnya. Buat masa ini, gunakan butang untuk melihat susunan medan.",
      }
    : {
        name: "Name",
        company: "Company or brand",
        email: "Email",
        whatsapp: "WhatsApp, with country code",
        country: "Country where you will sell",
        product: "Product",
        quantity: "Estimated first order",
        stage: "Stage",
        message: "Message",
        submit: "Send request",
        privacy:
          "We use your details only to answer this enquiry. See our privacy notice.",
        // TODO(Step 3): wire server action → Supabase → Make webhook → /thank-you
        note: "Form wiring lands in Step 3. Fields and labels match the technical spec.",
      };

  return (
    <form
      className="space-y-5"
      method="post"
      action="#"
      data-quote-form={lang}
      data-source-page={sourcePath}
      // TODO(Step 3): replace with server action; keep field names stable
      onChange={onFirstChange}
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <p className="text-sm text-ink/70">{labels.note}</p>

      {/* Honeypot placeholder for Step 3 */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <input type="hidden" name="source_page" value={sourcePath} />
      <input type="hidden" name="language" value={lang} />

      <Field label={labels.name} htmlFor="name" required>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={120}
          className="field"
          autoComplete="name"
        />
      </Field>

      <Field label={labels.company} htmlFor="company">
        <input
          id="company"
          name="company"
          type="text"
          maxLength={160}
          className="field"
          autoComplete="organization"
        />
      </Field>

      <Field label={labels.email} htmlFor="email" required>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          className="field"
          autoComplete="email"
        />
      </Field>

      <Field label={labels.whatsapp} htmlFor="whatsapp">
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          maxLength={32}
          className="field"
          autoComplete="tel"
        />
      </Field>

      <Field label={labels.country} htmlFor="target_country" required>
        <input
          id="target_country"
          name="target_country"
          type="text"
          required
          maxLength={80}
          className="field"
          autoComplete="country-name"
        />
      </Field>

      <Field label={labels.product} htmlFor="product" required>
        <select id="product" name="product" required className="field" defaultValue="">
          <option value="" disabled>
            {isMs ? "Pilih…" : "Select…"}
          </option>
          {products.map((product) => (
            <option key={product.value} value={product.value}>
              {product.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label={labels.quantity} htmlFor="order_quantity" required>
        <select
          id="order_quantity"
          name="order_quantity"
          required
          className="field"
          defaultValue=""
        >
          <option value="" disabled>
            {isMs ? "Pilih…" : "Select…"}
          </option>
          {QUANTITIES.map((quantity) => (
            <option key={quantity} value={quantity}>
              {quantity}
            </option>
          ))}
        </select>
      </Field>

      <Field label={labels.stage} htmlFor="stage" required>
        <select id="stage" name="stage" required className="field" defaultValue="">
          <option value="" disabled>
            {isMs ? "Pilih…" : "Select…"}
          </option>
          {stages.map((stage) => (
            <option key={stage.value} value={stage.value}>
              {stage.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label={labels.message} htmlFor="message">
        <textarea
          id="message"
          name="message"
          maxLength={2000}
          rows={5}
          className="field"
        />
      </Field>

      <button
        type="submit"
        className="inline-flex items-center justify-center bg-vine px-5 py-3 text-base font-semibold text-white hover:bg-ink"
      >
        {labels.submit}
      </button>

      <p className="text-sm text-ink/70">
        {labels.privacy}{" "}
        {isMs ? (
          <span className="text-ink/50">Privasi</span>
        ) : (
          <span className="text-ink/50">Privacy</span>
        )}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-base font-semibold text-ink">
        {label}
        {required ? <span className="text-berry"> *</span> : null}
      </label>
      {children}
    </div>
  );
}
