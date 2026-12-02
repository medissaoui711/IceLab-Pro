import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const ingredientSourceEnum = pgEnum("ingredient_source", [
  "supplier",
  "label",
  "laboratory",
  "estimated",
  "manual",
]);

export const recipeStatusEnum = pgEnum("recipe_status", [
  "draft",
  "approved",
  "archived",
]);

export const batchStatusEnum = pgEnum("batch_status", [
  "planned",
  "in_progress",
  "completed",
  "rejected",
  "needs_review",
]);

export const qualityOutcomeEnum = pgEnum("quality_outcome", [
  "accepted",
  "rejected",
  "needs_review",
]);

export const calculationModelStatusEnum = pgEnum("calculation_model_status", [
  "draft",
  "validated",
  "deprecated",
]);

export const referenceSources = pgTable("reference_sources", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  publisher: varchar("publisher", { length: 200 }),
  url: text("url"),
  citation: text("citation"),
  versionLabel: varchar("version_label", { length: 80 }),
  accessedAt: timestamp("accessed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const ingredients = pgTable(
  "ingredients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nameAr: varchar("name_ar", { length: 180 }).notNull(),
    nameEn: varchar("name_en", { length: 180 }).notNull(),
    categoryKey: varchar("category_key", { length: 80 }).notNull(),
    baseUnit: varchar("base_unit", { length: 8 }).notNull().default("g"),
    allergens: text("allergens").array().notNull().default([]),
    functionalProperties: text("functional_properties").array().notNull().default([]),
    technicalNotes: text("technical_notes"),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("ingredients_category_idx").on(table.categoryKey),
    index("ingredients_name_ar_idx").on(table.nameAr),
    index("ingredients_name_en_idx").on(table.nameEn),
  ],
);

export const ingredientCompositions = pgTable(
  "ingredient_compositions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    versionNo: integer("version_no").notNull(),
    basisMassG: numeric("basis_mass_g", { precision: 12, scale: 4 }).notNull().default("100"),
    fatPct: numeric("fat_pct", { precision: 8, scale: 4 }),
    proteinPct: numeric("protein_pct", { precision: 8, scale: 4 }),
    carbohydratePct: numeric("carbohydrate_pct", { precision: 8, scale: 4 }),
    sugarsPct: numeric("sugars_pct", { precision: 8, scale: 4 }),
    waterPct: numeric("water_pct", { precision: 8, scale: 4 }),
    totalSolidsPct: numeric("total_solids_pct", { precision: 8, scale: 4 }),
    msnfPct: numeric("msnf_pct", { precision: 8, scale: 4 }),
    lactosePct: numeric("lactose_pct", { precision: 8, scale: 4 }),
    sucrosePct: numeric("sucrose_pct", { precision: 8, scale: 4 }),
    glucosePct: numeric("glucose_pct", { precision: 8, scale: 4 }),
    fructosePct: numeric("fructose_pct", { precision: 8, scale: 4 }),
    sourceType: ingredientSourceEnum("source_type").notNull(),
    sourceLabel: varchar("source_label", { length: 240 }),
    sourceReferenceId: uuid("source_reference_id").references(() => referenceSources.id, {
      onDelete: "set null",
    }),
    sourceDate: date("source_date"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("ingredient_compositions_version_uq").on(
      table.ingredientId,
      table.versionNo,
    ),
    index("ingredient_compositions_ingredient_idx").on(table.ingredientId),
    check("ingredient_compositions_basis_100g_check", sql`${table.basisMassG} = 100`),
    check(
      "ingredient_compositions_percentages_check",
      sql`(${table.fatPct} IS NULL OR ${table.fatPct} BETWEEN 0 AND 100)
        AND (${table.proteinPct} IS NULL OR ${table.proteinPct} BETWEEN 0 AND 100)
        AND (${table.carbohydratePct} IS NULL OR ${table.carbohydratePct} BETWEEN 0 AND 100)
        AND (${table.sugarsPct} IS NULL OR ${table.sugarsPct} BETWEEN 0 AND 100)
        AND (${table.waterPct} IS NULL OR ${table.waterPct} BETWEEN 0 AND 100)
        AND (${table.totalSolidsPct} IS NULL OR ${table.totalSolidsPct} BETWEEN 0 AND 100)
        AND (${table.msnfPct} IS NULL OR ${table.msnfPct} BETWEEN 0 AND 100)
        AND (${table.lactosePct} IS NULL OR ${table.lactosePct} BETWEEN 0 AND 100)
        AND (${table.sucrosePct} IS NULL OR ${table.sucrosePct} BETWEEN 0 AND 100)
        AND (${table.glucosePct} IS NULL OR ${table.glucosePct} BETWEEN 0 AND 100)
        AND (${table.fructosePct} IS NULL OR ${table.fructosePct} BETWEEN 0 AND 100)`,
    ),
    check("ingredient_compositions_version_positive_check", sql`${table.versionNo} > 0`),
  ],
);

export const ingredientCosts = pgTable(
  "ingredient_costs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    versionNo: integer("version_no").notNull(),
    costPerKg: numeric("cost_per_kg", { precision: 14, scale: 4 }).notNull(),
    currencyCode: varchar("currency_code", { length: 3 }).notNull(),
    effectiveDate: date("effective_date"),
    sourceType: ingredientSourceEnum("source_type").notNull(),
    sourceLabel: varchar("source_label", { length: 240 }),
    sourceReferenceId: uuid("source_reference_id").references(() => referenceSources.id, {
      onDelete: "set null",
    }),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("ingredient_costs_version_uq").on(table.ingredientId, table.versionNo),
    index("ingredient_costs_ingredient_idx").on(table.ingredientId),
    check("ingredient_costs_version_positive_check", sql`${table.versionNo} > 0`),
    check("ingredient_costs_nonnegative_check", sql`${table.costPerKg} >= 0`),
    check("ingredient_costs_currency_code_check", sql`${table.currencyCode} ~ '^[A-Z]{3}
  id: uuid("id").defaultRandom().primaryKey(),
  key: varchar("key", { length: 80 }).notNull().unique(),
  nameAr: varchar("name_ar", { length: 180 }).notNull(),
  nameEn: varchar("name_en", { length: 180 }).notNull(),
  descriptionAr: text("description_ar"),
  descriptionEn: text("description_en"),
  targetRanges: jsonb("target_ranges").$type<
    Record<string, { min?: string; max?: string; unit: string; reference?: string }>
  >(),
  referenceNotes: text("reference_notes"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const recipes = pgTable(
  "recipes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nameAr: varchar("name_ar", { length: 180 }).notNull(),
    nameEn: varchar("name_en", { length: 180 }).notNull(),
    productTypeId: uuid("product_type_id").references(() => productTypes.id, {
      onDelete: "set null",
    }),
    flavorAr: varchar("flavor_ar", { length: 180 }),
    flavorEn: varchar("flavor_en", { length: 180 }),
    status: recipeStatusEnum("status").notNull().default("draft"),
    notes: text("notes"),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("recipes_product_type_idx").on(table.productTypeId),
    index("recipes_status_idx").on(table.status),
  ],
);

export const recipeVersions = pgTable(
  "recipe_versions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipes.id, { onDelete: "restrict" }),
    versionNo: integer("version_no").notNull(),
    formulaModelVersion: varchar("formula_model_version", { length: 80 }).notNull(),
    declaredBatchMassG: numeric("declared_batch_mass_g", { precision: 14, scale: 4 }),
    changeSummary: text("change_summary"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("recipe_versions_number_uq").on(table.recipeId, table.versionNo),
    index("recipe_versions_recipe_idx").on(table.recipeId),
    check("recipe_versions_number_positive_check", sql`${table.versionNo} > 0`),
    check(
      "recipe_versions_batch_mass_positive_check",
      sql`${table.declaredBatchMassG} IS NULL OR ${table.declaredBatchMassG} > 0`,
    ),
  ],
);

export const recipeVersionIngredients = pgTable(
  "recipe_version_ingredients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    recipeVersionId: uuid("recipe_version_id")
      .notNull()
      .references(() => recipeVersions.id, { onDelete: "restrict" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "restrict" }),
    compositionProfileId: uuid("composition_profile_id").references(
      () => ingredientCompositions.id,
      { onDelete: "set null" },
    ),
    lineNo: integer("line_no").notNull(),
    quantityG: numeric("quantity_g", { precision: 14, scale: 4 }).notNull(),
    costPerKgSnapshot: numeric("cost_per_kg_snapshot", { precision: 14, scale: 4 }),
    currencyCode: varchar("currency_code", { length: 3 }),
    ingredientNameSnapshot: jsonb("ingredient_name_snapshot").$type<{
      ar: string;
      en: string;
    }>(),
    compositionSnapshot: jsonb("composition_snapshot").$type<Record<string, string | null>>(),
    notes: text("notes"),
  },
  (table) => [
    uniqueIndex("recipe_version_ingredients_line_uq").on(
      table.recipeVersionId,
      table.lineNo,
    ),
    index("recipe_version_ingredients_recipe_idx").on(table.recipeVersionId),
    check("recipe_version_ingredients_quantity_positive_check", sql`${table.quantityG} > 0`),
    check("recipe_version_ingredients_line_positive_check", sql`${table.lineNo} > 0`),
  ],
);

export const productionBatches = pgTable(
  "production_batches",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchNumber: varchar("batch_number", { length: 80 }).notNull().unique(),
    recipeVersionId: uuid("recipe_version_id")
      .notNull()
      .references(() => recipeVersions.id, { onDelete: "restrict" }),
    productionDate: date("production_date").notNull(),
    plannedMassG: numeric("planned_mass_g", { precision: 14, scale: 4 }).notNull(),
    actualMassG: numeric("actual_mass_g", { precision: 14, scale: 4 }),
    status: batchStatusEnum("status").notNull().default("planned"),
    processNotes: text("process_notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("production_batches_recipe_version_idx").on(table.recipeVersionId),
    index("production_batches_date_idx").on(table.productionDate),
    index("production_batches_status_idx").on(table.status),
    check("production_batches_planned_mass_positive_check", sql`${table.plannedMassG} > 0`),
    check(
      "production_batches_actual_mass_nonnegative_check",
      sql`${table.actualMassG} IS NULL OR ${table.actualMassG} >= 0`,
    ),
  ],
);

export const batchIngredients = pgTable(
  "batch_ingredients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchId: uuid("batch_id")
      .notNull()
      .references(() => productionBatches.id, { onDelete: "cascade" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "restrict" }),
    plannedQuantityG: numeric("planned_quantity_g", { precision: 14, scale: 4 }).notNull(),
    actualQuantityG: numeric("actual_quantity_g", { precision: 14, scale: 4 }),
    compositionSnapshot: jsonb("composition_snapshot").$type<Record<string, string | null>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("batch_ingredients_batch_idx").on(table.batchId),
    check("batch_ingredients_planned_quantity_positive_check", sql`${table.plannedQuantityG} > 0`),
    check(
      "batch_ingredients_actual_quantity_nonnegative_check",
      sql`${table.actualQuantityG} IS NULL OR ${table.actualQuantityG} >= 0`,
    ),
  ],
);

export const batchMeasurements = pgTable(
  "batch_measurements",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchId: uuid("batch_id")
      .notNull()
      .references(() => productionBatches.id, { onDelete: "cascade" }),
    metricKey: varchar("metric_key", { length: 100 }).notNull(),
    numericValue: numeric("numeric_value", { precision: 14, scale: 5 }).notNull(),
    unit: varchar("unit", { length: 24 }).notNull(),
    measuredAt: timestamp("measured_at", { withTimezone: true }).notNull(),
    notes: text("notes"),
  },
  (table) => [index("batch_measurements_batch_idx").on(table.batchId)],
);

export const qualityChecks = pgTable(
  "quality_checks",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchId: uuid("batch_id")
      .notNull()
      .references(() => productionBatches.id, { onDelete: "cascade" }),
    checkType: varchar("check_type", { length: 100 }).notNull(),
    outcome: qualityOutcomeEnum("outcome").notNull(),
    score: smallint("score"),
    notes: text("notes"),
    evidenceReference: text("evidence_reference"),
    checkedAt: timestamp("checked_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("quality_checks_batch_idx").on(table.batchId),
    check("quality_checks_score_range_check", sql`${table.score} IS NULL OR ${table.score} BETWEEN 0 AND 100`),
  ],
);

export const calculationModels = pgTable(
  "calculation_models",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    modelKey: varchar("model_key", { length: 100 }).notNull(),
    version: varchar("version", { length: 80 }).notNull(),
    status: calculationModelStatusEnum("status").notNull().default("draft"),
    methodDescription: text("method_description").notNull(),
    parameters: jsonb("parameters").$type<Record<string, string | number | boolean>>(),
    sourceReferenceId: uuid("source_reference_id").references(() => referenceSources.id, {
      onDelete: "set null",
    }),
    limitations: text("limitations"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("calculation_models_key_version_uq").on(table.modelKey, table.version),
  ],
);

export const auditEvents = pgTable(
  "audit_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    entityType: varchar("entity_type", { length: 100 }).notNull(),
    entityId: uuid("entity_id"),
    action: varchar("action", { length: 100 }).notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("audit_events_entity_idx").on(table.entityType, table.entityId),
    index("audit_events_occurred_idx").on(table.occurredAt),
  ],
);
`),
  ],
);

export const productTypes = pgTable("product_types", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: varchar("key", { length: 80 }).notNull().unique(),
  nameAr: varchar("name_ar", { length: 180 }).notNull(),
  nameEn: varchar("name_en", { length: 180 }).notNull(),
  descriptionAr: text("description_ar"),
  descriptionEn: text("description_en"),
  targetRanges: jsonb("target_ranges").$type<
    Record<string, { min?: string; max?: string; unit: string; reference?: string }>
  >(),
  referenceNotes: text("reference_notes"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const recipes = pgTable(
  "recipes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nameAr: varchar("name_ar", { length: 180 }).notNull(),
    nameEn: varchar("name_en", { length: 180 }).notNull(),
    productTypeId: uuid("product_type_id").references(() => productTypes.id, {
      onDelete: "set null",
    }),
    flavorAr: varchar("flavor_ar", { length: 180 }),
    flavorEn: varchar("flavor_en", { length: 180 }),
    status: recipeStatusEnum("status").notNull().default("draft"),
    notes: text("notes"),
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("recipes_product_type_idx").on(table.productTypeId),
    index("recipes_status_idx").on(table.status),
  ],
);

export const recipeVersions = pgTable(
  "recipe_versions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipes.id, { onDelete: "restrict" }),
    versionNo: integer("version_no").notNull(),
    formulaModelVersion: varchar("formula_model_version", { length: 80 }).notNull(),
    declaredBatchMassG: numeric("declared_batch_mass_g", { precision: 14, scale: 4 }),
    changeSummary: text("change_summary"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("recipe_versions_number_uq").on(table.recipeId, table.versionNo),
    index("recipe_versions_recipe_idx").on(table.recipeId),
    check("recipe_versions_number_positive_check", sql`${table.versionNo} > 0`),
    check(
      "recipe_versions_batch_mass_positive_check",
      sql`${table.declaredBatchMassG} IS NULL OR ${table.declaredBatchMassG} > 0`,
    ),
  ],
);

export const recipeVersionIngredients = pgTable(
  "recipe_version_ingredients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    recipeVersionId: uuid("recipe_version_id")
      .notNull()
      .references(() => recipeVersions.id, { onDelete: "restrict" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "restrict" }),
    compositionProfileId: uuid("composition_profile_id").references(
      () => ingredientCompositions.id,
      { onDelete: "set null" },
    ),
    lineNo: integer("line_no").notNull(),
    quantityG: numeric("quantity_g", { precision: 14, scale: 4 }).notNull(),
    costPerKgSnapshot: numeric("cost_per_kg_snapshot", { precision: 14, scale: 4 }),
    currencyCode: varchar("currency_code", { length: 3 }),
    ingredientNameSnapshot: jsonb("ingredient_name_snapshot").$type<{
      ar: string;
      en: string;
    }>(),
    compositionSnapshot: jsonb("composition_snapshot").$type<Record<string, string | null>>(),
    notes: text("notes"),
  },
  (table) => [
    uniqueIndex("recipe_version_ingredients_line_uq").on(
      table.recipeVersionId,
      table.lineNo,
    ),
    index("recipe_version_ingredients_recipe_idx").on(table.recipeVersionId),
    check("recipe_version_ingredients_quantity_positive_check", sql`${table.quantityG} > 0`),
    check("recipe_version_ingredients_line_positive_check", sql`${table.lineNo} > 0`),
  ],
);

export const productionBatches = pgTable(
  "production_batches",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchNumber: varchar("batch_number", { length: 80 }).notNull().unique(),
    recipeVersionId: uuid("recipe_version_id")
      .notNull()
      .references(() => recipeVersions.id, { onDelete: "restrict" }),
    productionDate: date("production_date").notNull(),
    plannedMassG: numeric("planned_mass_g", { precision: 14, scale: 4 }).notNull(),
    actualMassG: numeric("actual_mass_g", { precision: 14, scale: 4 }),
    status: batchStatusEnum("status").notNull().default("planned"),
    processNotes: text("process_notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("production_batches_recipe_version_idx").on(table.recipeVersionId),
    index("production_batches_date_idx").on(table.productionDate),
    index("production_batches_status_idx").on(table.status),
    check("production_batches_planned_mass_positive_check", sql`${table.plannedMassG} > 0`),
    check(
      "production_batches_actual_mass_nonnegative_check",
      sql`${table.actualMassG} IS NULL OR ${table.actualMassG} >= 0`,
    ),
  ],
);

export const batchIngredients = pgTable(
  "batch_ingredients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchId: uuid("batch_id")
      .notNull()
      .references(() => productionBatches.id, { onDelete: "cascade" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "restrict" }),
    plannedQuantityG: numeric("planned_quantity_g", { precision: 14, scale: 4 }).notNull(),
    actualQuantityG: numeric("actual_quantity_g", { precision: 14, scale: 4 }),
    compositionSnapshot: jsonb("composition_snapshot").$type<Record<string, string | null>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("batch_ingredients_batch_idx").on(table.batchId),
    check("batch_ingredients_planned_quantity_positive_check", sql`${table.plannedQuantityG} > 0`),
    check(
      "batch_ingredients_actual_quantity_nonnegative_check",
      sql`${table.actualQuantityG} IS NULL OR ${table.actualQuantityG} >= 0`,
    ),
  ],
);

export const batchMeasurements = pgTable(
  "batch_measurements",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchId: uuid("batch_id")
      .notNull()
      .references(() => productionBatches.id, { onDelete: "cascade" }),
    metricKey: varchar("metric_key", { length: 100 }).notNull(),
    numericValue: numeric("numeric_value", { precision: 14, scale: 5 }).notNull(),
    unit: varchar("unit", { length: 24 }).notNull(),
    measuredAt: timestamp("measured_at", { withTimezone: true }).notNull(),
    notes: text("notes"),
  },
  (table) => [index("batch_measurements_batch_idx").on(table.batchId)],
);

export const qualityChecks = pgTable(
  "quality_checks",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchId: uuid("batch_id")
      .notNull()
      .references(() => productionBatches.id, { onDelete: "cascade" }),
    checkType: varchar("check_type", { length: 100 }).notNull(),
    outcome: qualityOutcomeEnum("outcome").notNull(),
    score: smallint("score"),
    notes: text("notes"),
    evidenceReference: text("evidence_reference"),
    checkedAt: timestamp("checked_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("quality_checks_batch_idx").on(table.batchId),
    check("quality_checks_score_range_check", sql`${table.score} IS NULL OR ${table.score} BETWEEN 0 AND 100`),
  ],
);

export const calculationModels = pgTable(
  "calculation_models",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    modelKey: varchar("model_key", { length: 100 }).notNull(),
    version: varchar("version", { length: 80 }).notNull(),
    status: calculationModelStatusEnum("status").notNull().default("draft"),
    methodDescription: text("method_description").notNull(),
    parameters: jsonb("parameters").$type<Record<string, string | number | boolean>>(),
    sourceReferenceId: uuid("source_reference_id").references(() => referenceSources.id, {
      onDelete: "set null",
    }),
    limitations: text("limitations"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("calculation_models_key_version_uq").on(table.modelKey, table.version),
  ],
);

export const auditEvents = pgTable(
  "audit_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    entityType: varchar("entity_type", { length: 100 }).notNull(),
    entityId: uuid("entity_id"),
    action: varchar("action", { length: 100 }).notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("audit_events_entity_idx").on(table.entityType, table.entityId),
    index("audit_events_occurred_idx").on(table.occurredAt),
  ],
);
