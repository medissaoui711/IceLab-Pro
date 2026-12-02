import { z } from "zod";

const optionalPercentage = z
  .number()
  .finite()
  .min(0, "Percentage cannot be negative")
  .max(100, "Percentage cannot exceed 100")
  .nullable()
  .optional();

export const ingredientCompositionInputSchema = z
  .object({
    fatPct: optionalPercentage,
    proteinPct: optionalPercentage,
    carbohydratePct: optionalPercentage,
    sugarsPct: optionalPercentage,
    waterPct: optionalPercentage,
    totalSolidsPct: optionalPercentage,
    msnfPct: optionalPercentage,
    lactosePct: optionalPercentage,
    sucrosePct: optionalPercentage,
    glucosePct: optionalPercentage,
    fructosePct: optionalPercentage,
    sourceType: z.enum(["supplier", "label", "laboratory", "estimated", "manual"]),
    sourceLabel: z.string().trim().max(240).optional(),
    sourceReferenceId: z.string().uuid().optional(),
    sourceDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")
      .optional(),
    notes: z.string().trim().max(4000).optional(),
  })
  .superRefine((value, context) => {
    const properties = [
      value.fatPct,
      value.proteinPct,
      value.carbohydratePct,
      value.sugarsPct,
      value.waterPct,
      value.totalSolidsPct,
      value.msnfPct,
      value.lactosePct,
      value.sucrosePct,
      value.glucosePct,
      value.fructosePct,
    ];

    if (properties.every((property) => property === undefined || property === null)) {
      context.addIssue({
        code: "custom",
        path: ["fatPct"],
        message: "At least one composition property is required",
      });
    }

    if (
      ["supplier", "label", "laboratory"].includes(value.sourceType) &&
      !value.sourceLabel
    ) {
      context.addIssue({
        code: "custom",
        path: ["sourceLabel"],
        message: "A source label is required for supplier, label or laboratory data",
      });
    }
  });

export const ingredientCostInputSchema = z
  .object({
    costPerKg: z.number().finite().min(0),
    currencyCode: z.string().regex(/^[A-Z]{3}$/, "Use a three-letter uppercase currency code"),
    sourceType: z.enum(["supplier", "label", "laboratory", "estimated", "manual"]),
    sourceLabel: z.string().trim().max(240).optional(),
    sourceReferenceId: z.string().uuid().optional(),
    effectiveDate: z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/, "Use YYYY-MM-DD").optional(),
    notes: z.string().trim().max(4000).optional(),
  })
  .superRefine((value, context) => {
    if (
      ["supplier", "label", "laboratory"].includes(value.sourceType) &&
      !value.sourceLabel
    ) {
      context.addIssue({
        code: "custom",
        path: ["sourceLabel"],
        message: "A source label is required for supplier, label or laboratory costs",
      });
    }
  });

export const ingredientInputSchema = z.object({
  nameAr: z.string().trim().min(1).max(180),
  nameEn: z.string().trim().min(1).max(180),
  categoryKey: z.string().trim().min(1).max(80),
  allergens: z.array(z.string().trim().min(1).max(100)).max(50).default([]),
  functionalProperties: z
    .array(z.string().trim().min(1).max(120))
    .max(50)
    .default([]),
  technicalNotes: z.string().trim().max(4000).optional(),
});

export type IngredientInput = z.infer<typeof ingredientInputSchema>;
export type IngredientCostInput = z.infer<typeof ingredientCostInputSchema>;
export type IngredientCompositionInput = z.infer<
  typeof ingredientCompositionInputSchema
>;
