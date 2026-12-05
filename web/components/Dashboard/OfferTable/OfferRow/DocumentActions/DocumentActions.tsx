import { FileText, Download, Eye } from "lucide-react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import styles from "./DocumentActions.module.css";
export default function DocumentActions({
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
    <div className={styles.actions}>
      <div className={styles.generate}>
        <button
          disabled={busy || !enabled}
          onClick={() => onRun("cv", offer.id)}
        >
          Préparer le CV
        </button>
        <button
          disabled={busy || !enabled}
          onClick={() => onRun("lettre", offer.id)}
        >
          Préparer la lettre
        </button>
        <button
          className={styles.pdf}
          disabled={busy || !enabled}
          onClick={() => onRun("pdf", offer.id)}
        >
          <FileText size={14} /> Dossier PDF
        </button>
      </div>
      {(available.cv || available.lettre) && (
        <div className={styles.documents}>
          {(["cv", "lettre"] as const)
            .filter((kind) => available[kind])
            .map((kind) => (
              <div key={kind} className={styles.document}>
                <span>{kind === "cv" ? "CV prêt" : "Lettre prête"}</span>
                <button
                  aria-label={`Voir ${kind === "cv" ? "le CV" : "la lettre"} pour ${offer.entreprise}`}
                  onClick={() =>
                    onPreview({
                      id: offer.id,
                      kind,
                      title: `${kind === "cv" ? "CV" : "Lettre de motivation"} · ${offer.entreprise}`,
                    })
                  }
                >
                  <Eye size={14} />
                </button>
                <a
                  aria-label={`Télécharger ${kind === "cv" ? "le CV" : "la lettre"} pour ${offer.entreprise}`}
                  href={`/api/documents/${offer.id}/${kind}?locale=${locale}&download`}
                >
                  <Download size={14} />
                </a>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
