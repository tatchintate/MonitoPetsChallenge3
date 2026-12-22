/** Squelette de carte pendant le chargement. */
export default function ProductCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-3 rounded-card bg-neutral-00 p-2 shadow-card" aria-hidden>
      <div className="aspect-square rounded-[0.625rem] bg-neutral-10" />
      <div className="flex flex-col gap-2 px-2 pb-2">
        <div className="h-4 w-4/5 rounded bg-neutral-10" />
        <div className="h-3 w-3/5 rounded bg-neutral-10" />
        <div className="h-4 w-2/5 rounded bg-neutral-10" />
      </div>
    </div>
  );
}
