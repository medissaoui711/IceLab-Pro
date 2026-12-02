import Decimal from "decimal.js";

export const COMPOSITION_ATTRIBUTES = [
  "fatPct",
  "proteinPct",
  "carbohydratePct",
  "sugarsPct",
  "waterPct",
  "totalSolidsPct",
  "msnfPct",
] as const;

export type CompositionAttribute = (typeof COMPOSITION_ATTRIBUTES)[number];

export type IngredientComposition = Partial<
  Record<CompositionAttribute, string | number>
>;

export interface RecipeIngredientInput {
  ingredientId: string;
  quantityG: string | number;
  composition: IngredientComposition;
}

export interface AttributeAnalysis {
  status: "complete" | "incomplete";
  valuePct: string | null;
  knownContributionG: string;
  missingIngredientIds: string[];
}

export interface RecipeCompositionAnalysis {
  totalMassG: string;
  attributes: Record<CompositionAttribute, AttributeAnalysis>;
}

function decimal(value: string | number, field: string): Decimal {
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

function normalized(value: Decimal): string {
  return value.toDecimalPlaces(8, Decimal.ROUND_HALF_UP).toString();
}

export function analyzeRecipeComposition(
  ingredients: RecipeIngredientInput[],
): RecipeCompositionAnalysis {
  if (ingredients.length === 0) {
    throw new Error("A recipe must contain at least one ingredient");
  }

  const normalizedIngredients = ingredients.map((ingredient) => {
    if (!ingredient.ingredientId.trim()) {
      throw new Error("Ingredient identifier is required");
    }

    const quantity = decimal(ingredient.quantityG, "quantityG");
    if (!quantity.isPositive()) {
      throw new Error("Ingredient quantity must be greater than zero");
    }

    return { ...ingredient, quantity };
  });

  const totalMass = normalizedIngredients.reduce(
    (sum, ingredient) => sum.plus(ingredient.quantity),
    new Decimal(0),
  );

  const attributes = {} as Record<CompositionAttribute, AttributeAnalysis>;

  for (const attribute of COMPOSITION_ATTRIBUTES) {
    let knownContribution = new Decimal(0);
    const missingIngredientIds: string[] = [];

    for (const ingredient of normalizedIngredients) {
      const rawValue = ingredient.composition[attribute];

      if (rawValue === undefined || rawValue === null || rawValue === "") {
        missingIngredientIds.push(ingredient.ingredientId);
        continue;
      }

      const percentage = decimal(rawValue, attribute);
      if (percentage.isNegative() || percentage.greaterThan(100)) {
        throw new Error(`${attribute} must be between 0 and 100`);
      }

      knownContribution = knownContribution.plus(
        ingredient.quantity.mul(percentage).div(100),
      );
    }

    const complete = missingIngredientIds.length === 0;

    attributes[attribute] = {
      status: complete ? "complete" : "incomplete",
      valuePct: complete
        ? normalized(knownContribution.div(totalMass).mul(100))
        : null,
      knownContributionG: normalized(knownContribution),
      missingIngredientIds,
    };
  }

  return {
    totalMassG: normalized(totalMass),
    attributes,
  };
}

export interface ScaledIngredient {
  ingredientId: string;
  quantityG: string;
}

export function scaleRecipe(
  ingredients: RecipeIngredientInput[],
  targetMassG: string | number,
): ScaledIngredient[] {
  if (ingredients.length === 0) {
    throw new Error("A recipe must contain at least one ingredient");
  }

  const target = decimal(targetMassG, "targetMassG");
  if (!target.isPositive()) {
    throw new Error("Target batch mass must be greater than zero");
  }

  const sourceMass = ingredients.reduce((sum, ingredient) => {
    const quantity = decimal(ingredient.quantityG, "quantityG");
    if (!quantity.isPositive()) {
      throw new Error("Ingredient quantity must be greater than zero");
    }
    return sum.plus(quantity);
  }, new Decimal(0));

  if (!sourceMass.isPositive()) {
    throw new Error("Source recipe mass must be greater than zero");
  }

  const factor = target.div(sourceMass);

  return ingredients.map((ingredient) => ({
    ingredientId: ingredient.ingredientId,
    quantityG: normalized(decimal(ingredient.quantityG, "quantityG").mul(factor)),
  }));
}

export interface MassBalanceResult {
  recipeMassG: string;
  targetMassG: string;
  varianceG: string;
  balanced: boolean;
}

export function checkMassBalance(
  quantitiesG: Array<string | number>,
  targetMassG: string | number,
  toleranceG: string | number = "0.01",
): MassBalanceResult {
  if (quantitiesG.length === 0) {
    throw new Error("At least one ingredient quantity is required");
  }

  const target = decimal(targetMassG, "targetMassG");
  const tolerance = decimal(toleranceG, "toleranceG");

  if (!target.isPositive()) {
    throw new Error("Target batch mass must be greater than zero");
  }
  if (tolerance.isNegative()) {
    throw new Error("Tolerance cannot be negative");
  }

  const recipeMass = quantitiesG.reduce((sum, quantity) => {
    const parsed = decimal(quantity, "quantityG");
    if (parsed.isNegative()) {
      throw new Error("Ingredient quantity cannot be negative");
    }
    return sum.plus(parsed);
  }, new Decimal(0));

  const variance = recipeMass.minus(target);

  return {
    recipeMassG: normalized(recipeMass),
    targetMassG: normalized(target),
    varianceG: normalized(variance),
    balanced: variance.abs().lessThanOrEqualTo(tolerance),
  };
}
