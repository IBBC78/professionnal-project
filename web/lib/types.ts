import type { Locale } from "./locale";
export type Offer = {
  id: string;
  titre: string;
  entreprise: string;
  lieu: string;
  url: string;
  source: string;
  statut: "a_etudier" | "retenue" | "postulee" | "ecartee";
  ajoutee_le: string;
};
export type DocumentKind = "cv" | "lettre";
export type Job = {
  id: string;
  action: "rechercher" | "cv" | "lettre" | "pdf";
  offerId?: string;
  mode?: "template" | "codex";
  locale?: Locale;
  status: "running" | "success" | "error";
  message?: string;
  startedAt: string;
  finishedAt?: string;
};
