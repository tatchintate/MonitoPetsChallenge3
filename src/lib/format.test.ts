import { describe, expect, it } from "vitest";
import { formatPrice, fromVnd, toVnd } from "./currency";
import { formatAge, formatDate } from "./format";

describe("formatPrice", () => {
  it("formate les VND comme la maquette", () => {
    expect(formatPrice(6_900_000)).toBe("6.900.000 VND");
  });

  it("convertit dans la devise choisie", () => {
    expect(formatPrice(26_000_000, "USD")).toBe("$1,000.00");
  });

  it("convertit les montants saisis dans les deux sens", () => {
    expect(toVnd(230, "USD")).toBe(5_980_000);
    expect(fromVnd(5_980_000, "USD")).toBe(230);
    expect(fromVnd(5_980_000, "VND")).toBe(5_980_000);
  });
});

describe("formatDate / formatAge", () => {
  it("affiche les dates au format 12-Oct-2022", () => {
    expect(formatDate("2022-10-12")).toBe("12-Oct-2022");
  });

  it("accorde « Month »", () => {
    expect(formatAge(1)).toBe("1 Month");
    expect(formatAge(2)).toBe("2 Months");
  });
});
