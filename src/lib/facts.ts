import factsData from "../../content/facts.json";

export type FactEntry = {
  label: string;
  value: string | null;
  verified: boolean;
  evidence: string | null;
  checkedOn: string | null;
  source: string;
};

export type FactsFile = {
  _readme: string;
  brand: {
    name: string;
    status: string;
  };
  facts: Record<string, FactEntry>;
};

export type FactKey = keyof typeof factsData.facts;

const factsFile = factsData as FactsFile;

/** Load the facts file. Brand name is always available; business facts are gated. */
export function loadFacts(): FactsFile {
  return factsFile;
}

export function getBrandName(): string {
  return factsFile.brand.name;
}

/**
 * Return a fact value only when verified and non-empty.
 * Never returns TBC, blanks, or unverified values.
 */
export function getFact(key: FactKey | string): string | null {
  const entry = factsFile.facts[key];
  if (!entry) {
    return null;
  }
  if (entry.verified !== true) {
    return null;
  }
  if (entry.value === null || entry.value === undefined) {
    return null;
  }
  const trimmed = String(entry.value).trim();
  if (trimmed === "") {
    return null;
  }
  return trimmed;
}

/** Test helper: evaluate a fact entry without reading the file. */
export function getFactFromEntry(entry: FactEntry | undefined): string | null {
  if (!entry) {
    return null;
  }
  if (entry.verified !== true) {
    return null;
  }
  if (entry.value === null || entry.value === undefined) {
    return null;
  }
  const trimmed = String(entry.value).trim();
  if (trimmed === "") {
    return null;
  }
  return trimmed;
}

export function isFactVerified(key: FactKey | string): boolean {
  return getFact(key) !== null;
}
