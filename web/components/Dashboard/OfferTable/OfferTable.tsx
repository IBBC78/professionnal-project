import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import type { Job, Offer } from "@/lib/types";
import type { Locale } from "@/lib/locale";
import OfferRow from "./OfferRow/OfferRow";
import styles from "./OfferTable.module.css";
export default function OfferTable({
  locale,
  offers,
  availability,
  onRun,
  onPreview,
  busy,
  enabled,
}: {
  locale: Locale;
  offers: Offer[];
  availability: Record<string, { cv: boolean; lettre: boolean }>;
  onRun: (action: Job["action"], id?: string) => void;
  onPreview: (preview: {
    id: string;
    kind: "cv" | "lettre";
    title: string;
  }) => void;
  busy: boolean;
  enabled: boolean;
}) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: "ajoutee_le", desc: true },
  ]);
  const columns = useMemo(
    () => [
      { accessorKey: "titre", header: "OFFRE" },
      { accessorKey: "lieu", header: "LOCALISATION" },
      { accessorKey: "statut", header: "STATUT" },
      { accessorKey: "ajoutee_le", header: "AJOUTÉE LE" },
    ],
    [],
  );
  const table = useReactTable({
    data: offers,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  return (
    <div className={styles.frame}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {table.getHeaderGroups()[0].headers.map((header) => (
                <th key={header.id}>
                  <button onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}{" "}
                    <span>
                      {header.column.getIsSorted() === "asc"
                        ? "↑"
                        : header.column.getIsSorted() === "desc"
                          ? "↓"
                          : ""}
                    </span>
                  </button>
                </th>
              ))}
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <OfferRow
                locale={locale}
                key={row.original.id}
                offer={row.original}
                available={
                  availability[row.original.id] || { cv: false, lettre: false }
                }
                onRun={onRun}
                onPreview={onPreview}
                busy={busy}
                enabled={enabled}
              />
            ))}
          </tbody>
        </table>
      </div>
      {offers.length === 0 && (
        <div className={styles.empty}>
          Aucune offre ne correspond à cette recherche.
        </div>
      )}
    </div>
  );
}
