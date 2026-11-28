---
title: Contradiction Register
tags:
  - canon-recovery
  - contradictions
status: AUDIT_COMPLETE
generated: 2026-11-28
---

# 02 — Contradiction Register

> [!abstract] Register Overview
> Every conflict detected across lore Markdown files, DataviewJS scripts, JSON databases, and templates is logged below with exact file citations and status tags.
> - `AUTHOR_CONFIRMED` items mark what the author has already ruled on.
> - `UNRESOLVED` items require an explicit author decision in [[06_Author_Decision_Queue]].

---

## Summary Counts by Severity

| Severity | Count | Domains Covered |
| :--- | ---: | :--- |
| **CRITICAL** | 9 | Ranks & Dormant, Vital allocations, Devour System interface, Cosmology planes, Fracture timeline, Shop vs Market `RANK_MULT`, Economy unit bugs |
| **HIGH** | 18 | Overseer `POTENTIALS.maxIdx` bug, EU minus-rank double-counting, Guardian S vs SSS, Trait count (`24 vs 25`), LMCA calendar (`58 wks`), Marc age gap, Apex `×8 vs ×80`, Weapon v2 drift |
| **MEDIUM** | 11 | Synergy matrix scope, Dungeon yield vs doc discrepancies, Region counts (`8 vs 9 vs 10`), Duplicate city `"Valis"`, LMCA AP cap, Track permissions |
| **LOW** | 5 | Spelling variants (`Iron-Sand` vs `Iron-Sands`, `Abyssal Convergence` vs `Thronedom`), renamed `[[wikilinks]]`, empty CSS/module stubs |

---

## 1. Power System: Ranks, RV Scales & Progression

### `C-001` — Dormant Rank Count (`Dormant-1/2/3` vs Single `Dormant`) [CRITICAL]
- **Confirmed Rule (`AUTHOR_CONFIRMED`)**: There is **only ONE `Dormant` rank**. `Dormant-1`, `Dormant-2`, `Dormant-3` were temporary DataviewJS UI experiments (`EXPERIMENTAL`), not worldbuilding canon. Intended Dormant RV range is **`3–5`**.
- **Contradicting Evidence in Repo**:
  - `_Overseer_Database.md:96–98, 213, 1069`: Defines `Dormant-1 (val: 1)`, `Dormant-2 (val: 2)`, `Dormant-3 (val: 3)` in `RANKS` (`EXPERIMENTAL`).
  - `Templates/New Corebearers.md`: Offers `Dormant-1`, `Dormant-2`, `Dormant-3` in Templater selection (`EXPERIMENTAL`).
  - `_Corebearer Cal.md:10`, `Untitled 11.md:18`, `World/_Overseer_Reference_Tables.md:101`: Single `Dormant` at `val: 3` (`HISTORICAL_DRAFT` / `CURRENT_CANDIDATE`).
  - `World/(Core) Rank System Complete.md` vs `World/(Core) Ranks.md`: Single `Dormant` stage (`DOCUMENTED`), whereas `(Core) Rank System Complete.md` also mixes 14-stage vs 45-sub-phase terminology.

### `C-002` — Dormant RV Value (`0.3–1.75` vs `3–5` vs `3`) [HIGH]
- **Evidence**:
  - `AUTHOR_CONFIRMED` brief: Intended Dormant RV range is `3–5`; Earth Corebearer anchor table lists `Dormant | 3–5`; recovered Rank RV range table lists `Dormant | 0.3–1.75`.
  - `_Corebearer Cal.md:10` & `Untitled 11.md:18`: Fixed `val: 3` (`Dormant`).
  - `prowess_base.json` (`rank_driven`): Entry `v: 0.3` is tagged `"rank": "F-rank"`, matching `0.3 = 10% × 3`.
- **Audit Resolution (`INFERENCE` verified mathematically in [[03_Mechanics_and_Calculation_Audit]])**: The `0.3–1.75` .. `40,000–525,000` table is **not** a rival total-RV scale — it is exact **single-Vital RV** (`10%` of rank-entry total RV to `35%` of `+++` ceiling total RV). However, `prowess_base.json` mislabels `v: 0.3` as `F-rank` instead of `Dormant`, and `Dormant` lacks a `+` progression range inside `RANKS` (single `val: 3` vs `3–5`).

### `C-003` — `_Overseer_Database.md` `POTENTIALS.maxIdx` Off-by-Two Array Bug [HIGH]
- **Evidence**:
  - `_Overseer_Database.md:95–155`: `RANKS` has **47 entries** (`0..46`) because `Dormant-1/2/3` take indices `0, 1, 2`. Yet `POTENTIALS` retains `maxIdx: [15, 20, 25, 30, 35, 40, 44, 44, 44]`.
  - Consequently, `F-Core` (`maxIdx: 15`) resolves to **`D+`** instead of `D+++`; `S-Core`–`SSS-Core` (`maxIdx: 44`) resolve to **`SSS+`** instead of `SSS+++` (`SSS++` at 45 and `SSS+++` at 46 are unreachable).
  - `_Corebearer Cal.md:57–67` (`45` entries, indices `0..44`) maps cleanly to `D+++..SSS+++`.

### `C-004` — Minus-Rank `euRequired` Cost (`0` vs Duplicated `+++` Cost) [HIGH]
- **Evidence**:
  - `Untitled 11.md:19–55`: `F−`, `E−`, `D−`, `C−`, `B−`, `A−`, `S−`, `SS−` all have `euRequired: 0` (total progression `76,851,613,538,747 EU` / `3,467,830` base kills).
  - `_Overseer_Database.md:99–142` & `_Corebearer Cal.md:11–54`: `F−` has `euRequired: 0`, but `E−` through `SS−` **duplicate** the preceding `+++` rank's `euRequired` (`125,357` at `E−`, `1,242,857` at `D−`, ..., `60,000,000,000` at `SS−`), inflating total EU by `+64,746,725,357` (`+126,012` base kills).
  - Worse, `_Overseer_Database.md:1627` skips `−` ranks during EU accumulation while line `1728–1748` counts `−` ranks inside the simulation table! **Status: `UNRESOLVED`**.

### `C-005` — Sub-Phase Structure & `SSS−` Omission (`45` vs `46` vs `14` Stages) [MEDIUM]
- **Evidence**:
  - All JS scripts (`_Overseer_Database.md`, `Untitled 11.md`, `_Corebearer Cal.md`) omit **`SSS−`** (jumping straight from `SS+++` to `SSS`), yielding 45 canonical stages (47 with experimental Dormant split).
  - `World/(Core) Rank System Complete.md` mixes `− / base / + / ++ / +++` sub-phases with older `"14-stage"` / `"Dormant → S"` framing (`HISTORICAL_DRAFT` remnants), and `devour-prompts.json:4` states humanity's Corebearers are `"ranked F through S"` (omitting `SS` and `SSS`). **Status: `UNRESOLVED`**.

### `C-006` — `Cultivation_System_Complete.md` EU & Lifespan Math vs Overseer JS [HIGH]
- **Evidence**:
  - `World/Cultivation_System_Complete.md` uses abstract small EU units (`1,000 EU` / `300 EU` per tier) and earlier lifespans (`HISTORICAL_DRAFT` / `SUPERSEDED`).
  - `_Overseer_Database.md` & `prowess_base.json` use massive exponential EU (`104,464` at F up to `20.7 trillion` at `SSS+++`) and specific `prowess_base.json` lifespans (`130 yrs` at F up to thousands at SS/SSS).

---

## 2. Core Types, Vitals Allocations & Synergy

### `C-007` — Universal `40%/25%/11.67%` Split vs Core-Specific Vital Distributions [CRITICAL — RESOLVED BY AUTHOR]
- **Confirmed Rule (`AUTHOR_CONFIRMED`)**: Each of the 8 Core types has its own intentional distribution (Substance `34/24/18/14/10`, Force `32/26/16/14/12`, Space `34/24/20/13/9`, Mind `35/28/16/12/9`, Soul `36/26/18/12/8`, Time `32/28/20/13/7`, Void `38/30/16/10/6`, Origin `20/20/20/20/20`).
- **Superseded Code & Docs (`SUPERSEDED`)**:
  - `_Corebearer Cal.md:130–153`, `Untitled 11.md`, `World/_Overseer_Reference_Tables.md:10–21`, `Templates/New Corebearers.md` still implement the obsolete `40% / 25% / 11.67%×3` rule (`Space` and `Mind` were even identical at 40% PRC / 25% ENG).
  - `_Overseer_Database.md:216–243` (`CURRENT_CANDIDATE`) already implements the exact `AUTHOR_CONFIRMED` percentages.

### `C-008` — Synergy Scope (`2-Formula Shortcut` vs `37-Sub-Stat Cross-Map` vs Missing in `calculateVitals()`) [HIGH]
- **Evidence**:
  - `World/(Core) Vitals System.md:380–464`: Defines **37 sub-stats**, a full **5-way Cross-Stat Influence Map** (every Vital boosts 2–4 others by `2%–5%`), and `(*)` variance flags (`DOCUMENTED`).
  - `_Overseer_Database.md:916–918`, `Untitled 11.md`, `World/_Overseer_Reference_Tables.md:25–37`: Collapse synergy to just two formulas (`Power += 5% Vitality + 2% Energy`, `Vitality += 5% Energy`), giving Speed, Perception, and Energy `0%` synergy bonus.
  - Furthermore, `_Overseer_Database.md:216–243` (`calculateVitals()`) omits synergy altogether, applying it only inside the expandable personal profile snippet (`L916`). **Status: `UNRESOLVED`**.

### `C-009` — Individual Vital RV Cap (`35%` Table vs `36%`/`38%` Void & Soul) [MEDIUM]
- **Evidence**:
  - `prowess_base.json` (`rank_driven`) and the recovered RV table (`0.3–1.75` .. `40,000–525,000`) span `10% × min_RV` to `35% × max_RV`.
  - Under `AUTHOR_CONFIRMED` splits, **Soul** (`36% VIT`) and **Void** (`38% ENG`) exceed the `35%` upper table bound at `+++` (e.g., Void SSS+++ ENG = `570,000 > 525,000`), while **Void** (`6% PWR`), **Time** (`7% PWR`), **Soul** (`8% SPD`), **Space/Mind** (`9% PWR`) fall below the `10%` floor at rank entry (`INFERENCE`).

---

## 3. Devour System, Traits & Protagonist Interface

### `C-010` — `Monster` Form vs `Hybrid` Form & `Origin Core` Status (`3 Conflicting Specs`) [CRITICAL]
- **Evidence**:
  - `World/(sys) D-System.md` & `World/(sys) Devour System.md`: Feature **`Monster` Form** (physical transformation) and `F–SSS` trait grading; treat Devour System as a direct biological/predator interface (`UNRESOLVED` vs each other on sub-rules).
  - `World/(SYS) Stat Mechanics & Interface.md` & `Sub-js/marc_prowess.js:24–50`: Feature **`Hybrid` Form** (`"human" | "hybrid"`), **Form-Bound vs Form-Free** traits, `Origin Core` (`20%` even split post-awakening; raw biological baseline pre-awakening), and a dual-form stat interface (`CURRENT_CANDIDATE`).
  - **Status: `UNRESOLVED`** — Author must confirm whether `Monster` form was renamed/replaced by `Hybrid` form and which `(sys)` specification is canonical.

### `C-011` — Marc's Trait Count (`"25 Traits / 17 Bound"` Claim vs `24` Actual Traits / `12 Bound, 12 Free`) [HIGH]
- **Evidence**:
  - `World/(SYS) Stat Mechanics & Interface.md:269, 311, 337`: Header states `# Section 5 — All 25 Traits Categorized`, and line 311 states `"17 of his 25 traits go dormant (Form-Bound)"`.
  - Actual count in Section 5: **24 trait blocks** (`12` labeled `Form-Bound`, `12` labeled `Form-Free` or `Form-Free (partial)`). **`Burst Sprint (D−)`** is referenced in Speed analysis (`L269`) but completely missing from Section 5! **Status: `UNRESOLVED`**.

### `C-012` — `prowess_v4.js` & `marc_prowess.js` Minus-Rank Downshift (`C−` → `D-rank`) [MEDIUM]
- **Evidence**:
  - `Sub-js/prowess_v4.js` & `Sub-js/marc_prowess.js`: `normalizeRank()` maps minus pseudo-ranks one full tier down (`C−` → `D-rank`, `D−` → `E-rank`) when reading `prowess_base.json`'s `rank_driven` tables, whereas `World/(Core) Rank System Complete.md` treats `C−` as entry/sub-C or transitional ceiling of `D+++` (`val: 301` vs `D+++ 300`). **Status: `UNRESOLVED`**.

### `C-013` — `Templates/New T.md` vs `New Trait*.md` Schema & `prowess_cache.json` `environmental` Field [MEDIUM]
- **Evidence**:
  - `Templates/` contains 4 competing Trait templates (`New T.md`, `New Trait (updated).md`, `New Trait (no sub).md`, `New Trait.md`) with inconsistent frontmatter fields (`sub_traits`, `status`, rank lists).
  - `prowess_base.json` (`rank_driven.vitality`) AND `prowess_cache.json:194` include `environmental` (`env_factor`), whereas `prowess_base.json` summary key lists on some entries omit or split `domain` (only `A+` in `rank_driven.perception`). **Status: `CURRENT_CANDIDATE`** (`New T.md` / `prowess_base.json`), needs cleanup.

---

## 4. Cosmology, Realms & Cultivation

### `C-014` — Cosmic Architecture (`3-Plane Simplified` vs `6-Tier Primordial Lattice`) [CRITICAL]
- **Evidence**:
  - `World/011 Worldbuilding_Complete.md` & `World/Cultivation_System_Complete.md`: Describe a simpler 3-tier Lower/Middle/Higher universe with earlier naming conventions (`HISTORICAL_DRAFT`).
  - `World/(COS) Cosmic Map Part1.md`, `Part2.md`, `Part3.md`: Define a massive **6-Tier Primordial Lattice**, the **Main Consciousness** & **Shattering**, the **Zero Point / Origin Well**, the **Fractured Vault**, and **Harvest** mechanics (`CURRENT_CANDIDATE`).

### `C-015` — Higher Realm Imprint Scaling vs `(Core) Ranks Beyond.md` [HIGH]
- **Evidence**:
  - `World/Cultivation_System_Complete.md:741–756` defines **16 Imprint stages** (`0.1%–89%+`, Vessel → Resonance → Imprint → Harvest).
  - `World/(Core) Ranks Beyond.md` & `World/(COS) Cosmic Map Part1/2.md` present Sovereign / World / Conceptual progressions with partly different thresholds and nomenclature. **Status: `UNRESOLVED`**.

### `C-016` — Zenith Inheritance Stages (`_INHERITANCE.md` vs `(SYS) Zenith Inheritance.md`) [MEDIUM]
- **Evidence**:
  - `_INHERITANCE.md` hardcodes interactive unlock thresholds (`18.6%` to `20.1%+`), Void Core tie-in, and `50× / 25×` multipliers.
  - `World/(SYS) Zenith Inheritance.md` expands the lore and narrative progression with nuanced Ryath-imprint rules (`(CHR) MARC` connects Marc to the Origin Well / Ryath recovery). Cross-alignment with final Void/Origin Marc build is **`UNRESOLVED`**.

---

## 5. Earth Geography, History, Fractures & Guardians

### `C-017` — Fracture Count & Chronology (`Four Fractures` vs `Fifth Fracture 40 Yrs Ago` vs `Marc 16 Yrs Old`) [CRITICAL]
- **Evidence**:
  - `devour-prompts.json:4`: *"Four Realm-Fractures have occurred. The last one, 19 years ago, sealed the Glacial Hive zone."* (Yet `devour-prompts.json:6` later mentions *"the censored Fifth Fracture site"* in Orenthellion.)
  - `World/(world) WORLD.md:117, 1143, 1174–1175`: Says **Fourth Fracture** was **19 years ago** (sealed by **Ryath**), and **Fifth Fracture Cover-Up** was **40 years ago** (earlier date for higher number!).
  - `World/(CHR) MARC — COMPLETE CHARACTER BACKGROUND.md:136, 304`: States infant Marc came through **the fifth major fracture event**, which Ryath sealed during that event — and Marc is **16 years old** (putting that fracture ~16 years ago, NOT 40 years ago!).
  - **Status: `UNRESOLVED`** — Three competing timelines for Fractures #4 & #5 and Ryath's sealing event.

### `C-018` — Guardian Ranks (`S-rank` in `region-lore.json` vs `SSS-rank` in Prose & `WORLD.md`) [HIGH]
- **Evidence**:
  - `World_Json/region-lore.json`: Every Guardian (`Lady Arabella Frost`, `Lady Elena Thorne`, `Magnus Kruger`, `High Chancellor Reiss`, `Soren Kai`, `Cassel`, `Commander Zoya`, `Bram the Golem`) has `"rank": "S"` in JSON metadata!
  - Yet `region-lore.json:393, 688` (Reiss, Cassel) and `devour-prompts.json:3, 5` call them **"SSS guardian"**; `World/(world) WORLD.md:609, 622, 659` explicitly titles them **`SSS-Rank Guardian`**; and `Sub-js/regions.js` uses `"SSS"` as fallback!
  - Cause: `devour-prompts.json:4` (`F through S`) / older `S`-ceiling draft persisted in JSON `rank` fields while lore upgraded Guardians to **`SSS`**. **Status: `UNRESOLVED`** (strong `CURRENT_CANDIDATE`: `SSS`).

### `C-019` — Region Count (`8` vs `9` vs `10`) & Duplicate City Name `"Valis"` [MEDIUM]
- **Evidence**:
  - `World/(world) WORLD.md:135`: `"Eight great human regions. Four foreign infested zones."`
  - `World_Json/region-lore.json`: **9 entries** (8 human regions + `Esten Province` with `guardian: null`).
  - `World_Json/region-config.json`: **10 entries** (adds `Anchor Port` as a route/trade node).
  - **Duplicate City Bug**: `World_Json/region-lore.json:48` lists a city named **`Valis`** in `Argent-Palar` (`Mirela`?), AND line `166` lists another city named **`Valis`** in `Aethelgard Reach`! **Status: `UNRESOLVED`**.

### `C-020` — Foreign Zone & Country Naming Drift [LOW]
- **Evidence**:
  - `devour-prompts.json:15, 19` uses **`Abyssal Convergence`** and **`Iron-Sand Sultanate`** (singular), whereas `World/(world) WORLD.md` & `devour-prompts.json:9, 13` use **`Abyssal Thronedom`** and **`Iron-Sands Sultanate`** (plural).
  - `World_Json/region-lore.json` vs `World/(world) WORLD.md` minor city/country spelling checks. **Status: `UNRESOLVED`**.

---

## 6. LMCA Academy (`(ACA)` vs `LMCA updated` vs `lmca_data.json` vs `points.json`)

### `C-021` — LMCA Academic Year Totals `58 Weeks` Instead of `52 Weeks` [HIGH]
- **Evidence**:
  - `World/(ACA) Lord Markham Corebearer Academy.md`, `World/(world) LMCA updated.md:46–52`, and `World/(World) LMCA 3.md:43–49` ALL specify: First Term (`14w`) + First Break (`2w`) + Second Term (`14w`) + Mid-Year Break (`3w`) + Third Term (`14w`) + Field Season (`8w`) + Final Break (`3w`) = **`58 weeks` per year**!
  - `_Overseer_Database.md:1755, 1758` and standard Earth calendar assume **`52 weeks/year`**. **Status: `UNRESOLVED`**.

### `C-022` — Hard Annual AP Cap (`points.json` `1,500/sem`, `3,000/yr`) vs Uncapped LMCA Docs [MEDIUM]
- **Evidence**:
  - `World_Json/points.json`: Enforces a `1,500 AP/semester` and `3,000 AP/year` cap flagged `"_assumption": true` (`1 AP = 6 ₵`).
  - `World/(ACA) Lord Markham Corebearer Academy.md` & `World/(world) LMCA updated.md`: Describe AP scaling asymmetrically by track without mentioning a hard `3,000 AP/year` cap. **Status: `UNRESOLVED`**.

### `C-023` — Track Dungeon Access & Faculty Rank Drift (`lmca_data.json` vs Lore Docs) [MEDIUM]
- **Evidence**:
  - `lmca_data.json`: Assigns `Support Track` to `"E-rank and F-rank"` dungeons, `Auxiliary Track` to `"F-rank"`, and `Dormant Program` to `"None (research contribution paths only)"`.
  - `World/(ACA)` & `(world) LMCA updated.md`: Describe Dormant students working dungeon porter/miner support jobs and Tier-0 pocket realms.
  - `lmca_data.json` Dept 12 `Field Mission Command` lists `Seren Dayle` (`A+-rank`) and Dept 4 lists `Mira Sato` (`B++-rank`), which need cross-confirmation against `(ACA)` staff rosters. **Status: `UNRESOLVED`**.

---

## 7. Economy, Currency & Pricing Scripts

### `C-024` — `market.js` vs `shop.js` `RANK_MULT` Divergence (Up to `12,000,000×`!) [CRITICAL]
- **Evidence**:
  - `Sub-js/shop.js` `calcPrice()`: `sv * RANK_MULT[rank] * PHASE_MOD * RARITY_MOD * ROUTE_MUL * SCARCITY * wf * sm`, where `RANK_MULT` is `{ F:1, E:8, D:60, C:500, B:4000, A:25000, S:180000, SS:1500000, SSS:12000000 }`, and defaults `sv` via `CAT_FLOOR[cat] || 40`.
  - `Sub-js/market.js` `calcPrice()`: **Completely omits `RANK_MULT`** (`p = sv * pm * rar * rm2 * sc * wf * sm`) and returns `0` if `starting_value` is missing!
  - Result: An `S`-rank or `SSS`-rank item with a Common baseline `starting_value` differs by **`180,000×` to `12,000,000×`** between `market.js` and `shop.js`! Conversely, an item whose `starting_value` already embeds rank (per `devour-prompts.json:30`, e.g., D-rank cloak `starting_value: 1,650,000`) gets multiplied **an extra `60×`** (`99,000,000 ₵`) if passed into `shop.js`! **Status: `UNRESOLVED` (`CRITICAL` code defect)**.

### `C-025` — `currency-reference.json` Unit Errors (`Mid ◈` and `0.0002 ▣`) [CRITICAL]
- **Evidence**:
  - `World_Json/currency-reference.json`: Defines `Low ◈ = 10,000 ₵`, `Mid ◈ = 1,000,000 ₵`, `High ◈ = 100,000,000 ₵`, `Dungeon Core ▣ = 500,000,000 ₵`.
  - **Bug 1**: `"B-rank weapon (Common)": "1,800–2,500 Mid ◈ (18,000,000–25,000,000 ₵)"`. Mathematically `1,800–2,500 Mid ◈` = **`1.8B–2.5B ₵`**! `18M–25M ₵` is **`18–25 Mid ◈`** (or `1,800–2,500 Low ◈`).
  - **Bug 2**: `"High-grade ◈ in ▣ terms": "0.0002 ▣ per High ◈"`. Mathematically `100,000,000 / 500,000,000` = **`0.2 ▣`** — off by **`1,000×`**!

### `C-026` — Stale Pre-v2 Weapon Prices Inside `real_world_benchmarks` [HIGH]
- **Evidence**:
  - Both `World_Json/economy-reference.json` (`real_world_benchmarks`) and `World_Json/currency-reference.json` (`real_world_benchmarks`) still display **old v1 weapon prices** (`E 150k–200k`, `D 500k–700k`, `C 2.5M–3M`, `B 6M–10M`, `A 44M–55M`), even though `item_price_ranges` and `tiers` in the exact same files already switched to **weapon price revision v2** (`E 300k–400k`, `D 1.5M–2M`, `C 6M–8M`, `B 18M–25M`, `A 150M–200M`).

### `C-027` — `RARITY_MOD` & `Apex` Creature Multiplier Conflict (`×8` vs `×80`, `×100` vs `×500+`) [HIGH]
- **Evidence**:
  - `Sub-js/market.js`, `Sub-js/shop.js`, `devour-prompts.json`: `Uncommon ×1.5`, `Rare ×3`, `Epic ×6`, `Legendary ×15`, `Unique ×40`, `Mythic ×100` (and Creatures `Apex ×80`, `Mythic ×200`).
  - `World_Json/economy-reference.json`: `item_price_ranges.rarity_note` claims `Uncommon 1.5×–2×, Rare 5×–10×, Epic 20×–50×, Legendary 100×+, Mythic 500×+`, AND `species_rarity_modifiers` sets **Apex = `×8`** (10× lower than `devour-prompts.json` `×80`)! **Status: `UNRESOLVED`**.

### `C-028` — `economy-reference.json` Internal Audit & `regen_author_note` Errors [HIGH]
- **Evidence**:
  - `economy-reference.json:F-rank`: Field `annual_net_low` stores `96,967` while its `_audit_note` explicitly states `"recalculated to 97,114"` (similar small stored-vs-note mismatches exist in `E`, `D`, `C`; see full table in [[03_Mechanics_and_Calculation_Audit]]).
  - `economy-reference.json:367` (`regen_author_note`) says D-rank closes wounds `"in under 100 seconds"`, contradicting line `368` (`regen_lore`: D-rank = `1–3 hours`; C-rank = `60–120 seconds`) and `prowess_cache.json:176` (`D-rank` Vitality `19.6` = `"under 2 hours 50 minutes"`).

### `C-029` — Commission Reward Ranges (`currency-reference.json` vs `devour-prompts.json`) [MEDIUM]
- **Evidence**:
  - `currency-reference.json` lists low/moderate sample commissions (`2,000 ₵`, `8,000 ₵`, `60,000 ₵`, `140,000 ₵`).
  - `devour-prompts.json:24` (`comm_reward_guidelines`) scales rewards aggressively higher (`F 3k–300k`, `E 50k–8M`, `D 150k–50M`, `C 600k–300M`, `B 50M–1B+`). **Status: `UNRESOLVED`**.

---

## 8. Marc Timeline & Backstory

### `C-030` — Marc's Missing 3–4 Years (`Age 3/4 + 5 + 3 = 12` vs `15y 10m`) [HIGH]
- **Evidence**:
  - `World/(CHR) MARC — COMPLETE CHARACTER BACKGROUND.md:16, 296, 340, 356–358, 433`:
    1. Elaine hands Marc to Elias at age **3** (`L296`) or **around 4** (`L433`).
    2. Elias retrieves Marc from Grent in Briarwood when Marc is **around 9 years old** (`L340`).
    3. **"Three years later, in Oakhaven, Marc found the poster for Markham Academy. He had been in Elias's household for three years by then... The two months remaining before his sixteenth birthday..."** (`L356–358`).
    - `9 + 3 = 12 years old`, leaving **~3 years and 10 months unaccounted for** between age `12` and `15 years, 10 months`! **Status: `UNRESOLVED`**.

---

## 9. Vault Paths, Scripts & CSS Integrity

### `C-031` — Hardcoded Vault Paths (`Sub-js/` vs `System/modules/`, `World_Json/` vs `config/`) [MEDIUM]
- **Evidence**: `_WORLD 1.md` and `Sub-js/*.js` expect `System/modules/*.js`, `config/*.json` (or `Meta/Config/`, `Meta/Scripts/`), and `Inventory/*`, whereas GitHub stores modules in `Sub-js/` and configs in `World_Json/`. (Expected behavior if GitHub is a partial/re-foldered export, but dashboards fail in-vault unless paths match.)
- **Unimplemented Module Stubs (`EXPERIMENTAL` / placeholder)**: `Sub-js/calendar.js`, `dungeons.js`, `factions.js`, `guilds.js` (4 lines each, `"coming soon"`).
