import { ArrowUpRight, Search } from "lucide-react";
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
    >
      <span className={styles.icon}>
        <Search size={18} />
      </span>
      <span className={styles.copy}>
        <strong>
          {busy ? "Traitement en cours…" : "Rechercher des offres"}
        </strong>
        <small>Exécuter make rechercher</small>
      </span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </button>
  );
}
