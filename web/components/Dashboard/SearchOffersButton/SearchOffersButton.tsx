import { ArrowRight, Search } from "lucide-react";
import styles from "./SearchOffersButton.module.css";
export default function SearchOffersButton({
  onClick,
  busy,
  enabled,
}: {
  onClick: () => void;
  busy: boolean;
  enabled: boolean;
}) {
  return (
    <button
      className={styles.button}
      type="button"
      onClick={onClick}
      disabled={!enabled || busy}
      title={
        !enabled
          ? "Activez les actions plus bas pour lancer une recherche"
          : undefined
      }
    >
      <Search size={16} aria-hidden="true" />
      <span>{busy ? "Recherche en cours…" : "Rechercher des offres"}</span>
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  );
}
