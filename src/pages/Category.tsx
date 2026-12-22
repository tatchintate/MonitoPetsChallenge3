import { CirclePlay, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import heroDogs from "../assets/img/HeroDogsImage.webp";
import FilterPanel, { type FilterChange } from "../components/category/FilterPanel";
import Banner from "../components/ui/Banner";
import Breadcrumb, { type Crumb } from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";
import Drawer from "../components/ui/Drawer";
import Dropdown from "../components/ui/Dropdown";
import EmptyState from "../components/ui/EmptyState";
import Pagination from "../components/ui/Pagination";
import ProductCard from "../components/ui/ProductCard";
import { pets } from "../data/pets";
import {
  DEFAULT_FILTERS,
  SORT_OPTIONS,
  countActiveFilters,
  filterPets,
  filtersToParams,
  paginate,
  parseFilters,
  sortPets,
  type SortKey,
} from "../lib/catalog";

const sortOptions = SORT_OPTIONS.map((option) => ({ value: option.value as SortKey, label: option.label }));

export default function Category() {
  const [params, setParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const resultsRef = useRef<HTMLElement>(null);

  const filters = useMemo(() => parseFilters(params), [params]);
  const results = useMemo(() => sortPets(filterPets(pets, filters), filters.sort), [filters]);
  const { items, page, pageCount } = paginate(results, filters.page);
  const activeCount = countActiveFilters(filters);

  const update: FilterChange = (patch, options) =>
    setParams(filtersToParams({ ...filters, page: 1, ...patch }), { replace: options?.replace });

  const reset = () => setParams(filtersToParams({ ...DEFAULT_FILTERS, q: filters.q, sort: filters.sort }));

  const goToPage = (next: number) => {
    update({ page: next });
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const singleSize = filters.sizes.length === 1 ? filters.sizes[0] : undefined;
  const title = filters.q ? `Results for “${filters.q}”` : singleSize ? `${singleSize} Dog` : "All Dogs";
  const crumbs: Crumb[] = [
    { label: "Home", to: "/" },
    { label: "Dog", to: "/category" },
    ...(singleSize ? [{ label: `${singleSize} Dog`, to: `/category?size=${singleSize}` }] : []),
  ];

  const resetButton = activeCount > 0 && (
    <Button variant="ghost" size="sm" onClick={reset} iconLeft={<X className="size-4" aria-hidden />}>
      Clear filters ({activeCount})
    </Button>
  );

  return (
    <>
      <div className="container-page pt-6">
        <Breadcrumb items={crumbs} />
      </div>

      <Banner
        tone="inverse"
        imagePosition="left"
        title="One More Friend"
        subtitle="Thousands More Fun!"
        description="Having a pet means you have more joy, a new friend, a happy person who will always be with you to have fun. We have 200+ different pets that can meet your needs!"
        image={{ src: heroDogs, alt: "Five puppies of different breeds", className: "lg:max-w-none lg:w-[108%] lg:-ml-[4%]" }}
        actions={
          <>
            <Button
              to="/about"
              variant="outline"
              iconRight={<CirclePlay className="size-5" aria-hidden />}
              className="border-neutral-00 text-neutral-00 hover:bg-neutral-00/10 active:bg-neutral-00/20"
            >
              View Intro
            </Button>
            <Button href="#results" className="bg-neutral-00 text-primary hover:bg-secondary-40 active:bg-secondary-60">
              Explore Now
            </Button>
          </>
        }
      />

      <section
        id="results"
        ref={resultsRef}
        aria-label="Pets"
        className="container-page scroll-mt-24 py-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-6 xl:grid-cols-[17.5rem_1fr] xl:gap-5"
      >
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-2 pb-2">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-h4 font-bold text-primary">Filter</h2>
            </div>
            <FilterPanel filters={filters} onChange={update} />
            {activeCount > 0 && <div className="mt-6">{resetButton}</div>}
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h1 className="text-h5 font-bold text-primary md:text-h4">{title}</h1>
              <p className="text-body text-neutral-60" aria-live="polite">
                {results.length} {results.length === 1 ? "puppy" : "puppies"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDrawerOpen(true)}
                  iconLeft={<SlidersHorizontal className="size-4" aria-hidden />}
                >
                  Filter{activeCount > 0 && ` (${activeCount})`}
                </Button>
              </div>
              <Dropdown
                label="Sort by"
                prefix="Sort by:"
                variant="field"
                align="right"
                value={filters.sort}
                options={sortOptions}
                onChange={(sort) => update({ sort })}
              />
            </div>
          </div>

          {filters.q && (
            <div className="mb-5">
              <Button variant="outline" size="sm" onClick={() => update({ q: "" })} iconRight={<X className="size-4" aria-hidden />}>
                Search: {filters.q}
              </Button>
            </div>
          )}

          {items.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-5">
              {items.map((pet) => (
                <ProductCard key={pet.id} item={pet} to={`/pets/${pet.id}`} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No puppies match your filters"
              description="Try removing a filter or widening the price range."
              action={
                <Button variant="outline" onClick={() => setParams(filtersToParams({ ...DEFAULT_FILTERS, sort: filters.sort }))}>
                  Reset all filters
                </Button>
              }
            />
          )}

          <Pagination page={page} pageCount={pageCount} onChange={goToPage} className="mt-10" />
        </div>
      </section>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filter"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" onClick={reset} disabled={activeCount === 0}>
              Reset
            </Button>
            <Button onClick={() => setDrawerOpen(false)} className="flex-1">
              Show {results.length} results
            </Button>
          </div>
        }
      >
        <FilterPanel filters={filters} onChange={update} />
      </Drawer>
    </>
  );
}
