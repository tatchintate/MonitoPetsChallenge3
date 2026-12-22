export type Gender = "Male" | "Female";
export type BreedSize = "Small" | "Medium" | "Large";

export const PET_COLORS = ["Red", "Apricot", "Black", "Black & White", "Silver", "Tan"] as const;
export type PetColor = (typeof PET_COLORS)[number];

export interface Pet {
  kind: "pet";
  id: string;
  /** Code court affiché sur les cartes, ex. « MO231 ». */
  code: string;
  /** Référence de la fiche, ex. « #1000078 ». */
  sku: string;
  species: "Dog";
  breed: string;
  gender: Gender;
  ageMonths: number;
  size: BreedSize;
  color: PetColor;
  priceVnd: number;
  image: string;
  /** Score utilisé pour le tri « Popular ». */
  popularity: number;
  /** Date ISO (AAAA-MM-JJ). */
  publishedAt: string;
  vaccinated: boolean;
  dewormed: boolean;
  cert: string;
  microchip: boolean;
  location: string;
  additionalInfo: string;
}

export interface Product {
  kind: "product";
  id: string;
  name: string;
  category: string;
  size?: string;
  priceVnd: number;
  image: string;
  /** Texte du badge cadeau, ex. « Free Toy & Free Shaker ». */
  gift?: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
}
