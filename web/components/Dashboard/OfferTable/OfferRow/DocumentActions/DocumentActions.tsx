import { Download, Eye, FilePlus2, FileText, FileUser } from "lucide-react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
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
  const t = uiCopy(locale);
  const locked = !enabled;
  const disabled = busy || locked;
  return (
    <div className={styles.actions}>
      <div className={styles.generate} aria-label={t.generate}>
        <button
          className={styles.primary}
          type="button"
          disabled={disabled}
          title={locked ? t.accessRequired : undefined}
          aria-label={t.generateDossier(offer.entreprise)}
          onClick={() => onRun("pdf", offer.id)}
        >
          <FilePlus2 size={16} aria-hidden="true" />
          {t.dossier}
        </button>
        <button
          type="button"
          disabled={disabled}
          title={locked ? t.accessRequired : undefined}
          aria-label={t.generateCv(offer.entreprise)}
          onClick={() => onRun("cv", offer.id)}
        >
          <FileUser size={16} aria-hidden="true" />
          {t.cv}
        </button>
        <button
          type="button"
          disabled={disabled}
          title={locked ? t.accessRequired : undefined}
          aria-label={t.generateLetter(offer.entreprise)}
          onClick={() => onRun("lettre", offer.id)}
        >
          <FileText size={16} aria-hidden="true" />
          {t.letter}
        </button>
      </div>
      {(available.cv || available.lettre) && (
        <div className={styles.documents}>
          <span className={styles.documentsLabel}>{t.documentsReady}</span>
          {(["cv", "lettre"] as const)
            .filter((kind) => available[kind])
            .map((kind) => (
              <div key={kind} className={styles.document}>
                <span className={styles.ready}>
                  {kind === "cv" ? t.cvReady : t.letterReady}
                </span>
                {enabled ? (
                  <>
                    <button
                      type="button"
                      aria-label={t.preview(
                        kind === "cv" ? t.cv : t.letter,
                        offer.entreprise,
                      )}
                      onClick={() =>
                        onPreview({
                          id: offer.id,
                          kind,
                          title: `${kind === "cv" ? t.cv : t.letter} · ${offer.entreprise}`,
                        })
                      }
                    >
                      <Eye size={16} aria-hidden="true" />
                    </button>
                    <a
                      aria-label={t.download(
                        kind === "cv" ? t.cv : t.letter,
                        offer.entreprise,
                      )}
                      href={`/api/documents/${offer.id}/${kind}?locale=${locale}&download`}
                    >
                      <Download size={16} aria-hidden="true" />
                    </a>
                  </>
                ) : (
                  <span className={styles.locked}>{t.unlock}</span>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
