import Link from "next/link";
import { Check, LockKeyhole } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/lib/ui-copy";
import styles from "./Header.module.css";

export default function Header({
  locale,
  unlocked,
  actionsEnabled,
  accessOpen,
  onUnlock,
}: {
  locale: Locale;
  unlocked: boolean;
  actionsEnabled: boolean;
  accessOpen: boolean;
  onUnlock: () => void;
}) {
  const t = uiCopy(locale);
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href={`/${locale}`}>
        <span className={styles.mark}>
          A<span>.</span>
        </span>
        <span>{t.brand}</span>
      </Link>
      <div className={styles.right}>
        <nav className={styles.languages} aria-label={t.language}>
          <Link href="/fr" aria-current={locale === "fr" ? "page" : undefined}>
            FR
          </Link>
          <Link href="/en" aria-current={locale === "en" ? "page" : undefined}>
            EN
          </Link>
        </nav>
        {actionsEnabled &&
          (unlocked ? (
            <span className={styles.active}>
              <Check size={16} aria-hidden="true" />
              {t.accessActive}
            </span>
          ) : (
            <button
              type="button"
              className={styles.unlock}
              onClick={onUnlock}
              aria-expanded={accessOpen}
              aria-controls="access-form"
            >
              <LockKeyhole size={16} aria-hidden="true" />
              {t.unlock}
            </button>
          ))}
      </div>
    </header>
  );
}
