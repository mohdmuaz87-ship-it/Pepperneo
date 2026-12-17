"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { trackQuoteStart, trackQuoteSubmit } from "@/lib/analytics";
import { isPathPublished } from "@/lib/pages";

/**
 * Quote form UI with client validation states.
 * Submit stays a shell until Hostinger-friendly wiring lands — no Supabase in this PR.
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

type FieldKey =
  | "name"
  | "email"
  | "target_country"
  | "product"
  | "order_quantity"
  | "stage";

type FormStatus = "idle" | "invalid" | "ready_note";

export function QuoteFormShell({
  lang = "en",
  sourcePath = "/request-a-quote",
}: QuoteFormShellProps) {
  const isMs = lang === "ms";
  const products = isMs ? PRODUCTS_MS : PRODUCTS_EN;
  const stages = isMs ? STAGES_MS : STAGES_EN;
  const startedRef = useRef(false);
  const statusRef = useRef<HTMLParagraphElement | null>(null);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>(
    {},
  );
  const [status, setStatus] = useState<FormStatus>("idle");
  const privacyPublished = isPathPublished(isMs ? "/ms/privasi" : "/privacy");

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
        privacy:
          "Maklumat anda digunakan untuk menjawab pertanyaan ini sahaja. Lihat notis privasi kami.",
        privacyLink: "Privasi",
        note: "Borang ini menunjukkan susunan dan pengesahan medan. Penghantaran sebenar akan disambung pada hos kemudian — tanpa Supabase buat masa ini.",
        required: "Medan ini diperlukan.",
        emailInvalid: "Masukkan e-mel yang sah.",
        review: "Sila betulkan medan yang ditanda sebelum menghantar.",
        shellOk:
          "Medan kelihatan lengkap. Penghantaran masih dalam pembangunan; e-mel atau WhatsApp kami sementara itu.",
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
        privacyLink: "Privacy",
        note: "This form shows layout and validation. Live submit will use a simple host-friendly path later — no Supabase in this build.",
        required: "This field is required.",
        emailInvalid: "Enter a valid email address.",
        review: "Please fix the highlighted fields before sending.",
        shellOk:
          "Fields look complete. Submit is not live yet — email or WhatsApp us in the meantime.",
      };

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

  function validate(form: HTMLFormElement): Partial<Record<FieldKey, string>> {
    const data = new FormData(form);
    const next: Partial<Record<FieldKey, string>> = {};
    const requiredKeys: FieldKey[] = [
      "name",
      "email",
      "target_country",
      "product",
      "order_quantity",
      "stage",
    ];

    for (const key of requiredKeys) {
      const value = String(data.get(key) ?? "").trim();
      if (!value) {
        next[key] = labels.required;
      }
    }

    const email = String(data.get("email") ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = labels.emailInvalid;
    }

    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched({
      name: true,
      email: true,
      target_country: true,
      product: true,
      order_quantity: true,
      stage: true,
    });

    if (Object.keys(nextErrors).length > 0) {
      setStatus("invalid");
      queueMicrotask(() => {
        statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        const firstKey = Object.keys(nextErrors)[0];
        const el = form.querySelector<HTMLElement>(`[name="${firstKey}"]`);
        el?.focus();
      });
      return;
    }

    setStatus("ready_note");
    queueMicrotask(() => {
      statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      statusRef.current?.focus();
    });
  }

  function markTouched(key: FieldKey) {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  function showError(key: FieldKey) {
    return Boolean(touched[key] && errors[key]);
  }

  return (
    <form
      className="space-y-6 rounded-none border border-ink/10 bg-white/80 p-5 shadow-[0_20px_50px_-40px_rgba(23,33,27,0.55)] sm:p-8"
      method="post"
      action="#"
      data-quote-form={lang}
      data-source-page={sourcePath}
      noValidate
      onChange={onFirstChange}
      onSubmit={onSubmit}
    >
      <p className="text-sm text-ink/70">{labels.note}</p>

      {status === "invalid" ? (
        <p
          ref={statusRef}
          tabIndex={-1}
          className="border border-berry/30 bg-berry/5 px-4 py-3 text-sm text-berry outline-none"
          role="alert"
        >
          {labels.review}
        </p>
      ) : null}

      {status === "ready_note" ? (
        <p
          ref={statusRef}
          tabIndex={-1}
          className="border border-vine/30 bg-mist px-4 py-3 text-sm text-vine outline-none"
          role="status"
        >
          {labels.shellOk}
        </p>
      ) : null}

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

      <Field
        label={labels.name}
        htmlFor="name"
        required
        error={showError("name") ? errors.name : undefined}
      >
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={120}
          className="field"
          autoComplete="name"
          aria-invalid={showError("name")}
          onBlur={() => markTouched("name")}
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

      <Field
        label={labels.email}
        htmlFor="email"
        required
        error={showError("email") ? errors.email : undefined}
      >
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          className="field"
          autoComplete="email"
          aria-invalid={showError("email")}
          onBlur={() => markTouched("email")}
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

      <Field
        label={labels.country}
        htmlFor="target_country"
        required
        error={showError("target_country") ? errors.target_country : undefined}
      >
        <input
          id="target_country"
          name="target_country"
          type="text"
          required
          maxLength={80}
          className="field"
          autoComplete="country-name"
          aria-invalid={showError("target_country")}
          onBlur={() => markTouched("target_country")}
        />
      </Field>

      <Field
        label={labels.product}
        htmlFor="product"
        required
        error={showError("product") ? errors.product : undefined}
      >
        <select
          id="product"
          name="product"
          required
          className="field"
          defaultValue=""
          aria-invalid={showError("product")}
          onBlur={() => markTouched("product")}
        >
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

      <Field
        label={labels.quantity}
        htmlFor="order_quantity"
        required
        error={showError("order_quantity") ? errors.order_quantity : undefined}
      >
        <select
          id="order_quantity"
          name="order_quantity"
          required
          className="field"
          defaultValue=""
          aria-invalid={showError("order_quantity")}
          onBlur={() => markTouched("order_quantity")}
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

      <Field
        label={labels.stage}
        htmlFor="stage"
        required
        error={showError("stage") ? errors.stage : undefined}
      >
        <select
          id="stage"
          name="stage"
          required
          className="field"
          defaultValue=""
          aria-invalid={showError("stage")}
          onBlur={() => markTouched("stage")}
        >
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

      <button type="submit" className="btn-primary">
        {labels.submit}
      </button>

      <p className="text-sm text-ink/70">
        {labels.privacy}{" "}
        {privacyPublished ? (
          <Link
            href={isMs ? "/ms/privasi" : "/privacy"}
            className="font-semibold text-vine no-underline hover:underline"
          >
            {labels.privacyLink}
          </Link>
        ) : (
          <span className="text-ink/50">{labels.privacyLink}</span>
        )}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const errorId = `${htmlFor}-error`;
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-base font-semibold text-ink">
        {label}
        {required ? <span className="text-berry"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
