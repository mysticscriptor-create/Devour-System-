# Economy Technical Audit — Contradictions & Proposed Changes

> **Scope:** Complete audit of `_WORLD 1.md`, `World_Json/*.json`, `Sub-js/*.js`, `devour-prompts.json`, and `lmca_data.json`, plus discrepancies between those technical files and the written lore analyzed in Batch 09 (`02_Economy_and_Currency_Complete_Comparison.md`).  
> **Audit Principle:** Source JSON/JS/Markdown files were **not** altered during this audit. All errors, exact formulas, and recommended edits are cataloged below for author review and batch implementation.

---

## Executive Summary of Critical Findings

1. **Broken Unit Conversions (`100×`, `1,000×`, and `10×` errors):**
   - `currency-reference.json` misstates `B-rank weapon` (`1,800–2,500 Mid ◈` instead of `18–25 Mid ◈` — **`100×` error**) and `High-grade ◈ in ▣` (`0.0002 ▣` instead of `0.2 ▣` — **`1,000×` error**).
   - `market.js`, `shop.js`, and `commissions.js` classify `c >= 1000` (`>= 10,000,000 ₵`) as `"High Crystal"` instead of `c >= 10000` (`>= 100,000,000 ₵`) — **`10×` premature threshold bug**.
2. **`shop.js` vs `market.js` Price Multiplier Collision (`8×` to `12,000,000×` Inflation):**
   - `market.js` treats `starting_value` as the rank-appropriate Common baseline (matching `devour-prompts.json`). `shop.js` still multiplies `starting_value` by `RANK_MULT` (`F:1 … SSS:12,000,000`), wildly corrupting vendor shop prices.
3. **Unfinished `ISSUE 1 FIX` Cascade & Stale `real_world_benchmarks` in `economy-reference.json` / `currency-reference.json`:**
   - The `entry-first` fix updated `annual_net_*` and `annual_spendable_*` for `F–A`, but left `annual_spendable_calculated_*`, `operational_expenses`, `weapon_replacement_fund_annual`, `_audit_note` strings, `op_expense_author_note` weapon costs, `economy-reference.json.real_world_benchmarks` (still carrying v1 weapon prices!), and `currency-reference.json.real_world_benchmarks` stale/out-of-sync.
4. **Triple-Counted Overhead / Insurance / Transport & Rank Inversions:**
   - `transport` and `insurance`/`gear repair` are deducted 2–3 times across the pre-net chain, `living_cost_breakdown`, and post-living `operational_expenses`. Meanwhile `B-rank gross_low` (`29.4M`) falls below `C-rank gross_low` (`36.5M`), `A-rank housing` (`110k/mo`) is lower than `B-rank housing` (`180k/mo`), and `D`/`C` use wrong commission tier cuts (`11%`/`10%` instead of `10%`/`9%`).
5. **Runtime Logic & Prompt Drift Across Modules:**
   - `economy.js` overwrites top `lore`/`notes` banners (`=`), hides `species_lore` (looks for `species_note`), breaks teal badge (`"~55–60"` vs `"~45–50"`), and reads `points.json` from `config/` without `_WORLD 1.md` boot support. `generate.js` writes Unicode `"−"` phase that `market.js`/`shop.js` miss (`"-"`), and spells `"Iron-Sand Sultanate"` vs lore's `"Iron-Sands Sultanate"`.

---

## Section A — Critical Math, Unit & Formatting Bugs (Zero-Ambiguity Errors)

### A1. `currency-reference.json` — `100×` Error on B-Rank Weapon Crystal Notation
- **Location:** `World_Json/currency-reference.json` (`essence_crystals.examples`, `item: "B-rank weapon (Common)"`, plus `_audit_note`).
- **Contradiction:** States `"1,800–2,500 Mid ◈ (18,000,000–25,000,000 ₵)"`.
- **Proof:** `1 Mid ◈ = 1,000,000 ₵`. Thus `1,800–2,500 Mid ◈ = 1,800,000,000–2,500,000,000 ₵` (`1.8B–2.5B ₵`), which is **`100×` higher** than `18M–25M ₵`. Someone accidentally kept the `Low ◈` count (`1,800–2,500 Low ◈`) while switching the unit label to `Mid ◈`.
- **Proposed Change:** Change `"1,800–2,500 Mid ◈ (18,000,000–25,000,000 ₵)"` to **`"18–25 Mid ◈ (18,000,000–25,000,000 ₵)"`** (matching `"B-rank institutional contract": "10–50 Mid ◈ (10,000,000–50,000,000 ₵)"` right below it), and update `_audit_note`.

### A2. `currency-reference.json` — `1,000×` Error on `High-grade ◈ in ▣ terms`
- **Location:** `World_Json/currency-reference.json` (`dungeon_cores.examples`, `item: "High-grade ◈ in ▣ terms"`).
- **Contradiction:** States `"0.0002 ▣ per High ◈"`, directly contradicting `conversion_reference` in the very same file (`"1 High ◈" → "to_core": "0.2 ▣"`).
- **Proof:** `100,000,000 ₵ ÷ 500,000,000 ₵ = 0.2 ▣` (the author divided `100,000` instead of `100,000,000`, or converted `100,000 ₵`, off by `1,000×`).
- **Proposed Change:** Replace `"0.0002 ▣ per High ◈"` with **`"0.2 ▣ per High ◈"`**.

### A3. `market.js`, `shop.js`, `commissions.js` — `10×` Premature `"High Crystal"` Threshold Bug
- **Locations:** `Sub-js/market.js L144–149`, `Sub-js/shop.js L134–139`, `Sub-js/commissions.js L74–79`.
- **Contradiction:** Code computes `var c = raw / 10000; var g = c >= 1000 ? "High" : c >= 100 ? "Mid" : "Low";`
- **Proof:**
  - `c = raw / 10,000` measures quantity in **Low Crystals**.
  - `1 Mid ◈ = 1,000,000 ₵` → `c = 100` (`c >= 100` is correct for Mid).
  - `1 High ◈ = 100,000,000 ₵` → **`c = 10,000`**, NOT `1,000`!
  - Because of `c >= 1000`, any item priced between `10,000,000 ₵` and `99,999,999 ₵` (e.g., an `18M–25M ₵` B-rank Common weapon = `1,800–2,500 Low ◈`) is labeled **`"1,800 High Crystal"`** (`1,800 Low ◈` value with `"High Crystal"` string, claiming `180B ₵` equivalence!).
- **Proposed Change:** Fix threshold in all three scripts (or extract a shared `DEVOUR.utils.formatCurrency(raw, showUSD)`) to `c >= 10000 ? "High" : c >= 100 ? "Mid" : "Low"` — better yet, display divided Mid/High crystal counts (`High: raw/1e8`, `Mid: raw/1e6`, `Low: raw/1e4`) AND support `Void Shard (✦)` (`>= 500,000,000,000`) when unsealed, reading live rates from `DEVOUR.cfg.currency` instead of hardcoding `0.50` USD and `10000` / `500000000`.

### A4. `shop.js` vs `market.js` — `RANK_MULT` Price Explosion (`8×`–`12,000,000×`)
- **Locations:** `Sub-js/shop.js L30–33, L111, L120` vs `Sub-js/market.js L190–209` vs `devour-prompts.json` (`item_output_instructions`).
- **Contradiction:** `devour-prompts.json` (`starting_value`) and `economy-reference.json L543` (`rarity_note`) instruct that `starting_value` already reflects rank-appropriate Common baseline (`F: 2.5k–3k`, `E: 300k–400k`, `D: 1.5M–2M`, etc.). `market.js` removed `RANK_MULT` cleanly (`p = sv * pm * rar * rm2 * sc * wf * sm`). However, **`shop.js` retains `RANK_MULT` (`F:1, E:8, D:60, C:500, B:4000, A:25000, S:180000, SS:1500000, SSS:12000000`)** and multiplies `sv * rm`!
- **Proof:** For `Ashveil Cloak` (`devour-prompts.json` D-rank Uncommon `starting_value: 1,650,000`):
  - `market.js` in Mordant Dominion: `1,650,000 × 1.5 = 2,475,000 ₵`.
  - `shop.js` (even for D-rank vendor): `1,650,000 × 60 × 1.5 = 148,500,000 ₵` (**`60×` inflated**)!
  - Also `shop.js L109–110` still falls back to `CAT_FLOOR` (`Weapons: 200`, etc.) when `starting_value` is missing, whereas `market.js` returns `0` (`"— no value set —"`).
- **Proposed Change:** Remove `RANK_MULT` (and `rm`) from `shop.js calcPrice()`, or better yet, delegate pricing directly to a single shared `DEVOUR.utils.calcItemPrice()` helper populated by `market.js` / shell so `market.js` and `shop.js` can never drift again.

### A5. `points.json` — `De-Scent` Daily-Use Math Error (`140%` Reported as `">50%"`)
- **Location:** `World_Json/points.json L32, L114`.
- **Contradiction:** Ichor Scrubber pays `50 AP/week`; `De-Scent` costs `10 AP/bottle` and note states *"Lasts 2–3 days under heavy exposure. Eats >50% of an Ichor Scrubber's weekly earnings at daily use"*.
- **Proof:** At `1 bottle/day` (`7 days × 10 AP = 70 AP/week`), daily use consumes **`140%`** of a `50 AP` weekly wage (`-20 AP/week` deficit — impossible to sustain!). Even for a `60 AP/week` Guts-Hauler (`Chapter/13 L107–113`), daily bottle purchase is `116.7%` (whereas Batch 09 Section 10.A.4 noted a bottle lasting ~2 days = `35–40 AP/wk` = `58–67%` for Guts-Hauler, or `70–80%` for Ichor Scrubber).
- **Proposed Change:** Clarify `points.json L114` to state exact consumption: either *"At a bottle every 2 days (35–40 AP/week), eats ~70–80% of an Ichor Scrubber's 50 AP wage; daily replacement (70 AP/week) exceeds their entire weekly pay."*

---

## Section B — Internal JSON Self-Contradictions & Stale Audit Mirrors

### B1. `economy-reference.json` — Incomplete `"ISSUE 1 FIX"` Propagation (`corebearers`, `operational_expenses`, `item_price_ranges`)
- **Locations:** `World_Json/economy-reference.json` `corebearers[0..5]` (`L148–297`), `operational_expenses.by_rank[0..5]` (`L374–452`), `item_price_ranges.by_rank[0..5]` (`L460–533`).
- **Contradiction:** When `"ISSUE 1 FIX"` converted `F–C` from *commission-first* to *entry-first* `(gross − entry) × (1 − comm) × 0.95 × 0.90 × 0.85 × 0.95`, it updated `annual_net_low/high` and `annual_spendable_low/high`, **but left every downstream/mirror field on the pre-fix values:**

| Rank | Stale Field | Current JSON Value | Correct Value (from Current `annual_net` / `spendable`) |
|---|---|---|---|
| **F** | `annual_spendable_calculated_low / high` | `7,960` / `30,968` | **`7,906`** / **`33,617`** |
| **F** | `_audit_note` text | cites `net 97,114`, `calc 7,960` | **`96,967`**, **`7,906`** |
| **F** | `op_expenses`: `annual_op_budget_low` / `gear` / `trans` / `weapon_fund` & `item_price_ranges.weapon_replacement_fund_annual` | `13,554` / `2,711` / `678` / **`10,165`** | **`13,461`** / **`2,692`** / **`673`** / **`10,096`** (`post-living 21,367 × 0.63`) |
| **E** | `annual_spendable_calculated_low / high` | `549,949` / `1,105,951` | **`548,664`** / **`1,113,467`** |
| **E** | `_audit_note` text | cites `net 1,987,403`, `calc 549,949` | **`1,984,342`**, **`548,664`** |
| **E** | `op_expenses` & `weapon_replacement_fund_annual` | `759,454` / `113,918` / `37,973` / **`607,563`** | **`757,678`** / **`113,652`** / **`37,884`** / **`606,142`** (`post-living 1,306,342 × 0.58`) |
| **D** | `annual_spendable_calculated_low / high` | `1,693,147` / `3,497,619` | **`1,746,734`** / **`3,551,205`** |
| **D** | `_audit_note` text | cites `net 4,625,402` / `8,307,997` | **`4,734,764`** / **`8,417,358`** |
| **D** | `op_expenses` & `weapon_replacement_fund_annual` | `1,762,255` / `176,226` / `88,113` / **`1,497,917`** | **`1,818,030`** / **`181,803`** / **`90,901`** / **`1,545,325`** (`post-living 3,564,764 × 0.51`) |
| **C** | `annual_spendable_calculated_low / high` | `7,002,817` / `15,089,155` | **`7,569,508`** / **`15,655,845`** |
| **C** | `_audit_note` text | cites `net 15,214,233` / `25,854,151` | **`15,959,878`** / **`26,599,797`** |
| **C** | `op_expenses` & `weapon_replacement_fund_annual` | `2,211,416` / `176,913` / `110,571` / **`1,923,932`** | **`2,390,371`** / **`191,230`** / **`119,519`** / **`2,079,623`** (`post-living 9,959,878 × 0.24`) |
| **A** | `_audit_note` rounding | cites `124,071,187` / `372,213,562` | Exact float rounds to **`124,071,188`** / **`372,213,563`** (matches field) |

- **Also Stale in `op_expense_author_note` (`L397–450`):** Every `op_expense_author_note` for `E–A` still quotes **v1** annual weapon costs (`E: 87,500`, `D: 200,000`, `C: 550,000`, `B: 800,000`, `A: 2,475,000`) instead of `item_price_ranges` v2 annual weapon costs (`E: 175,000`, `D: 583,333`, `C: 1,400,000`, `B: 2,150,000`, `A: 8,750,000`)! For example, `A-rank` notes `4.76×` ratio on `2.475M` instead of `1.35×` ratio on `8.75M`!
- **Proposed Change:** Decide whether entry-first `F–A` commission rates stay as-is or change per B3 below, then regenerate `annual_spendable_calculated_*`, `operational_expenses`, `item_price_ranges.weapon_replacement_fund_annual`, and all `op_expense_author_note` / `_audit_note` strings programmatically from one formula script.

### B2. `economy-reference.json` & `currency-reference.json` — Stale `real_world_benchmarks`
- **Locations:** `economy-reference.json L1033–1219` vs `currency-reference.json` `real_world_benchmarks` + `_audit_note` (`"Both files are now in sync"`).
- **Contradictions:**
  1. `economy-reference.json.real_world_benchmarks` (`L1180–1208`) still lists **outdated v1 weapon prices**: `E: 150k–200k` (should be `300k–400k`), `D: 500k–700k` (`1.5M–2M`), `C: 2.5M–3M` (`6M–8M`), `B: 6M–10M` (`18M–25M`), `A: 44M–55M` (`150M–200M`).
  2. **BOTH** `economy-reference.json` AND `currency-reference.json` `real_world_benchmarks` fail to match `corebearers` current `annual_net` and `annual_spendable` across **F, E, D, C, and A**:
     - `currency-reference` still has **`F gross 240,510–360,373`** (stale pre-`246,000` gross), `F net 86,474–159,297`, `F spendable 8k–15k`, `E gross 3.3M–5.7M` (`3.48M`), `E net 1,854,731–3,311,217`, `D net 4,625,402–8,307,997`, `C net 15,214,233–25,854,151`, `A spendable 56M–264M`!
     - `economy-reference` still has `F net 97,114–159,297`, `E net 1,987,403–3,311,217`, `D net 4,625,402–8,307,997`, `C net 15,214,233–25,854,151`, `B spendable 10M–33.5M` (`9.76M`), `A spendable 56M–249.77M` (`51.26M`).
- **Proposed Change:** Store `real_world_benchmarks` in ONE authoritative JSON file (`currency-reference.json` or dynamically generated from `economy-reference.json` in `economy.js`) and remove the duplicate array from the other file so they can never fall out of sync again.

### B3. `economy-reference.json` — Commission Fee Mismatch (`D` & `C` Corebearer Chain vs `commission_ranks`)
- **Locations:** `economy-reference.json L208, L233` vs `L611–619` (`value_pct_by_rank`) & `L974–1022` (`commission_ranks`).
- **Contradiction:**
  - `commission_ranks` and `value_pct_by_rank` define: `Open/Listed = 12%`, `E_Verified = 11%`, `D_Recognized = 10%`, `C_Notable = 9%`, `B_Distinguished = 8%`, `A_Renowned = 6%`, `S_Sovereign = 0%`.
  - Yet `corebearers[2]` (**D-rank**, `L208`) uses **`11%`** while its note says `"(D-rank Recognized tier typical)"` — `Recognized` is `10%`, not `11%`!
  - And `corebearers[3]` (**C-rank**, `L233`) uses **`10%`** instead of `C_Notable`'s **`9%`**!
- **Proposed Change:** Either update `D` to `10%` and `C` to `9%` and recompute their net/spendable numbers, OR explicitly annotate in `notes` that average D-ranks hold `Verified` (`11%`) / average C-ranks hold `Recognized` (`10%`) commission standing.

### B4. `economy-reference.json` — Double/Triple Deduction & Unjustified Living Cost Anomalies
- **Locations:** `corebearers[*].living_cost_breakdown` (`L161–296`), `dungeon_yield.income_flow` (`L599–648`), `operational_expenses` (`L370–452`), `cost_of_living` (`L852–888`), `food_costs` (`L826–851`).
- **Structural Contradictions:**
  1. **Triple-Deducted `transport` & Double-Deducted `insurance` / `gear_repair`:**
     - Stage 1 (`income_flow`): Deducts **`Overhead (gear repair, transport): 10%`** AND **`Healing / Catastrophic Insurance: 5%`** before `annual_net`.
     - Stage 2 (`living_cost_breakdown`): Deducts **`transport`** (`600` to `5.82M ₵/yr`) AND **`insurance`** (`1.2k` to `11.64M ₵/yr`) a **second time** inside fixed living costs.
     - Stage 3 (`operational_expenses`): Deducts **`gear_repair`** (`20%`→`3%`) AND **`transport`** (`5%`) a **third time** from `post_living_net`!
  2. **Inverted / Broken Housing & Food Benchmarks:**
     - **F-rank:** Housing `66,000/yr` (`5,500/mo`) equals E-rank housing while F-rank `food` = `3,600/yr` (`300/mo`, `18.3×` smaller than housing); meanwhile Dormant housing is `800–1,500/mo` (`cost_of_living`) and written lore (`Rank Visualization L558`) implies F-rank struggles to stay solvent rather than outspending Dormants `4×–6×` on rent.
     - **C-rank:** Housing was cut to `90,000/mo` (`1.08M/yr`), falling **below** `cost_of_living`'s C-rank range (`100k–200k/mo`, `L871`).
     - **B-rank:** `food = 0` (`"covered under contracts"`), whereas `C` (`720k/yr`) and `A` (`480k/yr`) pay for food — AND `C-rank` pays more for food (`60k/mo`) than `A-rank` (`40k/mo`)!
     - **A-rank:** Housing (`110,000/mo` = `1.32M/yr`) is **`39%` cheaper than B-rank housing (`180,000/mo` = `2.16M/yr`)** and falls **below** `cost_of_living`'s A-rank range (`120k–250k/mo`, `L883`), purely because a patch subtracted food from `1.8M` housing to keep an arbitrary `60,000,000` living total!
  3. **Misaligned `supplements` in `living_cost_breakdown`:** `D-rank` spends `144,000/yr` (less than E-rank's `228,000/yr`, and less than 1 cheapest D-rank supplement at `150,000 ₵`!), `B-rank` (`1.68M/yr`) cannot afford even one B-rank black-market supplement (`5M+ ₵`), and `A-rank` (`23.28M/yr`) is below one A-rank supplement (`30M+ ₵`).
  4. **`B-Rank` Gross < `C-Rank` Gross Inversion (`L225` vs `L250`):** `C-rank gross_low = 36,484,932 ₵` is **`24%` higher** than `B-rank gross_low = 29,411,765 ₵`, making it look like advancing from `C` to `B` cuts gross revenue (only appearing higher in net because B-rank drops the `10.8M` entry fee).
- **Proposed Change:**
  - Strip duplicated `transport`, `insurance`, and `supplements` out of fixed `living_cost_breakdown` (keep `living_cost_breakdown` strictly to housing, food, utilities/guild dues, personal misc, aligning housing & food monotonically with `cost_of_living` and `food_costs`: `F 3k/mo, E 5.5k/mo, D 40k/mo, C 120k/mo, B 180k/mo, A 220k/mo`; set `B food >= 40k/mo` & `A food >= 60k–100k/mo`).
  - Either drop the pre-net `10% overhead` multiplier OR remove `gear_repair + transport` from post-living `op_expenses` so `op_expenses` isn't double-charging the same line items.
  - Raise `B-rank annual_gross_low` from `29.4M` to e.g. `45M–60M ₵` (so B gross monotonically exceeds C's `36.5M–53.6M`).

### B5. `economy-reference.json` — `consumable_effective_low/high` Mystery Discounts (`6%–13%`) & Internal `regen` Number Split
- **Location:** `economy-reference.json L367 vs L368` and `L464–487`.
- **Contradictions:**
  1. `F-rank consumables` list retail `50–150 ₵` alongside `"consumable_effective_low/high": 3–20 ₵` (`~6%–13%` of retail), explained only as *"guild/craft discount"* — an implausible `87–94%` markdown without canon backing.
  2. `regen_author_note` (`L367`) says **D-rank** closes wounds in **`"under 100 seconds"`**, whereas `regen_lore` (`L368`) and `healing_costs.by_rank[2]` (`L344`) say **`"1 to 3 hours"`** (`"60 to 120 seconds"` belongs to **C-rank**, `L350`!).
- **Proposed Change:** Fix `regen_author_note L367` (`D-rank: deep wounds close in 1 to 3 hours; C-rank: 60 to 120 seconds`) and either explain or remove the unexplained `87–94%` `consumable_effective_*` markdown (set to realistic `~70–85%` of retail guild bulk price, or `35–125 ₵` at F and `1,400–4,250 ₵` at E).

### B6. `economy-reference.json` vs `devour-prompts.json` — Rarity Multipliers (`×8` vs `×80` vs `×100` vs `×500+`)
- **Locations:** `economy-reference.json L543` (`rarity_note`), `economy-reference.json L764–788` (`species_rarity_modifiers`), `Sub-js/market.js L44–47`, `devour-prompts.json` (`rarity_multipliers`).
- **Contradictions:** Four conflicting rarity multiplier scales exist simultaneously:
  1. **Actual JS Runtime (`market.js` / `shop.js`) & Prompts General:** `Common 1.0 | Uncommon 1.5 | Rare 3.0 | Epic 6.0 | Legendary 15.0 | Unique 40.0 | Mythic 100.0`.
  2. **`economy-reference.json L543` (`rarity_note`):** Claims script uses `Uncommon 1.5–2× | Rare 5–10× | Epic 20–50× | Legendary 100×+ | Mythic 500×+` (**false claim** — JS uses `3 / 6 / 15 / 100`, up to `5×` lower!).
  3. **`economy-reference.json L764` (`species_rarity_modifiers`):** Uses `Common 1 | Uncommon 1.5 | Rare 3 | Apex 8` (no Epic/Legendary/Unique/Mythic).
  4. **`devour-prompts.json` (`Creatures Exception`):** Uses `Apex ×80 | Mythic ×200`, claiming *"applied by script"* — **`market.js` and `shop.js` do NOT have `"Apex"` in `RARITY_MOD` (defaults to `1.0×`!) and multiply `"Mythic"` Creatures by `100.0`, NOT `200.0`!**
- **Proposed Change:** Align `economy-reference.json L543` prose with `market.js`, unify `species_rarity_modifiers`, and add special `Creatures` branch in `market.js` (`Apex: 80.0`, Creature `Mythic: 200.0`) or adjust `devour-prompts.json` to match `RARITY_MOD`.

### B7. `economy-reference.json` vs `devour-prompts.json` — Crystal Refining Grade Mapping
- **Location:** `devour-prompts.json` (`price_ref.E.Crystals`, `price_ref.D.Crystals`) vs `currency-reference.json` (`essence_crystals.grades`).
- **Contradiction:** `devour-prompts.json` says `E-rank raw crystals` (*Tier-1/2*) refine into **`Mid Crystal` currency chips** and `D-rank crystals` begin producing **`High Crystal` currency fragments**; whereas `currency-reference.json` sets `Low ◈` (`10k ₵`) from `Tier-1/2` (`F/E/D`), `Mid ◈` (`1M ₵`) from `Tier-2/3` (`C–B`), and `High ◈` (`100M ₵`) from `Tier-3/4` (`B–A`).
- **Proposed Change:** Update `devour-prompts.json` `E.Crystals` (`E` refines mostly into `Low ◈`, tiny pure yield toward `Mid ◈`) and `D.Crystals` (`D` refines into `Low ◈` and begins yielding `Mid ◈`, NOT `High ◈`).

---

## Section C — JavaScript Module Bugs, Missing Wiring & Cross-Module Drift

| # | Module(s) & Line(s) | Exact Issue | Impact | Proposed Fix |
|---|---|---|---|---|
| **C1** | `economy.js L1634–1658` | Builds top `ECON_CFG.lore` + `ECON_CFG.notes` into `content += ...`, then `switch (state.activeSection)` assigns `content = buildXPanel()` (`=`, not `+=`). | Top-level `economy-reference.json` `lore` & `notes` banners are **always wiped** and never render in UI. | Change `content = ...` to `content += ...` on lines `1650–1657` (for non-`points` tabs, or keep `noBench` logic). |
| **C2** | `economy.js L1358` | Reads `mr.species_note` on monster yield cards. `economy-reference.json` was split into `mr.species_lore` and `mr.species_author_note`. | Species notes on the `Dungeon Fees → Yield by Monster Rank` cards **never render**. | Render `mr.species_lore` (always/styled `.econ-lore`) and `mr.species_author_note` (when `showAuthorNotes`), with fallback to `mr.species_note`. |
| **C3** | `economy.js L1317` | Checks `pctVal === "~55–60"` for teal highlight on Net Take-Home row; JSON `L645` was updated to `"~45–50"`. | Final `"Net take-home"` row renders amber instead of teal. | Check `step.step === "Net take-home"` or `/~45–50|~55–60/.test(String(pctVal))`. |
| **C4** | `_WORLD 1.md L769` + `economy.js L24` | `_WORLD 1.md` boot loader omits `points.json`. `economy.js` self-loads from `config/points.json` (Obsidian vault path). | Works only if user copied `points.json` into Obsidian `config/`; easy to miss vs repo `World_Json/`. No AP cap (`3,000 AP/yr`) in `points.json`. | Add `points.json` to `_WORLD 1.md` `BOOT_STEPS` + `cfgDefs`, and merge `ap_cap` from `economy-reference.json` into `points.json`. |
| **C5** | `market.js L614–618` vs `shop.js L162–184, 77–78` | `shop.js` defines `isBMHidden(wsc, tier)` and `isForeignSusp(wsc)` (`L77–78`) but **never calls them** inside `getShopItems()`. | During `ICA Crackdown`, `Fracture Witness`, `Silent Accord`, or `Wartime`, banned black-market/foreign items disappear in `Market` yet **stay purchasable in `Shops`**. | Filter `getShopItems()` with `isBMHidden(ws, layer)` and `(layer === "bm-foreign" && isForeignSusp(ws))` (with optional flag if shop overrides). |
| **C6** | `market.js L688, L739` vs `commissions.js` | `market.js` keeps a duplicate `"Jobs"` tab (`item.commission`) with hardcoded **`"12% processing fee on all completed contracts"`**, bypassing `commissions.js`'s rank-based `getCommFee()` (`12% → 0%`). | Conflicting commission fee rules and two disconnected contract UIs (`Inventory/*` `commission: true` vs `Inventory/Services/Commission/*.md`). | Remove hardcoded `"12%"` string (read `getCommFee(shellState._commOverride)` dynamically) or deprecate `market.js`'s `Jobs` tab in favor of `commissions.js`. |
| **C7** | `world-config.json L98–99` (`Silent Accord`) | Defines `"commission_surge": true` and `"gray_market_bonus": 1.3`, but **no JS module reads either key**. | During `Silent Accord`, `gray_market_bonus: 1.3` does nothing (`GRAY_DISCOUNT` stays `0.65`, i.e., `65%` even when gray market strengthens). | Wire `ws.gray_market_bonus` into `GRAY_DISCOUNT` calculation (`Math.min(1, 0.65 * (ws.gray_market_bonus || 1))` = `0.845`) and display `commission_surge` notice in `commissions.js`. |
| **C8** | `generate.js L20` vs `market.js L42` / `shop.js L34` | `generate.js` writes phase **`"−"`** (`U+2212` minus sign); `market.js`/`shop.js` key `PHASE_MOD` on **`"-"`** (ASCII hyphen). | Generated `"−"` phase items silently evaluate as `1.00×` instead of `0.80×`. | Normalize `"-"` across `generate.js` & `devour-prompts.json`, AND map both `"-"` and `"−"` to `0.80` in `PHASE_MOD`. |
| **C9** | `devour-prompts.json` (`comm_example`) | Example frontmatter uses camelCase **`expiresDate:`**, whereas `comm_output_instructions` specifies snake_case **`expires_date:`**. | AI generator can output inconsistent frontmatter keys (`commissions.js` reads `expires_date`). | Change `expiresDate:` to `expires_date:` in `devour-prompts.json` `comm_example`. |
| **C10** | `region-config.json`, `region-lore.json`, `generate.js`, `devour-prompts.json` | (1) `region-config.json` has `10` entries (includes `Anchor Port`), while `region-lore.json` & `generate.js` have `9` human regions (`region-lore.json` doesn't list Anchor Port cleanly; `Anchor Port` is a port under Solace Meridian); (2) `region-lore.json` / lore cite `"8 great regions"` (legacy count before `Esten Province`); (3) `generate.js` / `devour-prompts.json` spell **`"Iron-Sand Sultanate"`**, while `WORLD.md` / `region-lore.json` / Batch 09 lore spell **`"Iron-Sands Sultanate"`**; (4) `region-config.json` `trade_routes[r][r]` self-cost is `0` while `route[A][B]` symmetric `10×10` has no directional tariff asymmetry. | Minor region-lookup / flavor inconsistencies across tabs. | Standardize spelling (`Iron-Sands` vs `Iron-Sand`), clarify `Anchor Port` as special trade hub vs sovereign region, and update `"8 great regions"` → `"9 regions"` if Esten is canonical. |
| **C11** | `economy.js` vs `_WORLD 1.md` | `_WORLD 1.md L235` initializes `DEVOUR.state.showUSD = false` & `economy.js L18` reads `shellState.showUSD`, but `_WORLD 1.md` has **no USD toggle button in the shell** (`showUSD` only toggles inside `market.js` & `commissions.js` locally; `economy.js` & `shop.js` have no USD button of their own!). | Users in `Economy` or `Shops` tabs cannot toggle `$ USD` display unless they first visit `Market` and click `$ OFF`. | Add a global USD toggle pill to `_WORLD 1.md` Dev Tools or header controls (or add local `$` buttons inside `economy.js` and `shop.js`). |
| **C12** | `market.js L336` / `shop.js L399` | Both apply `GRAY_DISCOUNT = 0.65` (`35%` discount) **only** when `item.market_legal && item.market_gray`, ignoring `gray_only` items (`starting_value` already manual) and applying a flat `0.65` everywhere instead of `economy-reference.json`'s `60–75%` (`F–D` supplements) / `25–35%` discount (`65–75%`, D cores). | Gray-only items get no discount indicator, and all legal+gray goods share a flat `0.65`. *(Minor design choice, document for clarity.)* | Clarify in `devour-prompts.json` that `gray_only` items bake gray pricing into `starting_value`, whereas `legal+gray` items derive gray price at `×0.65`. |

---

## Section D — Programmed Economy vs. Written Lore Contradictions (Batch 09)

Cross-referencing `02_Economy_and_Currency_Complete_Comparison.md` against `economy-reference.json`, `currency-reference.json`, `points.json`, `devour-prompts.json`, and JS modules reveals these concrete canon divergences:

1. **Dual `Commission` Fee Structure (Flat `12%` in Lore vs. Tiered `12% → 0%` in JSON/JS):**
   - `World/(world) WORLD.md` (`L1005–1025`) states Commission takes a flat **`12%`** (*"non-negotiable"*) across all ranks except `Sovereign` (waived).
   - `economy-reference.json` (`L611–619, L974–1022`) & `commissions.js` use a graduated scale: `12%` (`Open/Listed`) → `11%` (`Verified`) → `10%` (`Recognized`) → `9%` (`Notable`) → `8%` (`Distinguished`) → `6%` (`Renowned`) → `0%` (`Sovereign`).
   - **Meanwhile**, `economy-reference.json L1027` (`commission_revenue_model`) still computes platform revenue using **`"12% average blended fee rate"`** (`9–14B ₵` on `80–120B ₵` volume), and `market.js L739` + `commissions.js L461` copy still repeats the `"12% fee"` prose!
   - **Proposed Change:** Decide whether tiered fees (`12% → 6%`) or flat `12%` (`0%` Sovereign) is canon; align `WORLD.md`, `commissions.js L461`, `market.js L739`, and `commission_revenue_model` to one model.
2. **Written Lore Sample Commission Rewards vs. `devour-prompts.json` Guidelines (`10×–100×` Gap at D/C-Rank):**
   - `World/(world) WORLD.md L1073–1105` & `currency-reference.json` cite real Commission board postings: `Pale Hollow` pest clearance = **`2,000 ₵`**, `Ashroot Moss` (`E/D`) = **`8,000 ₵`**, `Tame Emberscale Hawk` (`D`) = **`60,000 ₵`** (`6 Low ◈`), `Off-record escort` (`C`) = **`140,000 ₵`** (`14 Low ◈`).
   - Meanwhile `devour-prompts.json` (`comm_reward_guidelines`) demands **`F: 3k–300k`**, **`E: 50k–8M`**, **`D: 150k–50M`**, **`C: 600k–300M ₵`**! At **`60k ₵`** (`D taming`) and **`140k ₵`** (`C escort`), those canonical `WORLD.md` sample bounties pay **less than a single average C-rank dungeon run (`298.9k ₵`)** and **`4×–20×` below** `devour-prompts.json` minimums!
   - **Proposed Change:** Either update `WORLD.md`'s 4 sample bounties (`60k → 1.5M–3M ₵`, `140k → 3M–10M ₵`) + `currency-reference.json` examples to match the calibrated dungeon-yield economy, OR scale down `comm_reward_guidelines` (remembering `commission_revenue_model` assumes `80–120B ₵` volume, which supports the higher JSON numbers).
3. **Academy Points (`AP`) Cap Absence in Written `(ACA)` / `(world) LMCA updated.md`:**
   - Written academy documents (`ACA`, `LMCA updated`) specify no annual AP cap, yet `economy-reference.json L814–823` adds an invented `[assumption]` cap of **`1,500 AP/semester` (`3,000 AP/year` = `18,000 ₵`)**, covering `35.7%` of `50,400 ₵` Tier-0 fees. Notice also **`points.json`** (which feeds the Economy UI!) **omits this `ap_cap` entirely**, and `Chapter 13` / `points.json` `Benefactor AP grant` explicitly says **`"unlimited ceiling"`** (`points.json L62`), directly contradicting a universal `3,000 AP/yr` hard cap!
   - **Proposed Change:** Specify whether the `1,500 AP/sem` cap applies strictly to *quota/job earnings* while Benefactor grants/Apex multipliers remain uncapped (preserving narrative stratification), and add the agreed cap rule into `points.json` and `ACA`/`LMCA updated`.
4. **`DNG Supplement.md` Monster Core vs. `economy-reference.json` Core Pricing (Especially C–B Ranks):**
   - `World/(DNG) Supplement.md` lists `F core: 180–220 ₵` (`80–300 ₵` in JSON), `E core: 1,400–2,200 ₵` (`1,500–6,000 ₵` in JSON), **`D core: 8,000–12,000 ₵`** (`3,000–20,000 ₵` in JSON), **`C core: 35,000–55,000 ₵`** (`20,000–150,000 ₵` in JSON), **`B core: 180,000–250,000 ₵`** (`500,000–3,000,000 ₵` in JSON — **`2.8×–12×` higher in JSON!**), and `A core: 800,000–1,200,000 ₵` (`Mid ◈+ = 1,000,000+ ₵`, up to tens of millions in JSON).
   - **Proposed Change:** Harmonize `(DNG) Supplement.md` `B` & `A` monster core prices upward to `economy-reference.json` (which was calibrated to sustain D/C/B Corebearer annual incomes), OR treat Supplement's table as *standard commercial base* vs `economy-reference`'s full species range.
5. **Supplement Gray-Market Price (`60–75%` vs `Black Market 3×–10×`):**
   - `economy-reference.json` puts legal vs gray supplements at a **`25–40%` discount (`60–75%` of legal price)** due to adulteration/lack of oversight (`devour-prompts.json` & `market.js L55` `0.65`).
   - Meanwhile `(DNG) Supplement.md L431` states restricted/gray/black supplements can spike to **`3×–10×`** legal rates (matching *unlicensed contraband scarcity* rather than *cheap knockoffs*).
   - **Proposed Change:** Distinguish **adulterated gray knockoffs (`0.60–0.75×`, inferior purity)** vs **restricted C/B-grade stolen institutional stock (`3×–10×`, `bm-high` / `bm-critical`)** across both lore and JSON.
6. **Earth Dungeon Ceiling (`Tier 0–4` vs `Tier 0–7`) & Crystal Tier Sources:**
   - `currency-reference.json` anchors **`High-grade ◈`** to **`Tier-3/4 dungeons`** and **`Standard ▣ Core`** to **`Tier-3+ boss dungeons`**, assuming Earth tops out at `Tier-4` (matching `(DNG) Dungeon System.md` and `economy-reference.json L587` `Tier-4+ National Operation`), whereas `World/011` and `(World) Dungeon System.md` include `Tier-5–7` on Earth.
   - **Proposed Change:** Resolve Batch 09 canon question #5 (`Tier 0–4` Earth ceiling vs `Tier 5–7`); if Earth caps at `Tier 4`, `currency-reference.json` aligns cleanly; if `Tier 5–7` remain on Earth, update `dungeon_entry_fees` and `essence_crystals` source tiers.
7. **Civilian Wages, Housing & `LMCA.js` Empty Shell:**
   - Written lore contains zero baseline civilian or Dormant wages (`credits`), whereas `economy-reference.json` establishes `Civilian: 6,000 ₵/yr` (`16 ₵/day`, rent `300–600 ₵/mo`) and `Dormant: 20,000–25,000 ₵/yr` (`55–70 ₵/day`, rent `800–1,500 ₵/mo`). If adopted as canon, fold those back into `(Core) Rank Visualization.md` / `WORLD.md` (fixing `F-rank` vs `Dormant` housing contradictions simultaneously).

---

## Section E — Prioritized Implementation Checklist (When Author Approves Edits)

1. **Immediate Zero-Decision Bug Fixes:**
   - Fix `B-rank weapon` (`18–25 Mid ◈`) & `High-grade ◈ in ▣` (`0.2 ▣`) in `currency-reference.json`.
   - Fix `c >= 10000` (`High Crystal`) check in `market.js`, `shop.js`, `commissions.js`.
   - Remove `RANK_MULT` from `shop.js calcPrice()`, add `isBMHidden` / `isForeignSusp` to `getShopItems()`.
   - Normalize Unicode `"−"` / ASCII `"-"` phase in `generate.js` & `PHASE_MOD`.
   - Fix `economy.js` banner overwrite (`content +=`), `species_lore` rendering, `"~45–50"` teal match, and `expires_date:` typo in `devour-prompts.json`.
2. **Spreadsheet Sync Pass (Programmatic Regeneration):**
   - Author confirms `D` (`10%` vs `11%`) and `C` (`9%` vs `10%`) commission rates, deduplication of `transport`/`insurance`/`gear repair`, and `B-rank gross_low` / `living_cost_breakdown` housing & food fixes.
   - Regenerate `annual_net`, `annual_spendable`, `annual_spendable_calculated`, `operational_expenses`, `weapon_replacement_fund_annual`, `_audit_note`, and a single synced `real_world_benchmarks`.
3. **Canon Decisions Required From Author Before Editing Lore:**
   - Commission fee model (`Flat 12%` vs `Tiered 12% → 6%`).
   - Sample commission bounty sizes (`60k–140k ₵` in `WORLD.md` vs `150k–300M ₵` in `devour-prompts.json`).
   - Core prices at `C–B` (`DNG Supplement` vs `economy-reference.json`).
   - `LMCA AP` `3,000/yr` cap exception rules (Benefactor grants vs earned quota/work).
   - Global `$ USD` toggle placement and `Void Shard (✦)` `1,000 ▣` provisional lock status.
