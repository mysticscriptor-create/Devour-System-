# Source Note 17 — `Templates/New Trait.md`

- **Exact Path:** `Templates/New Trait.md`
- **File Size:** 17,698 bytes
- **Line Count:** 612 lines

## Headings & Subsections
- `# Devour System World Bible` (L8)
  - `## SYSTEM ROLE` (L14)
  - `## WORLD BACKGROUND` (L24)
  - `## TRAIT TYPES` (L41)
  - `## RANK SYSTEM` (L54)
  - `## LOAD / FORM / STATUS` (L95)
  - `## STAT ALLOCATION — FULL RULEBOOK` (L115)
    - `### Step 1 — Determine if the trait gives stats at all` (L117)
    - `### Step 2 — Map trait to Vitals` (L137)
    - `### Step 3 — Distribute rank_value across Vitals` (L156)
    - `### Step 4 — Special Overrides` (L187)
    - `### Step 5 — Distribute parent stat into sub-stats` (L217)
    - `### Step 6 — Validation (run before outputting YAML)` (L251)
  - `## GENERATION WORKFLOW` (L282)
  - `## OUTPUT FORMAT` (L302)
  - `## EXAMPLE TRAITS` (L486)
    - `### Master Of The Dead — S (Expression)` (L488)
  - `## ALL DEVOURED TRAITS (Synergy Reference)` (L581)

## Extracted Rank System Definitions, Values & Rules

### 1. Exact Numeric `RANK_VALUES` Dictionary (`L57–L75`)
Distinguishing feature: Converts every **Pseudo (`-`)** rank into an exact numeric midpoint float (valid Python floats, unlike the range strings in `(no sub)` and `(updated)`):
- **Base ranks (`L59–L60`)**: `"F": 0.5, "E": 1.5, "D": 3.5, "C": 7.0, "B": 14.0, "A": 30.0, "S": 70.0, "SS": 170.0, "SSS": 500.0, "EX": 1000.0`
- **Tier variants (`L62–L70`)**:
  - `F+`: `0.7`, `F++`: `0.85`, `F+++`: `1.0`
  - `E+`: `1.8`, `E++`: `2.1`, `E+++`: `2.5`
  - `D+`: `4.0`, `D++`: `4.75`, `D+++`: `5.5`
  - `C+`: `8.0`, `C++`: `9.5`, `C+++`: `11.0`
  - `B+`: `16.0`, `B++`: `19.0`, `B+++`: `22.0`
  - `A+`: `35.0`, `A++`: `45.0`, `A+++`: `55.0`
  - `S+`: `85.0`, `S++`: `107.5`, `S+++`: `130.0`
  - `SS+`: `200.0`, `SS++`: `275.0`, `SS+++`: `350.0`
  - `SSS+`: `600.0`, `SSS++`: `800.0`, `SSS+++`: `999.0`
- **Pseudo ranks (numeric midpoints, `L72–L74`)**:
  - `"E-": 1.25` *(midpoint of `1.1–1.4`)*
  - `"D-": 3.0` *(midpoint of `2.6–3.4`)*
  - `"C-": 6.25` *(midpoint of `5.6–6.9`)*
  - `"B-": 12.5` *(midpoint of `11.1–13.9`)*
  - `"A-": 26.0` *(midpoint of `22.1–29.9`)*
  - `"S-": 62.95` *(midpoint of `56.0–69.9`)*
  - `"SS-": 150.45` *(midpoint of `131.0–169.9` — implies `169.9` upper bound, matching `New T.md` L113 rather than `169.0` in `(no sub)`/`(updated)`!)*
  - `"SSS-": 425.45` *(midpoint of `351.0–499.9`)*
- No `F-` key in `RANK_VALUES`.

### 2. `RANK_TIERS` & Complexity Rule (`L77–L91`)
- Identical 9-bracket `RANK_TIERS` (`"F–E"` to `"EX"`) to `New Trait (no sub).md`.
- Keeps single-line Rank complexity rule (`L91`) without the `## Rank Evolution` YAML block from `(no sub)`.

### 3. Stat Allocation, Overrides & Sub-Stats (`L120–L278`)
- `gives_stats()` (`L120–L132`): Restores `cognition_subtype == "Sensory"` restriction.
- `distribute_stats()` example (`L180–L182`): `Rapid Climbing (D+), rank_value = 4.0` → `Speed: 2.35, Power: 1.18, Perception: 0.47, Total: 4.0`.
- `override_a()` (`L194–L195`): `rank_value * 1.5`.
- `AMPLIFIER_TABLE` (`L201–L212`): All 45 entries including `"-"` pseudo sub-ranks (`("F", "-"): 0.5` ... `("SSS", "-"): 800.0`).
- `SUB_STATS` (`L220–L246`) & `validate_trait()` (`L254–L276`): Includes all 37 sub-stats (`6 Power + 7 Speed + 8 Vitality + 8 Perception + 8 Energy`), with `Primary: 50–60%`, `Secondary: 25–35%`, `Minor: 10–20%`.

### 4. Example & Devoured Traits (`L488–L610`)
- `Master Of The Dead — S (Expression)` YAML includes all 37 sub-stats set to `0` (`L491–L576`, `rank_value: 70`).
- Lists **24** devoured traits (`1. Monarch's Bloodlust — B-` to `24. Hard Grip — E`, `L586–L609`). No `Burst Sprint`.
