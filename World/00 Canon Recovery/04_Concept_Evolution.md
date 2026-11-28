---
title: Concept Evolution
tags:
  - canon-recovery
  - evolution
status: COMPLETE
generated: 2026-11-28
---

# 04 — Concept Evolution Reconstruction

> [!info] Purpose
> This document traces how key systems evolved across early drafts, intermediate rewrites, DataviewJS implementations, and `AUTHOR_CONFIRMED` decisions so the author can distinguish obsolete remnants (`HISTORICAL_DRAFT` / `SUPERSEDED`) from active canon candidates (`CURRENT_CANDIDATE`).

---

## 1. Power System: Ranks & Dormancy

```
[Stage 1: Early Drafts]          [Stage 2: Cal / Untitled 11]       [Stage 3: Overseer UI Test]      [Stage 4: Confirmed Direction]
Cultivation_System_Complete      _Corebearer Cal / Untitled 11      _Overseer_Database.md (v7.2)     AUTHOR_CONFIRMED + prowess_base
(Core) Ranks.md                  45-stage table (Dormant + F-–SSS+++)  47-stage (Dormant-1/2/3 test)    Single Dormant (RV 3–5)
Small abstract EU (300–1000)     Exponential EU (104K–20.7T)        POTENTIALS.maxIdx shifted by -2  Single-Vital RV (0.3–1.75..40K–525K)
```

- **What Changed**:
  1. Early drafts (`011 Worldbuilding_Complete.md`, `Cultivation_System_Complete.md`, `(Core) Ranks.md`) used fewer stages and small EU budgets.
  2. `Untitled 11.md` stabilized the 45-stage `Dormant` + `F−`..`SSS+++` progression (omitting `SSS−`) with exponential EU (`euRequired: 0` on minus ranks).
  3. `_Corebearer Cal.md` adjusted `euRequired` on `E−`–`SS−` (introducing duplicate `+++` EU costs) while keeping single `Dormant (val: 3)`.
  4. `_Overseer_Database.md` split `Dormant` into `Dormant-1/2/3` (`val: 1, 2, 3`) purely to test Vital bar rendering (`EXPERIMENTAL`), accidentally breaking `POTENTIALS.maxIdx`.
  5. **Confirmed Outcome (`AUTHOR_CONFIRMED`)**: Return to **one `Dormant` rank** (`RV 3–5`), preserve the Earth Corebearer `10–1,500,000` anchors, and align `prowess_base.json`'s `0.3–525,000` individual Vital RV tables.

---

## 2. Core Types & Vital Distributions

```
[Stage 1: Early Conceptual]      [Stage 2: Universal Formula]       [Stage 3: Custom Splits]
013 CORE TYPES & COREMARKS       _Corebearer Cal / _Overseer_Ref    _Overseer_Database.md (v7.2)
(Core) Types Coremarks.md        40% Main / 25% Sec / 11.67%×3      AUTHOR_CONFIRMED 8 bespoke splits
Cosmological & Coremark identity (Space & Mind identical 40/25)     Origin stays 20%×5; Soul/Void/Time distinct
```

- **What Was Retained**: `(Core) Types Coremarks.md` (`AUTHOR_CONFIRMED`) remains the definitive narrative, metaphysical, and Coremark guide.
- **What Changed**: The mechanical shortcut (`40% / 25% / 11.67%`) was replaced in `_Overseer_Database.md:216–243` with bespoke percentages matching each Core's identity (e.g., Void 38% ENG / 6% PWR; Force 32% PWR / 26% SPD).
- **Pending Thread**: `World/(Core) Vitals System.md` (37 sub-stats + 5-way cross-stat map) was never fully wired into JS; Overseer only kept a 2-stat synergy snippet (`L916–918`).

---

## 3. Devour System & Protagonist Interface

```
[Branch A: Monster Form Specs]               [Branch B: Dual-Form Hybrid + Stat Mechanics]
(sys) Devour System.md / (sys) D-System.md   (SYS) Stat Mechanics & Interface.md + marc_prowess.js
Monster Form + Trait F–SSS system            "human" | "hybrid" forms; Form-Bound vs Form-Free traits
Direct predatory assimilation                Origin Core (20% even) / pre-awakening baseline
```

- **Key Evolution**: Early specs treated Marc's secondary state as **`Monster` Form** with simpler F–SSS trait grading. Later character & UI design (`(SYS) Stat Mechanics & Interface.md`, `Sub-js/marc_prowess.js`) reframed this into **`Hybrid` Form** vs **Human Form** (`Form-Bound` structural traits retracting vs `Form-Free` cognitive/chemical traits persisting) and integrated Marc's `Origin Core` awakening (`20%×5`) and `Zero Point / Ryath` background (`(CHR) MARC`).
- **Residual Artifact**: `(SYS) Stat Mechanics` still references `"25 traits"` (`17 Form-Bound`) from an earlier trait tally despite containing 24 trait cards (`Burst Sprint D−` mentioned in prose only).

---

## 4. Cosmology, Realms & Higher Tiers

```
[Early Blueprint]                            [Expanded Primordial Cosmology]
011 Worldbuilding_Complete.md                (COS) Cosmic Map Part1 / Part2 / Part3
Cultivation_System_Complete.md               6-Tier Primordial Lattice, Main Consciousness,
3-Plane Universe, Imprint 1–16 table         Zero Point / Origin Well, Fractured Vault, Harvest
```

- **Evolution**: `011` and `Cultivation_System_Complete.md` were the original all-in-one drafts. When worldbuilding expanded, they were split into numbered modules (`001_The_Birth_Of_System`, `002_Zenith_Inheritance`, `012_Cosmic_Map_Complete` → later `Part1–3` and renamed with category prefixes `(COS)`, `(SYS)`, `(Core)`, `(DNG)`). Older `[[001_...]]` wikilinks inside `(COS)` and `(Core)` files were never updated after the `(TAG)` rename.

---

## 5. Earth Worldbuilding, Guardians & Regions

```
[011 Draft] ──► [(world) WORLD.md] ──► [region-lore.json + devour-prompts.json] ──► [region-config.json]
Early world      8 human + 4 foreign    8 human + Esten Province (9 cards)            10 route nodes (+Anchor Port)
                 SSS Guardians          Guardians tagged "rank": "S" (prose: SSS)     Scarcity & travel route graph
                 5th Fracture 40y ago   "Four Fractures" + "Fifth Fracture"
```

- **Shift in Purpose**: As the vault added interactive DataviewJS modules (`regions.js`, `market.js`, `generate.js`), world prose was distilled into JSON databases (`World_Json/` and `devour-prompts.json`). During that distillation, Guardian metadata reverted to `"S"` (matching `devour-prompts.json`'s `"F through S"` world summary) while the narrative and `regions.js` fallback moved to **`SSS`**.

---

## 6. Economy, Currency & Tooling Split

```
[v1 Economy]                  [v2 Audit Pass]                    [Split Runtime Pricing]
currency-reference v1         economy-reference.json             market.js (no RANK_MULT, sv*...)
Low weapon prices (E 150K)    Entry-first chain + Weapon v2      shop.js (adds RANK_MULT up to 12M×)
Commission-first bugs         (benchmarks still hold v1 prices)  generate.js (writes Common starting_value)
```

- **What Happened**: The author performed a major economic calibration audit (`_audit_note` trails inside `economy-reference.json` and `currency-reference.json`), switching to entry-first deductions, fixing B-rank `op_rate` (`27% → 23%`), and raising weapon prices (`v2`). However:
  1. `real_world_benchmarks` in both JSONs were left on `v1` weapon prices.
  2. Unit conversions in `currency-reference.json` (`Mid ◈`, `High ◈ → ▣`) suffered manual transcription errors.
  3. `shop.js` and `market.js` evolved incompatible `calcPrice()` assumptions regarding whether `starting_value` is a rank-agnostic Common floor (needing `RANK_MULT`) or already rank-scaled (as generated by `generate.js` / `devour-prompts.json`).

---

## 7. LMCA Academy

```
[(world) LMCA.md] ──► [(ACA) Lord Markham...] & [(world) LMCA updated.md] & [(World) LMCA 3.md] ──► [lmca_data.json + points.json + LMCA.js]
Bullet outline        Full 6-track academy lore + Gate Complex; 58-week term table                   Structured UI JSON; points.json adds 3,000 AP/yr cap
```

- **Drift Pattern**: Three parallel prose versions exist (`(ACA)`, `LMCA updated`, `LMCA 3`), all sharing the `14+2+14+3+14+8+3 = 58-week` table, while `lmca_data.json` and `points.json` introduced slightly different track dungeon permissions and an assumed `3,000 AP/year` cap (`_assumption: true`) for UI rendering in `LMCA.js` and `economy.js`.
