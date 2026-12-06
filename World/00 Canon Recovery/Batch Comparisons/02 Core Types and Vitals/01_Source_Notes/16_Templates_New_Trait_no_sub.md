# Source Notes — `Templates/New Trait (no sub).md`

- **Exact Repository Path**: `Templates/New Trait (no sub).md`
- **File Size**: 13,472 bytes (488 lines)
- **Title**: `# Devour System World Bible — Core Lore & AI System Prompt for Trait Generation` (`L8–9`)
- **Scope**: Transitional version removing all 37 sub-stats (`Step 5` & `Step 6`) while retaining `gives_stats()` (`cognition_subtype == "Sensory"`), `VITAL_MAPPING`, `distribute_stats()` (`4.0` Rapid Climbing example), Override A (`1.5×`), Override B (`AMPLIFIER_TABLE` including Pseudo `-` rows), YAML output without sub-stats, and 24-trait list. **Contains NO 8 Core Types, NO Coremarks, NO 37 sub-stats, and NO cross-stat percentage synergy table.**

---

## 1. Key Mechanics & Differences Across Template Versions (`New T` → `New Trait` → `New Trait (no sub)` → `New Trait (updated)`)
1. **37 Sub-Stats:** Present in `New T.md` & `New Trait.md`; **removed** in `New Trait (no sub).md` and `New Trait (updated).md`.
2. **Pseudo-Ranks (`−`) in `RANK_VALUES` (`L72–74`):** Written as unquoted em-dash ranges (`"E-": 1.1—1.4, ..., "SS-": 131.0—169.0, "SSS-": 351.0—499.9`), whereas `New Trait.md` used fixed midpoint floats and `New Trait (updated).md` used quoted strings.
3. **`AMPLIFIER_TABLE` (`L216–227`):** Retains all 5 columns (`−, Base, +, ++, +++`) matching `New T.md` and `New Trait.md` (before `New Trait (updated).md` dropped `−`).
4. **Cognition Mapping (`L135–148, L166`):** Retains the Sensory-only rule (`cognition_subtype == "Sensory"` → `Perception`; Mental/utility → `0` stats), still contradicted by `Rapid Climbing (D+)` (`Cognition`, `L477`) allocating `Speed 2.35, Power 1.18, Perception 0.47` (`L195–197`).
5. **Added `## Rank Evolution` YAML Block (`L93–107`):** Formalizes `rank_complexity_rule` (`D+ → C+ → S`).
6. **Trait List Count (`L462–485`):** `24` traits (`Burst Sprint` omitted).
