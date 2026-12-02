import Decimal from "decimal.js";

export interface RecipeCostIngredientInput {
  ingredientId: string;
  quantityG: string | number;
  costPerKg?: string | number | null;
  currencyCode?: string | null;
}

export interface RecipeCostResult {
  status: "complete" | "incomplete" | "incompatible";
  currencyCode: string | null;
  totalCost: string | null;
  missingIngredientIds: string[];
  reason?: "MIXED_CURRENCIES";
}

function parseDecimal(value: string | number, field: string): Decimal {
  let parsed: Decimal;
  try {
    parsed = new Decimal(value);
  } catch {
    throw new Error(`Invalid numeric value for ${field}`);
  }
  if (!parsed.isFinite()) {
    throw new Error(`Non-finite numeric value for ${field}`);
  }
  return parsed;
}

export function calculateRecipeCost(
  ingredients: RecipeCostIngredientInput[],
): RecipeCostResult {
  if (ingredients.length === 0) {
    throw new Error("A recipe must contain at least one ingredient");
  }

  const missingIngredientIds: string[] = [];
  const currencies = new Set<string>();
  let total = new Decimal(0);

  for (const ingredient of ingredients) {
    const quantity = parseDecimal(ingredient.quantityG, "quantityG");
    if (quantity.isNegative()) {
      throw new Error("Ingredient quantity cannot be negative");
    }

    if (
      ingredient.costPerKg === undefined ||
      ingredient.costPerKg === null ||
      ingredient.currencyCode === undefined ||
      ingredient.currencyCode === null ||
      ingredient.currencyCode.trim() === ""
    ) {
      missingIngredientIds.push(ingredient.ingredientId);
      continue;
    }

    const costPerKg = parseDecimal(ingredient.costPerKg, "costPerKg");
    if (costPerKg.isNegative()) {
      throw new Error("Cost per kg cannot be negative");
    }

    currencies.add(ingredient.currencyCode.toUpperCase());
    total = total.plus(quantity.mul(costPerKg).div(1000));
  }

  if (currencies.size > 1) {
    return {
      status: "incompatible",
      currencyCode: null,
      totalCost: null,
      missingIngredientIds,
      reason: "MIXED_CURRENCIES",
    };
  }

  if (missingIngredientIds.length > 0) {
    return {
      status: "incomplete",
      currencyCode: currencies.size === 1 ? [...currencies][0] : null,
      totalCost: null,
      missingIngredientIds,
    };
  }

  return {
    status: "complete",
    currencyCode: [...currencies][0] ?? null,
    totalCost: total.toDecimalPlaces(4, Decimal.ROUND_HALF_UP).toString(),
    missingIngredientIds: [],
  };
}
