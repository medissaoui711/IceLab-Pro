# IceLab Pro — Scientific model boundaries

- Document: SCIENCE-MODEL
- Version: 0.1.0
- Status: Initial engineering baseline; not a validated food-science model
- Date: 2026-12-02

## 1. Governing rule

A numeric result is displayed as complete only when the required input properties are present and valid for every ingredient contributing to that result. Unknown composition values are not zero. Estimated, label-derived, supplier-declared and laboratory-measured values must be distinguishable and retain source, date and basis.

This document defines safe software behavior. It does not certify a formulation, process, product or food-safety outcome.

## 2. Composition facts and overlapping attributes

Ingredient properties such as water, fat, protein, carbohydrate, sugars, total solids and MSNF can overlap. They must not be summed as if they were mutually exclusive fractions unless a specific exclusive-component model has been defined and validated.

For MVP, composition attributes are stored as separate facts on a per-100-g basis. The calculation engine computes each requested attribute independently using a mass-weighted average. It does not infer MSNF from generic protein/carbohydrate fields, nor infer total solids from incomplete label data.

For a property p with complete ingredient data:

p_mix (%) = 100 × sum(quantity_i_g × p_i_pct / 100) / sum(quantity_i_g)

If any ingredient lacks p_i_pct, the result status is INCOMPLETE; the engine returns missing ingredient identifiers and does not publish a complete mix percentage. Partial known contribution may be retained for diagnostics, but must be labelled partial.

## 3. MVP deterministic calculations

### 3.1 Recipe mass balance

recipe_mass_g = sum of ingredient quantities in grams.

When a target batch mass is supplied:

mass_variance_g = recipe_mass_g - target_batch_mass_g

A recipe can be marked mass-balanced only when the absolute variance is within a documented software rounding tolerance. This tolerance is not a food-science target.

### 3.2 Scaling

scale_factor = target_batch_mass_g / source_recipe_mass_g

scaled_quantity_i_g = source_quantity_i_g × scale_factor

Use decimal-safe arithmetic or a documented precision strategy. Do not round stored values to display precision. Display rounding must not change stored recipe proportions.

### 3.3 Weighted composition attributes

For each attribute independently, calculate the mass-weighted percentage only if all contributing ingredient values are known and valid. The initial attribute set includes fat, protein, carbohydrate, sugars, water, total solids and MSNF. Availability is data-dependent.

### 3.4 Recipe cost

Cost is calculated only when ingredient quantity and unit-cost basis are compatible and known. Missing prices produce an INCOMPLETE cost result, not a zero-cost ingredient. Currency and cost effective date must be explicit.

## 4. Deferred scientific models

The following are outside the initial calculation-engine release and must not be represented as validated until their method, coefficients, input requirements, reference conditions and independent test cases are approved:

- PAC / Potere Anti-Congelante
- POD / relative sweetness
- Freezing-point depression and freezing curve estimation
- Leighton method or other freezing-curve models
- Texture, viscosity, ice-crystal and mouthfeel prediction
- Melting resistance / meltdown prediction
- Overrun estimates without measured volume or density data
- Sensory compatibility predictions

PAC is a relative formulation index used in some gelato practice; it is not itself a direct measured freezing point. Coefficients vary by substance and model convention. A PAC result must identify its coefficient table and model version. Freezing-point estimation requires a separately specified method.

## 5. Process and food-safety boundary

The software may store process steps, temperatures, durations and measurements. It must not prescribe universal pasteurization or cooling settings. Process parameters depend on product composition, equipment, batch size, process design and applicable local food-safety rules. A recipe calculation is not a substitute for a validated food-safety plan, microbiological testing or competent regulatory advice.

The application must distinguish formulation calculations, recorded process observations, quality/sensory assessments and food-safety verification. A batch quality status must never imply regulatory or microbiological safety unless the required evidence is explicitly recorded and reviewed.

## 6. Initial evidence base

1. H. Douglas Goff, University of Guelph, Ice Cream Technology e-Book, sections on mix ingredients, mix calculations, general composition and suggested mixes. This is a technical educational reference for conventional mix components and mass-balance formulation examples. Suggested ranges are examples, not universal specifications:
   - https://books.lib.uoguelph.ca/icecreamtechnologyebook/part/ice-cream-mix-ingredients/
   - https://books.lib.uoguelph.ca/icecreamtechnologyebook/chapter/mix-calculations/
   - https://books.lib.uoguelph.ca/icecreamtechnologyebook/chapter/ice-cream-mix-general-composition/
   - https://books.lib.uoguelph.ca/icecreamtechnologyebook/chapter/suggested-mixes-for-ice-cream/
2. Controlling the hardness of ice cream, gelato and similar frozen desserts, International Journal of Food Science & Technology / IFST, for discussion of PAC, freezing-point depression factors and the role of lactose and sweetener molecular weights:
   - https://ifst.onlinelibrary.wiley.com/doi/full/10.1002/fsat.3510_3.x
3. US 21 CFR §135.110 is a jurisdiction-specific identity/composition standard for ice cream and frozen custard in the United States. It is not a universal recipe target and must not be applied as a legal rule in other countries:
   - https://www.govinfo.gov/content/pkg/CFR-2025-title21-vol2/xhtml/CFR-2025-title21-vol2-part135.html

## 7. Initial reference test vector

The University of Guelph Mix Calculations chapter, Problem 2, provides a 100 kg mix example using cream, skim milk, skim milk powder, sucrose, stabilizer and emulsifier. The rounded ingredient quantities (32.50 kg, 46.65 kg, 5.20 kg, 15.00 kg, 0.50 kg and 0.15 kg) sum to 100 kg. Using the example MSNF values (cream 5.4%, skim milk 9%, skim milk powder 97%, and explicit 0% MSNF for the non-dairy ingredients), the rounded formula yields 10.9975% MSNF. This small difference from the nominal 11% target is consistent with the published quantities being rounded; the test preserves the arithmetic rather than forcing the result to 11%.

This is a reference arithmetic check, not proof that the formulation is optimal or suitable for a particular shop.

## 8. Scientific validation gates

Before a calculation model is enabled in a production-facing screen:
1. Define the equation and exact unit conventions.
2. Define ingredient attributes and provenance requirements.
3. Define valid input ranges and missing-data behavior.
4. Implement independent reference cases from a traceable source.
5. Add tests for normal, boundary, invalid and incomplete cases.
6. Independently recalculate at least one reference case outside the implementation.
7. Record model name, version, source and limitations with each result.
8. Keep unresolved scientific disagreements visible; do not average conflicting methods.

## 9. Open scientific questions

- Which local food-safety jurisdiction(s) govern the shop's production?
- Which ingredient suppliers and product labels will populate the first library?
- Which laboratory or supplier certificates are available for composition facts?
- Which product classes and serving/storage temperatures are first priority?
- Which PAC/POD convention and coefficient table should be adopted for the advanced phase?

These questions do not block implementing mass balance, scaling and provenance-aware composition calculations.
