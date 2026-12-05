import Link from "next/link";
import type { Locale } from "@/lib/locale";
import styles from "./Header.module.css";
export default function Header({
  locale,
  count,
}: {
  locale: Locale;
  count: number;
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
      </div>
    </header>
  );
}
