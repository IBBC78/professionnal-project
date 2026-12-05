import { stat } from "node:fs/promises";
import path from "node:path";
import { repoRoot } from "./catalogue";
import type { DocumentKind } from "./types";
export function documentPath(id: string, kind: DocumentKind) {
  return path.join(
    repoRoot,
    "candidatures",
    "offres",
    id,
    kind === "cv" ? "cv.pdf" : "lettre.pdf",
  );
}
export async function documentAvailability(id: string) {
  if (process.env.WORKER_URL) {
    const response = await fetch(
      `${process.env.WORKER_URL.replace(/\/$/, "")}/availability/${id}`,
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
      await stat(documentPath(id, kind));
      result[kind] = true;
    } catch {}
  }
  return result;
}
