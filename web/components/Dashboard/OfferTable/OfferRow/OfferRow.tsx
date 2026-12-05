import { ArrowUpRight } from "lucide-react";
import type { Job, Offer } from "@/lib/types";
import DocumentActions from "./DocumentActions/DocumentActions";
import styles from "./OfferRow.module.css";
const labels: Record<Offer["statut"], string> = {
  a_etudier: "À étudier",
  retenue: "Retenue",
  postulee: "Postulée",
  ecartee: "Écartée",
};
export default function OfferRow({
  offer,
  available,
  onRun,
  onPreview,
  busy,
  enabled,
}: {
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
      <td>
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
      <td className={styles.place}>{offer.lieu}</td>
      <td>
        <span className={`${styles.status} ${styles[offer.statut]}`}>
          {labels[offer.statut]}
        </span>
      </td>
      <td className={styles.date}>
        {new Date(offer.ajoutee_le).toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </td>
      <td>
        <DocumentActions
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
