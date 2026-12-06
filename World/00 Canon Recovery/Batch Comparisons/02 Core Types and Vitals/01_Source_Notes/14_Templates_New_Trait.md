# Source Notes — `Templates/New Trait.md`

- **Exact Repository Path**: `Templates/New Trait.md`
- **File Size**: 17,698 bytes (612 lines)
- **Title**: `# Devour System World Bible — Core Lore & AI System Prompt for Trait Generation` (`L8–9`)
- **Scope**: Refined/Python-pseudocode version of the AI Trait Generator defining the 5 Trait Types, midpoint `RANK_VALUES` (`F`–`EX`), Vital Definitions & Category Mappings, `distribute_stats()` formula with rounding-drift rule, Override A (`1.5×`) & Override B (`AMPLIFIER_TABLE`), all **37 sub-stats** (`SUB_STATS` + `validate_trait()` exact summation check), YAML output template, and 24-trait inventory (`L586–609`). **Contains NO 8 Core Types, NO Coremarks, and NO cross-stat percentage synergy table.**

---

## 1. Headings & Structure
- `# Devour System World Bible` (`L8`)
- `## SYSTEM ROLE` (`L14`)
- `## WORLD BACKGROUND` (`L24`)
- `## TRAIT TYPES` (`L41`)
- `## RANK SYSTEM` (`L54`)
- `## LOAD / FORM / STATUS` (`L95`)
- `## STAT ALLOCATION — FULL RULEBOOK` (`L115–279`): `Step 1 — Determine if the trait gives stats at all` (`L117`), `Step 2 — Map trait to Vitals` (`L137`), `Step 3 — Distribute rank_value across Vitals` (`L156`), `Step 4 — Special Overrides` (`L187`), `Step 5 — Distribute parent stat into sub-stats` (`L217`), `Step 6 — Validation` (`L251`)
- `## GENERATION WORKFLOW` (`L282`)
- `## OUTPUT FORMAT` (`L302`)
- `## EXAMPLE TRAITS` (`L486`): `Master Of The Dead — S (Expression)` (`L488–577`)
- `## ALL DEVOURED TRAITS (Synergy Reference)` (`L581–611`)

---

## 2. Key Differences vs `Templates/New T.md` (Formulas, Precision & Inventory)
1. **Exact Midpoint `RANK_VALUES` Dictionary (`L57–75`):** Unlike `New T.md` (which gave ranges for `+ / ++ / +++` and `−`), `New Trait.md` assigns fixed single numbers (`F+=0.7, F++=0.85, F+++=1.0; E-=1.25, E=1.5, E+=1.8, E++=2.1, E+++=2.5; D-=3.0, D=3.5, D+=4.0, D++=4.75, D+++=5.5; C-=6.25, C=7.0, C+=8.0, C++=9.5, C+++=11.0; B-=12.5, B=14.0, B+=16.0, B++=19.0, B+++=22.0; A-=26.0, A=30.0, A+=35.0, A++=45.0, A+++=55.0; S-=62.95, S=70.0, S+=85.0, S++=107.5, S+++=130.0; SS-=150.45, SS=170.0, SS+=200.0, SS++=275.0, SS+++=350.0; SSS-=425.45, SSS=500.0, SSS+=600.0, SSS++=800.0, SSS+++=999.0; EX=1000.0`).
2. **Explicit Rounding & Drift Correction (`L165–178`):** `distribute_stats()` rounds each Vital to **`2` decimal places** (`round(..., 2)`), computes `diff = round(rank_value - sum(raw.values()), 2)`, and **assigns any rounding drift remainder to `primary_vital`** so total `stat_*` equals `rank_value` exactly.
3. **Updated `Rapid Climbing (D+)` Worked Example (`L180–182`):** Uses `rank_value = 4.0` (instead of `3.5` in `New T.md`), giving `Speed: 2.35, Power: 1.18, Perception: 0.47` (`Total = 4.0`).
4. **Formalized `gives_stats()` & `VITAL_MAPPING` (`L120–152`):**
   - `Expression`, `Origin` → `False` (`0` stats — *"these change HOW Marc functions, not his limits"*).
   - `Cognition` → `True` only if `cognition_subtype == "Sensory"` (`Perception only`), `False` (`0` stats) for Mental/behavioral/utility.
   - `Body` → `Power, Speed, Vitality`; `Flow` → `Energy`.
5. **All 37 Sub-Stats & Exact Sum Validation (`L220–278`):** Identical 37 YAML field names (`6 Power + 7 Speed + 8 Vitality + 8 Perception + 8 Energy`), with `SUB_STAT_SHARE` (`Primary 50–60%`, `Secondary 25–35%`, `Minor 10–20%`, unused `= 0`, single-function `100%`) and `validate_trait()` asserting `round(sum(children), 2) == parent_val`.
6. **Trait List Count (`L586–609`):** `24` traits (`Burst Sprint` omitted).

---

## 3. Internal Contradictions
1. **`Rapid Climbing (D+)` (`L180–182`) vs `L129, L151`:** Lists `Rapid Climbing` under `Cognition` (`L601`), yet `L181–182` allocates `Speed: 2.35, Power: 1.18, Perception: 0.47`, violating `L151` (`"Sensory Cognition traits map to: Perception only"`).
2. **`Monarch's Bloodlust` (`L586`) vs `(SYS) Stat Mechanics`:** Listed as `Cognition` (`B-`) here vs under `ORIGIN TRAITS` in `(SYS) Stat Mechanics & Interface.md`.
3. **Note on `E++` / `F+` midpoints (`L62–63`):** Midpoints of `F+..F+++` (`0.7–1.0`) and `E+..E+++` (`1.8–2.5`, exact midpoint `2.15`, written `2.1`).
