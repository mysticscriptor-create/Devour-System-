---
title: Mechanics and Calculation Audit
tags:
  - canon-recovery
  - calculations
  - mechanics
status: AUDIT_COMPLETE
generated: 2026-11-28
---

# 03 — Mechanics & Calculation Audit

> [!note] Verification Method
> Every numerical table and formula below was independently recomputed from source JS, JSON, and Markdown files without relying on cached notes or AI summaries.

---

## 1. Rank Value (RV) Tables: Reconciling Total RV vs Vital RV

### 1.1 Proof of Relationship Between Recovered Tables (`AUTHOR_CONFIRMED` + `INFERENCE`)

The recovery brief supplied two tables:
1. **Earth Corebearer Rank Anchors** (`Dormant 3–5`, `F 10–20`, `E 30–50`, ..., `SSS 400,000–1,500,000`)
2. **Rank RV Ranges** (`Dormant 0.3–1.75`, `F 1–7`, `E 3–17.5`, ..., `SSS 40,000–525,000`)

**Mathematical Verification**: These are **not conflicting rank scales**. For every rank from Dormant to SSS:
- $\text{Min Vital RV} = 0.10 \times \text{Total Rank Entry RV}$
- $\text{Max Vital RV} = 0.35 \times \text{Total Rank } (+++) \text{ Ceiling RV}$

| Rank | Earth Total RV (Entry → `+++`) | $10\%$ Entry | $35\%$ Ceiling | Recovered RV Range | `prowess_base.json` `rank_driven` Breakpoints |
| :--- | :---: | ---: | ---: | :---: | :--- |
| **Dormant** | `3–5` | `0.3` | `1.75` | `0.3–1.75` ✓ | `0.3` *(mislabelled `"F-rank"` in JSON)* |
| **F** | `10` (`13` / `16` / `20`) | `1` | `7` | `1–7` ✓ | `1, 4, 7` |
| **E** | `30` (`37` / `44` / `50`) | `3` | `17.5` | `3–17.5` ✓ | `3, 9, 15, 17.5` |
| **D** | `100` (`160` / `230` / `300`) | `10` | `105` | `10–105` ✓ | `10, 30, 50, 80, 105` |
| **C** | `800` (`1,050` / `1,250` / `1,500`) | `80` | `525` | `80–525` ✓ | `80, 191.25, 302.5, 413.75, 525` |
| **B** | `2,500` (`2,900` / `3,200` / `3,500`) | `250` | `1,225` | `250–1,225` ✓ | `250, 493.75, 737.5, 981.25, 1225` |
| **A** | `5,000` (`6,500` / `8,000` / `10,000`) | `500` | `3,500` | `500–3,500` ✓ | `500, 1250, 2000, 2750, 3500` |
| **S** | `15,000` (`25,000` / `37,000` / `50,000`) | `1,500` | `17,500` | `1,500–17,500` ✓ | `1500, 5500, 9500, 13500, 17500` |
| **SS** | `70,000` (`130,000` / `210,000` / `300,000`) | `7,000` | `105,000` | `7,000–105,000` ✓ | `7000, 31500, 56000, 80500, 105000` |
| **SSS** | `400,000` (`600,000` / `900,000` / `1,500,000`) | `40,000` | `525,000` | `40,000–525,000` ✓ | `40000, 161250, 282500, 403750, 525000` |

> [!warning] Allocation Edge Cases Found by Audit
> Because the `0.10–0.35` bounds pre-date or approximate the Core-specific `AUTHOR_CONFIRMED` allocations:
> - **Upper overshoot (`> 35%`)**: **Soul** (`36% VIT`) and **Void** (`38% ENG`) exceed the `35%` `prowess_base.json` ceiling at `+++` (e.g., Void `SSS+++` ENG = `1,500,000 × 0.38 = 570,000 > 525,000`).
> - **Lower undershoot (`< 10%`)**: **Void** (`6% PWR`), **Time** (`7% PWR`), **Soul** (`8% SPD`), **Space** (`9% PWR`), and **Mind** (`9% PWR`) fall below the `10%` floor at rank entry (e.g., Void `SSS` PWR = `24,000 < 40,000`).
> - `prowess_base.json` tags `v = 0.3` as `"F-rank"` instead of `"Dormant"`.

---

## 2. Core-Specific Vital Distributions & Synergy Audit

### 2.1 `AUTHOR_CONFIRMED` Vital Allocations Implemented vs Superseded Files

- `_Overseer_Database.md:216–243` **matches all 8 `AUTHOR_CONFIRMED` distributions** (`sum = 100%` for every Core type).
- `_Corebearer Cal.md:130–153`, `Untitled 11.md`, and `World/_Overseer_Reference_Tables.md:10–21` still use the **obsolete `40% / 25% / 11.67%×3`** rule.

**Recomputed Base Vitals at D-Rank (`RV = 100`) vs Obsolete Universal Model**:

| Core Type | VIT | PWR | ENG | PRC | SPD | Old Model Top-2 (`40% / 25%`) |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| **Substance** | **34.0** | **24.0** | 18.0 | 14.0 | 10.0 | VIT 40.0 / PWR 25.0 (`−6` VIT drift, etc.) |
| **Force** | 12.0 | **32.0** | 14.0 | 16.0 | **26.0** | PWR 40.0 / SPD 25.0 |
| **Space** | 13.0 | 9.0 | 20.0 | **34.0** | **24.0** | PRC 40.0 / ENG 25.0 *(old Space/Mind were identical)* |
| **Mind** | 16.0 | 9.0 | **28.0** | **35.0** | 12.0 | PRC 40.0 / ENG 25.0 |
| **Soul** | **36.0** | 12.0 | **26.0** | 18.0 | 8.0 | VIT 40.0 / ENG 25.0 |
| **Time** | 13.0 | 7.0 | 20.0 | **28.0** | **32.0** | SPD 40.0 / PRC 25.0 |
| **Void** | 10.0 | 6.0 | **38.0** | **30.0** | 16.0 | ENG 40.0 / PRC 25.0 |
| **Origin** | 20.0 | 20.0 | 20.0 | 20.0 | 20.0 | 20.0 across all 5 *(unchanged)* |

### 2.2 Synergy Audit (`_Overseer_Database.md` L216 vs L916 vs `(Core) Vitals System.md`)

- **Bug in `_Overseer_Database.md`**: `calculateVitals(rv, reach)` (L216–243) outputs **raw Base Vitals only** (zero synergy), whereas the inline character inspection card (L916–918) applies the 2-rule synergy (`PWR += 0.05*VIT + 0.02*ENG`, `VIT += 0.05*ENG`). Thus, automated updates via the Rank Progression button (`L1638`) write **pre-synergy** values into character frontmatter while the UI card computes **post-synergy** values on the fly.
- **Discrepancy with `World/(Core) Vitals System.md:390–464`**: The written system defines sub-stat cross-links across **all 5 Vitals** (`2%–5%` at sub-stat level), whereas the JS scripts only boost `Power` and `Vitality`.

---

## 3. Progression Math Audit (`RANKS`, `POTENTIALS`, EU & Kill Simulation)

### 3.1 `POTENTIALS.maxIdx` Off-by-Two Bug (`_Overseer_Database.md` vs `_Corebearer Cal.md`)

`_Overseer_Database.md` inserted `Dormant-1`, `Dormant-2`, `Dormant-3` (`3` rows at indices `0, 1, 2`), shifting every rank `F−` through `SSS+++` up by **`+2`** (`length = 47`, `0..46`), without updating `POTENTIALS.maxIdx`:

| Core Potential | Declared `maxRankTier` | `maxIdx` | `_Corebearer Cal.md` (45 rows, `0..44`) | `_Overseer_Database.md` (47 rows, `0..46`) |
| :--- | :--- | :---: | :--- | :--- |
| `F-Core` | `D` (`D+++`) | `15` | `D+++` ✓ | **`D+`** ✗ *(2 stages too low)* |
| `E-Core` | `C` (`C+++`) | `20` | `C+++` ✓ | **`C+`** ✗ |
| `D-Core` | `B` (`B+++`) | `25` | `B+++` ✓ | **`B+`** ✗ |
| `C-Core` | `A` (`A+++`) | `30` | `A+++` ✓ | **`A+`** ✗ |
| `B-Core` | `S` (`S+++`) | `35` | `S+++` ✓ | **`S+`** ✗ |
| `A-Core` | `SS` (`SS+++`) | `40` | `SS+++` ✓ | **`SS+`** ✗ |
| `S/SS/SSS-Core` | `SSS` / `SSS+++` | `44` | `SSS+++` ✓ | **`SSS+`** ✗ *(`SSS++` & `SSS+++` unreachable)* |

### 3.2 Minus-Rank `euRequired` Double-Counting (`Untitled 11.md` vs `_Corebearer Cal.md` & `_Overseer_Database.md`)

In `Untitled 11.md`, breakthrough minus ranks (`F−` through `SS−`) have `euRequired: 0`. In both `_Corebearer Cal.md` and `_Overseer_Database.md`, `E−` through `SS−` copy the previous `+++` stage's `euRequired`:

| Stage Boundary | `euPerKill` | `Untitled 11.md` `euRequired` | `_Corebearer Cal` / `Overseer` `euRequired` | Extra Base Kills Charged (`1.0×`) |
| :--- | ---: | ---: | ---: | ---: |
| `E−` | `60` | `0` | `125,357` | `+2,090` |
| `D−` | `220` | `0` | `1,242,857` | `+5,650` |
| `C−` | `900` | `0` | `8,214,286` | `+9,127` |
| `B−` | `3,800` | `0` | `46,000,000` | `+12,106` |
| `A−` | `20,000` | `0` | `405,428,571` | `+20,272` |
| `S−` | `140,000` | `0` | `4,285,714,286` | `+30,613` |
| `SS−` | `1,300,000` | `0` | `60,000,000,000` | `+46,154` |
| **Total F → SSS+++** | — | **`76,851,613,538,747 EU`** | **`76,916,360,264,104 EU`** | **`+126,012` kills (`+64.75B EU`)** |

*Internal `_Overseer_Database.md` mismatch*: Line `1627` skips `−` ranks when advancing ranks, whereas lines `1728–1748` charge all `euRequired > 0` rows in the progression table — so the simulator double-counts every tier jump.

---

## 4. Trait Count & Stat Mechanics Audit

In `World/(SYS) Stat Mechanics & Interface.md`:
- Text claims (`L311`, `L337`): **25 traits total**, **17 Form-Bound** (`8 Form-Free`).
- **Actual inventory in Section 5**: **24 trait cards** total (`12` `Status: Form-Bound`, `12` `Status: Form-Free` / `Form-Free (partial)`).
- **Missing Trait**: **`Burst Sprint (D−)`** is used in the Speed section prose (`L269`), yet omitted from Section 5. That accounts for 1 missing card (`24 → 25`), though the Form-Bound/Form-Free split (`12/12` vs `17/8`) remains broken even after restoring `Burst Sprint`.

---

## 5. Economy, Currency & Pricing Audit

### 5.1 `economy-reference.json` Entry-First Income Chain Audit (Ranks `F`–`A`)

Formula specified in `_audit_note`:
$$\text{Net} = (\text{Gross} - \text{Entry}) \times (1 - \text{ICA Comm}) \times 0.95 \times 0.90 \times 0.85 \times 0.95$$
$$\text{SeqMult} = 0.95 \times 0.90 \times 0.85 \times 0.95 = 0.6904125$$
$$\text{Spendable} = (\text{Net} - \text{Living}) \times (1 - \text{OpRate})$$

| Rank | Stored Gross (`Low–High`) | Stored Net (`Low–High`) | `_audit_note` Net / `curr` Drift | Stored Calc Spendable vs Stated Range | Audit Finding |
| :--- | :---: | :---: | :--- | :---: | :--- |
| **F** | `246,000 – 360,373` | `96,967 – 166,456` | Note says recalc `97,114`; `curr` lists `97,114 – 159,297` | `7,960 – 30,968` vs `7,906 – 33,617` | Stored `annual_net_low` (`96,967`) differs by `-147 ₵` from `_audit_note` (`97,114`) |
| **E** | `3,482,068 – 5,695,452` | `1,984,342 – 3,329,112` | Note says `1,987,403`; `curr` lists `1,987,403 – 3,311,217` | `549,949 – 1,105,951` vs `548,664 – 1,113,467` | High/low net fields slightly out of sync with `_audit_note` & `currency-reference.json` |
| **D** | `9,145,479 – 15,138,630` | `4,734,764 – 8,417,358` | Note says `4,625,402 – 8,307,997` (`curr` matches note) | `1,693,147 – 3,497,619` vs `1,746,734 – 3,551,205` | Stored `annual_net` is `+109,362` higher than its own `_audit_note` |
| **C** | `36,484,932 – 53,608,219` | `15,959,878 – 26,599,797` | Note says `15,214,233 – 25,854,151` (`curr` matches note) | `7,002,817 – 15,089,155` vs `7,569,508 – 15,655,845` | Stored `annual_net` is `+745,645` higher than `_audit_note`; living sum `6,000,000` verified ✓ |
| **B** | `29,411,765 – 77,941,176` | `18,681,750 – 49,506,637` | Matches `_audit_note` & `curr` ✓ (`opRate` fixed `27% → 23%`) | `9,764,948 – 33,500,110` vs `9,764,948 – 33,500,111` | Cleanly synced (note: B entry gross `29.4M` < C entry gross `36.5M`, though net & spendable are higher due to lower deductions/living?) |
| **A** | `191,176,471 – 573,529,412` | `124,071,188 – 372,213,563` | `1 ₵` rounding diff vs note (`124,071,187 – 372,213,562`) | `51,256,950 – 249,770,850` (exact match) | Living sum verified `60,000,000` ✓ |

### 5.2 `currency-reference.json` Arithmetic & Stale Benchmark Errors

1. **B-rank Common Weapon Unit Error**:
   - Written: `"1,800–2,500 Mid ◈ (18,000,000–25,000,000 ₵)"`.
   - Since `1 Mid ◈ = 1,000,000 ₵`, `1,800–2,500 Mid ◈ = 1,800,000,000–2,500,000,000 ₵` (**100× error**). Correct value is **`18–25 Mid ◈`** (or `1,800–2,500 Low ◈`).
2. **High-grade `◈` to `▣` Conversion Error**:
   - Written: `"0.0002 ▣ per High ◈"`.
   - Since `1 High ◈ = 100,000,000 ₵` and `1 ▣ = 500,000,000 ₵`: $\frac{100,000,000}{500,000,000} = \mathbf{0.2\ ▣}$ (**1,000× error**).
3. **Weapon Revision v2 Drift**:
   - Both `currency-reference.json` (`real_world_benchmarks`) and `economy-reference.json` (`real_world_benchmarks`) retain v1 weapon prices (`E 150k–200k`, `D 500k–700k`, `C 2.5M–3M`, `B 6M–10M`, `A 44M–55M`), contradicting the updated v2 `tiers` and `item_price_ranges` (`E 300k–400k`, `D 1.5M–2M`, `C 6M–8M`, `B 18M–25M`, `A 150M–200M`).

### 5.3 `market.js` vs `shop.js` `calcPrice()` Formula Audit

| Parameter | `Sub-js/market.js` | `Sub-js/shop.js` | Impact |
| :--- | :--- | :--- | :--- |
| Baseline `starting_value` | Returns `0` if missing/0 | Falls back to `CAT_FLOOR[cat] || 40` | Missing `starting_value` hides/zeros item in Market, prices it in Shop |
| **`RANK_MULT`** | **NOT APPLIED** (`1×`) | Multiplies by `F:1, E:8, D:60, C:500, B:4000, A:25000, S:180000, SS:1500000, SSS:12000000` | Up to **`12,000,000×` discrepancy** on identical YAML items! |
| `RARITY_MOD` | `1, 1.5, 3, 6, 15, 40, 100` | `1, 1.5, 3, 6, 15, 40, 100` | Matches `devour-prompts.json`; conflicts with `economy-reference.json` (`5–10×` Rare, `500×+` Mythic) |
| Creature `Apex` | Not special-cased (`1.0×` fallback!) | Not special-cased (`1.0×` fallback!) | Conflicts with BOTH `economy-reference.json` (`Apex ×8`) and `devour-prompts.json` (`Apex ×80`, `Mythic ×200`) |

---

## 6. Timelines & Calendars Audit

1. **LMCA Calendar Sum**: `14 + 2 + 14 + 3 + 14 + 8 + 3 = 58 weeks` across `(ACA)`, `(world) LMCA updated`, and `(World) LMCA 3` — exceeding a standard **52-week** solar year by **6 weeks**.
2. **Marc Chronology**: Age `3` (or `4`) handover to Elias → placed with Grent → recovered by Elias at `~9` → `+3 years` in Oakhaven = **`12 years old`** when finding the Academy poster (`L356–358`), vs **`15 years, 10 months`** ("two months remaining before his sixteenth birthday") — **`~3 years 10 months` missing**.
3. **Fracture Ordering**: `(world) WORLD.md` places Fourth Fracture at **19 years ago** (sealed by Ryath) and Fifth Fracture at **40 years ago**; `(CHR) MARC` places Fifth Fracture at **~16 years ago** (sealed by Ryath when infant Marc arrived); `devour-prompts.json` states **Four** Fractures total while also referencing the **Fifth** Fracture dead zone.
