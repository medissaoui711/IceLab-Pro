# IceLab Pro — Initial data model

- Version: 0.1.0
- Status: Draft schema; pending migration generation and database verification
- Date: 2026-12-02

## Entities

| Entity | Purpose | Important invariant |
|---|---|---|
| ingredients | Canonical ingredient identity, bilingual names, category, allergens and functional properties | Ingredient identity is not overwritten by a composition update |
| ingredient_compositions | Versioned composition facts with source type, reference and effective date | Missing values remain NULL; a new composition revision gets a new version |
| ingredient_costs | Versioned ingredient cost per kg, currency, effective date and source | Currency is explicit; a new price revision does not rewrite old recipe costs |
| reference_sources | Traceable supplier, label, laboratory or scientific references | References are retained rather than copied into untraceable free text only |
| product_types | Product categories and configurable target ranges | Target ranges must retain their reference and are not universal defaults |
| recipes | Recipe identity, product class, flavor and lifecycle status | Recipe identity is separate from recipe content |
| recipe_versions | Immutable formulation snapshots and calculation-model version | A change creates a new version; historical versions remain available; at most one version per recipe can be approved at a time |
| recipe_version_ingredients | Ingredient lines, quantity, composition snapshot and cost snapshot | Recipe version retains the ingredient facts used at calculation time |
| process_templates and process_template_steps | Versioned process instructions with optional product-specific temperature/time ranges | No universal process temperature or time is assumed |
| production_batches | Actual production run linked to one recipe version | Batch cannot silently follow the recipe's latest version |
| batch_process_steps | Actual step completion, temperature, duration and notes | Actual observations are stored separately from planned template instructions |
| batch_ingredients | Planned and actual quantities plus composition snapshot | Actual production records are separate from planned recipe data |
| batch_measurements | Temperature, time and other measured process observations | Every measurement has a unit and timestamp |
| quality_checks | Sensory/quality outcome and evidence | Quality outcome does not mean food-safety certification |
| calculation_models | Versioned scientific method, parameters, source and limitations | Only reviewed models may be marked validated |
| calculation_results | Input snapshots and outputs linked to a specific calculation model version | Results retain their inputs, completeness state and limitations for later audit |
| audit_events | Record of material changes and actions | Application services must append events for material changes |

## Persistence rules

1. Store mass quantities in grams and composition facts as percentage values on a 100 g basis in the current MVP.
2. Store decimal database values as PostgreSQL NUMERIC; expose them to calculation functions as decimal strings.
3. Do not use binary floating-point for persisted scientific quantities or formula coefficients.
4. Preserve the composition profile and ingredient-name snapshots in each recipe version.
5. Preserve recipe-version identity and actual ingredient snapshots in each production batch.
6. Recipe edits create a new recipe version. Never update an old version to represent a new formulation.
7. Do not hard-delete referenced ingredients, recipe versions or batches through normal application flows. Archive or deactivate instead.
8. All database writes will be performed through server-side services after authentication and authorization are active.
9. Database migrations must be generated, reviewed, committed and applied through a controlled procedure; no automatic production migration at app startup.
10. The schema is a first draft. It has not yet been applied to PostgreSQL or verified through Drizzle migration generation.

## Known gaps before production

- Owner authentication/session model and authorization guard
- Complete review of DB-level CHECK constraints and integration tests (initial range/positive-quantity checks are present in the Drizzle schema)
- Migration SQL and migration journal
- Backup, restore and integrity verification
- Currency and unit conversion policy
- Data retention and deletion procedure
- Independent schema review and database integration tests
