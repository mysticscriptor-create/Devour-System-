---
title: Recovery Status & Obsidian Consolidation Plan
tags:
  - canon-recovery
  - status
  - obsidian-structure
status: HANDOFF_READY
generated: 2026-11-28
---

# 07 — Recovery Status & Obsidian Consolidation Plan

## 1. Recovery Scorecard

| Audit Area | Coverage | Status | Key Outcome |
| :--- | :---: | :--- | :--- |
| **Full Repository Audit** | **98 / 98 files (100%)** | Complete | Every `.md`, `.js`, `.json`, `.css`, template, and placeholder inspected |
| **Missing-from-Repo Tracking** | **All code & wikilink refs** | Complete | Distinguished renamed `World/` wikilinks from local-only vault folders (`Inventory/`, `Prowess/`, `000 A System/`, caches) without fabricating contents |
| **Author-Confirmed Canon Locked** | 4 Core Pillars | `AUTHOR_CONFIRMED` | Single `Dormant` (`RV 3–5`), 8 Core-specific Vital %, `(Core) Types Coremarks.md` lore, recovered Earth & Vital RV tables reconciled (`10%–35%`) |
| **Formula & Calculation Audit** | 100% of JS & Economy JSONs | Complete | Found `POTENTIALS.maxIdx` `-2` bug, `euRequired` minus-rank duplication, `12M×` Shop/Market divergence, `1,000×` & `100×` `currency-reference.json` errors, `58-week` LMCA calendar, Marc `3–4 yr` gap |
| **Contradictions Logged** | **31 grouped entries (`C-001`–`C-031`)** | Complete | Prioritized into 15 actionable decisions in [[06_Author_Decision_Queue]] |

---

## 2. Confirmed Ground Truth vs Drafts to Archive (Once Author Approves)

| System | Canonical Anchor (`AUTHOR_CONFIRMED` / `CURRENT_CANDIDATE`) | Candidates to Archive (`HISTORICAL_DRAFT` / `SUPERSEDED`) |
| :--- | :--- | :--- |
| **Ranks & Progression** | Single `Dormant` (`RV 3–5`), Earth `F`–`SSS` anchors; `World/(Core) Rank System Complete.md`, `(Core) Ranks Beyond.md`, `(Core) Rank Visualization.md` *(after wikilink & `Dormant` cleanup)* | `World/(Core) Ranks.md`, `World/Cultivation_System_Complete.md`, `World/_Overseer_Reference_Tables.md`, `Untitled 11.md` |
| **Core Types & Vitals** | `World/(Core) Types Coremarks.md` + 8 Core-specific Vital % (`_Overseer_Database.md:216–243`) + `(Core) Vitals System.md` | `World/013 CORE TYPES & COREMARKS.md`, universal `40/25/11.67%` formulas in `_Corebearer Cal.md` & `Templates/New Corebearers.md` |
| **Devour System & Marc** | `World/(SYS) The Birth Of System.md`, `(SYS) Zenith Inheritance.md`, `(SYS) Stat Mechanics & Interface.md`, `(CHR) MARC — COMPLETE CHARACTER BACKGROUND.md` | `(sys) D-System.md` & `(sys) Devour System.md` *(keep/merge depending on `[Q-03]`)`, `_INHERITANCE.md` *(update or archive)* |
| **Cosmology** | `World/(COS) Cosmic Map Part1.md`, `Part2.md`, `Part3.md` | `World/011 Worldbuilding_Complete.md` |
| **Earth World & Regions** | `World/(world) WORLD.md`, `World_Json/region-lore.json`, `region-config.json`, `world-config.json`, `devour-prompts.json` *(sync `SSS` & Fractures)* | Legacy notes inside `011 Worldbuilding_Complete.md` |
| **LMCA Academy** | Merge `World/(ACA) Lord Markham Corebearer Academy.md` + `(world) LMCA updated.md` campus map + `lmca_data.json` + `points.json` *(after `[Q-07]`)* | `World/(world) LMCA.md`, `World/(World) LMCA 3.md` |
| **Dungeons** | Reconcile `World/(DNG) Dungeon System.md` + `(DNG) Supplement.md` + `(DNG) Gate Complex.md` vs `(World) Dungeon System.md` | Duplicate draft after diff merge |
| **Economy & Tooling** | `World_Json/economy-reference.json`, `currency-reference.json`, `Sub-js/*.js` *(after `[Q-10]`–`[Q-12]` fixes)* | Stale `v1` benchmarks & `Sub-js/` 4-line unimplemented stubs (`calendar`, `dungeons`, `factions`, `guilds`) |

---

## 3. Proposed Consolidated Obsidian Folder Layout (Reference Blueprint)

> [!note] Non-Destructive Blueprint
> No files have been moved or edited. Once you answer [[06_Author_Decision_Queue]], this Obsidian layout cleanly separates canonical canon, runtime dashboards, and archived drafts while keeping `Colored File explorer.css` folder grouping clean:

```text
Vault Root/
├── 00 Dashboards/                  # _Overseer_Database.md, _WORLD 1.md, _Corebearer Cal.md, prowess-tracker.md, Prowess editor.md
├── 01 World & Canon/
│   ├── 00 Canon Recovery/          # These 7 audit & recovery documents
│   ├── 01 Cosmology & System/      # (COS) Cosmic Map Part1–3, (SYS) Birth Of System, Zenith Inheritance, Stat Mechanics
│   ├── 02 Cores & Ranks/           # (Core) Types Coremarks, Vitals System, Rank System Complete, Rank Visualization, Ranks Beyond
│   ├── 03 Earth & Regions/         # (world) WORLD.md
│   ├── 04 Dungeons & LMCA/         # (DNG) Dungeon System, Supplement, Gate Complex, unified LMCA Master Doc
│   └── 05 Characters/              # (CHR) MARC — COMPLETE CHARACTER BACKGROUND.md (+ local 000 A System/ notes)
├── 02 System Data & Scripts/
│   ├── modules/                    # Consolidated Sub-js/*.js (and unify System/modules vs Meta/Scripts paths!)
│   ├── config/                     # Consolidated World_Json/*.json + root prowess_*.json + devour-prompts.json + lmca_data.json
│   └── Templates/                  # Cleaned New Corebearers.md & single canonical Trait template
├── 03 Vault Runtime/               # Local-only folders: Inventory/, Prowess/Chapters/, Prowess/Characters/, API caches
├── 04 Styles (.obsidian/snippets)/ # Css/*.css
└── 99 Archive (Historical Drafts)/ # 011, 013, Cultivation_System_Complete, (Core) Ranks, (world) LMCA, LMCA 3, Untitled 11, _Overseer_Reference_Tables
```

---

## 4. Handoff Summary — How to Proceed

1. **Review [[06_Author_Decision_Queue]]** starting with **Priority 1 (`[Q-01]`–`[Q-05]`)** and check your preferred options.
2. **Confirm local-only vault files** listed in [[01_Source_Inventory]] Section 3 (`Inventory/`, `Prowess/`, `prowess_config.json`, `[[_Core__Reach_Types.md]]`) so nothing gets broken when normalizing paths.
3. **Apply Batch Fixes**: Once you reply with your decisions (`Q-01` through `Q-15`), a follow-up pass can automatically update `_Overseer_Database.md` (`Dormant` cleanup, `POTENTIALS.maxIdx`, synergy alignment), repair `currency-reference.json` & `economy-reference.json`, unify `market.js`/`shop.js`, update `region-lore.json` (`SSS` Guardians, duplicate `"Valis"`), repair broken `[[wikilinks]]`, and consolidate the `World/` documents into final canon.
