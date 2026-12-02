# IceLab Pro — Open decisions register

| ID | Decision | Current state | Required evidence / owner input |
|---|---|---|---|
| OD-001 | Owner authentication and session strategy | PROPOSED — Better Auth + Drizzle | See ADR-002; complete security review, bootstrap/recovery design and owner confirmation before activation |
| OD-002 | Hosting provider | OPEN | Compare Node.js runtime support, region, cost, data location, portability and backup capabilities |
| OD-003 | Managed PostgreSQL provider | OPEN | Compare availability, backup/restore, access controls, region and export portability |
| OD-004 | Backup destination and retention | OPEN | Define recovery point/time objectives, encrypted exports and restore test |
| OD-005 | Production food-safety jurisdiction | OPEN | Owner identifies country/municipality where production occurs; applicable official rules then researched |
| OD-006 | Ingredient data sources | OPEN | Supplier specifications, product labels, certificates of analysis or laboratory measurements |
| OD-007 | Recipe currency and costing basis | OPEN | Owner selects currency and whether prices are entered per kg, L or package |
| OD-008 | Display and production units | OPEN | Default internal mass unit is g; confirm preferred display units and conversion rules |
| OD-009 | Initial product priority | OPEN | Owner identifies first product types/flavors to support and actual equipment available |
| OD-010 | PAC/POD conventions | DEFERRED | Select one traceable method/coefficient convention and independent reference cases before implementation |
| OD-011 | Freezing curve method | DEFERRED | Select and validate method, composition inputs and reference conditions |
| OD-012 | AI provider | DEFERRED | Not required for MVP; compare only after core workflow works without AI |

## Decision control

- An OPEN item is not silently treated as approved.
- No paid subscription, hosting purchase, database purchase or AI provider commitment is made without owner authorization.
- Scientific defaults and legal process parameters are not invented to close an open item.
- Product-owner answers are requested only when they materially affect implementation or safety.
