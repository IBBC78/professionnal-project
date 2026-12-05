import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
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
import { uiCopy } from "@/lib/ui-copy";
import OfferRow from "./OfferRow/OfferRow";
import MobileOffer from "./MobileOffer";
import styles from "./OfferTable.module.css";

export default function OfferTable({
  locale,
  offers,
  allCount,
  availability,
  onRun,
  onPreview,
  busy,
  enabled,
  onClear,
}: {
  locale: Locale;
  offers: Offer[];
  allCount: number;
  availability: Record<string, { cv: boolean; lettre: boolean }>;
  onRun: (action: Job["action"], id?: string) => void;
  onPreview: (preview: {
    id: string;
    kind: "cv" | "lettre";
    title: string;
  }) => void;
  busy: boolean;
  enabled: boolean;
  onClear: () => void;
}) {
  const t = uiCopy(locale);
  const [sorting, setSorting] = useState<SortingState>([
    { id: "ajoutee_le", desc: true },
  ]);
  const columns = useMemo(
    () => [
      { accessorKey: "titre", header: t.offer },
      { accessorKey: "lieu", header: t.location },
      { accessorKey: "statut", header: t.status },
      { accessorKey: "ajoutee_le", header: t.added },
    ],
    [t.offer, t.location, t.status, t.added],
  );
  const table = useReactTable({
    data: offers,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  const currentSort = sorting[0] || { id: "ajoutee_le", desc: true };
  const common = { locale, availability, onRun, onPreview, busy, enabled };
  return (
    <div className={styles.frame}>
      {offers.length > 0 && (
        <div className={styles.mobileSort}>
          <label>
            {t.sortBy}
            <select
              value={currentSort.id}
              onChange={(event) =>
                setSorting([{ id: event.target.value, desc: currentSort.desc }])
              }
            >
              {columns.map((column) => (
                <option value={column.accessorKey} key={column.accessorKey}>
                  {column.header}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            aria-label={t.sortOrder}
            onClick={() =>
              setSorting([{ id: currentSort.id, desc: !currentSort.desc }])
            }
          >
            {currentSort.desc ? (
              <ArrowDown size={16} aria-hidden="true" />
            ) : (
              <ArrowUp size={16} aria-hidden="true" />
            )}
            {currentSort.desc ? t.descending : t.ascending}
          </button>
        </div>
      )}
      {offers.length > 0 && (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                {table.getHeaderGroups()[0].headers.map((header) => {
                  const direction = header.column.getIsSorted();
                  return (
                    <th
                      key={header.id}
                      aria-sort={
                        direction === "asc"
                          ? "ascending"
                          : direction === "desc"
                            ? "descending"
                            : "none"
                      }
                    >
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        {direction === "asc" ? (
                          <ArrowUp size={14} aria-hidden="true" />
                        ) : direction === "desc" ? (
                          <ArrowDown size={14} aria-hidden="true" />
                        ) : (
                          <ArrowUpDown size={14} aria-hidden="true" />
                        )}
                      </button>
                    </th>
                  );
                })}
                <th>{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <OfferRow
                  key={row.original.id}
                  offer={row.original}
                  available={
                    availability[row.original.id] || {
                      cv: false,
                      lettre: false,
                    }
                  }
                  {...common}
                />
              ))}
            </tbody>
          </table>
          <div className={styles.mobileList}>
            {table.getRowModel().rows.map((row) => (
              <MobileOffer
                key={row.original.id}
                offer={row.original}
                available={
                  availability[row.original.id] || { cv: false, lettre: false }
                }
                {...common}
              />
            ))}
          </div>
        </>
      )}
      {offers.length === 0 && (
        <div className={styles.empty}>
          <p>{allCount === 0 ? t.emptyCatalogue : t.noResults}</p>
          {allCount > 0 && (
            <button type="button" onClick={onClear}>
              {t.clearFilters}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
