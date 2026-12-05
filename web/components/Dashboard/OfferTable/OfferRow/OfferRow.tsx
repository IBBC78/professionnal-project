import { ArrowUpRight } from "lucide-react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import DocumentActions from "./DocumentActions/DocumentActions";
import styles from "./OfferRow.module.css";
const labels: Record<Offer["statut"], string> = {
  a_etudier: "À étudier",
  retenue: "Retenue",
  postulee: "Postulée",
  ecartee: "Écartée",
};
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
  return (
    <tr className={styles.row}>
      <td className={styles.primary}>
        <div className={styles.offer}>
          <span className={styles.avatar}>
            {offer.entreprise.slice(0, 2).toUpperCase()}
          </span>
          <div>
            <a
              href={offer.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.title}
            >
              {offer.titre}
              <ArrowUpRight size={14} />
            </a>
            <span className={styles.company}>
              {offer.entreprise} · {offer.source}
            </span>
          </div>
        </div>
      </td>
      <td className={styles.place} data-label="Lieu">
        {offer.lieu}
      </td>
      <td data-label="Statut">
        <span className={`${styles.status} ${styles[offer.statut]}`}>
          {labels[offer.statut]}
        </span>
      </td>
      <td className={styles.date} data-label="Ajoutée">
        {new Date(offer.ajoutee_le).toLocaleDateString(
          locale === "fr" ? "fr-FR" : "en-GB",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          },
        )}
      </td>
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
