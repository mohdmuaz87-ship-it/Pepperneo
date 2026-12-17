import { z } from "zod";
import { getFact } from "@/lib/facts";
import type { PageLang } from "@/lib/pages";

export const PRODUCT_VALUES = [
  "balm",
  "lip_balm",
  "skincare",
  "white_pepper",
  "black_pepper",
  "private_label_spices",
  "other",
] as const;

export type ProductValue = (typeof PRODUCT_VALUES)[number];

export const STAGE_VALUES = [
  "idea",
  "existing_brand",
  "importer",
  "retailer",
] as const;

export type StageValue = (typeof STAGE_VALUES)[number];

export const ORDER_QUANTITY_VALUES = [
  "not_sure",
  "under_500",
  "500_999",
  "1000_4999",
  "5000_plus",
  "kg_quantity",
] as const;

export type OrderQuantityValue = (typeof ORDER_QUANTITY_VALUES)[number];

/** Common sell markets; "other" unlocks a free-text country. */
export const COUNTRY_PRESETS = [
  "Malaysia",
  "Singapore",
  "United States",
  "United Kingdom",
  "Japan",
  "Australia",
  "other",
] as const;

const emailSchema = z
  .string()
  .trim()
  .min(3)
  .max(254)
  .email();

export const quoteFormSchema = z
  .object({
    language: z.enum(["en", "ms"]),
    name: z.string().trim().min(1).max(120),
    company: z
      .string()
      .trim()
      .max(160)
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    email: emailSchema,
    whatsapp: z
      .string()
      .trim()
      .max(32)
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    countryPreset: z.string().trim().min(1),
    countryOther: z
      .string()
      .trim()
      .max(80)
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    product: z.enum(PRODUCT_VALUES),
    orderQuantity: z.enum(ORDER_QUANTITY_VALUES),
    orderQuantityKg: z
      .string()
      .trim()
      .max(40)
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    stage: z.enum(STAGE_VALUES),
    message: z
      .string()
      .trim()
      .max(2000)
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    sourcePage: z.string().trim().max(300).optional(),
    landingPage: z.string().trim().max(300).optional(),
    referrer: z.string().trim().max(500).optional(),
    utmSource: z.string().trim().max(100).optional(),
    utmMedium: z.string().trim().max(100).optional(),
    utmCampaign: z.string().trim().max(100).optional(),
    utmTerm: z.string().trim().max(100).optional(),
    utmContent: z.string().trim().max(100).optional(),
    /** Honeypot — must stay empty. */
    website: z.string().max(200).optional().default(""),
    /** Client-set form open time (ms since epoch). */
    formStartedAt: z.coerce.number().int().positive(),
  })
  .superRefine((data, ctx) => {
    if (data.countryPreset === "other") {
      if (!data.countryOther || data.countryOther.length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["countryOther"],
          message: "required",
        });
      }
    }
    if (data.orderQuantity === "kg_quantity") {
      if (!data.orderQuantityKg || data.orderQuantityKg.length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["orderQuantityKg"],
          message: "required",
        });
      }
    }
  });

export type QuoteFormInput = z.input<typeof quoteFormSchema>;
export type QuoteFormValues = z.output<typeof quoteFormSchema>;

export function resolveTargetCountry(data: QuoteFormValues): string {
  if (data.countryPreset === "other") {
    return data.countryOther ?? "";
  }
  return data.countryPreset;
}

export function resolveOrderQuantity(data: QuoteFormValues): string {
  if (data.orderQuantity === "kg_quantity") {
    return data.orderQuantityKg ?? "";
  }
  const labels: Record<Exclude<OrderQuantityValue, "kg_quantity">, string> = {
    not_sure: "Not sure",
    under_500: "Under 500",
    "500_999": "500–999",
    "1000_4999": "1,000–4,999",
    "5000_plus": "5,000+",
  };
  return labels[data.orderQuantity];
}

export function getAvailableProducts(
  allowBlackPepper = getFact("black_pepper_supplied") !== null,
): ProductValue[] {
  if (allowBlackPepper) {
    return [...PRODUCT_VALUES];
  }
  return PRODUCT_VALUES.filter((p) => p !== "black_pepper");
}

export function assertProductAllowed(
  product: ProductValue,
  allowBlackPepper = getFact("black_pepper_supplied") !== null,
): boolean {
  return getAvailableProducts(allowBlackPepper).includes(product);
}

export type QuoteCopy = {
  intro: string;
  replyTimePrefix: string | null;
  submit: string;
  privacyBefore: string;
  privacyLink: string;
  privacyAfter: string;
  success: string;
  error: string;
  labels: {
    name: string;
    company: string;
    email: string;
    whatsapp: string;
    country: string;
    countryOther: string;
    product: string;
    orderQuantity: string;
    orderQuantityKg: string;
    stage: string;
    message: string;
  };
  products: Record<ProductValue, string>;
  stages: Record<StageValue, string>;
  quantities: Record<OrderQuantityValue, string>;
  countries: Record<(typeof COUNTRY_PRESETS)[number], string>;
  requiredError: string;
  emailError: string;
};

export function getQuoteCopy(lang: PageLang): QuoteCopy {
  if (lang === "ms") {
    return {
      intro:
        "Beritahu kami produk yang anda mahu hasilkan. Kami akan semak dan balas dengan cadangan seterusnya.",
      replyTimePrefix: "Kami balas dalam",
      submit: "Hantar permintaan",
      privacyBefore: "Maklumat anda digunakan untuk menjawab pertanyaan ini sahaja. Lihat ",
      privacyLink: "notis privasi",
      privacyAfter: " kami.",
      success:
        "Terima kasih. Permintaan anda telah diterima. Kami akan membalas melalui e-mel atau WhatsApp.",
      error:
        "Permintaan tidak dapat dihantar. Jawapan anda masih ada di sini. Sila cuba lagi.",
      labels: {
        name: "Nama",
        company: "Syarikat atau jenama",
        email: "E-mel",
        whatsapp: "WhatsApp (dengan kod negara)",
        country: "Negara jualan",
        countryOther: "Nyatakan negara",
        product: "Produk",
        orderQuantity: "Anggaran tempahan pertama",
        orderQuantityKg: "Kuantiti dalam kg",
        stage: "Peringkat",
        message: "Mesej",
      },
      products: {
        balm: "Balm",
        lip_balm: "Balm bibir",
        skincare: "Penjagaan kulit",
        white_pepper: "Lada putih",
        black_pepper: "Lada hitam",
        private_label_spices: "Rempah jenama sendiri",
        other: "Lain-lain",
      },
      stages: {
        idea: "Idea",
        existing_brand: "Jenama sedia ada",
        importer: "Pengimport atau pengedar",
        retailer: "Peruncit",
      },
      quantities: {
        not_sure: "Tidak pasti",
        under_500: "Bawah 500",
        "500_999": "500–999",
        "1000_4999": "1,000–4,999",
        "5000_plus": "5,000+",
        kg_quantity: "Kuantiti dalam kg",
      },
      countries: {
        Malaysia: "Malaysia",
        Singapore: "Singapura",
        "United States": "Amerika Syarikat",
        "United Kingdom": "United Kingdom",
        Japan: "Jepun",
        Australia: "Australia",
        other: "Lain-lain",
      },
      requiredError: "Medan ini diperlukan.",
      emailError: "Masukkan e-mel yang sah.",
    };
  }

  return {
    intro:
      "Tell us what you want to make. The more we know about the market and quantity, the more useful our reply will be.",
    replyTimePrefix: "We reply within",
    submit: "Send request",
    privacyBefore: "We use your details only to answer this enquiry. See our ",
    privacyLink: "privacy notice",
    privacyAfter: ".",
    success:
      "Thank you. We've received your request and will reply by email or WhatsApp.",
    error:
      "We couldn't send your request. Your answers are still here. Please try again.",
    labels: {
      name: "Name",
      company: "Company or brand",
      email: "Email",
      whatsapp: "WhatsApp, with country code",
      country: "Country where you will sell",
      countryOther: "Please specify the country",
      product: "Product",
      orderQuantity: "Estimated first order",
      orderQuantityKg: "Quantity in kg",
      stage: "Stage",
      message: "Message",
    },
    products: {
      balm: "Balm",
      lip_balm: "Lip balm",
      skincare: "Skincare",
      white_pepper: "White pepper",
      black_pepper: "Black pepper",
      private_label_spices: "Private label spices",
      other: "Other",
    },
    stages: {
      idea: "Idea",
      existing_brand: "Existing brand",
      importer: "Importer or distributor",
      retailer: "Retailer",
    },
    quantities: {
      not_sure: "Not sure",
      under_500: "Under 500",
      "500_999": "500–999",
      "1000_4999": "1,000–4,999",
      "5000_plus": "5,000+",
      kg_quantity: "Quantity in kg",
    },
    countries: {
      Malaysia: "Malaysia",
      Singapore: "Singapore",
      "United States": "United States",
      "United Kingdom": "United Kingdom",
      Japan: "Japan",
      Australia: "Australia",
      other: "Other",
    },
    requiredError: "This field is required.",
    emailError: "Enter a valid email address.",
  };
}
