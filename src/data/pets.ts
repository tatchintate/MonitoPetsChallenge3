import pet1 from "../assets/img/Pets/Pet1.webp";
import pet2 from "../assets/img/Pets/Pet2.webp";
import pet3 from "../assets/img/Pets/Pet3.webp";
import pet4 from "../assets/img/Pets/Pet4.webp";
import pet5 from "../assets/img/Pets/Pet5.webp";
import pet6 from "../assets/img/Pets/Pet6.webp";
import pet7 from "../assets/img/Pets/Pet7.webp";
import pet8 from "../assets/img/Pets/Pet8.webp";
import type { BreedSize, Gender, Pet, PetColor } from "./types";

/**
 * Données de démonstration : 8 animaux de base déclinés en 4 portées (32 fiches)
 * pour alimenter la page Category (filtres, tri, pagination).
 */
interface BasePet {
  breed: string;
  image: string;
  gender: Gender;
  size: BreedSize;
  color: PetColor;
  priceVnd: number;
}

const BASES: BasePet[] = [
  { breed: "Pomeranian White", image: pet1, gender: "Male", size: "Small", color: "White", priceVnd: 6_900_000 },
  { breed: "Poodle Tiny Yellow", image: pet2, gender: "Female", size: "Small", color: "Apricot", priceVnd: 3_900_000 },
  { breed: "Alaskan Malamute Grey", image: pet3, gender: "Male", size: "Large", color: "Black & White", priceVnd: 8_900_000 },
  { breed: "Pembroke Corgi Cream", image: pet4, gender: "Male", size: "Medium", color: "Tan", priceVnd: 7_900_000 },
  { breed: "Pembroke Corgi Cream", image: pet5, gender: "Female", size: "Medium", color: "Tan", priceVnd: 7_500_000 },
  { breed: "Pembroke Corgi Tricolor", image: pet6, gender: "Female", size: "Medium", color: "Black & White", priceVnd: 9_000_000 },
  { breed: "Pomeranian Black & White", image: pet7, gender: "Female", size: "Small", color: "Black & White", priceVnd: 6_500_000 },
  { breed: "Poodle Tiny Black & White", image: pet8, gender: "Female", size: "Small", color: "Black & White", priceVnd: 5_000_000 },
];

const LITTERS = 4;
const FIRST_PUBLISHED = Date.UTC(2022, 9, 12); // 12-Oct-2022, date de la maquette
const DAY = 86_400_000;

function roundTo100k(value: number): number {
  return Math.round(value / 100_000) * 100_000;
}

function buildPet(base: BasePet, litter: number, index: number): Pet {
  const n = litter * BASES.length + index;
  const gender: Gender = litter % 2 === 0 ? base.gender : base.gender === "Male" ? "Female" : "Male";
  const code = `MO${100 + ((131 + n * 137) % 900)}`;
  return {
    kind: "pet",
    id: `${code.toLowerCase()}-${base.breed.toLowerCase().replace(/[^a-z]+/g, "-")}`,
    code,
    sku: `#${1_000_078 + n}`,
    species: "Dog",
    breed: base.breed,
    gender,
    ageMonths: 2 + litter,
    size: base.size,
    color: base.color,
    priceVnd: roundTo100k(base.priceVnd * (1 + ((n * 7) % 5) * 0.06 - litter * 0.04)),
    image: base.image,
    popularity: (n * 53 + 17) % 100,
    publishedAt: new Date(FIRST_PUBLISHED - n * 3 * DAY).toISOString().slice(0, 10),
    vaccinated: true,
    dewormed: true,
    cert: "Yes (MKA)",
    microchip: litter !== 3,
    location: "Vietnam",
    additionalInfo: `Pure breed ${base.breed}. Good body structure. With MKA cert and microchip. Father from champion lineage.`,
  };
}

export const pets: Pet[] = Array.from({ length: LITTERS }, (_, litter) =>
  BASES.map((base, index) => buildPet(base, litter, index)),
).flat();

/** Les 8 animaux mis en avant sur la Home. */
export const featuredPets = pets.slice(0, BASES.length);

export function findPet(id: string | undefined): Pet | undefined {
  return pets.find((pet) => pet.id === id);
}
