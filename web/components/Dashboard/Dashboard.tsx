"use client";
import { useCallback, useEffect, useState } from "react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import Header from "./Header/Header";
import SearchOffersButton from "./SearchOffersButton/SearchOffersButton";
import OfferToolbar from "./OfferToolbar/OfferToolbar";
import OfferTable from "./OfferTable/OfferTable";
import PdfPreview from "./PdfPreview/PdfPreview";
import styles from "./Dashboard.module.css";
type Availability = Record<string, { cv: boolean; lettre: boolean }>;
export default function Dashboard({
  locale,
  initialOffers,
  initialAvailability,
  actionsEnabled,
}: {
  locale: Locale;
  initialOffers: Offer[];
  initialAvailability: Availability;
  actionsEnabled: boolean;
}) {
  const [offers, setOffers] = useState(initialOffers),
    [availability, setAvailability] = useState(initialAvailability),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState("tous"),
    [mode, setMode] = useState<"template" | "codex">("codex"),
    [token, setToken] = useState(""),
    [unlocked, setUnlocked] = useState(false),
    [job, setJob] = useState<Job | null>(null),
    [notice, setNotice] = useState(""),
    [preview, setPreview] = useState<{
      id: string;
      kind: "cv" | "lettre";
      title: string;
    } | null>(null);
  const refresh = useCallback(async () => {
    try {
      const response = await fetch(`/api/offres?locale=${locale}`, {
        cache: "no-store",
      });
      if (response.ok) {
        const data = await response.json();
        setOffers(data.offers);
        setAvailability(data.availability);
      }
    } catch {}
  }, [locale]);
  useEffect(() => {
    fetch("/api/auth")
      .then((response) => response.json())
      .then((data) => setUnlocked(Boolean(data.authorized)))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!unlocked) return;
    const id = sessionStorage.getItem("active-job");
    if (id) {
      fetch(`/api/jobs/${id}`, { cache: "no-store" })
        .then((response) => (response.ok ? response.json() : null))
        .then((saved) => {
          if (saved?.status === "running") setJob(saved);
          else sessionStorage.removeItem("active-job");
        })
        .catch(() => {});
    }
  }, [unlocked]);
  useEffect(() => {
    if (!job || job.status !== "running" || !unlocked) return;
    const timer = setInterval(async () => {
      try {
        const response = await fetch(`/api/jobs/${job.id}`, {
          cache: "no-store",
        });
        if (!response.ok) {
          setJob({
            ...job,
            status: "error",
            message: "Suivi de la tâche indisponible. Relancez la génération.",
          });
          setNotice("Suivi de la tâche indisponible. Relancez la génération.");
          sessionStorage.removeItem("active-job");
          return;
        }
        const next: Job = await response.json();
        setJob(next);
        if (next.status !== "running") {
          setNotice(
            next.status === "success"
              ? next.message && next.message !== "Terminé"
                ? next.message
                : "Opération terminée."
              : next.message || "La commande a échoué.",
          );
          sessionStorage.removeItem("active-job");
          refresh();
        }
      } catch {}
    }, 1500);
    return () => clearInterval(timer);
  }, [job, unlocked, refresh]);
  async function run(action: Job["action"], offerId?: string) {
    if (!unlocked) {
      setNotice("Déverrouillez les actions avec votre clé d’accès.");
      return;
    }
    setNotice("");
    try {
      const response = await fetch("/api/actions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action,
          offerId,
          mode: action === "rechercher" ? "template" : mode,
          locale,
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Impossible de lancer la commande.");
      setJob(data);
      sessionStorage.setItem("active-job", data.id);
      setNotice("Commande lancée.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Erreur inconnue.");
    }
  }
  async function unlock(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const data = await response.json();
    setUnlocked(Boolean(data.authorized));
    setNotice(
      data.authorized
        ? "Actions déverrouillées."
        : data.error || "Clé invalide.",
    );
    if (data.authorized) setToken("");
  }
  const filtered = offers.filter(
    (offer) =>
      (status === "tous" || offer.statut === status) &&
      `${offer.titre} ${offer.entreprise} ${offer.lieu}`
        .toLocaleLowerCase("fr")
        .includes(query.toLocaleLowerCase("fr")),
  );
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <Header locale={locale} count={offers.length} />
        <section className={styles.intro}>
          <div>
            <span className={styles.eyebrow}>ESPACE DE TRAVAIL / 01</span>
            <h1>
              Vos opportunités,
              <br />
              <em>au même endroit.</em>
            </h1>
            <p>
              Suivez les offres et préparez chaque dossier de candidature en
              quelques gestes.
            </p>
          </div>
          <div className={styles.metric}>
            <span>{offers.length.toString().padStart(2, "0")}</span>
            <small>offres dans votre sélection</small>
          </div>
        </section>
        <section className={styles.workspace}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.eyebrow}>VOTRE SÉLECTION</span>
              <h2>
                Offres repérées <span>{offers.length}</span>
              </h2>
            </div>
            <div className={styles.sectionControls}>
              <SearchOffersButton
                onClick={() => run("rechercher")}
                busy={job?.status === "running"}
                enabled={actionsEnabled}
              />
              <form className={styles.access} onSubmit={unlock}>
                <label htmlFor="access-key">
                  {unlocked ? "Actions déverrouillées" : "Clé d’accès"}
                </label>
                {!unlocked && (
                  <>
                    <input
                      id="access-key"
                      type="password"
                      autoComplete="off"
                      placeholder="Clé privée"
                      value={token}
                      onChange={(event) => setToken(event.target.value)}
                    />
                    <button type="submit">Ouvrir</button>
                  </>
                )}
              </form>
            </div>
          </div>
          {!actionsEnabled && (
            <p className={styles.notice}>
              Les actions sont indisponibles. Configurez DASHBOARD_TOKEN
              {typeof window !== "undefined"
                ? " et, sur Vercel, WORKER_URL"
                : ""}
              .
            </p>
          )}
          {notice && (
            <p role="status" className={styles.notice}>
              {notice}
            </p>
          )}
          {job?.status === "running" && (
            <p role="status" className={styles.working}>
              Traitement en cours : {job.action}
              {job.offerId ? " pour cette offre" : ""}…
            </p>
          )}
          <OfferToolbar
            query={query}
            onQuery={setQuery}
            status={status}
            onStatus={setStatus}
            count={filtered.length}
            mode={mode}
            onMode={setMode}
          />
          <OfferTable
            locale={locale}
            offers={filtered}
            availability={availability}
            onRun={run}
            onPreview={setPreview}
            busy={job?.status === "running"}
            enabled={actionsEnabled && unlocked}
          />
        </section>
        <footer className={styles.footer}>
          <span>ATELIER · CANDIDATURES</span>
          <span>Un dossier à la fois, bien préparé.</span>
        </footer>
      </div>
      <PdfPreview
        locale={locale}
        preview={preview}
        onClose={() => setPreview(null)}
      />
    </main>
  );
}
