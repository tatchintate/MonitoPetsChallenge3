import { describe, expect, it } from "vitest";
import { pets } from "../data/pets";
import {
  DEFAULT_FILTERS,
  countActiveFilters,
  filterPets,
  filtersToParams,
  pageNumbers,
  paginate,
  parseFilters,
  sortPets,
} from "./catalog";

describe("parseFilters / filtersToParams", () => {
  it("lit les filtres depuis l'URL et ignore les valeurs invalides", () => {
    const filters = parseFilters(
      new URLSearchParams("gender=Male&gender=Robot&color=Tan&size=Small&min=1000&max=abc&sort=price-asc&page=3"),
    );
    expect(filters).toEqual({
      q: "",
      genders: ["Male"],
      colors: ["Tan"],
      sizes: ["Small"],
      minPrice: 1000,
      maxPrice: undefined,
      sort: "price-asc",
      page: 3,
    });
  });

  it("revient aux valeurs par défaut pour une URL vide", () => {
    expect(parseFilters(new URLSearchParams())).toEqual({ ...DEFAULT_FILTERS, minPrice: undefined, maxPrice: undefined });
  });

  it("fait l'aller-retour URL → filtres → URL sans perte", () => {
    const query = "q=corgi&gender=Female&color=Tan&size=Medium&min=5000000&sort=newest&page=2";
    expect(filtersToParams(parseFilters(new URLSearchParams(query))).toString()).toBe(query);
  });
});

describe("filterPets", () => {
  it("combine les filtres (ET entre groupes, OU dans un groupe)", () => {
    const result = filterPets(pets, { ...DEFAULT_FILTERS, sizes: ["Small", "Large"], genders: ["Female"] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((pet) => pet.gender === "Female" && pet.size !== "Medium")).toBe(true);
  });

  it("filtre par prix et par recherche texte", () => {
    const result = filterPets(pets, { ...DEFAULT_FILTERS, q: "POODLE", minPrice: 4_000_000, maxPrice: 6_000_000 });
    expect(result.every((pet) => pet.breed.includes("Poodle") && pet.priceVnd >= 4_000_000 && pet.priceVnd <= 6_000_000)).toBe(true);
  });

  it("renvoie une liste vide quand rien ne correspond", () => {
    expect(filterPets(pets, { ...DEFAULT_FILTERS, colors: ["Red"] })).toEqual([]);
  });
});

describe("sortPets", () => {
  it("trie par prix croissant sans modifier la liste d'origine", () => {
    const before = pets.map((pet) => pet.id);
    const sorted = sortPets(pets, "price-asc");
    expect(sorted.map((pet) => pet.priceVnd)).toEqual([...sorted.map((pet) => pet.priceVnd)].sort((a, b) => a - b));
    expect(pets.map((pet) => pet.id)).toEqual(before);
  });
});

describe("pagination", () => {
  it("découpe en pages et borne la page demandée", () => {
    const items = Array.from({ length: 30 }, (_, i) => i);
    expect(paginate(items, 3, 12)).toEqual({ items: [24, 25, 26, 27, 28, 29], page: 3, pageCount: 3 });
    expect(paginate(items, 99, 12).page).toBe(3);
    expect(paginate([], 1, 12)).toEqual({ items: [], page: 1, pageCount: 1 });
  });

  it("insère des ellipses pour les longues paginations", () => {
    expect(pageNumbers(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(pageNumbers(5, 28)).toEqual([1, "…", 4, 5, 6, "…", 28]);
    expect(pageNumbers(1, 28)).toEqual([1, 2, "…", 28]);
  });

  it("compte les filtres actifs", () => {
    expect(countActiveFilters({ ...DEFAULT_FILTERS, genders: ["Male"], colors: ["Tan", "Silver"], minPrice: 0 })).toBe(4);
  });
});
