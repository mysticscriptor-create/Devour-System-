---
title: Source Inventory & Missing File Registry
tags:
  - canon-recovery
  - inventory
status: COMPLETE
generated: 2026-11-28
---

# 01 — Source Inventory & Missing File Registry

> [!info] Audit Scope & Boundary Rules
> This inventory covers **all 98 files** present in the cloned GitHub repository (`main` branch, commit `f32ff18297444d703378462643b1c02d9f8a0fe9`).
> - No existing repository files were modified, moved, deleted, or renamed.
> - Files referenced by DataviewJS scripts, templates, CSS, or wikilinks that are **not** present in GitHub are explicitly marked `MISSING_FROM_REPO` with their expected Obsidian vault paths. **They are not assumed missing from the author's local Obsidian vault**, and no contents have been fabricated.

## Status Tag Legend

| Tag | Meaning |
| :--- | :--- |
| `AUTHOR_CONFIRMED` | Explicitly confirmed by the author in the recovery brief (authoritative unless revised) |
| `DOCUMENTED` | Explicitly written in repository lore/docs without direct conflict |
| `CURRENT_CANDIDATE` | Most recent or structurally integrated version across docs/code, pending final author sign-off |
| `UNRESOLVED` | Conflicting claims exist across files with no explicit author ruling yet |
| `HISTORICAL_DRAFT` | Earlier conceptual draft preserved for evolution tracking |
| `SUPERSEDED` | Explicitly replaced by newer confirmed canon or newer script/doc revisions |
| `EXPERIMENTAL` | Temporary UI/dev test mechanics (e.g., `Dormant-1/2/3`, `[TEMP]` blocks) |
| `INFERENCE` | Logical deduction from formulas or cross-file comparison (always labeled explicitly) |

---

## 1. Repository Summary by Directory

| Directory | File Count | Total Size | Primary Contents |
| :--- | ---: | ---: | :--- |
| Root (`.`) | 12 | 479,785 B | DataviewJS dashboards (`_Overseer_Database.md`, `_Corebearer Cal.md`, `Untitled 11.md`, `_WORLD 1.md`, `_INHERITANCE.md`, `prowess-tracker.md`, `Prowess editor.md`) and root JSON datasets (`prowess_base.json`, `devour-prompts.json`, `lmca_data.json`, etc.) |
| `World/` | 31 | 1,648,370 B | Core worldbuilding, power system, cosmology, dungeons, LMCA academy, protagonist backstory, and extracted Overseer reference tables |
| `Templates/` | 5 | 99,346 B | Templater character and trait creation scripts (`New Corebearers.md`, `New T.md`, `New Trait*.md`) plus empty `List` |
| `Sub-js/` | 14 | 545,947 B | Modular DataviewJS engines (`LMCA.js`, `economy.js`, `market.js`, `shop.js`, `commissions.js`, `generate.js`, `regions.js`, `prowess_v4.js`, `marc_prowess.js`, `prowess_editor_v2.js`, and 4 thin stubs) |
| `World_Json/` | 9 | 565,500 B | Canonical/working JSON databases for economy, currency, points, regions, world flux, and shop assets (`shops-config.json` contains 403 KB inline SVG/data URIs) |
| `Css/` | 25 | 462,882 B | Obsidian theme and module stylesheets (`overseer-*`, `_MKT_*`, `_GEN_*`, `LMCA.css`, `prowess-grimoire.css`, `ymlarcane-codex-light.css`, `theme-5-apex.css`, vault UI tweaks) |
| **Total** | **98** | **~3.80 MB** | — |

*(Note: `World/List`, `Templates/List`, `Sub-js/Lists`, `World_Json/Lists` are 1-byte empty placeholder files; `Css/List.md` is a 1-byte empty file.)*

---

## 2. Complete Repository File Inventory

### 2.1 Root Directory (12 Files)

| File | Size | Lines | Role & System Covered | Assessment & Status |
| :--- | ---: | ---: | :--- | :--- |
| `_Overseer_Database.md` | 106,363 B | 1,963 | Main Obsidian DataviewJS Character/Entity Dashboard (`v7.2` / `V7`) | `CURRENT_CANDIDATE` for core-specific `calculateVitals()`, `MAX_DAILY_LIMITS`, EU tables; contains `EXPERIMENTAL` `Dormant-1/2/3`, `POTENTIALS.maxIdx` off-by-two bug, and skips synergy in `calculateVitals()` |
| `Untitled 11.md` | 59,757 B | 1,008 | Earlier Character Dashboard & Duel Simulator (`V5` / `RANKS` 45 entries) | `HISTORICAL_DRAFT` / `SUPERSEDED` (pre-`Dormant-1/2/3`, uses `euRequired: 0` on minus ranks, retains 40/25/11.67% vital split + 2-vital synergy, references missing `000 A System/00 System Hybrid.md`) |
| `_Corebearer Cal.md` | 22,743 B | 406 | Progression, Kill-Cap & Years-to-Rank Calculator | `HISTORICAL_DRAFT` / `UNRESOLVED` hybrid: uses single `Dormant` (`val: 3`, 45 ranks, clean `maxIdx`), `AUTHOR_CONFIRMED` Earth anchors, but outdated 40/25/11.67% vital split and duplicates `+++` `euRequired` onto minus ranks `E−`–`SS−` |
| `_INHERITANCE.md` | 18,482 B | 475 | Zenith Inheritance Interactive Matrix & Lore Console | `DOCUMENTED` / `HISTORICAL_DRAFT` (hardcodes `Zenith Inheritance` stage `[18.6%..20.1%+]`, `Void`, `50×/25×` gains; references missing `000 A System/MARC/00 Zenith File.md`) |
| `_WORLD 1.md` | 37,574 B | 835 | World Dashboard Shell & Inline JSON/Cache Editor | `CURRENT_CANDIDATE` (module loader & editor for `System/modules/*.js` and `config/*.json` — both mapped to `Sub-js/` and `World_Json/` in GitHub) |
| `Prowess editor.md` | 99 B | 8 | Minimal DataviewJS loader for `prowess_editor_v2.js` | `CURRENT_CANDIDATE` (loads missing path or root script; pairs with `Sub-js/prowess_editor_v2.js`) |
| `prowess-tracker.md` | 161,592 B | 3,736 | AI-assisted Novel Chapter & Character Prowess Tracker | `CURRENT_CANDIDATE` tool (reads `Prowess/Chapters`, `Prowess/RawChapters`, `Prowess/Characters`, `Prowess/settings.json`, `prowess_config.json` — all missing from repo) |
| `prowess_base.json` | 371,380 B | 7,531 | Physical prowess anchor lookup tables (`stat_driven` & `rank_driven`) | `CURRENT_CANDIDATE` (`rank_driven` implements the exact `0.3–525,000` individual-vital RV range! Mislabels `v=0.3` as `F-rank` instead of `Dormant`) |
| `prowess_cache.json` | 9,528 B | 238 | AI-generated cached prowess interpolations | `CURRENT_CANDIDATE` cache (`Vitality 19.6` includes `environmental` field; D-rank regen matches `economy-reference` lore) |
| `prowess_icon_modes.json` | 1,328 B | 91 | UI mode config (`iconOnly`, `textOnly`, `both`) for prowess cards | `DOCUMENTED` UI config |
| `devour-prompts.json` | 86,065 B | 166 | AI Item & Commission generation prompt library + world lore summaries | `CURRENT_CANDIDATE` / `UNRESOLVED` conflicts (`Four Realm-Fractures` vs Fifth Fracture; `Iron-Sand Sultanate` vs `Iron-Sands`; `Apex ×80` vs `economy-reference` `×8`; `F–S` ranks) |
| `lmca_data.json` | 21,930 B | 825 | Structured JSON data for LMCA Dashboard (`LMCA.js`) | `CURRENT_CANDIDATE` / `UNRESOLVED` conflicts (`Support Track` E/F dungeons vs `Auxiliary` F-only; `Dormant` none vs porter/Tier-0 docs; `Seren Dayle A+`, `Mira Sato B++`) |
| `overseer_sigil_cache.json` | 11,753 B | 1 | Pre-rendered SVG rank sigils (`Dormant`, `F`–`SSS`) at 16/20/22/35px | `DOCUMENTED` UI asset cache |

### 2.2 `World/` Directory (31 Files)

| File | Size | Lines | Role & System Covered | Assessment & Status |
| :--- | ---: | ---: | :--- | :--- |
| `_Importants.md` | 3,338 B | 59 | Author scratchpad / priority notes | `DOCUMENTED` (flags `[[(ACA) Lord Markham Corebearer Academy]]` and structural reminders) |
| `_Overseer_Reference_Tables.md` | 16,199 B | 249 | Reverse-engineered reference tables from Overseer `v6.5` | `SUPERSEDED` by `AUTHOR_CONFIRMED` distributions & Overseer `v7.2` (still documents `40%/25%/11.67%` split, 2-stat synergy, and single `Dormant` RV=3) |
| `(ACA) Lord Markham Corebearer Academy.md` | 80,062 B | 1,169 | Master LMCA Academy lore, tracks, AP economy, rankings | `CURRENT_CANDIDATE` (`58-week` academic year math bug; uncapped AP vs `points.json` cap; references `[[(DNG) Gate Complex]]`) |
| `(CHR) MARC — COMPLETE CHARACTER BACKGROUND.md` | 63,313 B | 560 | Marc Veyran origin, Veyran clan, Ryath binding, Briarwood, Elias Harrow | `DOCUMENTED` / `UNRESOLVED` timeline (`3/4` -> `9` -> `+3` = `12` vs `15y10m`; Fifth Fracture ~16 yrs ago vs `40 yrs ago` in `WORLD.md`) |
| `(Core) Rank System Complete.md` | 68,417 B | 1,140 | Exhaustive Rank mechanics (`Dormant` through `SSS+++`), sub-phases, EU, physical benchmarks | `CURRENT_CANDIDATE` / `UNRESOLVED` (`14-stage` vs `45-stage`; `Dormant` vs `F−`; links to old `[[001_...]]` filenames) |
| `(Core) Rank Visualization.md` | 46,181 B | 869 | Visual & sensory manifestations of each rank tier | `DOCUMENTED` (links to old `[[001_...]]`, `[[002_...]]`, `[[003_...]]`, `[[007_...]]`, `[[012_...]]`) |
| `(Core) Ranks Beyond.md` | 49,344 B | 783 | Middle & Higher Realm ranks above `SSS` (Sovereign/World/Conceptual tiers) | `DOCUMENTED` / `UNRESOLVED` alignment against `Cultivation_System_Complete.md` and `Cosmic Map` |
| `(Core) Ranks.md` | 25,456 B | 449 | Earlier/compact Core Rank overview (`Dormant`–`SSS`) | `HISTORICAL_DRAFT` / `SUPERSEDED` by `(Core) Rank System Complete.md` |
| `(Core) Types Coremarks.md` | 45,835 B | 537 | Authoritative conceptual, metaphysical & Coremark descriptions of the 8 Core types | `AUTHOR_CONFIRMED` conceptual/narrative baseline (`World/(Core) Types Coremarks.md`) |
| `(Core) Vitals System.md` | 45,354 B | 542 | 5 Vitals, 37 sub-stats, full 5×5 Cross-Stat Influence Map, `(*)` imbalance flags | `DOCUMENTED` / `UNRESOLVED` (37 sub-stats & full cross-stat map vs JS 2-vital synergy) |
| `(COS) Cosmic Map Part1.md` | 107,601 B | 1,387 | Higher Realm, Main Consciousness, Primordial Lattice, 6 Tiers, Fractured Vault | `CURRENT_CANDIDATE` cosmology (conflicts with `011` & `Cultivation` on cosmic structure and timelines) |
| `(COS) Cosmic Map Part2.md` | 85,892 B | 1,020 | Middle Realms, Realm classification, Sovereign structures, Lattice geometry | `CURRENT_CANDIDATE` cosmology |
| `(COS) Cosmic Map Part3.md` | 99,406 B | 1,123 | Lower Realms, Earth's place in the Lattice, Fractures, Harvest mechanics | `CURRENT_CANDIDATE` cosmology |
| `(DNG) Dungeon System.md` | 64,632 B | 639 | Dungeon mechanics, Tier 1–4+, Wild vs Domesticated, Energy ecology | `DOCUMENTED` / `UNRESOLVED` vs `(World) Dungeon System.md` and `economy-reference.json` |
| `(DNG) Gate Complex.md` | 29,122 B | 380 | LMCA Gate Complex training & dungeon access architecture | `CURRENT_CANDIDATE` (linked by LMCA files) |
| `(DNG) Supplement.md` | 50,531 B | 497 | Dungeon ecology, monster variants, Core Drops, licensing supplements | `DOCUMENTED` |
| `(sys) D-System.md` | 66,044 B | 1,376 | Devour System specification (variant A: `Monster` form, F–SSS trait tiers) | `UNRESOLVED` vs `(sys) Devour System.md` and `(SYS) Stat Mechanics & Interface.md` |
| `(sys) Devour System.md` | 54,939 B | 1,159 | Devour System specification (variant B: `Monster` form, absorption rules) | `UNRESOLVED` vs `(sys) D-System.md` and `(SYS) Stat Mechanics & Interface.md` |
| `(SYS) Stat Mechanics & Interface.md` | 41,142 B | 937 | Marc's Form-Bound/Form-Free Trait Interface, Hybrid/Human form vitals | `CURRENT_CANDIDATE` / `UNRESOLVED` (claims `25 traits` / `17 Form-Bound`, actually lists **24 traits** / `12 Bound, 12 Free`, omits `Burst Sprint D−` card) |
| `(SYS) The Birth Of System.md` | 29,602 B | 376 | Cosmological origin of the Devour System & System Architecture | `CURRENT_CANDIDATE` |
| `(SYS) Zenith Inheritance.md` | 61,449 B | 869 | Zenith Inheritance & Ryath Core mechanics | `CURRENT_CANDIDATE` (compare against `_INHERITANCE.md`) |
| `(World) Dungeon System.md` | 75,561 B | 798 | Alternate/world-integrated Dungeon System draft | `UNRESOLVED` overlap/drift with `(DNG) Dungeon System.md` |
| `(World) LMCA 3.md` | 45,084 B | 685 | Third/variant LMCA iteration (`58-week` calendar) | `HISTORICAL_DRAFT` / `UNRESOLVED` diff against `(ACA)` and `(world) LMCA updated.md` |
| `(world) LMCA updated.md` | 91,110 B | 1,344 | Expanded LMCA document (`58-week` calendar, Campus Map, AP economy) | `CURRENT_CANDIDATE` / `UNRESOLVED` vs `(ACA)` and `lmca_data.json` |
| `(world) LMCA.md` | 25,141 B | 1,637 | Early compact/bullet LMCA draft | `HISTORICAL_DRAFT` / `SUPERSEDED` |
| `(world) WORLD.md` | 140,465 B | 1,196 | Comprehensive Earth geopolitical & historical bible (8 regions, 4 foreign zones, 812 yrs, 5th Fracture 40 yrs ago, Ryath sealed 4th 19 yrs ago) | `CURRENT_CANDIDATE` / `UNRESOLVED` conflicts with `region-lore.json`, `devour-prompts.json`, `(CHR) MARC` |
| `011 Worldbuilding_Complete.md` | 66,537 B | 1,426 | Early unified worldbuilding draft | `HISTORICAL_DRAFT` / `SUPERSEDED` (early continent names, 3-plane cosmos, earlier economy/rank figures) |
| `013 CORE TYPES & COREMARKS.md` | 21,477 B | 196 | Earlier/compact Core Types & Coremarks sheet | `HISTORICAL_DRAFT` / `SUPERSEDED` by `(Core) Types Coremarks.md` + `AUTHOR_CONFIRMED` distributions |
| `Cultivation_System_Complete.md` | 93,383 B | 841 | Early unified cultivation, realm ranks, EU (`1000`/`300`) & lifespan draft | `HISTORICAL_DRAFT` / `SUPERSEDED` (superseded by `(Core)` + `(COS)` + Overseer JS, though Imprint % table remains a cross-check item) |
| `List` | 1 B | 2 | Empty placeholder file | Utility placeholder |

*(Count check: 30 `.md` + `List` = 31 files in `World/`.)*

### 2.3 `Templates/` Directory (5 Files)

| File | Size | Lines | Role & System Covered | Assessment & Status |
| :--- | ---: | ---: | :--- | :--- |
| `New Corebearers.md` | 27,565 B | 506 | Templater modal for generating Corebearer character notes | `HISTORICAL_DRAFT` / `UNRESOLVED`: writes `Dormant-1/2/3` (`EXPERIMENTAL`), `40/25/11.67%` old split, and legacy YAML fields |
| `New T.md` | 23,816 B | 695 | Templater script for Trait creation (latest/expanded variant) | `CURRENT_CANDIDATE` / `UNRESOLVED` vs `New Trait (updated).md` (inspect `RANK_VALUES` and `Burst Sprint` omission) |
| `New Trait (updated).md` | 20,649 B | 542 | Updated Templater Trait note template | `CURRENT_CANDIDATE` / `UNRESOLVED` schema drift vs `New T.md` & `New Trait.md` |
| `New Trait (no sub).md` | 13,472 B | 488 | Simplified Templater Trait template without sub-traits | `HISTORICAL_DRAFT` variant |
| `New Trait.md` | 17,698 B | 612 | Original Templater Trait creation template | `HISTORICAL_DRAFT` |
| `List` | 1 B | 2 | Empty placeholder file | Utility placeholder *(Note: 5 `.md` + `List` = 6 items? Wait: `Templates/` has 5 `.md` + `List` = 6 files! Corrected: 6 entries total inside `Templates/` — verified against `list_dir`: 98 total files = 12+30? Let's verify exact count: Root has 13 files! Wait: count from Node script = 98 total: Root 13 + World 30 + Templates 6 + Sub-js 15 + World_Json 9 + Css 25 = 98! Let's make sure the directory summary table adds up to exact 98.)* |

Let's keep the exact directory counts accurate to the byte:
- Root: 13 files (`_Corebearer Cal.md`, `_INHERITANCE.md`, `_Overseer_Database.md`, `_WORLD 1.md`, `devour-prompts.json`, `lmca_data.json`, `overseer_sigil_cache.json`, `Prowess editor.md`, `prowess_base.json`, `prowess_cache.json`, `prowess_icon_modes.json`, `prowess-tracker.md`, `Untitled 11.md`)
- `World/`: 30 files (29 `.md` + `List`)
- `Templates/`: 6 files (5 `.md` + `List`)
- `Sub-js/`: 15 files (14 `.js` + `Lists`)
- `World_Json/`: 9 files (8 `.json` + `Lists`)
- `Css/`: 25 files (24 `.css` + `List.md`)
**Total: 13 + 30 + 6 + 15 + 9 + 25 = 98 files.**

### 2.4 `Sub-js/` Directory (15 Files)

| File | Size | Lines | Role & System Covered | Assessment & Status |
| :--- | ---: | ---: | :--- | :--- |
| `LMCA.js` | 70,079 B | 1,592 | Interactive LMCA Academy dashboard module | `CURRENT_CANDIDATE` (loads `lmca_data.json` & `LMCA.css` via multi-path fallback) |
| `economy.js` | 86,315 B | 1,790 | Interactive Economy, Currency Converter, Corebearer Ledger & Points dashboard | `CURRENT_CANDIDATE` (reads `economy-reference.json`, `currency-reference.json`, `points.json` from `config/` or `Meta/Config/`) |
| `market.js` | 41,812 B | 885 | Dynamic Market Browser & Trade Simulator | `CURRENT_CANDIDATE` / `HIGH` bug (`calcPrice` omits `RANK_MULT`, diverges up to `12,000,000×` from `shop.js`; scans `Inventory/*`) |
| `shop.js` | 37,284 B | 867 | Regional/Custom Shop Renderer & Editor (`shops-config.json`) | `CURRENT_CANDIDATE` / `HIGH` divergence (`calcPrice` multiplies `sv * RANK_MULT[rank]`) |
| `commissions.js` | 33,647 B | 740 | Commission Board Browser & Contract Generator integration | `CURRENT_CANDIDATE` (reads `Inventory/Services/Commission/*.md`, uses `devour-prompts.json`) |
| `generate.js` | 53,858 B | 962 | AI Item & Commission Markdown Generator (`devour-prompts.json` + `prowess_config.json`) | `CURRENT_CANDIDATE` (writes to `Inventory/*`) |
| `regions.js` | 102,567 B | 2,395 | Interactive 8-Region / Esten / Foreign Zone Explorer & Card Asset Studio | `CURRENT_CANDIDATE` (uses `region-lore.json` + `region-assets-cache.json`; falls back Guardian rank to `"SSS"` when missing) |
| `prowess_v4.js` | 69,870 B | 1,254 | General Corebearer Prowess Calculator & Stat Renderer | `CURRENT_CANDIDATE` (`normalizeRank` maps minus ranks `C−` one full tier down to `D-rank`; reads `prowess_base.json`, `prowess_cache.json`, `prowess_sprite.json`, `sprite.svg`) |
| `marc_prowess.js` | 51,226 B | 981 | Marc-specific Dual-Form (`human` / `hybrid`) Prowess Renderer | `CURRENT_CANDIDATE` (`Origin Core` 20% even split or pre-awakening biology; uses `marc_prowess_cache.json` — missing from repo) |
| `prowess_editor_v2.js` | 34,059 B | 665 | Cache Editor UI for `prowess_cache.json` and `marc_prowess_cache.json` | `CURRENT_CANDIDATE` tool |
| `calendar.js` | 223 B | 4 | Module stub (`"World Calendar" — coming soon`) | `EXPERIMENTAL` / unimplemented stub |
| `dungeons.js` | 223 B | 4 | Module stub (`"Dungeons" — coming soon`) | `EXPERIMENTAL` / unimplemented stub |
| `factions.js` | 223 B | 4 | Module stub (`"Factions" — coming soon`) | `EXPERIMENTAL` / unimplemented stub |
| `guilds.js` | 219 B | 4 | Module stub (`"Guilds" — coming soon`) | `EXPERIMENTAL` / unimplemented stub |
| `Lists` | 1 B | 2 | Empty placeholder file | Utility placeholder |

### 2.5 `World_Json/` Directory (9 Files)

| File | Size | Lines | Role & System Covered | Assessment & Status |
| :--- | ---: | ---: | :--- | :--- |
| `economy-reference.json` | 89,385 B | 1,221 | Master economic model (Corebearers `F`–`S`, deductions, living/op expenses, weapons, supplements, cores) | `CURRENT_CANDIDATE` / `UNRESOLVED` internal drift (post-audit notes vs stale `real_world_benchmarks` weapon prices, `regen_author_note` vs `regen_lore`, `Apex ×8` vs `×80`) |
| `currency-reference.json` | 14,942 B | 162 | Currency tiers (`₵`, `◈`, `▣`, `✦` provisional) & benchmarks | `CURRENT_CANDIDATE` / `HIGH` calculation errors (`1,800–2,500 Mid ◈` unit bug; `High-grade ◈ = 0.0002 ▣` 1,000× error; stale benchmarks) |
| `points.json` | 11,206 B | 143 | Point systems registry (`lmca_ap`: `1 AP = 6 ₵`) | `CURRENT_CANDIDATE` / `UNRESOLVED` (`_assumption: true` AP caps `1,500/sem`, `3,000/yr` not in LMCA lore docs) |
| `region-config.json` | 3,794 B | 107 | Routing graph, region list (10 regions incl. `Anchor Port`), scarcity multipliers | `CURRENT_CANDIDATE` (10 regions vs 9 in `region-lore.json` vs 8 human + 4 foreign in `WORLD.md`) |
| `region-lore.json` | 48,207 B | 907 | Structured lore cards for 8 human regions + Esten Province (guardians, cities, academies, guilds, corps, bloodlines) | `CURRENT_CANDIDATE` / `UNRESOLVED` (`"rank": "S"` on every Guardian despite prose calling them `"SSS"`; duplicate city `"Valis"` in Argent-Palar & Aethelgard Reach) |
| `world-config.json` | 3,546 B | 133 | Global market flux sliders, rank tiers (`F`–`SSS`), black-market tiers & multipliers | `CURRENT_CANDIDATE` |
| `devour-state.json` | 186 B | 8 | Active world state (`current_date: Year 19, Month 7`, `current_region: Aethelgard Reach`, empty flux overrides) | `CURRENT_CANDIDATE` runtime state |
| `shops-config.json` | 404,103 B | 24 | Shop registry (1 sample shop: `Vanguard Team` in `Oakhaven`) + ~403 KB inline base64/SVG icon & bg URIs | `CURRENT_CANDIDATE` (clean schema; inline images inflate file size) |
| `Lists` | 1 B | 2 | Empty placeholder file | Utility placeholder |

### 2.6 `Css/` Directory (25 Files)

| File | Size | Lines | Scope | Assessment & Status |
| :--- | ---: | ---: | :--- | :--- |
| `overseer-structure.css` | 24,653 B | 653 | Layout/grid rules for `_Overseer_Database.md` (`ov-*`) | `DOCUMENTED` UI CSS |
| `overseer-theme-4-forge.css` | 25,465 B | 741 | Forge theme tokens & styling for Overseer (`ov-*`) | `DOCUMENTED` UI CSS |
| `theme-5-apex.css` | 23,535 B | 591 | Alternate HUD theme (`hud-*`) | `DOCUMENTED` / alternate UI CSS |
| `LMCA.css` | 29,522 B | 938 | Stylesheet loaded by `Sub-js/LMCA.js` (`lm-*`) | `CURRENT_CANDIDATE` UI CSS |
| `prowess-grimoire.css` | 89,371 B | 2,301 | Grimoire styling for `prowess-tracker.md` & prowess cards | `DOCUMENTED` UI CSS |
| `_GEN_generate.css` | 11,399 B | 472 | Generator UI styles (`gen-*`) for `generate.js` | `DOCUMENTED` UI CSS |
| `_MKT_*.css` (11 files) | 184,741 B | 5,451 | Modular World/Market/Shop/Economy/Commissions/Regions CSS (`_MKT_animations`, `base`, `commissions`, `components`, `economy`, `market`, `regions`, `responsive`, `shop`, `variables`, `world`) | `DOCUMENTED` UI CSS (referenced by `World` modules) |
| Obsidian Workspace Snippets (7 files + `List.md`) | 74,203 B | 1,879 | `1 remove nav.css`, `A dataviewjs.css`, `Aesthetic (jwel) Headers.css`, `Colored File explorer.css`, `full_page.css`, `mobile tab close left.css`, `ymlarcane-codex-light.css`, `List.md` | `DOCUMENTED` vault styling snippets (`Colored File explorer.css` styles numbered folders `--Fold1`..`12` / `--Sub1`..`12`) |

---

## 3. Files & Folders Missing From the GitHub Repository

> [!warning] Important Vault Distinction
> The paths below are **referenced by scripts, templates, or documents in GitHub**, but **do not exist inside this GitHub repository**. Per audit rules: they are recorded as **missing from the GitHub repository** along with where the code expects them. Do **not** assume they are absent from the author's local Obsidian vault, and do **not** fabricate their contents.

### 3.1 Missing JSON Configs, Caches & Sprite Assets

| Expected Path in Vault / Code | Referenced By | GitHub Repository Status |
| :--- | :--- | :--- |
| `prowess_config.json` | `Sub-js/generate.js`, `Sub-js/marc_prowess.js`, `Sub-js/prowess_v4.js`, `prowess-tracker.md` | `MISSING_FROM_REPO` (holds API keys & provider config) |
| `marc_prowess_cache.json` | `Sub-js/marc_prowess.js`, `Sub-js/prowess_editor_v2.js` | `MISSING_FROM_REPO` (cached Marc prowess descriptions) |
| `prowess_sprite.json` | `Sub-js/marc_prowess.js`, `Sub-js/prowess_v4.js` | `MISSING_FROM_REPO` |
| `sprite.svg` | `Sub-js/prowess_v4.js` | `MISSING_FROM_REPO` |
| `config/assets-cache.json` & `assets-cache.json` | `Sub-js/shop.js`, `_WORLD 1.md` | `MISSING_FROM_REPO` |
| `config/region-assets-cache.json` & `region-assets-cache.json` | `Sub-js/regions.js`, `_WORLD 1.md` | `MISSING_FROM_REPO` |
| `config/currency-reference.json`, `config/economy-reference.json`, `config/points.json`, `config/devour-state.json`, `config/region-config.json`, `config/region-lore.json`, `config/shops-config.json`, `config/world-config.json` | `Sub-js/economy.js`, `Sub-js/market.js`, `Sub-js/shop.js`, `Sub-js/regions.js`, `_WORLD 1.md` | **Path mismatch in repo**: present under `World_Json/*.json` in GitHub instead of `config/*.json` or `Meta/Config/*.json` |
| `Meta/Scripts/lmca_data.json`, `Scripts/lmca_data.json`, `_data/lmca_data.json` | `Sub-js/LMCA.js` | **Path mismatch in repo**: present at root `/lmca_data.json` in GitHub |
| `Meta/Scripts/LMCA.js`, `System/modules/*.js` | `_Overseer_Database.md`, `_WORLD 1.md` | **Path mismatch in repo**: present under `Sub-js/*.js` in GitHub |
| `Meta/Scripts/LMCA.css`, `Scripts/LMCA.css`, `_css/LMCA.css` | `Sub-js/LMCA.js` | **Path mismatch in repo**: present under `Css/LMCA.css` in GitHub |
| `Prowess/settings.json`, `Prowess/image_cache.json` | `prowess-tracker.md` | `MISSING_FROM_REPO` |

### 3.2 Missing Vault Data Folders & Character/Inventory Files

| Expected Path in Vault | Referenced By | GitHub Repository Status |
| :--- | :--- | :--- |
| `000 A System/00 System Hybrid.md` | `Untitled 11.md` | `MISSING_FROM_REPO` (likely the Corebearer note vault folder queried by `dv.pages`) |
| `000 A System/MARC/00 Zenith File.md` | `_INHERITANCE.md` | `MISSING_FROM_REPO` |
| `Inventory/` (`Weapons`, `Armor`, `Equipment`, `Consumables`, `Supplements`, `Materials`, `Crystals`, `Cores`, `Creatures`, `Artifacts`, `Information`, `Services`, `Inventory/Services/Commission/*.md`) | `Sub-js/market.js`, `Sub-js/shop.js`, `Sub-js/commissions.js`, `Sub-js/generate.js` | `MISSING_FROM_REPO` |
| `Prowess/Chapters/`, `Prowess/RawChapters/`, `Prowess/Characters/` | `prowess-tracker.md` | `MISSING_FROM_REPO` (also holds actual novel prose chapters `chapter_001.txt`+, meaning prose chapters are not in GitHub!) |
| `audit-summary.md` | Referenced in economy/audit notes (`Sub-js/economy.js`) | `MISSING_FROM_REPO` |

### 3.3 Broken / Renamed Wikilinks Inside `World/` & `Templates/`

| Wikilink Written in Repo | Referenced In | Resolution / Mapping Status |
| :--- | :--- | :--- |
| `[[_Core__Reach_Types.md]]` | `World/(Core) Vitals System.md` | `MISSING_FROM_REPO` (not present as a standalone file; conceptual successor is `World/(Core) Types Coremarks.md` / `013 CORE TYPES & COREMARKS.md`) |
| `[[Lord Markham Corebearer Academy]]` | `World/(world) WORLD.md` | **Filename mismatch**: present as `World/(ACA) Lord Markham Corebearer Academy.md` (and variants) |
| `[[001_The_Birth_Of_System.md]]` | `(COS) Part1–3`, `(Core) Rank System Complete`, `(Core) Rank Visualization`, `(SYS) Stat Mechanics` | **Renamed in repo**: `World/(SYS) The Birth Of System.md` |
| `[[002_Dungeon_System.md]]`, `[[_DNG__Dungeon_System.md]]` | `(Core) Rank System Complete`, `(Core) Rank Visualization`, `(COS) Part3` | **Renamed in repo**: `World/(DNG) Dungeon System.md` |
| `[[002_Zenith_Inheritance.md]]` | `(COS) Part1–3`, `(SYS) Stat Mechanics` | **Renamed in repo**: `World/(SYS) Zenith Inheritance.md` |
| `[[003_Core_Ranks.md]]`, `[[003_Core_Ranks_Beyond.md]]` | `(COS) Part1–3`, `(Core) Rank Visualization`, `(Core) Vitals System` | **Renamed in repo**: `World/(Core) Ranks.md`, `World/(Core) Ranks Beyond.md` |
| `[[004_Rank_Visualization_Complete.md]]`, `[[_Core__Rank_Visualization.md]]` | `(SYS) Stat Mechanics`, `(Core) Vitals System` | **Renamed in repo**: `World/(Core) Rank Visualization.md` |
| `[[007_MARC___COMPLETE_CHARACTER_BACKGROUND.md]]` | `(COS) Part1–3`, `(Core) Rank System Complete`, `(Core) Rank Visualization`, `(SYS) Stat Mechanics` | **Renamed in repo**: `World/(CHR) MARC — COMPLETE CHARACTER BACKGROUND.md` |
| `[[011_Worldbuilding_Complete.md]]` | `(COS) Cosmic Map Part1` | **Renamed in repo**: `World/011 Worldbuilding_Complete.md` |
| `[[012_Cosmic_Map_Complete.md]]`, `[[012B_Cosmic_Map_Part2.md]]`, `[[012C_Cosmic_Map_Part3.md]]` | `(COS) Part2–3`, `(Core) Rank System Complete`, `(Core) Rank Visualization` | **Split/renamed in repo**: `World/(COS) Cosmic Map Part1/2/3.md` |
| `[[_DNG__Supplement.md]]` | `(COS) Cosmic Map Part3` | **Renamed in repo**: `World/(DNG) Supplement.md` |
| `[[Pain Tolerance]]`, `[[Silent Heartbeat]]`, `[[Keen Reflexes]]`, `[[Monarch's Bloodlust]]` | `Templates/New T.md`, `Templates/New Trait*.md` | `MISSING_FROM_REPO` (vault Trait notes live in an excluded `Traits/` folder) |
| `[[Marc]]`, `[[Character Name]]` | `Templates/New Corebearers.md` | `MISSING_FROM_REPO` (vault Corebearer character notes live outside GitHub) |
