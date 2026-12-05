import * as Dialog from "@radix-ui/react-dialog";
import { Download, X } from "lucide-react";
import styles from "./PdfPreview.module.css";
import type { Locale } from "@/lib/locale";
export default function PdfPreview({
  locale,
  preview,
  onClose,
}: {
  locale: Locale;
  preview: { id: string; kind: "cv" | "lettre"; title: string } | null;
  onClose: () => void;
}) {
  return (
    <Dialog.Root
      open={Boolean(preview)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.panel}>
          <div className={styles.header}>
            <Dialog.Title>{preview?.title || "Aperçu du PDF"}</Dialog.Title>
            <div>
              <a
                href={
                  preview
                    ? `/api/documents/${preview.id}/${preview.kind}?locale=${locale}&download`
                    : "#"
                }
                aria-label="Télécharger le PDF"
              >
                <Download size={18} />
              </a>
              <Dialog.Close aria-label="Fermer">
                <X size={20} />
              </Dialog.Close>
            </div>
          </div>
          {preview && (
            <iframe
              title={preview.title}
              src={`/api/documents/${preview.id}/${preview.kind}?locale=${locale}`}
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
