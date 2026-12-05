import { LoaderCircle, Search } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
import styles from "./SearchOffersButton.module.css";

export default function SearchOffersButton({
  locale,
  onClick,
  busy,
  searching,
  enabled,
  available,
  onUnlock,
}: {
  locale: Locale;
  onClick: () => void;
  busy: boolean;
  searching: boolean;
  enabled: boolean;
  available: boolean;
  onUnlock: () => void;
}) {
  const t = uiCopy(locale);
  return (
    <button
      className={styles.button}
      type="button"
      onClick={enabled ? onClick : onUnlock}
      disabled={busy || !available}
      title={!enabled && available ? t.accessRequired : undefined}
    >
      {searching ? (
        <LoaderCircle size={17} className={styles.spin} aria-hidden="true" />
      ) : (
        <Search size={17} aria-hidden="true" />
      )}
      {searching ? t.searchingOffers : t.searchOffers}
    </button>
  );
}
