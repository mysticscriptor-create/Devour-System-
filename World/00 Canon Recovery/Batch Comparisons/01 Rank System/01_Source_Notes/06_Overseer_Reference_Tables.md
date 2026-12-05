# Source Notes — `World/_Overseer_Reference_Tables.md`

- **Exact Repository Path**: `World/_Overseer_Reference_Tables.md`
- **File Size**: 16,199 bytes (249 lines)
- **Role / Title**: `# Dimensional Overseer — Reference Tables` (*Quick-reference for all calculated systems in the Overseer database.*)
- **Origin Note (L248)**: `*Source: Dimensional Overseer v6.5 — all values reverse-engineered from RANKS, POTENTIALS, MAX_DAILY_LIMITS, and calculateVitals() logic.*`
- **Strict Scope Reminder**: Inspected strictly as a written Markdown document; underlying JavaScript/DataviewJS files were not inspected.

---

## 1. Headings & Structure

- `# Dimensional Overseer — Reference Tables` (L1)
- `## 1. Core Reach → Vitals Allocation` (L6)
- `## 2. Vital Synergy Modifiers` (L25)
- `## 3. Vital Calculation: Step-by-Step` (L41)
- `## 4. Core Potential — Ceiling & Kill Multiplier` (L54)
- `## 5. Daily Kill Limit (Base) by Tier` (L74)
- `## 6. Full Rank Table — All Sub-Phases` (L95)
- `## 7. Kills Required Per Rank Transition (Baseline ×1.0)` (L149)
- `## 8. Kills Required — S Through SSS (Baseline ×1.0)` (L188)
- `## 9. Timeline Analysis — Progression Speed Reference` (L208)
- `## 10. EU Number Format Reference` (L223)
- `## 11. Quick Vitals Example — Force Core at D Rank (RV 100)` (L234)

---

## 2. Ranks, Rank Values (RV), Sub-Phases & EU Tables

### Terminology & Structure
- Explicitly uses **`Rank Value (RV)`** (`rank value (RV)`, L8; `Rank Value`, L99), **`Tier`** (`Dormant`, `F`..`SSS`), and **`Max Rank Index`** (`0..44` implied, L58–68).
- Does **not** include Ascension ranks beyond `SSS+++`, `EX`, `X`, or Phase names (`Ignition`, `Flood`, `Forge`, `Threshold`, `Pseudo`), nor Multiplier threat titles (`Foundation`, `Conqueror`/`Commander`, etc.).
- **Includes `F−`** (`Tier: F`, `RV: 8`, `EU / Kill: 8`, `EU Required to Reach: —`, L102) — absent from `Rank System Complete.md` and `Rank Visualization.md`!
- **Excludes `SSS−`** (jumps straight from `SS+++` at `RV 300,000` to `SSS` at `RV 400,000`, L141–142).
- **Single Dormant entry**: `Dormant | Dormant | RV 3 | EU / Kill 3 | —` (L101; author-confirmed single Dormant rank, though note `RV 3` picks the bottom of the recovered `3–5` range).

### Complete 45-Row Rank Table (Section 6, L99–145)
- **Dormant**: `RV 3`, `EU/Kill 3`, `EU Req —`
- **F Tier**: `F−` (`RV 8`, `EU/Kill 8`, `Req —`), `F` (`10`, `15`, `104,464`), `F+` (`13`, `22`, `104,464`), `F++` (`16`, `30`, `104,464`), `F+++` (`20`, `50`, `125,357`)
- **E Tier**: `E−` (`21`, `60`, `125,357`), `E` (`30`, `80`, `1,035,714`), `E+` (`37`, `130`, `1,035,714`), `E++` (`44`, `170`, `1,035,714`), `E+++` (`50`, `200`, `1,242,857`)
- **D Tier**: `D−` (`51`, `220`, `1,242,857`), `D` (`100`, `350`, `6,845,238`), `D+` (`160`, `500`, `6,845,238`), `D++` (`230`, `650`, `6,845,238`), `D+++` (`300`, `800`, `8,214,286`)
- **C Tier**: `C−` (`301`, `900`, `8,214,286`), `C` (`800`, `1,400`, `38,333,333`), `C+` (`1,050`, `2,000`, `38,333,333`), `C++` (`1,250`, `2,600`, `38,333,333`), `C+++` (`1,500`, `3,200`, `46,000,000`)
- **B Tier**: `B−` (`1,501`, `3,800`, `46,000,000`), `B` (`2,500`, `6,000`, `337,857,143`), `B+` (`2,900`, `9,000`, `337,857,143`), `B++` (`3,200`, `12,000`, `337,857,143`), `B+++` (`3,500`, `16,000`, `405,428,571`)
- **A Tier**: `A−` (`3,501`, `20,000`, `405,428,571`), `A` (`5,000`, `35,000`, `3,571,428,571`), `A+` (`6,500`, `60,000`, `3,571,428,571`), `A++` (`8,000`, `90,000`, `3,571,428,571`), `A+++` (`10,000`, `115,000`, `4,285,714,286`)
- **S Tier**: `S−` (`10,001`, `140,000`, `4,285,714,286`), `S` (`15,000`, `250,000`, `50,000,000,000`), `S+` (`25,000`, `450,000`, `50,000,000,000`), `S++` (`37,000`, `700,000`, `50,000,000,000`), `S+++` (`50,000`, `1,000,000`, `60,000,000,000`)
- **SS Tier**: `SS−` (`50,001`, `1,300,000`, `60,000,000,000`), `SS` (`70,000`, `2,500,000`, `982,142,857,143`), `SS+` (`130,000`, `5,000,000`, `982,142,857,143`), `SS++` (`210,000`, `8,000,000`, `982,142,857,143`), `SS+++` (`300,000`, `12,000,000`, `1,178,571,428,571`)
- **SSS Tier**: `SSS` (`400,000`, `20,000,000`, `17,261,904,761,905`), `SSS+` (`600,000`, `40,000,000`, `17,261,904,761,905`), `SSS++` (`900,000`, `80,000,000`, `17,261,904,761,905`), `SSS+++` (`1,500,000`, `150,000,000`, `20,714,285,714,286`)

*(Notice Section 6 vs Sections 7–8 ambiguity: Section 6 labels the column `"EU Required to Reach"` on the destination row [e.g., `F` row = `104,464`], yet Section 7 `F → F+` ALSO lists `EU Required = 104,464` [the `F` row's value, NOT `F+`'s? Actually `F`, `F+`, `F++` share `104,464`!], and `F+++ → E−` lists `125,357` which sits on the `F+++` AND `E−` rows — whereas `F++ → F+++` uses `104,464` even though the `F+++` row says `125,357`! Specifically: in every tier `X−` shares the prior tier's `+++` EU value [`F+++` & `E−` = `125,357`; `E+++` & `D−` = `1,242,857`; `D+++` & `C−` = `8,214,286`; `C+++` & `B−` = `46,000,000`; `B+++` & `A−` = `405,428,571`; `A+++` & `S−` = `4,285,714,286`; `S+++` & `SS−` = `60,000,000,000`], AND Sections 7–8 treat each row's `EU Required` as the cost to transition **out** of that rank to the next sub-rank! Thus `S` through `SSS` total EU to move from `F−`→`SSS+++` uses exact per-subrank EU buckets rather than Rank System Complete's tier-level `50k–70k` / `600M+` figures.)*

---

## 3. Core Potential, Kill Multipliers, Daily Caps & Vitals Formulas

- **Core Potential Ceiling & Kill Limit Multiplier (Section 4, L58–68)**:
  - `F-Core`: Max `D+++` (Index `15`) | `×1.0`
  - `E-Core`: Max `C+++` (Index `20`) | `×1.5`
  - `D-Core`: Max `B+++` (Index `25`) | `×2.0`
  - `C-Core`: Max `A+++` (Index `30`) | `×2.5`
  - `B-Core`: Max `S+++` (Index `35`) | `×3.0`
  - `A-Core`: Max `SS+++` (Index `40`) | `×3.75`
  - `S-Core`: Max `SSS+++` (Index `44`) | `×4.5`
  - `SS-Core`: Max `SSS+++` (Index `44`) | `×5.5`
  - `SSS-Core`: Max `SSS+++` (Index `44`) | `×6.5`
  *(Compare `Rank System Complete.md` & `Rank Visualization.md`: both list ambiguous two-tier ranges like `"E or D maximum"`, `"B or C maximum"`, `"SSS+++ / EX threshold"`, whereas Overseer Reference Tables pins a single strict sub-rank ceiling per Potential and introduces Kill Limit Multipliers `×1.0` to `×6.5`.)*
- **Base Daily Kill Limit (Section 5, L78–89)**:
  - `Dormant: 15`, `F: 15`, `E: 20`, `D: 25`, `C: 15`, `B: 10`, `A: 7`, `S: 4`, `SS: 4`, `SSS: 4` (floored when multiplied by Potential multiplier; min `1`). Uses the **top integer** of `Rank System Complete.md`'s ranges (`8–15` → `15`, `12–20` → `20`, `15–25` → `25`, `10–15` → `15`, `6–10` → `10`, `4–7` → `7`, `2–4` → `4`) and extends `4` to `SS` & `SSS`, plus `15` to `Dormant`.
- **Internal Bug/Inconsistency in Section 7 "Base Runs (15/day)" (L153–185)**:
  - Section 7 header says `Base Runs (15/day)` for **all** rows F− through A−, yet the actual `Base Runs` numbers divide by each rank's tier limit from Section 5: E rows divide by `20/day` (e.g., `12,946 ÷ 20 = 647.3 → 648`), D rows divide by `25/day` (`19,558 ÷ 25 = 782.3 → 783`), C by `15/day`, B by `10/day`, A by `7/day` — AND note `E+++ → D−` divides by `20/day` (`6,214 ÷ 20 = 310.7 → 311`) while `D+++ → C−` divides by `25/day` (`10,268 ÷ 25 = 410.7 → 411`), `C+++ → B−` by `15`, `B+++ → A−` by `10`, `A+++ → S−` by `7`, and Section 8 divides by `4/day` (`S`, `SS`, `SSS`). Also note no `Dormant → F−` or `F− → F` mismatch: `F− → F` starts at `104,464`, leaving `Dormant → F−` omitted.
- **Core Reach → Vitals Allocation & Synergy (Sections 1–3, 11)**:
  - Defines 8 Core Reaches (`Substance`, `Force`, `Space`, `Mind`, `Soul`, `Time`, `Void`, `Origin`), allocating `40% / 25% / 11.67%×3` of RV (`20%×5` for `Origin`), plus Vitality/Energy/Power synergy percentages and final `% boost` multiplication (`Post-Synergy × (1 + boost% / 100)`). Note `Space` and `Mind` share identical Main (`Perception`) and Secondary (`Energy`) Vital allocations (`L14–15`), and `Vital` names here (`Power`, `Speed`, `Vitality`, `Perception`, `Energy`) match the 5 visible stats in `Rank System Complete.md` / `Rank Visualization.md` (with `Core Stability` omitted).
- **Timeline Benchmark (Section 9, L210–219)**: Standard benchmark `3 runs/week`; `>7 runs/week` impossible.
- **EU Shorthand (Section 10, L225–230)**: `K`, `M`, `B`, `T`.
