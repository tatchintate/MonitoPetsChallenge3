import pet1 from "../assets/img/Pets/Pet1.png";
import pet2 from "../assets/img/Pets/Pet2.png";
import pet3 from "../assets/img/Pets/Pet3.png";
import pet4 from "../assets/img/Pets/Pet4.png";
import pet5 from "../assets/img/Pets/Pet5.png";
import pet6 from "../assets/img/Pets/Pet6.png";
import pet7 from "../assets/img/Pets/Pet7.png";
import pet8 from "../assets/img/Pets/Pet8.png";
import type { Pet } from "./types";

export const pets: Pet[] = [
  { kind: "pet", id: "mo231", sku: "MO231", breed: "Pomeranian White", gender: "Male", ageMonths: 2, size: "Small", color: "White", priceVnd: 6_900_000, image: pet1 },
  { kind: "pet", id: "mo502", sku: "MO502", breed: "Poodle Tiny Yellow", gender: "Female", ageMonths: 2, size: "Small", color: "Apricot", priceVnd: 3_900_000, image: pet2 },
  { kind: "pet", id: "mo102", sku: "MO102", breed: "Alaskan Malamute Grey", gender: "Male", ageMonths: 3, size: "Large", color: "Black & White", priceVnd: 8_900_000, image: pet3 },
  { kind: "pet", id: "mo512", sku: "MO512", breed: "Pembroke Corgi Cream", gender: "Male", ageMonths: 2, size: "Medium", color: "Tan", priceVnd: 7_900_000, image: pet4 },
  { kind: "pet", id: "mo231b", sku: "MO231", breed: "Pembroke Corgi Cream", gender: "Female", ageMonths: 2, size: "Medium", color: "Tan", priceVnd: 7_500_000, image: pet5 },
  { kind: "pet", id: "mo502b", sku: "MO502", breed: "Pembroke Corgi Tricolor", gender: "Female", ageMonths: 2, size: "Medium", color: "Black & White", priceVnd: 9_000_000, image: pet6 },
  { kind: "pet", id: "mo231c", sku: "MO231", breed: "Pomeranian Black & White", gender: "Female", ageMonths: 2, size: "Small", color: "Black & White", priceVnd: 6_500_000, image: pet7 },
  { kind: "pet", id: "mo512b", sku: "MO512", breed: "Poodle Tiny Black & White", gender: "Female", ageMonths: 2, size: "Small", color: "Black & White", priceVnd: 5_000_000, image: pet8 },
];
