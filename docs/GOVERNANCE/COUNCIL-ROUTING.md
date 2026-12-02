# IceLab Pro — GTEC responsibility and council routing

- Project: IceLab Pro
- Status: Internal responsibility map; not a claim of external council execution
- Date: 2026-12-02

## Project ownership

- Project Owner: product decisions, PRD approval, scope and release authorization.
- AIDE: engineering lead for requirements implementation, architecture, database, UI, APIs, tests, integration and technical documentation.
- ITCC: administrative project registration, referrals, version tracking and collaboration coordination. ITCC does not decide scientific or technical correctness.

## Relevant council specializations

| Council | Relevant responsibility | Boundary |
|---|---|---|
| Software Engineering Council (6) | Software architecture, requirements, maintainability, code review and documentation | Does not replace food-science validation |
| Full-Stack Development Council (7) | Web UI, backend, APIs, application database and authentication design | AIDE remains the engineering implementation lead |
| Computer Science & Algorithms Council (3) | Deterministic calculation algorithms and numerical-method review | Does not validate the scientific assumptions behind a food model |
| Data Science Council (4) | Ingredient-data quality, provenance, missingness and later experiment analysis | Does not certify supplier or laboratory data |
| Cybersecurity Council (13) | Application security, threat modelling and secure development review | Security review must be evidenced; no review is claimed yet |
| Testing & Reliability Council (16) | Independent verification, test design, regression and acceptance evidence | Passing unit tests is not food-safety certification |
| Research & Development Council (23) | Research-method design, literature-review method and experimental-record structure | Not a food-science or dairy-technology council |

## Scientific expertise gap

The 25-council structure does not currently define a dedicated Food Science, Dairy Technology, Ice Cream Technology or Food Safety Council. No existing council is represented as holding that specialization.

For scientific decisions beyond the supported educational references and deterministic arithmetic, the project needs review by a suitably qualified external food technologist / dairy technologist and, where relevant, a food-safety professional familiar with the jurisdiction in which the shop operates. This requirement is especially important before enabling pasteurization recommendations, shelf-life claims, microbiological safety claims, or predictive texture/melting models.

The University of Guelph Ice Cream Technology e-book and IFST technical article are reference materials, not a substitute for that specialist review.

## Collaboration limitations

No automatic communication with separate GPT council projects is assumed. This responsibility map is an internal routing plan only. If a council review is later requested, ITCC-style referral documents and evidence packages can be prepared for transfer; they must not be described as sent or accepted unless that occurs through a real integration.

## Current review status

No independent council review has been completed or claimed in this initial repository work. Code and scientific model changes remain AIDE implementation outputs pending appropriate review and test evidence.
