import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/locale";
import styles from "./Header.module.css";
export default function Header({
  locale,
  count,
  onSearch,
  busy,
  enabled,
}: {
  locale: Locale;
  count: number;
  onSearch: () => void;
  busy: boolean;
  enabled: boolean;
}) {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href={`/${locale}`}>
        <span className={styles.mark}>
          a<span>.</span>
        </span>
        <span>
          atelier<span className={styles.brandLight}>candidatures</span>
        </span>
      </Link>
      <div className={styles.right}>
        <nav className={styles.languages} aria-label="Langue des documents">
          <Link href="/fr" aria-current={locale === "fr" ? "page" : undefined}>
            FR
          </Link>
          <Link href="/en" aria-current={locale === "en" ? "page" : undefined}>
            EN
          </Link>
        </nav>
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
