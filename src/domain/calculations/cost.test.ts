import { describe, expect, it } from "vitest";
import { calculateRecipeCost } from "./cost";

describe("calculateRecipeCost", () => {
  it("calculates total cost from grams and a per-kilogram price", () => {
    const result = calculateRecipeCost([
      { ingredientId: "cream", quantityG: "500", costPerKg: "8", currencyCode: "QAR" },
      { ingredientId: "sugar", quantityG: "250", costPerKg: "4", currencyCode: "QAR" },
    ]);

    expect(result).toEqual({
      status: "complete",
      currencyCode: "QAR",
      totalCost: "5",
      missingIngredientIds: [],
    });
  });

  it("does not treat missing cost as zero", () => {
    const result = calculateRecipeCost([
      { ingredientId: "cream", quantityG: "500", costPerKg: "8", currencyCode: "QAR" },
      { ingredientId: "sugar", quantityG: "250" },
    ]);

    expect(result.status).toBe("incomplete");
    expect(result.totalCost).toBeNull();
    expect(result.missingIngredientIds).toEqual(["sugar"]);
  });

  it("refuses to add prices in different currencies", () => {
    const result = calculateRecipeCost([
      { ingredientId: "a", quantityG: "100", costPerKg: "8", currencyCode: "QAR" },
      { ingredientId: "b", quantityG: "100", costPerKg: "8", currencyCode: "USD" },
    ]);

    expect(result.status).toBe("incompatible");
    expect(result.reason).toBe("MIXED_CURRENCIES");
    expect(result.totalCost).toBeNull();
  });

  it("rejects negative ingredient costs", () => {
    expect(() =>
      calculateRecipeCost([
        { ingredientId: "a", quantityG: "100", costPerKg: "-1", currencyCode: "QAR" },
      ]),
    ).toThrow("Cost per kg cannot be negative");
  });
});
