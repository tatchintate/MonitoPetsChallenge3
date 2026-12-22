import { useState, type FormEvent, type ReactNode } from "react";
import { PET_COLORS, type PetColor } from "../../data/types";
import { GENDERS, SIZES, type PetFilters } from "../../lib/catalog";
import { fromVnd, toVnd, useCurrency } from "../../lib/currency";
import Checkbox from "../ui/Checkbox";
import Input from "../ui/Input";

const SWATCHES: Record<PetColor, string> = {
  // Teintes relevées sur la maquette.
  Red: "#ff3542",
  Apricot: "#ffbd6b",
  Black: "#252933",
  "Black & White": "linear-gradient(90deg, #252933 50%, #fdfdfd 50%)",
  Silver: "#cecece",
  Tan: "#fbffcc",
};

export type FilterChange = (patch: Partial<PetFilters>, options?: { replace?: boolean }) => void;

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="border-b border-neutral-10 pb-5 last:border-0 last:pb-0">
      <legend className="mb-3 text-body-lg font-bold text-neutral-100">{legend}</legend>
      <div className="flex flex-col gap-3">{children}</div>
    </fieldset>
  );
}

/** Prix min/max saisis dans la devise affichée, appliqués à la perte de focus ou avec Entrée. */
function PriceRange({ filters, onChange }: { filters: PetFilters; onChange: FilterChange }) {
  const { currency } = useCurrency();
  const initial = (vnd?: number) => (vnd === undefined ? "" : String(fromVnd(vnd, currency)));
  const [min, setMin] = useState(initial(filters.minPrice));
  const [max, setMax] = useState(initial(filters.maxPrice));

  const parse = (value: string) => {
    const number = Number(value);
    return value.trim() === "" || !Number.isFinite(number) || number < 0 ? undefined : toVnd(number, currency);
  };

  const apply = (event?: FormEvent) => {
    event?.preventDefault();
    const minPrice = parse(min);
    const maxPrice = parse(max);
    if (minPrice !== filters.minPrice || maxPrice !== filters.maxPrice) onChange({ minPrice, maxPrice });
  };

  const error =
    filters.minPrice !== undefined && filters.maxPrice !== undefined && filters.minPrice > filters.maxPrice
      ? "Min must be lower than Max."
      : undefined;

  return (
    <form onSubmit={apply} className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label={`Minimum price (${currency})`}
          hideLabel
          type="number"
          inputMode="decimal"
          min={0}
          placeholder="Min"
          value={min}
          onChange={(event) => setMin(event.target.value)}
          onBlur={() => apply()}
        />
        <Input
          label={`Maximum price (${currency})`}
          hideLabel
          type="number"
          inputMode="decimal"
          min={0}
          placeholder="Max"
          value={max}
          onChange={(event) => setMax(event.target.value)}
          onBlur={() => apply()}
        />
      </div>
      {error && <p className="text-body-sm font-medium text-error-80">{error}</p>}
      <button type="submit" className="sr-only">
        Apply price
      </button>
    </form>
  );
}

/** Filtres de la page Category : genre, couleur, prix, taille. Chaque changement met à jour l'URL. */
export default function FilterPanel({ filters, onChange }: { filters: PetFilters; onChange: FilterChange }) {
  const { currency } = useCurrency();
  return (
    <div className="flex flex-col gap-6">
      <Group legend="Gender">
        {GENDERS.map((gender) => (
          <Checkbox
            key={gender}
            label={gender}
            checked={filters.genders.includes(gender)}
            onChange={() => onChange({ genders: toggle(filters.genders, gender) })}
          />
        ))}
      </Group>

      <Group legend="Color">
        {PET_COLORS.map((color) => (
          <Checkbox
            key={color}
            label={color}
            swatch={SWATCHES[color]}
            checked={filters.colors.includes(color)}
            onChange={() => onChange({ colors: toggle(filters.colors, color) })}
          />
        ))}
      </Group>

      <Group legend="Price">
        <PriceRange key={`${filters.minPrice}-${filters.maxPrice}-${currency}`} filters={filters} onChange={onChange} />
      </Group>

      <Group legend="Breed">
        {SIZES.map((size) => (
          <Checkbox
            key={size}
            label={size}
            checked={filters.sizes.includes(size)}
            onChange={() => onChange({ sizes: toggle(filters.sizes, size) })}
          />
        ))}
      </Group>
    </div>
  );
}
