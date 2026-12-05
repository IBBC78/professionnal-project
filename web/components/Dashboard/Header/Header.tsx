import Link from "next/link";
import type { Locale } from "@/lib/locale";
import styles from "./Header.module.css";
export default function Header({ locale }: { locale: Locale; count: number }) {
  return (
    <header className={styles.header}>
      <Link
        className={styles.brand}
        href={`/${locale}`}
        aria-label="Atelier candidatures, accueil"
      >
        <span className={styles.mark}>
          A<span>.</span>
        </span>
        <span>
          atelier <strong>candidatures</strong>
        </span>
      </Link>
      <nav className={styles.languages} aria-label="Langue des documents">
        <Link href="/fr" aria-current={locale === "fr" ? "page" : undefined}>
          FR
        </Link>
        <Link href="/en" aria-current={locale === "en" ? "page" : undefined}>
          EN
        </Link>
      </nav>
    </header>
  );
}
