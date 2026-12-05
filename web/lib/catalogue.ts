import { readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import type { Offer } from "./types";
export const repoRoot = path.resolve(process.cwd(), "..");
const offerSchema = z.object({
  id: z.string().regex(/^[a-f0-9]{12}$/),
  titre: z.string(),
  entreprise: z.string(),
  lieu: z.string(),
  url: z.url(),
  source: z.string(),
  statut: z.enum(["a_etudier", "retenue", "postulee", "ecartee"]),
  ajoutee_le: z.string(),
});
export async function getOffers(): Promise<Offer[]> {
  if (process.env.WORKER_URL) {
    const response = await fetch(
      `${process.env.WORKER_URL.replace(/\/$/, "")}/offers`,
      {
        headers: { authorization: `Bearer ${process.env.WORKER_TOKEN || ""}` },
        cache: "no-store",
      },
    );
    if (!response.ok) throw new Error("Catalogue du worker indisponible");
    return z.array(offerSchema).parse(await response.json());
  }
  const raw = await readFile(
    path.join(repoRoot, "offres/catalogue.json"),
    "utf8",
  );
  return z.array(offerSchema).parse(JSON.parse(raw));
}
export async function getOffer(id: string) {
  return (await getOffers()).find((offer) => offer.id === id);
}
