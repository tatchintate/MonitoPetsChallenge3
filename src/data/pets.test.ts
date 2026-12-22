import { describe, expect, it } from "vitest";
import { featuredPets, findPet, pets } from "./pets";

describe("pets", () => {
  it("génère 32 fiches aux identifiants uniques", () => {
    expect(pets).toHaveLength(32);
    expect(new Set(pets.map((pet) => pet.id)).size).toBe(32);
  });

  it("commence par l'animal de la maquette (MO231 - Pomeranian White)", () => {
    expect(featuredPets[0]).toMatchObject({ code: "MO231", breed: "Pomeranian White", sku: "#1000078" });
  });

  it("retrouve une fiche par son identifiant", () => {
    expect(findPet(pets[5].id)).toBe(pets[5]);
    expect(findPet("unknown")).toBeUndefined();
  });
});
