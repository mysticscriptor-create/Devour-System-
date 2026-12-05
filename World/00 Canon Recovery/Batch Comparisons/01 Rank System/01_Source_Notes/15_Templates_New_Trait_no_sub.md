# Source Note 15 — `Templates/New Trait (no sub).md`

- **Exact Path:** `Templates/New Trait (no sub).md`
- **File Size:** 13,472 bytes
- **Line Count:** 488 lines

## Headings & Subsections
- `# Devour System World Bible` (L8)
  - `## SYSTEM ROLE` (L14)
  - `## WORLD BACKGROUND` (L24)
  - `## TRAIT TYPES` (L41)
  - `## RANK SYSTEM` (L54)
  - `## Rank Evolution` (L93)
  - `## LOAD / FORM / STATUS` (L110)
  - `## STAT ALLOCATION — FULL RULEBOOK` (L130)
    - `### Step 1 — Determine if the trait gives stats at all` (L132)
    - `### Step 2 — Map trait to Vitals` (L152)
    - `### Step 3 — Distribute rank_value across Vitals` (L171)
    - `### Step 4 — Special Overrides` (L202)
  - `## GENERATION WORKFLOW` (L234)
  - `## OUTPUT FORMAT` (L252)
  - `## EXAMPLE TRAITS` (L399)
    - `### Master Of The Dead — S (Expression)` (L401)
  - `## ALL DEVOURED TRAITS (Synergy Reference)` (L457)

## Extracted Rank System Definitions, Values & Rules

### 1. Python `RANK_VALUES` Dictionary (`L57–L75`)
- **Base ranks (`L59–L60`)**: `"F": 0.5, "E": 1.5, "D": 3.5, "C": 7.0, "B": 14.0, "A": 30.0, "S": 70.0, "SS": 170.0, "SSS": 500.0, "EX": 1000.0` *(Note: `EX` is exact `1000.0`, without `+`)*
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
- **Pseudo ranks (`L71–L74`)**:
  - Comment says `# Pseudo ranks (use midpoint of range)` (`L71`), but values are written as unquoted em-dash ranges (invalid Python syntax): `"E-": 1.1—1.4`, `"D-": 2.6—3.4`, `"C-": 5.6—6.9`, `"B-": 11.1—13.9`, `"A-": 22.1—29.9`, `"S-": 56.0—69.9`, **`"SS-": 131.0—169.0`** *(upper bound `169.0` instead of `169.9` in `New T.md`)*, `"SSS-": 351.0—499.9`.
  - No `F-` key in `RANK_VALUES`.

### 2. Python `RANK_TIERS` Dictionary (`L77–L88`)
- `"F–E"`: `"Weak but dangerous entry-level traits"`
- `"D"`: `"Useful — squad leader / specialist level"`
- `"C"`: `"Elite / extremely dangerous by world standards"`
- `"B+"`: `"Horrifyingly powerful with heavy backlash"`
- `"A+"`: `"Near-Sovereign potential"`
- `"S"`: `"Sovereign-level. Reality begins to bend."`
- `"SS+"`: `"Existence-defining power"`
- `"SSS+"`: `"Absolute biological edge"`
- `"EX"`: `"Beyond classification"`

### 3. Stat Allocation & Overrides (`L134–L228`)
- **No sub-stats**: Output YAML (`L257–L302`) contains only top-level `stat_*` and `boost_*` fields (hence `(no sub)`).
- **`gives_stats()` (`L135–L147`)**: `Expression`/`Origin` return `False`; `Cognition` returns `True` only when `cognition_subtype == "Sensory"`; `Body`/`Flow` return `True`.
- **Vital Distribution (`L180–L197`)**:
  - Example (`L195–L197`): `Rapid Climbing (D+), rank_value = 4.0` → `Speed: 2.35, Power: 1.18, Perception: 0.47, Total: 4.0`. *(Fixes the `3.5` bug from `New T.md`, using `4.0` from `RANK_VALUES["D+"]`; note `Rapid Climbing` is listed at `L477` as `Cognition` yet given `Speed`, `Power`, and `Perception` here.)*
- **Override A (`L209–L210`)**: `rank_value * 1.5` to single target vital.
- **Override B (`AMPLIFIER_TABLE`, `L216–L227`)**: Identical 45-entry matrix to `New T.md` L175–L185, including `"-"` pseudo entries (`("F", "-"): 0.5` through `("SSS", "-"): 800.0`). Note that `("F", "-")` exists in `AMPLIFIER_TABLE` despite `"F-"` being absent from `RANK_VALUES`.

### 4. Devoured Traits Reference (`L461–L487`)
- Lists **24** traits (`1. Monarch's Bloodlust — B-` down to `24. Hard Grip — E`). Omits `#25 Burst Sprint — D-` present in `New T.md`.
