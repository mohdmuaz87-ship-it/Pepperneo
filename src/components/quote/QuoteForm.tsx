"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useRef, useState, useTransition } from "react";
import { submitQuoteAction } from "@/app/actions/submit-quote";
import {
  COUNTRY_PRESETS,
  getAvailableProducts,
  getQuoteCopy,
  ORDER_QUANTITY_VALUES,
  STAGE_VALUES,
  type OrderQuantityValue,
  type ProductValue,
  type QuoteFormInput,
  type StageValue,
} from "@/lib/quote/schema";
import type { PageLang } from "@/lib/pages";

type QuoteFormProps = {
  lang: PageLang;
  allowBlackPepper: boolean;
  privacyHref: string | null;
  replyTime: string | null;
  sourcePage: string;
};

type FieldErrors = Record<string, string[]>;

function readBrowserMeta(fallbackLanding: string) {
  if (typeof window === "undefined") {
    return {
      landingPage: fallbackLanding,
      referrer: undefined as string | undefined,
      utmSource: undefined as string | undefined,
      utmMedium: undefined as string | undefined,
      utmCampaign: undefined as string | undefined,
      utmTerm: undefined as string | undefined,
      utmContent: undefined as string | undefined,
    };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    landingPage: `${window.location.pathname}${window.location.search}`,
    referrer: document.referrer.slice(0, 500) || undefined,
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
    utmTerm: params.get("utm_term") ?? undefined,
    utmContent: params.get("utm_content") ?? undefined,
  };
}

export function QuoteForm({
  lang,
  allowBlackPepper,
  privacyHref,
  replyTime,
  sourcePage,
}: QuoteFormProps) {
  const copy = getQuoteCopy(lang);
  const router = useRouter();
  const formId = useId();
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const formStartedAtRef = useRef<number | null>(null);
  const [countryPreset, setCountryPreset] = useState<string>("Malaysia");
  const [orderQuantity, setOrderQuantity] =
    useState<OrderQuantityValue>("not_sure");

  function markFormStarted() {
    if (formStartedAtRef.current === null) {
      formStartedAtRef.current = Date.now();
    }
  }

  const products = useMemo(
    () => getAvailableProducts(allowBlackPepper),
    [allowBlackPepper],
  );

  function mapFieldError(key: string, messages: string[] | undefined): string {
    if (!messages?.length) return "";
    if (messages.some((m) => /email/i.test(m))) return copy.emailError;
    return copy.requiredError;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const form = event.currentTarget;
    const fd = new FormData(form);
    const meta = readBrowserMeta(sourcePage);

    const payload: QuoteFormInput = {
      language: lang,
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      whatsapp: String(fd.get("whatsapp") ?? ""),
      countryPreset: String(fd.get("countryPreset") ?? ""),
      countryOther: String(fd.get("countryOther") ?? ""),
      product: String(fd.get("product") ?? "") as ProductValue,
      orderQuantity: String(fd.get("orderQuantity") ?? "") as OrderQuantityValue,
      orderQuantityKg: String(fd.get("orderQuantityKg") ?? ""),
      stage: String(fd.get("stage") ?? "") as StageValue,
      message: String(fd.get("message") ?? ""),
      sourcePage,
      landingPage: meta.landingPage,
      referrer: meta.referrer,
      utmSource: meta.utmSource,
      utmMedium: meta.utmMedium,
      utmCampaign: meta.utmCampaign,
      utmTerm: meta.utmTerm,
      utmContent: meta.utmContent,
      website: String(fd.get("website") ?? ""),
      formStartedAt: formStartedAtRef.current ?? 0,
    };

    startTransition(async () => {
      const result = await submitQuoteAction(payload);
      if (!result.ok) {
        if (result.code === "validation" || result.code === "product_unavailable") {
          setFieldErrors(result.fieldErrors ?? {});
        }
        if (result.code === "spam" || result.code === "rate_limit") {
          setFormError(copy.error);
        } else if (result.code === "config" || result.code === "persist") {
          setFormError(copy.error);
        } else {
          setFormError(copy.error);
        }
        return;
      }

      if (lang === "en" && result.redirectTo) {
        router.push(result.redirectTo);
        return;
      }
      setSuccessMessage(copy.success);
      form.reset();
      setCountryPreset("Malaysia");
      setOrderQuantity("not_sure");
    });
  }

  if (successMessage) {
    return (
      <div
        className="max-w-xl bg-mist px-6 py-10 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-lg text-ink">{successMessage}</p>
      </div>
    );
  }

  return (
    <form
      id={formId}
      onSubmit={onSubmit}
      onFocus={markFormStarted}
      onChange={markFormStarted}
      className="relative mx-auto flex max-w-xl flex-col gap-5"
      noValidate
    >
      <p className="text-lg text-ink/80">{copy.intro}</p>
      {replyTime ? (
        <p className="text-base text-ink/80">
          {copy.replyTimePrefix} {replyTime}.
        </p>
      ) : null}

      {formError ? (
        <p className="text-base text-berry" role="alert">
          {formError}
        </p>
      ) : null}

      <Field
        id={`${formId}-name`}
        name="name"
        label={copy.labels.name}
        required
        error={mapFieldError("name", fieldErrors.name)}
        autoComplete="name"
      />
      <Field
        id={`${formId}-company`}
        name="company"
        label={copy.labels.company}
        autoComplete="organization"
      />
      <Field
        id={`${formId}-email`}
        name="email"
        label={copy.labels.email}
        type="email"
        required
        error={mapFieldError("email", fieldErrors.email)}
        autoComplete="email"
      />
      <Field
        id={`${formId}-whatsapp`}
        name="whatsapp"
        label={copy.labels.whatsapp}
        type="tel"
        autoComplete="tel"
      />

      <div>
        <label
          htmlFor={`${formId}-country`}
          className="mb-1 block text-base font-semibold text-ink"
        >
          {copy.labels.country}
          <span aria-hidden="true"> *</span>
        </label>
        <select
          id={`${formId}-country`}
          name="countryPreset"
          required
          value={countryPreset}
          onChange={(e) => setCountryPreset(e.target.value)}
          className="w-full border border-ink/20 bg-white px-3 py-2 text-base text-ink"
          aria-invalid={Boolean(fieldErrors.countryPreset)}
          aria-describedby={
            fieldErrors.countryPreset
              ? `${formId}-country-error`
              : undefined
          }
        >
          {COUNTRY_PRESETS.map((value) => (
            <option key={value} value={value}>
              {copy.countries[value]}
            </option>
          ))}
        </select>
        {fieldErrors.countryPreset ? (
          <p id={`${formId}-country-error`} className="mt-1 text-sm text-berry">
            {mapFieldError("countryPreset", fieldErrors.countryPreset)}
          </p>
        ) : null}
      </div>

      {countryPreset === "other" ? (
        <Field
          id={`${formId}-country-other`}
          name="countryOther"
          label={copy.labels.countryOther}
          required
          error={mapFieldError("countryOther", fieldErrors.countryOther)}
        />
      ) : null}

      <div>
        <label
          htmlFor={`${formId}-product`}
          className="mb-1 block text-base font-semibold text-ink"
        >
          {copy.labels.product}
          <span aria-hidden="true"> *</span>
        </label>
        <select
          id={`${formId}-product`}
          name="product"
          required
          defaultValue=""
          className="w-full border border-ink/20 bg-white px-3 py-2 text-base text-ink"
          aria-invalid={Boolean(fieldErrors.product)}
          aria-describedby={
            fieldErrors.product ? `${formId}-product-error` : undefined
          }
        >
          <option value="" disabled>
            —
          </option>
          {products.map((value) => (
            <option key={value} value={value}>
              {copy.products[value]}
            </option>
          ))}
        </select>
        {fieldErrors.product ? (
          <p id={`${formId}-product-error`} className="mt-1 text-sm text-berry">
            {mapFieldError("product", fieldErrors.product)}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={`${formId}-qty`}
          className="mb-1 block text-base font-semibold text-ink"
        >
          {copy.labels.orderQuantity}
          <span aria-hidden="true"> *</span>
        </label>
        <select
          id={`${formId}-qty`}
          name="orderQuantity"
          required
          value={orderQuantity}
          onChange={(e) =>
            setOrderQuantity(e.target.value as OrderQuantityValue)
          }
          className="w-full border border-ink/20 bg-white px-3 py-2 text-base text-ink"
        >
          {ORDER_QUANTITY_VALUES.map((value) => (
            <option key={value} value={value}>
              {copy.quantities[value]}
            </option>
          ))}
        </select>
      </div>

      {orderQuantity === "kg_quantity" ? (
        <Field
          id={`${formId}-qty-kg`}
          name="orderQuantityKg"
          label={copy.labels.orderQuantityKg}
          required
          error={mapFieldError("orderQuantityKg", fieldErrors.orderQuantityKg)}
        />
      ) : null}

      <div>
        <label
          htmlFor={`${formId}-stage`}
          className="mb-1 block text-base font-semibold text-ink"
        >
          {copy.labels.stage}
          <span aria-hidden="true"> *</span>
        </label>
        <select
          id={`${formId}-stage`}
          name="stage"
          required
          defaultValue=""
          className="w-full border border-ink/20 bg-white px-3 py-2 text-base text-ink"
          aria-invalid={Boolean(fieldErrors.stage)}
          aria-describedby={
            fieldErrors.stage ? `${formId}-stage-error` : undefined
          }
        >
          <option value="" disabled>
            —
          </option>
          {STAGE_VALUES.map((value) => (
            <option key={value} value={value}>
              {copy.stages[value]}
            </option>
          ))}
        </select>
        {fieldErrors.stage ? (
          <p id={`${formId}-stage-error`} className="mt-1 text-sm text-berry">
            {mapFieldError("stage", fieldErrors.stage)}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="mb-1 block text-base font-semibold text-ink"
        >
          {copy.labels.message}
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          maxLength={2000}
          className="w-full border border-ink/20 bg-white px-3 py-2 text-base text-ink"
        />
      </div>

      {/* Honeypot — hidden from users */}
      <div
        className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center bg-vine px-5 py-3 text-base font-semibold text-white hover:bg-ink disabled:opacity-60"
      >
        {pending ? "…" : copy.submit}
      </button>

      <p className="text-sm text-ink/70">
        {copy.privacyBefore}
        {privacyHref ? (
          <Link href={privacyHref} className="text-vine underline">
            {copy.privacyLink}
          </Link>
        ) : (
          <span>{copy.privacyLink}</span>
        )}
        {copy.privacyAfter}
      </p>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
};

function Field({
  id,
  name,
  label,
  type = "text",
  required,
  error,
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-base font-semibold text-ink">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full border border-ink/20 bg-white px-3 py-2 text-base text-ink"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-berry">
          {error}
        </p>
      ) : null}
    </div>
  );
}
