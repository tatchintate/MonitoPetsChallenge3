import { PET_COLORS, type BreedSize, type Gender, type Pet, type PetColor } from "../data/types";

export const GENDERS: Gender[] = ["Male", "Female"];
export const SIZES: BreedSize[] = ["Small", "Medium", "Large"];
export const PAGE_SIZE = 12;

export const SORT_OPTIONS = [
  { value: "popular", label: "Popular" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;
export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

export interface PetFilters {
  q: string;
  genders: Gender[];
  colors: PetColor[];
  sizes: BreedSize[];
  /** Bornes de prix en VND. */
  minPrice?: number;
  maxPrice?: number;
  sort: SortKey;
  page: number;
}

export const DEFAULT_FILTERS: PetFilters = { q: "", genders: [], colors: [], sizes: [], sort: "popular", page: 1 };

function pick<T extends string>(values: string[], allowed: readonly T[]): T[] {
  return allowed.filter((value) => values.includes(value));
}

function toPositiveNumber(value: string | null): number | undefined {
  if (value === null || value.trim() === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : undefined;
}

/** Lit les filtres depuis l'URL (?gender=Male&color=Tan&min=…&sort=…&page=…). Les valeurs invalides sont ignorées. */
export function parseFilters(params: URLSearchParams): PetFilters {
  const sort = params.get("sort");
  const page = Math.floor(Number(params.get("page")));
  return {
    q: params.get("q")?.trim() ?? "",
    genders: pick(params.getAll("gender"), GENDERS),
    colors: pick(params.getAll("color"), PET_COLORS),
    sizes: pick(params.getAll("size"), SIZES),
    minPrice: toPositiveNumber(params.get("min")),
    maxPrice: toPositiveNumber(params.get("max")),
    sort: SORT_OPTIONS.some((option) => option.value === sort) ? (sort as SortKey) : "popular",
    page: Number.isFinite(page) && page > 1 ? page : 1,
  };
}

/** Inverse de parseFilters : n'écrit que ce qui diffère des valeurs par défaut. */
export function filtersToParams(filters: PetFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  filters.genders.forEach((value) => params.append("gender", value));
  filters.colors.forEach((value) => params.append("color", value));
  filters.sizes.forEach((value) => params.append("size", value));
  if (filters.minPrice !== undefined) params.set("min", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("max", String(filters.maxPrice));
  if (filters.sort !== "popular") params.set("sort", filters.sort);
  if (filters.page > 1) params.set("page", String(filters.page));
  return params;
}

export function filterPets(pets: Pet[], filters: PetFilters): Pet[] {
  const query = filters.q.toLowerCase();
  return pets.filter(
    (pet) =>
      (!query || pet.breed.toLowerCase().includes(query) || pet.code.toLowerCase().includes(query)) &&
      (filters.genders.length === 0 || filters.genders.includes(pet.gender)) &&
      (filters.colors.length === 0 || filters.colors.includes(pet.color)) &&
      (filters.sizes.length === 0 || filters.sizes.includes(pet.size)) &&
      (filters.minPrice === undefined || pet.priceVnd >= filters.minPrice) &&
      (filters.maxPrice === undefined || pet.priceVnd <= filters.maxPrice),
  );
}

export function sortPets(pets: Pet[], sort: SortKey): Pet[] {
  const sorted = [...pets];
  switch (sort) {
    case "newest":
      return sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    case "price-asc":
      return sorted.sort((a, b) => a.priceVnd - b.priceVnd);
    case "price-desc":
      return sorted.sort((a, b) => b.priceVnd - a.priceVnd);
    default:
      return sorted.sort((a, b) => b.popularity - a.popularity);
  }
}

export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  return { items: items.slice((current - 1) * pageSize, current * pageSize), page: current, pageCount };
}

/** Nombre de filtres actifs (la recherche texte et le tri ne comptent pas). */
export function countActiveFilters(filters: PetFilters): number {
  return (
    filters.genders.length +
    filters.colors.length +
    filters.sizes.length +
    (filters.minPrice !== undefined ? 1 : 0) +
    (filters.maxPrice !== undefined ? 1 : 0)
  );
}

/** Numéros de page à afficher, avec « … » : [1, "…", 4, 5, 6, "…", 12]. */
export function pageNumbers(page: number, pageCount: number): Array<number | "…"> {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const pages = new Set([1, pageCount, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pageCount));
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1] > 1 ? (["…", n] as const) : [n]));
}
