import { ArrowLeft, ArrowRight } from "lucide-react";
import { pageNumbers } from "../../lib/catalog";
import { cn } from "../../lib/cn";

interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  className?: string;
}

const itemClass =
  "flex size-9 items-center justify-center rounded-lg text-body font-bold transition-colors disabled:cursor-not-allowed disabled:text-neutral-20";

/** Pagination : flèches précédent/suivant + numéros de page avec ellipses. */
export default function Pagination({ page, pageCount, onChange, className }: PaginationProps) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label="Pagination" className={cn("flex items-center justify-center gap-1.5", className)}>
      <button
        type="button"
        className={cn(itemClass, "text-primary hover:bg-primary/5")}
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <ArrowLeft className="size-5" aria-hidden />
      </button>
      {pageNumbers(page, pageCount).map((item, index) =>
        item === "…" ? (
          <span key={`gap-${index}`} className="px-1 text-body font-bold text-primary" aria-hidden>
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            className={cn(itemClass, item === page ? "bg-primary text-neutral-00" : "text-primary hover:bg-primary/5")}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        className={cn(itemClass, "text-primary hover:bg-primary/5")}
        onClick={() => onChange(page + 1)}
        disabled={page === pageCount}
        aria-label="Next page"
      >
        <ArrowRight className="size-5" aria-hidden />
      </button>
    </nav>
  );
}
