---
title: Rule Dependency Map
tags:
  - canon-recovery
  - dependencies
status: COMPLETE
generated: 2026-11-28
---

# 05 — Rule Dependency Map & Cascade Analysis

> [!info] Purpose
> Modifying a foundational rule in *Devour System* cascades across multiple lore documents, Templater files, JSON registries, and DataviewJS calculators. Use this map before editing any downstream file.

---

## 1. Master System Dependency Graph

```mermaid
flowchart TD
    R1["Ranks & RV Anchors<br/>(Dormant 3–5, F–SSS+++)"] --> R2["POTENTIALS & maxIdx<br/>(Overseer / Corebearer Cal)"]
    R1 --> R3["EU Progression Table<br/>(Minus-rank cost: 0 vs +++ dup)"]
    R1 --> P1["prowess_base.json<br/>(0.3–525,000 Vital RV curves)"]

    C1["Core Types & Confirmed<br/>Vital Distributions (8 Cores)"] --> P1
    C1 --> O1["_Overseer_Database.md<br/>(calculateVitals + Synergy)"]
    C1 --> T1["Templates/New Corebearers.md"]

    S1["Synergy Scope<br/>(2-Vital vs 5-Vital Sub-Stat Map)"] --> O1
    S1 --> P2["prowess_v4.js & marc_prowess.js"]

    D1["Devour System Canon<br/>(Hybrid vs Monster Form, Traits)"] --> M1["(SYS) Stat Mechanics (24 vs 25)"]
    D1 --> P2
    D1 --> Z1["Zenith Inheritance & (CHR) MARC"]

    H1["Fracture History (#4 vs #5)<br/>& Guardian Rank (SSS vs S)"] --> W1["(world) WORLD.md"]
    H1 --> W2["region-lore.json & regions.js"]
    H1 --> W3["devour-prompts.json"]
    H1 --> Z1

    E1["Economy v2 & Currency Units<br/>(₵ / ◈ / ▣ / ✦)"] --> E2["economy-reference.json & currency-reference.json"]
    E1 --> E3["market.js vs shop.js (RANK_MULT)"]
    E1 --> E4["generate.js & devour-prompts.json"]

    L1["LMCA Calendar (52 vs 58 wks)<br/>& AP Rules"] --> L2["(ACA) / LMCA updated / LMCA 3"]
    L1 --> L3["lmca_data.json, points.json, LMCA.js"]
```

---

## 2. Downstream Cascade Matrix

| Foundational Rule / Decision | Files & Systems Immediately Affected | Exact Cascade Risk If Changed Without Sync |
| :--- | :--- | :--- |
| **Remove `Dormant-1/2/3` → Single `Dormant` (`RV 3–5`)** (`AUTHOR_CONFIRMED`) | `_Overseer_Database.md`, `Templates/New Corebearers.md`, `prowess_base.json` (`v=0.3`), `overseer_sigil_cache.json`, vault character notes | `POTENTIALS.maxIdx` shifts by `-2` (`47 → 45` rows), restoring true `D+++`..`SSS+++` ceilings; character notes with `Dormant-1/2/3` frontmatter fall back unless normalized. |
| **Core-Specific Vital %** (`AUTHOR_CONFIRMED`) | `_Overseer_Database.md` (`L216`), `_Corebearer Cal.md`, `Untitled 11.md`, `World/_Overseer_Reference_Tables.md`, `Templates/New Corebearers.md`, `prowess_base.json` | Soul (`36%`) and Void (`38%`) exceed `prowess_base.json`'s `35%` ceiling at `+++`; Void/Time/Soul/Space/Mind minor vitals (`6%–9%`) drop below the `10%` floor. |
| **Minus-Rank EU (`0` vs `+++` duplicate)** (`UNRESOLVED`) | `_Overseer_Database.md` (`L99–142`, `L1627`, `L1728`), `_Corebearer Cal.md`, `Untitled 11.md`, `_Overseer_Reference_Tables.md` | Changes total `F → SSS+++` EU by `64.75B EU` (`126,012` base kills) and resolves internal discrepancy between Overseer's EU stepper and time-to-rank simulator. |
| **Synergy Scope (`2-Vital` vs `37-Sub-Stat`)** (`UNRESOLVED`) | `_Overseer_Database.md` (`L216` vs `L916`), `Untitled 11.md`, `World/(Core) Vitals System.md`, `prowess_v4.js`, `marc_prowess.js` | Changes effective combat Power/Vitality (or all 5 Vitals) and alters prowess tier lookups passed to `prowess_v4.js`. |
| **Hybrid Form vs Monster Form & 24/25 Traits** (`UNRESOLVED`) | `(SYS) Stat Mechanics & Interface.md`, `(sys) D-System.md`, `(sys) Devour System.md`, `marc_prowess.js`, `prowess-tracker.md` | Governs Marc's dual-form stat calculation, `Burst Sprint (D−)` inclusion, `Origin Core` handling, and AI extraction prompts. |
| **Fracture #4 vs #5 Timeline & Guardian Rank (`SSS`)** (`UNRESOLVED`) | `(world) WORLD.md`, `(CHR) MARC`, `region-lore.json`, `regions.js`, `devour-prompts.json` | Affects Ryath's disappearance date, Marc's true birth/arrival timing (`16` vs `40` yrs ago), and generated item/commission lore. |
| **Pricing `RANK_MULT` & Rarity Multipliers (`Apex ×8 vs ×80`)** (`UNRESOLVED`) | `Sub-js/market.js`, `Sub-js/shop.js`, `Sub-js/generate.js`, `devour-prompts.json`, `economy-reference.json`, `Inventory/*` | Unresolved mismatch causes **`12,000,000×`** price discrepancy on high-rank items and **`10×`** mismatch on Apex creature cores/parts. |
| **LMCA Academic Year (`52` vs `58 wks`) & AP Cap** (`UNRESOLVED`) | `(ACA) Lord Markham...`, `(world) LMCA updated.md`, `(World) LMCA 3.md`, `points.json`, `lmca_data.json`, `LMCA.js`, `_Overseer_Database.md` (`* 52`) | Affects student graduation pacing (`500 AP` threshold), Dormant dungeon eligibility, and simulation year-to-week multipliers. |

---

## 3. Code-to-Data Runtime Map (Obsidian Modules)

```mermaid
flowchart LR
    W["_WORLD 1.md"] -->|loads| JS["Sub-js/*.js<br/>(expects System/modules/)"]
    JS -->|reads JSON| JSON["World_Json/*.json<br/>(expects config/ or Meta/Config/)"]
    JS -->|reads prompts| DP["devour-prompts.json"]
    JS -->|scans Vault| INV["Inventory/*.md<br/>(MISSING_FROM_REPO)"]
    OV["_Overseer_Database.md"] -->|reads| SIG["overseer_sigil_cache.json"]
    OV -->|embeds| LM["Sub-js/LMCA.js<br/>(expects Meta/Scripts/)"]
    PR["prowess_v4.js & marc_prowess.js"] -->|reads| PB["prowess_base.json + prowess_cache.json<br/>+ missing marc_prowess_cache / sprite"]
    PT["prowess-tracker.md"] -->|reads/writes| PF["Prowess/Chapters & Characters<br/>(MISSING_FROM_REPO)"]
```
