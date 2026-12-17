/**
 * Site-wide indexability gate from SITE_INDEXABLE.
 * Stays false until the owner clears the launch checklist.
 * Unset / empty / any value other than "true" means not indexable.
 */
export function isSiteIndexable(
  value: string | undefined = process.env.SITE_INDEXABLE,
): boolean {
  return value?.trim().toLowerCase() === "true";
}
