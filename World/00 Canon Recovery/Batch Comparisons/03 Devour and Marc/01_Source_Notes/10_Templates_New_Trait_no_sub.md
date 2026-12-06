# Source Notes — `Templates/New Trait (no sub).md`

- **Exact Repository Path**: `Templates/New Trait (no sub).md`
- **File Size**: 13,472 bytes (488 lines)
- **Title**: `# Devour System World Bible` / `**Core Lore & AI System Prompt for Trait Generation**` (`L8–9`)

---

## 1. Headings & Structure
- `## SYSTEM ROLE` (`L14–20`)
- `## WORLD BACKGROUND` (`L24–37`)
- `## TRAIT TYPES` (`L41–50`)
- `## RANK SYSTEM` (`L54–91`)
- `## Rank Evolution` (`L93–107`)
- `## LOAD / FORM / STATUS` (`L110–126`)
- `## STAT ALLOCATION — FULL RULEBOOK` (`L130–228`)
- `## GENERATION WORKFLOW` (`L234–248`)
- `## OUTPUT FORMAT` (`L252–395`)
- `## EXAMPLE TRAITS` (`L399–453`)
- `## ALL DEVOURED TRAITS (Synergy Reference)` (`L457–487`)

---

## 2. Key Differences vs. `Templates/New Trait.md` & `Templates/New T.md`
- **Removes All 37 Sub-Stats (`no sub`):** YAML frontmatter retains only `stat_power/boost_power`, `stat_speed/boost_speed`, `stat_vitality/boost_vitality`, `stat_perception/boost_perception`, `stat_energy/boost_energy` (`L261–274`). Drops Step 5 (`SUB_STATS`) and Step 6 (`validate_trait`).
- **Adds `## Rank Evolution` (`L93–107`):** Summarizes `trait_design` requirements (`strengths, limits, weaknesses`), `instinct_pressure: scales_with_rank`, and multi-layered `rank_complexity_rule` (`Rapid Climbing` `D+ → C+ → S`).
- **Pseudo-Rank Values (`L72–74`):** Uses range syntax (`"E-": 1.1—1.4`, `"D-": 2.6—3.4`, ..., `"SS-": 131.0—169.0`, `"SSS-": 351.0—499.9`) inside a Python dict (not midpoint floats as in `New Trait.md`; `169.0` vs `169.9` for `SS−`).
- **Retains Core Lore Rules (`L26–50, L118–125`):**
  - `forms`: `[Human, Hybrid]`, `future: more forms may be added`.
  - `core_status`: Structurally fractured — cannot use energy-based traits until healed, can devour them.
  - `status`: `Form-Free` (Human AND Hybrid) vs `Form-Bound` (only form devoured in, tracked via `devoured_in`).
  - `types`: `Body, Cognition, Origin, Flow, Expression` + `gives_stats()` + `Override A (×1.5)` + `Override B (AMPLIFIER_TABLE)`.
- **All Devoured Traits (`L461–486`):** Same **24** traits (`#1 Monarch's Bloodlust — B- | Cognition` to `#24 Hard Grip — E | Cognition`; `Burst Sprint` omitted).
