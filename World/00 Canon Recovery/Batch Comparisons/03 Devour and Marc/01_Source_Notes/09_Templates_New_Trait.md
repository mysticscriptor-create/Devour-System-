# Source Notes — `Templates/New Trait.md`

- **Exact Repository Path**: `Templates/New Trait.md`
- **File Size**: 17,698 bytes (612 lines)
- **Title**: `# Devour System World Bible` / `**Core Lore & AI System Prompt for Trait Generation**` (`L8–9`)

---

## 1. Headings & Structure
- `## SYSTEM ROLE` (`L14–21`)
- `## WORLD BACKGROUND` (`L24–37`)
- `## TRAIT TYPES` (`L41–50`)
- `## RANK SYSTEM` (`L54–91`)
- `## LOAD / FORM / STATUS` (`L95–111`)
- `## STAT ALLOCATION — FULL RULEBOOK` (`L115–278`)
- `## GENERATION WORKFLOW` (`L282–298`)
- `## OUTPUT FORMAT` (`L302–482`)
- `## EXAMPLE TRAITS` (`L486–577`)
- `## ALL DEVOURED TRAITS (Synergy Reference)` (`L581–611`)

---

## 2. Key Mechanics, Rules & Changes vs. `New T.md`
- **World Background (`L26–37`):**
  - `origin`: Fell into ancient underground cavern, devoured mysterious beating heart.
  - `system`: Permanently steals traits from fallen creatures or ancient skeletal remains (notification fires on touch; template at `L474` prints `【 DEVOUR 】 【 CANCEL 】` only).
  - `forms`: `current: [Human, Hybrid]`, `future: more forms may be added`.
  - `core_status`: Structurally fractured — cannot **USE** energy-based traits until healed, but **CAN** devour them.
- **Resolved `Form-Bound` Rule (`L103–110`):**
  - `Form-Free`: Works in Human AND Hybrid form (`more valuable`).
  - `Form-Bound`: *"Only works in the form it was devoured in"* (`devoured_in: Human` or `Hybrid`). Removes `New T.md`'s conflicting second definition (*"Only works in monster/hybrid form"*).
- **Rank Value Refinement (`L57–75`):**
  - Replaces range strings with exact **midpoint floats** in `RANK_VALUES` (e.g., `F++` `0.85`, `D++` `4.75`, `E-` `1.25`, `D-` `3.0`, `C-` `6.25`, `B-` `12.5`, `A-` `26.0`, `S-` `62.95`, `SS-` `150.45`, `SSS-` `425.45`).
  - Updates `Rapid Climbing (D+)` worked example (`L180–182`) to `rank_value = 4.0` (`Speed: 2.35`, `Power: 1.18`, `Perception: 0.47`, total `4.0`).
- **Stat Allocation & Sub-Stats (`L120–276`):**
  - Retains `gives_stats()` (`Expression` & `Origin` = 0 stats; `Cognition` = Perception stats ONLY if `cognition_subtype == "Sensory"`; `Body` → Power/Speed/Vitality; `Flow` → Energy), `Override A` (`×1.5` pure stat), `Override B` (`AMPLIFIER_TABLE`, 0 flat/sub-stats), `37` sub-stats across 5 Vitals, and `validate_trait(yaml_data)` assertion check.
  - Adds rounding-drift correction rule (`L174–177`): assign remainder to `primary_vital`.
- **Example Trait (`L488–577`):** `Master Of The Dead — S (Expression)`, `devoured_in: Human`, `Explosive Seal` example omitted.
- **All Devoured Traits List (`L586–609`):** Contains **24** traits (`#1 Monarch's Bloodlust — B- | Cognition` down to `#24 Hard Grip — E | Cognition`). **`Burst Sprint (D−)` is absent from this list.**
