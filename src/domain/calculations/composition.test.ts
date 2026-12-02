import { describe, expect, it } from "vitest";
import {
  analyzeRecipeComposition,
  checkMassBalance,
  scaleRecipe,
  type RecipeIngredientInput,
} from "./composition";

const ingredients: RecipeIngredientInput[] = [
  {
    ingredientId: "cream",
    quantityG: "500",
    composition: { fatPct: "20", waterPct: "60" },
  },
  {
    ingredientId: "sugar",
    quantityG: "500",
    composition: { fatPct: "0", waterPct: "0" },
  },
];

describe("analyzeRecipeComposition", () => {
  it("calculates a mass-weighted attribute when every ingredient value is known", () => {
    const result = analyzeRecipeComposition(ingredients);

    expect(result.totalMassG).toBe("1000");
    expect(result.attributes.fatPct.status).toBe("complete");
    expect(result.attributes.fatPct.valuePct).toBe("10");
    expect(result.attributes.waterPct.valuePct).toBe("30");
  });

  it("does not treat missing composition as zero", () => {
    const result = analyzeRecipeComposition([
      ingredients[0],
      {
        ingredientId: "unknown",
        quantityG: "250",
        composition: {},
      },
    ]);

    expect(result.attributes.fatPct.status).toBe("incomplete");
    expect(result.attributes.fatPct.valuePct).toBeNull();
    expect(result.attributes.fatPct.missingIngredientIds).toEqual(["unknown"]);
    expect(result.attributes.fatPct.knownContributionG).toBe("100");
  });

  it("rejects composition percentages outside the valid interval", () => {
    expect(() =>
      analyzeRecipeComposition([
        {
          ingredientId: "bad",
          quantityG: "100",
          composition: { fatPct: "101" },
        },
      ]),
    ).toThrow("fatPct must be between 0 and 100");
  });

  it("rejects zero or negative ingredient quantities", () => {
    expect(() =>
      analyzeRecipeComposition([
        {
          ingredientId: "bad",
          quantityG: "0",
          composition: {},
        },
      ]),
    ).toThrow("Ingredient quantity must be greater than zero");
  });

  it("rejects an empty recipe", () => {
    expect(() => analyzeRecipeComposition([])).toThrow(
      "A recipe must contain at least one ingredient",
    );
  });
});

describe("scaleRecipe", () => {
  it("scales a recipe proportionally without changing ingredient ratios", () => {
    const scaled = scaleRecipe(ingredients, "2000");

    expect(scaled).toEqual([
      { ingredientId: "cream", quantityG: "1000" },
      { ingredientId: "sugar", quantityG: "1000" },
    ]);
  });

  it("rejects a non-positive target mass", () => {
    expect(() => scaleRecipe(ingredients, "0")).toThrow(
      "Target batch mass must be greater than zero",
    );
  });
});

describe("checkMassBalance", () => {
  it("accepts a recipe within the configured tolerance", () => {
    const result = checkMassBalance(["499.995", "500"], "1000", "0.01");
    expect(result.balanced).toBe(true);
    expect(result.varianceG).toBe("-0.005");
  });

  it("rejects a recipe outside the configured tolerance", () => {
    const result = checkMassBalance(["490", "500"], "1000", "0.01");
    expect(result.balanced).toBe(false);
    expect(result.varianceG).toBe("-10");
  });
});
