import type { FeedFilter } from "../types";
import "./FilterRow.css";

const FILTERS: { label: string; value: FeedFilter }[] = [
  { label: "Not listened", value: "notListened" },
  { label: "Listened", value: "listened" },
  { label: "All", value: "all" },
];

interface FilterRowProps {
  active: FeedFilter;
  /** Not listened Shares; the count is hidden at 0 (DESIGN.md "Filter row"). */
  notListenedCount: number;
  onSelect: (filter: FeedFilter) => void;
}

/** DESIGN.md "Filter row": three chips, the active one in amber. */
export const FilterRow = ({ active, notListenedCount, onSelect }: FilterRowProps) => (
  <nav className="filter-row" aria-label="Filter songs">
    {FILTERS.map((filter) => {
      const hasCount = filter.value === "notListened" && notListenedCount > 0;
      return (
        <button
          aria-pressed={filter.value === active}
          className="filter-row__chip"
          key={filter.value}
          onClick={() => onSelect(filter.value)}
          type="button"
        >
          {filter.label}
          {hasCount && (
            <>
              <span aria-hidden="true"> · {notListenedCount}</span>
              <span className="visually-hidden">, {notListenedCount} not listened</span>
            </>
          )}
        </button>
      );
    })}
  </nav>
);
