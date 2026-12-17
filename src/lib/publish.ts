import { notFound } from "next/navigation";
import { getPageByPath, isPagePublished } from "./pages";

/** Return 404 when the page is missing or its publish conditions fail. */
export function assertPagePublished(path: string): void {
  const page = getPageByPath(path);
  if (!page || !isPagePublished(page)) {
    notFound();
  }
}
