import { stat } from "node:fs/promises";
import path from "node:path";
import { repoRoot } from "./catalogue";
import type { DocumentKind } from "./types";
import type { Locale } from "./locale";

export function documentPath(id: string, kind: DocumentKind, locale: Locale) {
  return path.join(
    repoRoot,
    "candidatures",
    "offres",
    id,
    locale,
    kind === "cv" ? "cv.pdf" : "lettre.pdf",
  );
}
export async function documentAvailability(id: string, locale: Locale) {
  if (process.env.WORKER_URL) {
    const response = await fetch(
      `${process.env.WORKER_URL.replace(/\/$/, "")}/availability/${id}?locale=${locale}`,
      {
        headers: { authorization: `Bearer ${process.env.WORKER_TOKEN || ""}` },
        cache: "no-store",
      },
    );
    if (response.ok)
      return (await response.json()) as { cv: boolean; lettre: boolean };
  }
  const result = { cv: false, lettre: false };
  for (const kind of ["cv", "lettre"] as const) {
    try {
      await stat(documentPath(id, kind, locale));
      result[kind] = true;
    } catch {}
  }
  return result;
}
