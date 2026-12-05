import { Filter, Search } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
import styles from "./OfferToolbar.module.css";

export default function OfferToolbar({
  locale,
  query,
  onQuery,
  status,
  onStatus,
  count,
  mode,
  onMode,
}: {
  locale: Locale;
  query: string;
  onQuery: (value: string) => void;
  status: string;
  onStatus: (value: string) => void;
  count: number;
  mode: "template" | "codex";
  onMode: (mode: "template" | "codex") => void;
}) {
  const t = uiCopy(locale);
  return (
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <Search size={16} aria-hidden="true" />
        <input
          aria-label={t.searchLabel}
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder={t.searchPlaceholder}
        />
      </label>
      <label className={styles.filter}>
        <Filter size={16} aria-hidden="true" />
        <span className={styles.visuallyHidden}>{t.filter}</span>
        <select
          value={status}
          aria-label={t.filter}
          onChange={(event) => onStatus(event.target.value)}
        >
          <option value="tous">{t.all}</option>
          {(Object.keys(t.statuses) as Array<keyof typeof t.statuses>).map(
            (key) => (
              <option key={key} value={key}>
                {t.statuses[key]}
              </option>
            ),
          )}
        </select>
      </label>
      <fieldset className={styles.mode}>
        <legend>{t.mode}</legend>
        <div>
          <button
            type="button"
            aria-pressed={mode === "template"}
            onClick={() => onMode("template")}
          >
            {t.quick}
          </button>
          <button
            type="button"
            aria-pressed={mode === "codex"}
            onClick={() => onMode("codex")}
          >
            {t.codex}
          </button>
        </div>
      </fieldset>
      <span className={styles.count}>{t.results(count)}</span>
      <p className={styles.hint}>
        {mode === "template" ? t.quickHelp : t.codexHelp}
      </p>
    </div>
  );
}
