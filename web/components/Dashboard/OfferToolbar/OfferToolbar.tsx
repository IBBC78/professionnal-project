import { Search } from "lucide-react";
import styles from "./OfferToolbar.module.css";
export default function OfferToolbar({
  query,
  onQuery,
  status,
  onStatus,
  count,
  mode,
  onMode,
}: {
  query: string;
  onQuery: (value: string) => void;
  status: string;
  onStatus: (value: string) => void;
  count: number;
  mode: "template" | "codex";
  onMode: (mode: "template" | "codex") => void;
}) {
  return (
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <Search size={17} aria-hidden="true" />
        <input
          aria-label="Rechercher une offre"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Poste, entreprise ou lieu"
        />
      </label>
      <label className={styles.field}>
        <span>Statut</span>
        <select
          value={status}
          onChange={(event) => onStatus(event.target.value)}
        >
          <option value="tous">Tous</option>
          <option value="a_etudier">À étudier</option>
          <option value="retenue">Retenues</option>
          <option value="postulee">Postulées</option>
          <option value="ecartee">Écartées</option>
        </select>
      </label>
      <label className={styles.field}>
        <span>Préparation</span>
        <select
          value={mode}
          onChange={(event) =>
            onMode(event.target.value as "template" | "codex")
          }
        >
          <option value="template">Rapide</option>
          <option value="codex">Personnalisée</option>
        </select>
      </label>
      <span className={styles.count}>
        {count} résultat{count > 1 ? "s" : ""}
      </span>
    </div>
  );
}
