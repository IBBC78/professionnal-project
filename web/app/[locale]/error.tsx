"use client";
import { usePathname } from "next/navigation";
import { uiCopy } from "@/lib/ui-copy";
export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const locale = usePathname().startsWith("/en") ? "en" : "fr";
  const t = uiCopy(locale);
  return (
    <main
      lang={locale}
      style={{ maxWidth: 760, margin: "80px auto", padding: "0 24px" }}
      role="alert"
    >
      <h1 style={{ font: "400 34px Georgia, serif" }}>
        {locale === "fr"
          ? "Impossible de charger les offres"
          : "Could not load offers"}
      </h1>
      <p>
        {locale === "fr"
          ? "Le catalogue est momentanément indisponible."
          : "The catalogue is temporarily unavailable."}
      </p>
      <button
        type="button"
        onClick={reset}
        style={{
          border: 0,
          borderRadius: 6,
          padding: "12px 16px",
          background: "#4b3025",
          color: "white",
        }}
      >
        {t.retry}
      </button>
    </main>
  );
}
