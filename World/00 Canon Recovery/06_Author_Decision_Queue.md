---
title: Author Decision Queue
tags:
  - canon-recovery
  - decisions
status: AWAITING_AUTHOR
generated: 2026-11-28
---

# 06 — Author Decision Queue

> [!tip] How to Use This Queue
> Everything already confirmed (`AUTHOR_CONFIRMED`: single `Dormant` rank `3–5` RV, Core-specific Vital distributions, `(Core) Types Coremarks.md` identities) is **excluded** from this queue.
> The items below are **strictly the remaining `UNRESOLVED` decisions**, grouped by priority so you can settle canon in one pass without rereading 98 files.

---

## Priority 1 — Foundational Mechanics & Lore Timeline (Resolve First)

### `[Q-01]` Minus-Rank Breakthrough EU Cost (`E−` through `SS−`)
- **Source Conflict**: `Untitled 11.md` sets `euRequired: 0` on every `−` rank (`F−`..`SS−`). `_Corebearer Cal.md` and `_Overseer_Database.md` duplicate the preceding `+++` EU cost onto `E−`..`SS−` (`+64.75B EU`, `+126,012` base kills), and `_Overseer_Database.md` skips `−` during manual advance (`L1627`) while charging them in the simulator (`L1728`).
- **Options**:
  - [ ] **Option A (Recommended by progression logic)**: `−` ranks are unstable transitional states (`euRequired: 0` in `Untitled 11.md`); breaking out of `+++` lands cleanly at next tier base without paying twice.
  - [ ] **Option B**: `−` ranks are a separate paid buffer step (keep duplicated EU in both manual advance and simulator).
  - [ ] **Option C**: Remove `−` pseudo-ranks from active progression tables (keep only as temporary injury/degradation states, matching `prowess_v4.js` tier-down mapping).

### `[Q-02]` Synergy Calculation Scope (`2-Vital Shortcut` vs `37-Sub-Stat Cross-Map`)
- **Source Conflict**: `_Overseer_Database.md:916–918` & `Untitled 11.md` apply synergy only to `Power (+5% VIT +2% ENG)` and `Vitality (+5% ENG)`. Meanwhile, `_Overseer_Database.md:216` (`calculateVitals()`) applies zero synergy, and `World/(Core) Vitals System.md:390–464` defines a full 5-Vital cross-influence map across 37 sub-stats.
- **Options**:
  - [ ] **Option A**: Canonicalize the 2-Vital shortcut (`PWR +5% VIT +2% ENG`, `VIT +5% ENG`) and apply it consistently inside `calculateVitals()` too.
  - [ ] **Option B**: Expand JS/formulas to reflect the full 5-Vital cross-stat influences from `(Core) Vitals System.md` (with `(*)` imbalance flags as narrative/UI-only or mathematical).
  - [ ] **Option C**: Keep Core-specific allocations (`AUTHOR_CONFIRMED`) pure with **no** cross-stat arithmetic bonus (treat `(Core) Vitals System.md` cross-stat map as qualitative biology only).

### `[Q-03]` Devour System Canonical Form & Spec (`Hybrid` vs `Monster`, `Origin Core`)
- **Source Conflict**: `(sys) D-System.md` and `(sys) Devour System.md` use `Monster` form and `F–SSS` trait grading; `(SYS) Stat Mechanics & Interface.md` + `Sub-js/marc_prowess.js` use `Hybrid` form (`Form-Bound` vs `Form-Free`), `Origin Core` (`20%×5` post-awakening), and pre-awakening raw biology.
- **Options**:
  - [ ] **Option A (`CURRENT_CANDIDATE`)**: `(SYS) Stat Mechanics & Interface.md` (`Hybrid` form, `Form-Bound`/`Form-Free`, `Origin Core`) supersedes older `(sys) D-System.md` / `(sys) Devour System.md` drafts.
  - [ ] **Option B**: Keep `(sys) Devour System.md` or `(sys) D-System.md` core mechanics, and reconcile naming (`Monster` vs `Hybrid`) explicitly.

### `[Q-04]` Fracture #4 vs #5 Timeline & Ryath Sealing Event
- **Source Conflict**:
  - `(world) WORLD.md`: **Fourth** Fracture = **19 years ago** (sealed by **Ryath**); **Fifth** Fracture Cover-Up = **40 years ago**.
  - `(CHR) MARC`: Infant Marc (`now 16`) came through the **Fifth** Fracture, sealed by **Ryath** (~16 years ago).
  - `devour-prompts.json`: Claims `"Four Realm-Fractures have occurred"` (L4) while mentioning `"the censored Fifth Fracture site"` (L6).
- **Options**:
  - [ ] **Option A**: Make the **Fifth** Fracture (~16–19 yrs ago) the censored one Ryath sealed (when infant Marc crossed over), and push the **Fourth** (Glacial Hive) earlier (e.g., 40 years ago or pre-Fifth) — OR swap their numbers.
  - [ ] **Option B**: Keep Fourth = 19 yrs ago (Glacial Hive), Fifth = 40 yrs ago (Orenthellion), and revise `(CHR) MARC` so Marc arrived at **16 yrs ago** via the Fourth/post-Fracture crack rather than the Fifth.
  - [ ] **Option C**: Collapse Fifth Cover-Up into the 16–19 yr event and set `devour-prompts.json` consistently to "Four public Fractures (five including the censored Fifth)".

### `[Q-05]` Marc's Missing 3–4 Years (`Age 12` vs `Age 15y 10m`)
- **Source Conflict**: `(CHR) MARC` has Elaine give Marc to Elias at age `3` (or `4` on L433) → Elias rescues him from Grent at `~9` → `"Three years later"` (`= 12`) he finds the Markham poster, two months before turning **16** (`15y 10m`).
- **Options**:
  - [ ] **Option A**: Change `"Three years later"` (`L356–358`) to **"Six/Seven years later"** (Elias rescued him at 9, raised him 6–7 years in Oakhaven until `15y 10m`).
  - [ ] **Option B**: Elias rescued Marc at `~12–13` instead of `~9`, plus `3 years` in Oakhaven = `15y 10m`.
  - [ ] **Option C**: Marc found the poster at `12` and planned/waited 3+ years until `15y 10m` (clarify gap explicitly in prose, and align age `3` vs `4` at handover).

---

## Priority 2 — World, Academy & Cosmology Alignment

### `[Q-06]` Guardian Ranks (`SSS` vs `S` in `region-lore.json`) & `F–S` vs `F–SSS`
- **Source Conflict**: `(world) WORLD.md` and `region-lore.json` prose call Guardians **SSS** (with `regions.js` fallback `"SSS"`), while every Guardian JSON `"rank"` field in `region-lore.json` says `"S"`, and `devour-prompts.json:4` says Earth Corebearers span `"F through S"`.
- **Options**:
  - [ ] **Option A (`CURRENT_CANDIDATE`)**: All 8 Regional Guardians are **`SSS`**; update `region-lore.json` `"rank"` fields (`"S" → "SSS"`) and `devour-prompts.json` (`F through SSS`).
  - [ ] **Option B**: Guardians are `S`-rank (cap human ceiling at `S` in Earth arc) and revise `(world) WORLD.md` / `regions.js` down from `SSS` to `S`.

### `[Q-07]` LMCA Academic Calendar (`58 Weeks` vs `52 Weeks`) & Hard AP Cap (`3,000 AP/yr`)
- **Source Conflict**: `(ACA)`, `LMCA updated`, and `LMCA 3` all sum to **`58 weeks/year`** (`14+2+14+3+14+8+3`). `points.json` enforces a **`1,500 AP/sem`, `3,000 AP/yr`** cap (`_assumption: true`) absent from LMCA prose, and `lmca_data.json` restricts Dormants from dungeon work while prose allows porter/Tier-0 work.
- **Options**:
  - [ ] **Decision 7a (Calendar)**: Trim 6 weeks (e.g., `12-wk` terms or fold `8-wk Field Season` into Term 3 / Breaks) so the year totals **52 weeks** (or confirm an off-Earth 58-week calendar).
  - [ ] **Decision 7b (AP Cap & Dormant Access)**: Confirm whether `3,000 AP/yr` (`points.json`) is canon, and align `lmca_data.json` Dormant dungeon access & `Support/Auxiliary` track tiers (`E/F` vs `F`) with `(ACA)` prose.

### `[Q-08]` Duplicate City Name `"Valis"` & Region Count (`8` vs `9` vs `10`)
- **Source Conflict**: `region-lore.json` has `"Valis"` in **both** `Argent-Palar` (`L48`) and `Aethelgard Reach` (`L166`); `region-lore.json` has 9 entries (`+Esten Province`), `region-config.json` has 10 (`+Anchor Port`), `WORLD.md` says 8 human regions.
- **Options**:
  - [ ] **Action**: Rename one of the two `"Valis"` cities (specify which stays `"Valis"`), and confirm `Esten Province` (neutral transit hub) + `Anchor Port` (Solace trade node) as non-region special hubs alongside the 8 great human regions.

### `[Q-09]` Cosmology & Cultivation Consolidation
- **Source Conflict**: `011 Worldbuilding_Complete.md` + `Cultivation_System_Complete.md` (3-plane / 16 Imprint stages) vs `(COS) Cosmic Map Part1–3` (6-Tier Lattice) & `(Core) Ranks Beyond.md`.
- **Options**:
  - [ ] **Option A (`CURRENT_CANDIDATE`)**: Archive `011` and `Cultivation_System_Complete.md` as `HISTORICAL_DRAFT`, adopting `(COS) Cosmic Map Parts 1–3` + `(Core) Ranks Beyond.md` (importing/updating the 16-stage Imprint % table if still desired).
  - [ ] **Option B**: Retain the 16-stage Imprint progression strictly as `(COS)` Higher-Realm lore and reconcile rank names.

---

## Priority 3 — Economy, Pricing & Mechanics Precision

### `[Q-10]` `market.js` vs `shop.js` `calcPrice()` (`RANK_MULT` & `starting_value` Semantics)
- **Source Conflict**: `shop.js` multiplies `starting_value * RANK_MULT[rank]` (up to `12,000,000×`), whereas `market.js` omits `RANK_MULT`. Meanwhile, `devour-prompts.json` instructs AI generation to embed rank directly into `starting_value` (e.g., D-rank cloak `starting_value: 1,650,000`).
- **Options**:
  - [ ] **Option A (Recommended for prompt compatibility)**: `starting_value` is **Common grade at the item's own rank** (no `RANK_MULT` in either `market.js` OR `shop.js`; both use identical `calcPrice()`).
  - [ ] **Option B**: `starting_value` is a rank-agnostic `F`-rank floor, and **both** `market.js` and `shop.js` multiply by `RANK_MULT` (requires rewriting `devour-prompts.json` & existing item values).

### `[Q-11]` Rarity Multipliers & Creature `Apex` Multiplier (`×8` vs `×80`)
- **Source Conflict**:
  - JS (`market.js`/`shop.js`) + `devour-prompts.json`: `Uncommon 1.5, Rare 3, Epic 6, Legendary 15, Unique 40, Mythic 100` (Creatures `Apex ×80`, `Mythic ×200`).
  - `economy-reference.json`: `rarity_note` says `Rare 5–10×, Epic 20–50×, Legendary 100×+, Mythic 500×+`, and `species_rarity_modifiers` sets **`Apex ×8`**.
- **Options**:
  - [ ] **Option A**: Standardize everything on JS/prompt values (`1.5 / 3 / 6 / 15 / 40 / 100`, Creatures `Apex ×80, Mythic ×200`) and implement Creature `Apex`/`Mythic` multipliers in `market.js` / `shop.js`.
  - [ ] **Option B**: Keep `Apex ×8` (`economy-reference.json`) for cores/parts and restrict `×80` to live tamed creatures (or revise `devour-prompts.json` to `×8`).

### `[Q-12]` Fix Known Arithmetic Bugs in `currency-reference.json` & `economy-reference.json`
- **Ready-to-Apply Mechanical Fixes (awaiting go-ahead)**:
  - [ ] Fix `currency-reference.json` B-rank Common weapon unit (`1,800–2,500 Mid ◈` → **`18–25 Mid ◈`** or `1,800–2,500 Low ◈`).
  - [ ] Fix `currency-reference.json` High `◈` to `▣` rate (`0.0002 ▣` → **`0.2 ▣`**).
  - [ ] Sync `real_world_benchmarks` weapon prices in both JSONs to **weapon revision v2** (`E 300k–400k`..`A 150M–200M`).
  - [ ] Sync `economy-reference.json` `annual_net_low/high` stored integers with its own `_audit_note` recalculations (`F: 97,114`, etc.) and fix D-rank `regen_author_note` (`under 100 seconds` → `1–3 hours`).
  - [ ] Align `devour-prompts.json` commission reward scales with `currency-reference.json` sample commissions.

---

## Priority 4 — Stat Sheets, Prowess Engine & Vault Cleanup

### `[Q-13]` `(SYS) Stat Mechanics & Interface.md` Trait Count (`24` vs `25` + `Burst Sprint`)
- **Action Needed**:
  - [ ] Add the missing **`Burst Sprint (D−)`** card to Section 5 (`24 → 25`) and clarify the actual **Form-Bound vs Form-Free** count (`12/12` currently, vs text claiming `17/8`).

### `[Q-14]` `prowess_base.json` Upper/Lower Bounds & `prowess_v4.js` Minus-Rank Shift
- **Action Needed**:
  - [ ] Retag `prowess_base.json` `rank_driven` `v = 0.3` from `"F-rank"` to **`"Dormant"`** and extend `rank_driven` curves to cover `6%–9%` lows (`Void/Time/Soul/Space/Mind`) and `36%–38%` highs (`Soul VIT 36%`, `Void ENG 38%` → up to `570,000` at SSS+++).
  - [ ] Confirm whether `C−` maps one full tier down (`D-rank` per `prowess_v4.js`) or sits just above `D+++` (`val: 301` per `RANKS`).

### `[Q-15]` Vault Restructuring & Missing File Check
- **Action Needed**:
  - [ ] Confirm approval of the consolidated Obsidian vault structure in [[07_Recovery_Status]] (moving `011`, `(Core) Ranks.md`, `_Overseer_Reference_Tables.md`, `(world) LMCA.md`, `(World) LMCA 3.md`, `013 CORE TYPES & COREMARKS.md`, `Cultivation_System_Complete.md`, and `Untitled 11.md` to an Archive folder once decisions above are finalized).
  - [ ] Confirm whether the files marked `MISSING_FROM_REPO` in [[01_Source_Inventory]] (such as `Inventory/`, `Prowess/Chapters/`, `prowess_config.json`, `marc_prowess_cache.json`, `[[_Core__Reach_Types.md]]`) reside safely in your local Obsidian vault and should be excluded or added to a future sync.
