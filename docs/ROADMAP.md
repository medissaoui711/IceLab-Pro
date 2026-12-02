# IceLab Pro — Implementation roadmap

## Release 0.1 — Foundation

- [x] Owner-approved PRD V1.0 recorded as requirements baseline
- [x] Technology comparison and initial stack decision
- [x] Scientific calculation boundaries documented
- [x] Responsive bilingual dashboard shell
- [x] Deterministic composition, scaling and mass-balance functions
- [x] Initial unit-test cases written
- [x] CI workflow added
- [ ] CI execution verified
- [ ] Dependency lockfile committed
- [ ] Authentication and hosting decisions

## MVP Phase 1 — Core formulation and production records

1. PostgreSQL schema and migrations
2. Private owner authentication and session protection
3. Ingredient library with versioned composition facts and source provenance
4. Product-type library with configurable target ranges and references
5. Recipe designer with ingredient selection, quantities and mass balance
6. Deterministic composition analysis with per-attribute completeness status
7. Recipe saving, immutable versioning and comparison
8. Batch scaling and production batch snapshots
9. Manufacturing process templates and actual measurement records
10. Basic recipe, formulation and batch reports
11. Export/restore and backup verification

## MVP acceptance gates

- Every calculation has documented units, input rules, formula and tests.
- Missing composition facts never silently become zero.
- Recipe edits never mutate historical recipe versions or production batches.
- Batch records identify the exact recipe version used.
- Recipe mass balance is independently testable.
- Ingredient data retains source type, reference and effective date where available.
- Authentication and authorization are tested before private data is persisted in a remotely accessible environment.
- Backup restore is tested before production use.
- CI passes lint, unit tests and production build; the evidence is recorded.

## Phase 2 — Advanced scientific formulation

- PAC and POD after selecting a documented convention and coefficient source
- Freezing-point estimation after selecting and validating a method
- Texture and melting assessment based on measured experimental data
- Flavor profiles and structured sensory evaluations
- Recipe optimization suggestions with explainable trade-offs
- Advanced quality and experiment reports

No prediction is enabled merely because an equation or coefficient table has been found. Each model needs reference cases, limits and validation.

## Phase 3 — AI scientific assistant

- Explain verified calculation outputs
- Summarize experiment records and compare recipe versions
- Suggest candidate adjustments with quantified expected effects only where supported
- Cite the ingredient facts and scientific references used
- Never write to or approve a recipe automatically
- Operate as an optional layer; core formulation remains available without AI

## Not authorized by this roadmap

No paid service purchase, production deployment, AI-provider commitment, external equipment integration, or food-safety certification is authorized by this roadmap.
