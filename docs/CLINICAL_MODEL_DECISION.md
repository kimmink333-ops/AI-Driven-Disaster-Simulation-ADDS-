# ADDS clinical model — approved architecture
2026-12-09. This decision supersedes conflicting architecture proposals in MASTER_PLAN.md and MEDICAL_EVIDENCE.md.
## Approved
Hybrid scenario-based model: patient-specific time anchors and state transitions, interpolation between anchors, limited evidence-supported physiological calculations. No full physiological engine required for first release. Pulse/BioGears and literature are reference sources, not validation of ADDS.
## Proposed implementation
Separate bleeding control, circulating volume, perfusion, oxygenation, consciousness and other injury-specific states. Treatment effects independent and composable; fluids or drugs are not mandatory conditions for successful mechanical hemostasis. Preserve current state at treatment transition, model onset and duration, avoid arbitrary reset or discontinuity. Time anchors specific to patient and injury; no universal 20-minute cutoff. Use scenario time (2x real time). Keep hidden state separate from measured observations.
## Patient specification
Injury and pre-arrival history; untreated anchor table (HR, SBP/DBP, RR, SpO2, consciousness, symptoms and appearance); treatment eligibility, effects, delays, failure and interactions; transport and definitive care; evidence and assumptions per entry. No unsupported survival probability or deterministic clinical death threshold. Educational outcome rules require explicit review.
## Acceptance
Test untreated, early/late hemostasis, partial control, fluid alone, combined care and delayed transport. Check continuity, consistency, reproducibility and resource effects. Clinical expert review pending. P01 first, then expand to 20. No clinical numerical anchors approved yet; no game code changed.
