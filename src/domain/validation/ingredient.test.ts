import { describe, expect, it } from "vitest";
import {
  ingredientCompositionInputSchema,
  ingredientCostInputSchema,
  ingredientInputSchema,
} from "./ingredient";

describe("ingredientInputSchema", () => {
  it("requires bilingual names and a category", () => {
    expect(
      ingredientInputSchema.safeParse({
        nameAr: "سكر",
        nameEn: "Sugar",
        categoryKey: "sweetener",
      }).success,
    ).toBe(true);
  });

  it("rejects an empty ingredient name", () => {
    expect(
      ingredientInputSchema.safeParse({
        nameAr: " ",
        nameEn: "Sugar",
        categoryKey: "sweetener",
      }).success,
    ).toBe(false);
  });
});

describe("ingredientCompositionInputSchema", () => {
  it("allows incomplete composition facts without filling missing values", () => {
    const result = ingredientCompositionInputSchema.safeParse({
      fatPct: 35,
      sourceType: "label",
      sourceLabel: "Supplier label",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.waterPct).toBeUndefined();
      expect(result.data.msnfPct).toBeUndefined();
    }
  });

  it("rejects percentages outside 0 to 100", () => {
    const result = ingredientCompositionInputSchema.safeParse({
      fatPct: 101,
      sourceType: "manual",
    });

    expect(result.success).toBe(false);
  });

  it("requires a source label for supplier, label and laboratory data", () => {
    const result = ingredientCompositionInputSchema.safeParse({
      fatPct: 35,
      sourceType: "laboratory",
    });

    expect(result.success).toBe(false);
  });

  it("requires at least one composition property", () => {
    const result = ingredientCompositionInputSchema.safeParse({
      sourceType: "manual",
    });

    expect(result.success).toBe(false);
  });
});

describe("ingredientCostInputSchema", () => {
  it("accepts a sourced price with an explicit currency", () => {
    expect(
      ingredientCostInputSchema.safeParse({
        costPerKg: 8.5,
        currencyCode: "QAR",
        sourceType: "supplier",
        sourceLabel: "Supplier price list",
      }).success,
    ).toBe(true);
  });

  it("rejects lowercase or malformed currency codes", () => {
    expect(
      ingredientCostInputSchema.safeParse({
        costPerKg: 8.5,
        currencyCode: "qar",
        sourceType: "manual",
      }).success,
    ).toBe(false);
  });

  it("requires a source label for supplier pricing", () => {
    expect(
      ingredientCostInputSchema.safeParse({
        costPerKg: 8.5,
        currencyCode: "QAR",
        sourceType: "supplier",
      }).success,
    ).toBe(false);
  });
});
