import { Link } from "react-router-dom";
import type { Pet, Product } from "../../data/types";
import { cn } from "../../lib/cn";
import { useCurrency } from "../../lib/currency";
import Badge from "./Badge";

interface ProductCardProps {
  item: Pet | Product;
  /** Lien vers la fiche ; toute la carte devient cliquable. */
  to?: string;
  className?: string;
}

function getContent(item: Pet | Product) {
  if (item.kind === "pet") {
    return {
      title: `${item.code} - ${item.breed}`,
      meta: [
        { label: "Gene", value: item.gender },
        { label: "Age", value: `${String(item.ageMonths).padStart(2, "0")} months` },
      ],
      gift: undefined,
    };
  }
  return {
    title: item.name,
    meta: [
      { label: "Product", value: item.category },
      ...(item.size ? [{ label: "Size", value: item.size }] : []),
    ],
    gift: item.gift,
  };
}

/** Carte du catalogue : variante animal (genre · âge) ou produit (type · taille + badge cadeau). */
export default function ProductCard({ item, to, className }: ProductCardProps) {
  const { format } = useCurrency();
  const { title, meta, gift } = getContent(item);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-2 rounded-card bg-neutral-00 p-2 shadow-card",
        "transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-8px_rgb(0_52_89/0.18)]",
        className,
      )}
    >
      <div className="aspect-square overflow-hidden rounded-[0.625rem] bg-neutral-10">
        <img
          src={item.image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 px-1 pb-1.5 md:px-2">
        <h3 className="line-clamp-2 text-body font-bold text-neutral-100 transition-colors group-hover:text-primary md:text-h6">
          {to ? (
            <Link to={to} className="after:absolute after:inset-0 after:rounded-card">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        {/* Maquette : une info par ligne en mobile, sur une ligne avec puces à partir de la tablette. */}
        <p className="flex flex-col text-body-sm text-neutral-60 md:flex-row md:flex-wrap md:items-center md:gap-x-1.5">
          {meta.map(({ label, value }, index) => (
            <span key={label} className="flex items-center gap-1.5">
              {index > 0 && (
                <span aria-hidden className="hidden md:inline">
                  •
                </span>
              )}
              <span>
                {label}: <span className="font-bold text-neutral-80">{value}</span>
              </span>
            </span>
          ))}
        </p>
        <p className="text-body font-bold text-neutral-100">{format(item.priceVnd)}</p>
        {gift && (
          <Badge variant="gift" className="mt-1 w-full">
            <span className="hidden sm:inline" aria-hidden>
              •
            </span>
            {gift}
          </Badge>
        )}
      </div>
    </article>
  );
}
