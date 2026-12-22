import ProductCardSkeleton from "../ui/ProductCardSkeleton";

/** Affiché pendant le chargement d'une page (routes chargées à la demande). */
export default function PageSkeleton() {
  return (
    <div className="container-page py-10" role="status" aria-label="Loading">
      <div className="mb-8 h-48 animate-pulse rounded-banner bg-secondary-40 md:h-72" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {Array.from({ length: 8 }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
