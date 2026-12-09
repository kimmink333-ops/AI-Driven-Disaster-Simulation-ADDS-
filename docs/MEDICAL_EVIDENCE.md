# Medical evidence registry — 2026-12-09
Status: research draft, not clinically validated or integrated.
## Sources inspected
- E01 Pulse cardiovascular methodology: https://pulse.kitware.com/_cardiovascular_methodology.html — hemorrhage validation scenarios including femoral artery and fluid administration. Full numerical calibration pending.
- E02 Rossaint et al., Critical Care 2023;27:80. https://doi.org/10.1186/s13054-023-04327-7 — recommendations 2 (local bleeding control), 5 (assessment), 6 (immediate bleeding control), 13 (restricted volume replacement with exceptions). Clinical recommendations are not numerical effect coefficients.
## Formula registry
Every entry requires units, source, assumptions, applicability, calibration, tests, reviewer and version. Definitions below are not a validated dynamic model.
- PHY-001: dV/dt = inflow - outflow; mL/min. Compartment accounting and fluid redistribution pending.
- PHY-002: CO = HR * SV / 1000; L/min, HR beats/min, SV mL/beat.
- PHY-003: MAP approximately (SBP + 2*DBP)/3; mmHg; approximation, not a predictor.
- PHY-004: SI = HR/SBP; bpm/mmHg; undefined when SBP zero. E02 R5.
- PHY-005: CaO2 = 1.34*Hb*SaO2 + 0.003*PaO2; DO2 = 10*CO*CaO2; Hb g/dL, SaO2 fraction, PaO2 mmHg, CaO2 mL/dL, DO2 mL/min. Primary reference verification pending.
- PHY-006 bleeding dynamics: unresolved.
- PHY-007 cardiovascular compensation: unresolved.
- PHY-008 consciousness: unresolved.
- PHY-009 intervention effects: unresolved.
- PHY-010 organ injury and survival: unresolved.
## P01 fictional case draft
42-year-old male, 75 kg, 178 cm, no known comorbidity; left thigh open vascular injury with external hemorrhage, unable to walk. Intended initial urgent category, subject to assessment criteria. Collision-related injury. Initial vital signs, blood loss, injury time, rescue and pre-player treatment history must be calibrated together; not yet specified. No numerical survival or treatment effect assumptions accepted.
## Acceptance gates
Conservation, units, deterministic replay, time-step sensitivity, intervention causality, comparison with published validation data, expert review, browser performance. Unvalidated outcomes must not be presented as clinical predictions. Separate observed vitals from hidden state. Actual 30 min = scenario 60 min; physiology uses scenario time. No numerical implementation yet.
