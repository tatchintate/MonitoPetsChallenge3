import product1 from "../assets/img/Products/Product1.webp";
import product2 from "../assets/img/Products/Product2.webp";
import product3 from "../assets/img/Products/Product3.webp";
import product4 from "../assets/img/Products/Product4.webp";
import product5 from "../assets/img/Products/Product5.webp";
import product6 from "../assets/img/Products/Product6.webp";
import product7 from "../assets/img/Products/Product7.webp";
import product8 from "../assets/img/Products/Product8.webp";
import type { Product } from "./types";

const GIFT = "Free Toy & Free Shaker";

export const products: Product[] = [
  { kind: "product", id: "zealandia-salmon", name: "Zealandia Dog Food Salmon Pâté", category: "Dog Food", size: "385gm", priceVnd: 140_000, image: product1, gift: GIFT },
  { kind: "product", id: "reflex-adult-cat", name: "Reflex Plus Adult Cat Food Salmon", category: "Cat Food", size: "1.5kg", priceVnd: 165_000, image: product2, gift: GIFT },
  { kind: "product", id: "sisal-ball", name: "Sisal Rope Scratching Ball", category: "Toy", priceVnd: 120_000, image: product3, gift: GIFT },
  { kind: "product", id: "shark-bed", name: "Plush Shark Cat Bed", category: "Accessory", size: "50cm", priceVnd: 450_000, image: product4 },
  { kind: "product", id: "omega-gold", name: "NaturVet Omega-Gold Salmon Oil", category: "Supplement", size: "90 chews", priceVnd: 520_000, image: product5, gift: GIFT },
  { kind: "product", id: "cowboy-costume", name: "Cowboy Rider Dog Costume", category: "Costume", priceVnd: 250_000, image: product6 },
  { kind: "product", id: "viking-costume", name: "Viking Horns Cat Costume", category: "Costume", priceVnd: 180_000, image: product7 },
  { kind: "product", id: "squid-toy", name: "Squid Plush Rope Toy", category: "Toy", priceVnd: 95_000, image: product8, gift: GIFT },
];
