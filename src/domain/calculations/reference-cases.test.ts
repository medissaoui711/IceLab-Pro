import { describe, expect, it } from "vitest";
import { analyzeRecipeComposition, checkMassBalance } from "./composition";

// Reference formulation data: H. Douglas Goff, University of Guelph,
// Ice Cream Technology e-Book, Mix Calculations, Problem 2.
// The published ingredient quantities are rounded to two decimal places.
describe("University of Guelph formulation reference case", () => {
  const ingredients = [
    {
      ingredientId: "cream",
      quantityG: "32500",
      composition: { msnfPct: "5.4" },
    },
    {
      ingredientId: "skim-milk-powder",
      quantityG: "5200",
      composition: { msnfPct: "97" },
    },
    {
      ingredientId: "skim-milk",
      quantityG: "46650",
      composition: { msnfPct: "9" },
    },
    {
      ingredientId: "sucrose",
      quantityG: "15000",
      composition: { msnfPct: "0" },
    },
    {
      ingredientId: "stabilizer",
      quantityG: "500",
      composition: { msnfPct: "0" },
    },
    {
      ingredientId: "emulsifier",
      quantityG: "150",
      composition: { msnfPct: "0" },
    },
  ];

  it("reconciles the published 100 kg mix mass balance", () => {
    const result = checkMassBalance(
      ingredients.map((ingredient) => ingredient.quantityG),
      "100000",
      "0.01",
    );

    expect(result.recipeMassG).toBe("100000");
    expect(result.balanced).toBe(true);
  });

  it("recalculates the rounded MSNF result without inventing missing facts", () => {
    const result = analyzeRecipeComposition(ingredients);

    expect(result.attributes.msnfPct.status).toBe("complete");
    expect(result.attributes.msnfPct.valuePct).toBe("10.9975");
  });
});
