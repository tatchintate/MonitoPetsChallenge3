export type Gender = "Male" | "Female";
export type BreedSize = "Small" | "Medium" | "Large";

export interface Pet {
  kind: "pet";
  id: string;
  sku: string;
  breed: string;
  gender: Gender;
  ageMonths: number;
  size: BreedSize;
  color: string;
  priceVnd: number;
  image: string;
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
