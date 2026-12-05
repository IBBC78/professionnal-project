"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, LockKeyhole } from "lucide-react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
import Header from "./Header/Header";
import SearchOffersButton from "./SearchOffersButton/SearchOffersButton";
import OfferToolbar from "./OfferToolbar/OfferToolbar";
import OfferTable from "./OfferTable/OfferTable";
import PdfPreview from "./PdfPreview/PdfPreview";
import styles from "./Dashboard.module.css";

type Availability = Record<string, { cv: boolean; lettre: boolean }>;
type Notice = { text: string; tone: "success" | "error" } | null;

function uniqueOffers(offers: Offer[]): Offer[] {
  const byId = new Map<string, Offer>();
  for (const offer of offers) {
    const previous = byId.get(offer.id);
    if (!previous || offer.ajoutee_le > previous.ajoutee_le)
      byId.set(offer.id, offer);
  }
  return [...byId.values()];
}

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
  const t = uiCopy(locale);
  const [offers, setOffers] = useState(() => uniqueOffers(initialOffers));
  const [availability, setAvailability] = useState(initialAvailability);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("tous");
  const [mode, setMode] = useState<"template" | "codex">("codex");
  const [token, setToken] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);
  const [accessError, setAccessError] = useState("");
  const [job, setJob] = useState<Job | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [refreshError, setRefreshError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [preview, setPreview] = useState<{
    id: string;
    kind: "cv" | "lettre";
    title: string;
  } | null>(null);
  const accessInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const refresh = useCallback(async () => {
    try {
      const response = await fetch(`/api/offres?locale=${locale}`, {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("refresh failed");
      const data = await response.json();
      setOffers(uniqueOffers(data.offers));
      setAvailability(data.availability);
      setRefreshError(false);
    } catch {
      setRefreshError(true);
    }
  }, [locale]);

  useEffect(() => {
    fetch("/api/auth")
      .then((response) => response.json())
      .then((data) => setUnlocked(Boolean(data.authorized)))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!accessOpen) return;
    accessInput.current?.focus();
  }, [accessOpen]);
  useEffect(() => {
    if (!unlocked) return;
    const id = sessionStorage.getItem("active-job");
    if (!id) return;
    fetch(`/api/jobs/${id}`, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((saved) => {
        if (saved?.status === "running") setJob(saved);
        else if (saved) {
          setJob(saved);
          sessionStorage.removeItem("active-job");
          refresh();
        }
      })
      .catch(() => setNotice({ text: t.trackingError, tone: "error" }));
  }, [unlocked, refresh, t.trackingError]);
  useEffect(() => {
    if (!job || job.status !== "running" || !unlocked) return;
    const timer = setInterval(async () => {
      try {
        const response = await fetch(`/api/jobs/${job.id}`, {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("tracking failed");
        const next: Job = await response.json();
        if (next.status !== "running") {
          setJob(next);
          setNotice({
            text:
              next.message && next.message !== "Terminé"
                ? next.message
                : next.status === "success"
                  ? t.jobDone
                  : t.jobFailed,
            tone: next.status === "success" ? "success" : "error",
          });
          sessionStorage.removeItem("active-job");
          await refresh();
        }
      } catch {
        setNotice({ text: t.trackingError, tone: "error" });
      }
    }, 1500);
    return () => clearInterval(timer);
  }, [job, unlocked, refresh, t.jobDone, t.jobFailed, t.trackingError]);

  async function run(action: Job["action"], offerId?: string) {
    if (submitting || job?.status === "running") return;
    if (!unlocked) {
      setAccessOpen(true);
      setNotice({ text: t.accessRequired, tone: "error" });
      return;
    }
    setSubmitting(true);
    setNotice(null);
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
      if (!response.ok) throw new Error(data.error || t.actionError);
      setJob(data);
      sessionStorage.setItem("active-job", data.id);
      setNotice({ text: t.jobStarted, tone: "success" });
    } catch (error) {
      setNotice({
        text: error instanceof Error ? error.message : t.actionError,
        tone: "error",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function unlock(event: React.FormEvent) {
    event.preventDefault();
    setAccessError("");
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await response.json();
      if (!response.ok || !data.authorized)
        throw new Error(data.error || t.accessInvalid);
      setUnlocked(true);
      setToken("");
      setAccessOpen(false);
      setNotice({ text: t.accessSuccess, tone: "success" });
    } catch (error) {
      setAccessError(error instanceof Error ? error.message : t.accessError);
    }
  }

  const filtered = offers.filter(
    (offer) =>
      (status === "tous" || offer.statut === status) &&
      `${offer.titre} ${offer.entreprise} ${offer.lieu}`
        .toLocaleLowerCase(locale)
        .includes(query.toLocaleLowerCase(locale)),
  );
  const busy = submitting || job?.status === "running";
  return (
    <main className={styles.page} lang={locale}>
      <div className={styles.shell}>
        <Header
          locale={locale}
          unlocked={unlocked}
          actionsEnabled={actionsEnabled}
          accessOpen={accessOpen}
          onUnlock={() => setAccessOpen((open) => !open)}
        />
        {accessOpen && !unlocked && actionsEnabled && (
          <form id="access-form" className={styles.access} onSubmit={unlock}>
            <label htmlFor="access-key">{t.accessKey}</label>
            <input
              ref={accessInput}
              id="access-key"
              type="password"
              autoComplete="off"
              placeholder={t.keyPlaceholder}
              value={token}
              onChange={(event) => setToken(event.target.value)}
              aria-invalid={Boolean(accessError)}
              aria-describedby={accessError ? "access-error" : undefined}
            />
            <button type="submit">
              <LockKeyhole size={15} aria-hidden="true" />
              {t.activate}
            </button>
            {accessError && (
              <p id="access-error" role="alert">
                {accessError}
              </p>
            )}
          </form>
        )}
        <section className={styles.context} aria-labelledby="page-title">
          <div className={styles.contextCopy}>
            <div className={styles.titleLine}>
              <h1 id="page-title">{t.title}</h1>
              <span>{t.offersCount(offers.length)}</span>
            </div>
            <p>{t.subtitle}</p>
          </div>
          <SearchOffersButton
            locale={locale}
            onClick={() => run("rechercher")}
            busy={busy}
            searching={job?.status === "running" && job.action === "rechercher"}
            enabled={actionsEnabled && unlocked}
            available={actionsEnabled}
            onUnlock={() => setAccessOpen(true)}
          />
        </section>
        {!actionsEnabled && (
          <p className={styles.systemNotice} role="status">
            {t.accessUnavailable}
          </p>
        )}
        {notice && (
          <p
            className={`${styles.notice} ${styles[notice.tone]}`}
            role={notice.tone === "error" ? "alert" : "status"}
          >
            <Check size={16} aria-hidden="true" />
            {notice.text}
          </p>
        )}
        {job?.status === "running" && (
          <p className={styles.working} role="status">
            {t.running(job.action)}{" "}
            {job.offerId
              ? offers.find((offer) => offer.id === job.offerId)?.entreprise
              : ""}
          </p>
        )}
        {refreshError && (
          <div className={styles.refresh} role="alert">
            {t.refreshError}{" "}
            <button type="button" onClick={refresh}>
              {t.retry}
            </button>
          </div>
        )}
        <section className={styles.catalogue} aria-label={t.title}>
          <OfferToolbar
            locale={locale}
            query={query}
            onQuery={setQuery}
            status={status}
            onStatus={setStatus}
            count={filtered.length}
            mode={mode}
            onMode={setMode}
          />
          {!unlocked && actionsEnabled && (
            <p className={styles.lockedHint}>
              <LockKeyhole size={15} aria-hidden="true" />
              {t.accessRequired}
            </p>
          )}
          <OfferTable
            locale={locale}
            offers={filtered}
            allCount={offers.length}
            availability={availability}
            onRun={run}
            onPreview={setPreview}
            busy={busy}
            enabled={actionsEnabled && unlocked}
            onClear={() => {
              setQuery("");
              setStatus("tous");
            }}
          />
        </section>
        <p className={styles.draft}>{t.draft}</p>
      </div>
      <PdfPreview
        locale={locale}
        preview={preview}
        onClose={() => setPreview(null)}
      />
    </main>
  );
}
