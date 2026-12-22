import product1 from "../assets/img/Products/Product1.webp";
import product2 from "../assets/img/Products/Product2.webp";
import product3 from "../assets/img/Products/Product3.webp";
import product4 from "../assets/img/Products/Product4.webp";
import product5 from "../assets/img/Products/Product5.webp";
import product6 from "../assets/img/Products/Product6.webp";
import product7 from "../assets/img/Products/Product7.webp";
import product8 from "../assets/img/Products/Product8.webp";
import type { Product } from "./types";

/** Catalogue de la maquette (section « Our Products »). */
export const products: Product[] = [
  { kind: "product", id: "zealandia-salmon", name: "Zealandia Dog Food Salmon Pâté", category: "Dog Food", size: "385gm", priceVnd: 140_000, image: product1, gift: "Free Toy & Free Shaker" },
  { kind: "product", id: "reflex-adult-cat", name: "Reflex Plus Adult Cat Food Salmon", category: "Cat Food", size: "1.5kg", priceVnd: 165_000, image: product2, gift: "Free Toy & Free Shaker" },
  { kind: "product", id: "sisal-ball", name: "Cat scratching ball toy kitten sisal rope ball", category: "Toy", priceVnd: 1_100_000, image: product3, gift: "Free Cat Food" },
  { kind: "product", id: "cat-warm-nest", name: "Cute Pet Cat Warm Nest", category: "Toy", priceVnd: 410_000, image: product4, gift: "Free Cat Food" },
  { kind: "product", id: "omega-gold", name: "NaturVet Dogs - Omega-Gold Plus Salmon Oil", category: "Dog Food", size: "385gm", priceVnd: 350_000, image: product5, gift: "Free Toy & Free Shaker" },
  { kind: "product", id: "cowboy-costume", name: "Costumes Fashion Pet Clothes Cowboy Rider", category: "Costume", size: "1.5kg", priceVnd: 500_000, image: product6, gift: "Free Toy & Free Shaker" },
  { kind: "product", id: "drumstick-headband", name: "Costumes Chicken Drumstick Headband", category: "Costume", priceVnd: 400_000, image: product7, gift: "Free Cat Food" },
  { kind: "product", id: "plush-pet-toy", name: "Plush Pet Toy", category: "Toy", priceVnd: 250_000, image: product8, gift: "Free Food & Shaker" },
];
