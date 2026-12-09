# Source Note 28: `World/_Overseer_Reference_Tables.md`

- **Exact path:** `World/_Overseer_Reference_Tables.md`
- **File size:** `16,199` bytes (`249` lines)
- **Role in lore:** Quick-reference markdown tables reverse-engineered from Dimensional Overseer v6.5 calculations (`L248`), covering Core Reach vital shares, Core Potential kill multipliers, Base Daily Kill Limits, Full Rank Table (`RV`, `EU/Kill`, `EU Required`), and Transition Kill/Run counts. *(Note: pure Markdown file; its JS source references `L248` are noted as excluded per Batch 09 rules.)*

## Headings & Subsections
- `## 1. Core Reach → Vitals Allocation` (`L6–22`)
- `## 2. Vital Synergy Modifiers` (`L25–38`)
- `## 3. Vital Calculation: Step-by-Step` (`L41–51`)
- `## 4. Core Potential — Ceiling & Kill Multiplier` (`L54–71`)
- `## 5. Daily Kill Limit (Base) by Tier` (`L74–92`)
- `## 6. Full Rank Table — All Sub-Phases` (`L95–146`)
- `## 7. Kills Required Per Rank Transition (Baseline ×1.0)` (`L149–185`)
- `## 8. Kills Required — S Through SSS (Baseline ×1.0)` (`L188–205`)
- `## 9. Timeline Analysis — Progression Speed Reference` (`L208–220`)
- `## 10. EU Number Format Reference` (`L223–231`)
- `## 11. Quick Vitals Example — Force Core at D Rank (RV 100)` (`L234–245`)

## Quantitative Essence Economy, Kill Cap & Institutional-Run Data
- **Monetary Currency / Prices:** None. Treats **Essence Units (`EU`)**, **Rank Value (`RV`)**, **daily kill quotas**, and **runs/week benchmarks** as a numeric progression economy.
- **Core Potential Kill-Rate Multipliers (`L58–70`):**
  - `F-Core` (`×1.0`, cap `D+++`), `E-Core` (`×1.5`, cap `C+++`), `D-Core` (`×2.0`, cap `B+++`), `C-Core` (`×2.5`, cap `A+++`), `B-Core` (`×3.0`, cap `S+++`), `A-Core` (`×3.75`, cap `SS+++`), `S-Core` (`×4.5`, cap `SSS+++`), `SS-Core` (`×5.5`, cap `SSS+++`), `SSS-Core` (`×6.5`, cap `SSS+++`).
- **Base Daily Kill Limits (`L78–90`):**
  - `Dormant: 15`, `F: 15`, `E: 20`, `D: 25`, `C: 15`, `B: 10`, `A: 7`, `S: 4`, `SS: 4`, `SSS: 4` (floored, min 1). Multiplied by Potential up to `SSS-Core` (`97 / 130 / 162 / 97 / 65 / 45 / 26`).
  - *Discrepancy vs `(Core) Rank System Complete.md` L655–709:* `Complete` uses range-based daily limits (`F 10–20, E 15–30, D 20–40, C 10–15, B 6–10, A 4–7, S 2–4`), and `Visualization` uses `C 10–18, B 8–15, A 6–12, S 4–8`.
- **Full Rank Table EU Scale (`L99–145`) — Major Scale Contradiction vs Lore Markdown Docs:**
  - `Dormant`: `RV 3`, `3 EU/kill`.
  - `F−`→`F+++`: `RV 8–20`, `8–50 EU/kill`; `EU Required` = `104,464` (F, F+, F++) and `125,357` (`F+++`, `E−`).
  - `E`→`E+++`: `RV 30–50`, `80–200 EU/kill`; `EU Req` = `1,035,714` / `1,242,857`.
  - `D`→`D+++`: `RV 100–300`, `350–800 EU/kill`; `EU Req` = `6,845,238` / `8,214,286`.
  - `C`→`C+++`: `RV 800–1,500`, `1,400–3,200 EU/kill`; `EU Req` = `38,333,333` / `46,000,000`.
  - `B`→`B+++`: `RV 2,500–3,500`, `6,000–16,000 EU/kill`; `EU Req` = `337,857,143` / `405,428,571`.
  - `A`→`A+++`: `RV 5,000–10,000`, `35,000–115,000 EU/kill`; `EU Req` = `3,571,428,571` / `4,285,714,286`.
  - `S`→`S+++`: `RV 15,000–50,000`, `250k–1M EU/kill`; `EU Req` = `50B` / `60B`.
  - `SS`→`SS+++`: `RV 70,000–300,000`, `2.5M–12M EU/kill`; `EU Req` = `982,142,857,143` / `1,178,571,428,571`.
  - `SSS`→`SSS+++`: `RV 400,000–1,500,000`, `20M–150M EU/kill`; `EU Req` = `17,261,904,761,905` / `20,714,285,714,286` (`~20.71T` EU!).
  - **Institutional Backing Benchmark (`L210–218`):** Normal rate = `3 runs/week`; **`> 3 runs/week` *"Requires institutional or faction backing"*** (`L217`); `> 7` impossible.
- **Arithmetic Verification of Section 6–8 & 11:**
  - Notice that in Sections 7–8, `Kills Needed = round(EU Required ÷ EU/Kill)` holds accurately (`104,464 ÷ 8 = 13,058`; `60B ÷ 1M = 60,000`), and `Base Runs = ceil(Kills ÷ Base Daily Cap)` (e.g., `13,058 ÷ 15 = 870.53 → 871`), **EXCEPT** wait: at `C− → C` (`L170`: `9,127 ÷ 15 = 608.47`, listed as `608` instead of `609`!) and `S+ → S++` (`L194`: `111,111 ÷ 4 = 27,777.75 → 27,778` ok), and `Base Runs` for `F+++ → E−` (`L159`: `2,507 ÷ 15 = 167.13 → 167`, rounded rather than ceiled) and `E− → E` (`L160`: `2,089 ÷ 15 = 139.27 → 139`, uses `15/day` rather than E-tier's `20/day`).
  - Notice `EU Required` scale vs `(Core) Rank System Complete.md`: `Complete` gives cumulative tier ranges (`F→E: 50k–70k`, `E→D: 400k–600k`, `D→C: 3M–6M`, `C→B: 15M–30M`, `B→A: 80M–150M`, `A→S: 600M+`), whereas `_Overseer_Reference_Tables.md` puts `A+++ → S−` alone at `4.286B` (and total `A→S−` transitions `3×3.57B + 4.29B = ~15B`), and puts `SSS` sub-phases at `17.26T–20.71T` vs `100M+` (`Ranks.md` / `Vitals`) and `1B+` (`Rank System Complete`).
  - Notice Section 11 (`L238–242`): Force at D (`RV 100`) → `Power 40`, `Speed 25`, `Vitality/Perception/Energy 11.67`. Check synergy math: `Power = 40 + 0.05×11.67 + 0.02×11.67 = 40 + 0.5835 + 0.2334 = 40.8169` — **NOT `41.52`** (`L238` has a synergy arithmetic error! `40 + 0.05×25 + 0.02×11.67 = 41.483` still not `41.52`, nor is `41.52` exact under sequential synergy). Check `Speed`: `25 + 0.03×40 + 0.04×11.67 = 25 + 1.2 + 0.4668 = 26.6668` — **NOT `26.39`** (`L239`!). Yet `Vitality = 11.67 + 0.05×11.67 = 12.2535 ≈ 12.25` (exact!) and `Perception = 11.67 + 0.04×11.67 = 12.1368` vs `12.15` (`11.67` rounded? `11.667` gives `12.13`). These are verifiable table arithmetic mismatches!
