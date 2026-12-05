import * as Dialog from "@radix-ui/react-dialog";
import { Download, X } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
import styles from "./PdfPreview.module.css";

export default function PdfPreview({
  locale,
  preview,
  onClose,
}: {
  locale: Locale;
  preview: { id: string; kind: "cv" | "lettre"; title: string } | null;
  onClose: () => void;
}) {
  const t = uiCopy(locale);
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
            <Dialog.Title>{preview?.title || t.documentsReady}</Dialog.Title>
            <div>
              {preview && (
                <a
                  href={`/api/documents/${preview.id}/${preview.kind}?locale=${locale}&download`}
                  aria-label={t.download(
                    preview.kind === "cv" ? t.cv : t.letter,
                    preview.title,
                  )}
                >
                  <Download size={18} aria-hidden="true" />
                </a>
              )}
              <Dialog.Close aria-label={t.close}>
                <X size={20} aria-hidden="true" />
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
