import { ArrowUpRight } from "lucide-react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
import DocumentActions from "./DocumentActions/DocumentActions";
import styles from "./OfferRow.module.css";

export function offerDate(value: string, locale: Locale): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? uiCopy(locale).missingDate
    : date.toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
}

export default function OfferRow({
  locale,
  offer,
  available,
  onRun,
  onPreview,
  busy,
  enabled,
}: {
  locale: Locale;
  offer: Offer;
  available: { cv: boolean; lettre: boolean };
  onRun: (action: Job["action"], id?: string) => void;
  onPreview: (preview: {
    id: string;
    kind: "cv" | "lettre";
    title: string;
  }) => void;
  busy: boolean;
  enabled: boolean;
}) {
  const t = uiCopy(locale);
  return (
    <tr className={styles.row}>
      <td className={styles.primary}>
        <div className={styles.offer}>
          <a
            href={offer.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.title}
            aria-label={t.external(offer.titre)}
          >
            {offer.titre}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <span className={styles.company}>
            {offer.entreprise} · {offer.source}
          </span>
        </div>
      </td>
      <td className={styles.place}>{offer.lieu || t.missingPlace}</td>
      <td>
        <span className={`${styles.status} ${styles[offer.statut]}`}>
          {t.statuses[offer.statut]}
        </span>
      </td>
      <td className={styles.date}>{offerDate(offer.ajoutee_le, locale)}</td>
      <td className={styles.actionCell}>
        <DocumentActions
          locale={locale}
          offer={offer}
          available={available}
          onRun={onRun}
          onPreview={onPreview}
          busy={busy}
          enabled={enabled}
        />
      </td>
    </tr>
  );
}
