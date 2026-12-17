import { createHash } from "node:crypto";

/** Minimum time (ms) between form open and submit. */
export const MIN_FORM_MS = 3_000;

/** Max successful attempts per hashed IP per window. */
export const RATE_LIMIT_MAX = 5;

/** Rate-limit window length (ms). */
export const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

export type RateLimitStore = {
  get(key: string): { count: number; resetAt: number } | undefined;
  set(key: string, value: { count: number; resetAt: number }): void;
  clear?: () => void;
};

function createStore(): RateLimitStore {
  const map = new Map<string, { count: number; resetAt: number }>();
  return {
    get(key) {
      return map.get(key);
    },
    set(key, value) {
      map.set(key, value);
    },
    clear() {
      map.clear();
    },
  };
}

const memoryStore = createStore();

/**
 * Hash a client IP so we never persist the raw address.
 * Uses a server secret when available so hashes are not reversible offline.
 */
export function hashIp(
  ip: string,
  secret = process.env.RATE_LIMIT_SECRET ?? "pepperneo-dev-rate-limit",
): string {
  return createHash("sha256").update(`${secret}:${ip}`).digest("hex");
}

export function isHoneypotTripped(website: string | undefined): boolean {
  return Boolean(website && website.trim().length > 0);
}

export function isSubmittedTooFast(
  formStartedAt: number,
  now = Date.now(),
  minMs = MIN_FORM_MS,
): boolean {
  if (!Number.isFinite(formStartedAt) || formStartedAt <= 0) {
    return true;
  }
  return now - formStartedAt < minMs;
}

/**
 * Returns true if the request is allowed; false if over the limit.
 * Increments the counter only when allowed.
 */
export function checkRateLimit(
  ipHash: string,
  store: RateLimitStore = memoryStore,
  now = Date.now(),
  max = RATE_LIMIT_MAX,
  windowMs = RATE_LIMIT_WINDOW_MS,
): boolean {
  const existing = store.get(ipHash);
  if (!existing || existing.resetAt <= now) {
    store.set(ipHash, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= max) {
    return false;
  }
  store.set(ipHash, { count: existing.count + 1, resetAt: existing.resetAt });
  return true;
}

export function getDefaultRateLimitStore(): RateLimitStore {
  return memoryStore;
}

/** Isolated store for unit tests. */
export function createMemoryRateLimitStore(): RateLimitStore {
  return createStore();
}
