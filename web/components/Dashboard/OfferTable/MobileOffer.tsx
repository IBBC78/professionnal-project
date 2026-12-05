import { ArrowUpRight } from "lucide-react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
import DocumentActions from "./OfferRow/DocumentActions/DocumentActions";
import { offerDate } from "./OfferRow/OfferRow";
import styles from "./MobileOffer.module.css";

export default function MobileOffer({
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
    <article className={styles.item}>
      <div className={styles.top}>
        <a
          href={offer.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.external(offer.titre)}
        >
          {offer.titre}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <span className={`${styles.status} ${styles[offer.statut]}`}>
          {t.statuses[offer.statut]}
        </span>
      </div>
      <p className={styles.company}>
        {offer.entreprise} · {offer.source}
      </p>
      <p className={styles.meta}>
        {offer.lieu || t.missingPlace}
        <span aria-hidden="true"> · </span>
        {offerDate(offer.ajoutee_le, locale)}
      </p>
      <DocumentActions
        locale={locale}
        offer={offer}
        available={available}
        onRun={onRun}
        onPreview={onPreview}
        busy={busy}
        enabled={enabled}
      />
    </article>
  );
}
