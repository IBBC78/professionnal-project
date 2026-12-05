import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import styles from "./Header.module.css";
export default function Header({
  count,
  onSearch,
  busy,
  enabled,
}: {
  count: number;
  onSearch: () => void;
  busy: boolean;
  enabled: boolean;
}) {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        <span className={styles.mark}>
          a<span>.</span>
        </span>
        <span>
          atelier<span className={styles.brandLight}>candidatures</span>
        </span>
      </Link>
      <div className={styles.right}>
        <span className={styles.live}>
          <i />
          {count} offres suivies
        </span>
        <button
          className={styles.search}
          onClick={onSearch}
          disabled={busy || !enabled}
        >
          <Search size={16} />
          <span>Rechercher des offres</span>
          <ArrowUpRight size={16} />
        </button>
      </div>
    </header>
  );
}
