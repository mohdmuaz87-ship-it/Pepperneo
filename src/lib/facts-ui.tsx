import type { ReactNode } from "react";
import { getFact } from "./facts";

/**
 * Show children only when every listed fact is verified.
 * Use for [IF key] and [IF key + other] blocks from page-copy.
 */
export function IfFacts({
  allOf,
  children,
}: {
  allOf: string[];
  children: ReactNode | ((values: Record<string, string>) => ReactNode);
}) {
  const values: Record<string, string> = {};
  for (const key of allOf) {
    const value = getFact(key);
    if (value === null) {
      return null;
    }
    values[key] = value;
  }
  return <>{typeof children === "function" ? children(values) : children}</>;
}

/**
 * Show children when at least one listed fact is verified.
 * Passes only the verified values into the render function.
 */
export function IfAnyFact({
  anyOf,
  children,
}: {
  anyOf: string[];
  children: ReactNode | ((values: Record<string, string>) => ReactNode);
}) {
  const values: Record<string, string> = {};
  for (const key of anyOf) {
    const value = getFact(key);
    if (value !== null) {
      values[key] = value;
    }
  }
  if (Object.keys(values).length === 0) {
    return null;
  }
  return <>{typeof children === "function" ? children(values) : children}</>;
}

/** Replace {{key}} tokens; returns null if any token is unverified. */
export function fillFactTemplate(template: string): string | null {
  const keys = [...template.matchAll(/\{\{(\w+)\}\}/g)].map((match) => match[1]);
  const values: Record<string, string> = {};
  for (const key of keys) {
    const value = getFact(key);
    if (value === null) {
      return null;
    }
    values[key] = value;
  }
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => values[key]);
}
