# Complete Economy Technical & World Reference (System Code + JSON + Prompts)

> **Scope:** Exhaustive reference synthesized from the programmed economy in `_WORLD 1.md`, `World_Json/*.json` (`currency-reference.json`, `economy-reference.json`, `points.json`, `region-config.json`, `region-lore.json`, `world-config.json`, `shops-config.json`, `devour-state.json`), `devour-prompts.json`, `lmca_data.json`, and `Sub-js/*.js` (`economy.js`, `market.js`, `shop.js`, `commissions.js`, `generate.js`, `regions.js`, `LMCA.js`, and stub modules), cross-mapped against Batch 09 written lore (`02_Economy_and_Currency_Complete_Comparison.md`).  
> **Audit Companion:** Every bug, stale mirror, double-counted deduction, JS/JSON conflict, and lore contradiction flagged with `[AUDIT]` below is documented in full with proposed fixes in `04_Economy_Contradictions_and_Proposed_Changes.md`.

---

## 1. System Architecture & Runtime Wiring

### 1.1 Dashboard Shell & File Mapping
- **Host Note:** `_WORLD 1.md` (`v3.2`, `835` lines) renders inside Obsidian via DataviewJS under a global `DEVOUR` namespace.
- **Repository vs. Obsidian Vault Path Mapping:**
  - Modules in repo `Sub-js/*.js` map to Obsidian runtime `System/modules/*.js`.
  - Configs in repo `World_Json/*.json` map to Obsidian runtime `config/*.json`.
  - Root JSON files (`devour-prompts.json`, `lmca_data.json`, `prowess_config.json`) load from the vault root.
- **Boot-Loaded JSON Configs (`_WORLD 1.md L555–578, L769–799`):**
  - `world-config.json` → `DEVOUR.cfg.world` (required; boot aborts if missing)
  - `economy-reference.json` → `DEVOUR.cfg.economy`
  - `region-config.json` → `DEVOUR.cfg.regions` (required; boot aborts if missing)
  - `currency-reference.json` → `DEVOUR.cfg.currency`
  - `assets-cache.json` → `DEVOUR.cfg.assets`
  - `shops-config.json` → `DEVOUR.cfg.shops`
  - `region-lore.json` → `DEVOUR.cfg.regionLore`
  - `region-assets-cache.json` → `DEVOUR.cfg.regionAssetsCache`
  - **Self-Loaded (Not in `_WORLD 1.md` boot list):** `points.json` is asynchronously loaded by `economy.js L22–45` (`config/points.json`, `Config/points.json`, `Meta/config/points.json`, `Meta/Config/points.json`). `[AUDIT: fails if Vault uses repo path World_Json/points.json.]`
- **Session State Persistence (`devour-state.json`):**
  - Persists `_wsOverride`, `_clrOverride`, `_commOverride`, `activeModule`, and `showAuthorNotes`. Current repo snapshot: `activeModule: "market"`, `_commOverride: "Notable"`, `showAuthorNotes: true`.

### 1.2 Tabbed Module Inventory
| Tab ID | Module File | Status | Primary Data / Purpose |
|---|---|---|---|
| `market` | `System/modules/market.js` (`v7.0`, `885` L) | Active | Reads `Inventory/<Category>/(<Sub>/)*.md`, computes live regional/world-state/black-market pricing, exports `DEVOUR._sharedItems`. |
| `commissions` | `System/modules/commissions.js` (`v1.0`, `740` L) | Active | Reads `Inventory/Services/Commission/*.md`, gates board by `visibility_rank`, applies `getCommFee(commRank)` net deductions. |
| `regions` | `System/modules/regions.js` (`2,395` L) | Active | Renders human region cards, SVG emblems/maps, academies, guilds, corps, bloodlines from `region-lore.json` & `region-assets-cache.json`. |
| `economy` | `System/modules/economy.js` (`v4.0`, `1,790` L) | Active | Dynamic renderer/editor for Currency Tiers, Conversions (`propagateRateChange`), Corebearer Wages, Dungeon Fees/Yield, Reference tables, & LMCA Points. |
| `shop` | `System/modules/shop.js` (`v2.1`, `867` L) | Active | Vendor store manager backed by `shops-config.json` & `DEVOUR._sharedItems`. `[AUDIT: calcPrice contains obsolete RANK_MULT multiplier.]` |
| `generate` | `System/modules/generate.js` (`v2.0`, `962` L) | Active | AI prompt assembly (`devour-prompts.json` + `prowess_config.json`) writing Markdown notes into `Inventory/`. |
| `dungeons`, `guilds`, `factions`, `calendar` | `System/modules/*.js` (`4` L each) | Stub | Placeholder `"Module X — Coming soon."` |
| *(External)* `LMCA` | `Sub-js/LMCA.js` (`1,592` L) + `lmca_data.json` | Separate Tracker | Student registry (`lmca_ap`, tracks, rankings). AP Panel tab (`L1466–1472`) is a `"UNDER CONSTRUCTION"` shell. |

---

## 2. Currency Hierarchy & Conversion System

### 2.1 Canonical Programmed Denominations (`currency-reference.json`)
All values anchor to **Credits (`₵`)**. Current live anchor: `1 ₵ = $0.50 USD` (`credit_usd = 0.5`).

| Code | Name | Symbol | Rank Tier | Credit Value (`₵`) | USD Equiv (`$0.50/₵`) | Status / Notes |
|---|---|---|---|---|---|---|
| `CRED` | Credits | `₵` | `F – E` | `1 ₵` | `$0.50` | Everyday civilian, Dormant & low-rank unit. |
| `AP` | Academy Points | `AP` | Academy (`LMCA`) | `6 ₵` *(locked)* | `$3.00` | LMCA internal scrip only. Non-transferable externally; cannot be freely converted to Credits (`points.json L13–14`). |
| `LOW◈` | Low-grade Essence Crystal | `Low ◈` | `D – C` (`Tier-1/2`) | `10,000 ₵` | `$5,000` | Primary entry/mid-tier crystal unit (`10,000` Credits). |
| `MID◈` | Mid-grade Essence Crystal | `Mid ◈` | `C – B` (`Tier-2/3`) | `1,000,000 ₵` | `$500,000` | `= 100 Low ◈`. Standard corporate/institutional trade unit. |
| `HIGH◈` | High-grade Essence Crystal | `High ◈` | `B – A` (`Tier-3/4`) | `100,000,000 ₵` | `$50,000,000` | `= 100 Mid ◈ = 10,000 Low ◈ = 0.2 ▣`. `[AUDIT: dungeon_cores.examples erroneously states 0.0002 ▣.]` |
| `CORE▣` | Dungeon Core | `▣` | `A – S` (`Tier-3+ boss`) | `500,000,000 ₵` | `$250,000,000` | `= 5 High ◈ = 500 Mid ◈ = 50,000 Low ◈`. National-level strategic reserve unit; individually ICA-tracked. |
| `VOID✦` | Void Shard | `✦` | `S – SSS (Middle Realms)` | `500,000,000,000 ₵` *(`provisional`)* | `$250B` *(`provisional`)* | **`provisional_only: true`**, `locked: true`. Anchored internally as `1 ✦ = 1,000 ▣`; not yet in Earth circulation. |

### 2.2 Live Config Propagation vs. Hardcoded Module Display (`economy.js` vs `market.js` / `shop.js` / `commissions.js`)
- **`economy.js L126–169` (`propagateRateChange`):** Editing `CRED_USD`, `AP`, `LOW◈`, or `CORE▣` updates `currency-reference.json` and `economy-reference.json` (`credit_usd_equivalent`, `ap_credit_rate`, `MID◈ = 100 × LOW◈`, `HIGH◈ = 10000 × LOW◈`).
- **Display Formatting in `market.js L139–165`, `shop.js L129–155`, `commissions.js L67–95`:**
  - `< 10,000`: `"credits"`
  - `10,000` to `499,999,999`: `c = raw / 10,000`; displays Low / Mid / High Crystal `[AUDIT: High Crystal check uses c >= 1000 (10M ₵) instead of c >= 10000 (100M ₵), mislabeling 10M–99.9M ₵ as High Crystal!]`
  - `>= 500,000,000`: `cores = raw / 500,000,000` (`"Core"`). `Void Shard (✦)` formatting is not implemented.
  - USD display multiplies by hardcoded `0.50` rather than `CURR_CFG.credit_usd`.

### 2.3 Parallel In-World Value Scales (From Written Lore — Batch 09)
- **Earth Monetary Scale:** `₵`, `◈`, `▣`, `AP`.
- **Cultivation / Off-Earth Scales (Not Coded in JSON/JS):**
  - **`Accord` Standard (`Cultivation_System_Complete.md`):** Cosmic/Higher-Realm asset valuation (`Accord` base → `1,000 High-Accord` → `10^15 Mega-Accord`, plus *Accord Stones*, *Origin Essence Ingots*, *Dimensional Core Shards*).
  - **Essence Unit (`EU`) / Origin Crystals / `rank_value`:** Biological advancement & non-monetary cultivation exchange (`~2–5 EU` per Core conversion scale in `Rank System Complete`). `[AUDIT: Batch 09 notes four incompatible EU scales across written lore.]`

---

## 3. Macroeconomic Structure & Income Pipeline

### 3.1 Baseline Assumptions (`economy-reference.json`)
- **Active Run Cadence:** `3 runs/week × 48 working weeks = 144 runs/year` across active Corebearer hunting ranks (`F–C`).
- **Two-Stage Deduction Order ("Entry-First Formula"):**
  1. **Run-Level Net Take-Home:**
     $$\text{Annual Net} = (\text{Gross} - \text{Annual Entry Fees}) \times (1 - r_{\text{comm}}) \times (1 - r_{\text{ICA}}) \times (1 - r_{\text{overhead}}) \times (1 - r_{\text{tax}}) \times (1 - r_{\text{healing}})$$
     Where $r_{\text{ICA}} = 0.05$, $r_{\text{overhead}} = 0.10$, $r_{\text{tax}} = 0.15$ (`10%` national + `5%` regional placeholder, range `2–15%`), $r_{\text{healing}} = 0.05$.
  2. **Post-Living Discretionary Spendable:**
     $$\text{Spendable} = (\text{Annual Net} - \text{Annual Living Cost}) \times (1 - r_{\text{op\_exp}})$$

### 3.2 Complete Rank-by-Rank Income, Living, Operational & Spendable Table
*(Exact verified values computed from `economy-reference.json` entry-first chain; `[AUDIT]` flags stale mirror fields where the file's own notes/benchmarks haven't been re-synced.)*

| Rank / Tier | Gross Annual (`₵`) | Entry Fees/Yr | Comm. Cut | Take-Home Multiplier | Net Annual (`₵`) | Living Cost/Yr | Post-Living Op % | Spendable Annual (`₵`) *(Computed Entry-First)* | Notes / Status |
|---|---|---|---|---|---|---|---|---|---|
| **Civilian** | `6,000` *(`16/day`, `500/mo`)* | `0` | — | — | `6,000` *(gross benchmark)* | `2,400–4,800` food; `3,600–7,200` rent | — | Cannot save `50k` for E-supp in 2 yrs | Baseline unskilled wage. |
| **Dormant** | `20,000–25,000` *(`55–70/day`)* | `0` | — | — | `20,000–25,000` | `800–1,500/mo` housing | — | Exceeds F-rank spendable low | Porter, processor, enforcer, laborer. |
| **F-Rank** | `246,000–360,373` | `86,400` (`600/run`) | `12%` (`Open/Listed`) | `0.607549` | `96,967–166,456` | `75,600` | `63%` | **`7,906–33,617`** | `[AUDIT: spendable_calculated & benchmarks stale]` |
| **E-Rank** | `3,482,068–5,695,452` | `216,000` (`1,500/run`) | `12%` | `0.607549` | `1,984,342–3,329,112` | `678,000` | `58%` | **`548,664–1,113,467`** | `[AUDIT: spendable_calculated & benchmarks stale]` |
| **D-Rank** | `9,145,479–15,138,630` | `1,440,000` (`10k/run`) | `11%` *(`AUDIT: Recognized=10%`)* | `0.614453` | `4,734,764–8,417,358` | `1,170,000` | `51%` | **`1,746,734–3,551,205`** | Requires ICA Basic License. |
| **C-Rank** | `36,484,932–53,608,219` | `10,800,000` (`75k/run`) | `10%` *(`AUDIT: Notable=9%`)* | `0.621357` | `15,959,878–26,599,797` | `6,000,000` | `24%` | **`7,569,508–15,655,845`** | Entry typically contract-covered; ICA Restricted License. |
| **B-Rank** | `29,411,765–77,941,176` | `0` (Contracted) | `8%` (`Distinguished`) | `0.635165` | `18,681,750–49,506,637` | `6,000,000` *(food `0`)* | `23%` | **`9,764,948–33,500,111`** | `[AUDIT: B gross_low 29.4M < C gross_low 36.5M]` |
| **A-Rank** | `191,176,471–573,529,412` | `0` (Contracted) | `6%` (`Renowned`) | `0.648973` | `124,071,188–372,213,563` | `60,000,000` | `20%` | **`51,256,950–249,770,850`** | State artificer support & political contracts. |
| **S-Rank** | `null` | `null` | `0%` (`Sovereign`) | — | `null` | `null` | — | *Territory, cities, sovereign concessions* | Effectively incalculable in Credits (`8` Sovereign members). |

### 3.3 Living Cost Breakdown & Operational Allocation (`economy-reference.json`)
| Rank | Housing/Yr (`Mo`) | Food/Yr (`Mo`) | Supplements/Yr | Insurance/Yr | Guild Dues/Yr | Transport/Yr | Misc/Yr | Total Living/Yr | Op Budget (`Low`) | Gear Repair (`%`) | Transport (`%`) | Weapon Fund (`%`) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **F** | `66k` (`5.5k`) | `3.6k` (`300`) | `2.4k` | `1.2k` | `900` | `600` | `900` | **`75,600`** | `13,461` *(`13,554` json)* | `20%` | `5%` | `75%` (`10,096` / `10,165`) |
| **E** | `66k` (`5.5k`) | `42k` (`3.5k`) | `228k` | `114k` | `85.5k` | `57k` | `85.5k` | **`678,000`** | `757,678` *(`759,454` json)* | `15%` | `5%` | `80%` (`606,142` / `607,563`) |
| **D** | `480k` (`40k`) | `330k` (`27.5k`) | `144k` | `72k` | `54k` | `36k` | `54k` | **`1,170,000`** | `1,818,030` *(`1,762,255` json)* | `10%` | `5%` | `85%` (`1,545,325` / `1,497,917`) |
| **C** | `1.08M` (`90k`) | `720k` (`60k`) | `1,678,560` | `839,280` | `629,460` | `419,640` | `633,060` | **`6,000,000`** | `2,390,371` *(`2,211,416` json)* | `8%` | `5%` | `87%` (`2,079,623` / `1,923,932`) |
| **B** | `2.16M` (`180k`) | `0` *(contract)* | `1.68M` | `840k` | `630k` | `420k` | `270k` | **`6,000,000`** | `2,916,803` *(`2,916,802` json)* | `5%` | `5%` | `90%` (`2,625,122`) |
| **A** | `1.32M` (`110k`) | `480k` (`40k`) | `23.28M` | `11.64M` | `8.73M` | `5.82M` | `8.73M` | **`60,000,000`** | `12,814,238` *(`12,814,237` json)* | `3%` | `5%` | `92%` (`11,789,098`) |

> `[AUDIT]`: `insurance`, `transport`, and `gear repair` are currently duplicated across the pre-net chain (`5%` healing/insurance + `10%` overhead), `living_cost_breakdown`, and post-living `operational_expenses`. Housing & food curves also show inverted scaling at `F/E`, `C`, and `A` relative to `cost_of_living`.

### 3.4 Dungeon Entry Fees, Monster Yield & Licensing (`economy-reference.json`)
| Tier / Monster Rank | Entry Fee / Run | Core Price (`Common` base) | Parts Yield | Avg Total / Kill | Kills / Run (Avg / Top) | Annual Gross (`144` runs avg / top) | ICA Licensing |
|---|---|---|---|---|---|---|---|
| **Tier-0** (Academy) | `200–500 ₵` | — | — | — | — | — | Enrolled student + Salvage quota |
| **F / Tier-1** (Public) | `400–800 ₵` | `80–300 ₵` | `25–90 ₵` (`30%`) | `155 ₵` | `12` / `20` | `267,840 ₵` / `1,123,200 ₵` | None |
| **E / Tier-1** (High Node) | `1,000–2,000 ₵` | `1,500–6,000 ₵` | `420–1,680 ₵` (`28%`) | `2,800 ₵` | `10` / `18` | `4,032,000 ₵` / `19,906,560 ₵` | None |
| **D / Tier-2** | `10,000 ₵` (`1 Low ◈`) | `3,000–20,000 ₵` | `750–5,000 ₵` (`25%`) | `9,375 ₵` | `8` / `14` | `10,800,000 ₵` / `50,400,000 ₵` | ICA Basic License (Gray `−25–35%`) |
| **C / Tier-3** | `50k–100k ₵` (`5–10 Low ◈`) | `20,000–150,000 ₵` | `4,400–33,000 ₵` (`22%`) | `59,780 ₵` | `5` / `9` | `43,041,600 ₵` / `237,168,000 ₵` | ICA Restricted License (mostly pre-sold) |
| **B** | Included in contract | `500,000–3,000,000 ₵` | `100,000–600,000 ₵` (`20%`) | `null` | `null` | Operational / Named | ICA Authorization (Classified) |
| **A+ / Tier-4+** | ICA Authorization Only | `Mid ◈+` (`S`: never trades) | Classified | `null` | `null` | Strategic asset transfer | ICA Sovereign Authorization |

- **Species Rarity Modifiers (Monster Cores, `economy-reference.json L764–788`):** `Common ×1.0`, `Uncommon ×1.5`, `Rare ×3.0`, `Apex ×8.0`. `[AUDIT: devour-prompts.json Creatures uses Apex ×80, Mythic ×200.]`
- **Healing & Regeneration Thresholds (`economy-reference.json L326–369`):**
  - `F`: Slow regen (`2–6h` cuts, `14–30d` fractures); consumables useful (`50–150 ₵`).
  - `E`: Fast (`15–30m` cuts, `3–7d` fractures); consumables situational (`2,000–5,000 ₵`).
  - `D`: Deep wounds `1–3h` *(prose notes also say `<100s` in `regen_author_note`)*, fractures `24–48h`, minor digit regen `3–5d`; **healing consumables obsolete (`5%` is catastrophic insurance)**.
  - `C`: Flesh closure `60–120s`, full limb `48–72h`.
  - `B`: Tissue `~1 cm/s`, full limb `4–6h`.
  - `A`: Visceral `10–15m`, skeletal/limb `1–2h`.

---

## 4. Runtime Pricing Engine, World States & Regions

### 4.1 Item Pricing Formula (`market.js L190–209` vs `shop.js L108–127`)
In **`market.js` (authoritative per `devour-prompts.json`)**, `starting_value` already encodes the rank-calibrated Common baseline:
$$\text{Price}_{\text{market}} = \text{round}\Big(\text{SV} \times M_{\text{phase}} \times M_{\text{rarity}} \times M_{\text{route}} \times M_{\text{scarcity}} \times M_{\text{world\_flux}} \times \left(1 + \frac{\text{shopMod}}{100}\right) \times M_{\text{bm}} \times M_{\text{bm\_flux}}\Big)$$
- If `black_market_tier === "bm-critical"`: $\text{Price} = \max(\text{Price}, 5,000,000)$.
- **Gray Discount Display:** Items with **both** `market_legal: true` and `market_gray: true` display an additional gray-market quote at `rawLocal × 0.65` (`GRAY_DISCOUNT = 0.65`).
- **`[CRITICAL BUG in shop.js L108–126]`:** `shop.js` still injects `RANK_MULT` (`F:1, E:8, D:60, C:500, B:4000, A:25000, S:180000, SS:1500000, SSS:12000000`) on top of `starting_value`, inflating identical items by `8×` to `12,000,000×`.

### 4.2 Implemented Modifier Tables (`market.js` / `shop.js` / `world-config.json` / `region-config.json`)
- **Phase Modifiers (`PHASE_MOD`):** `"-": 0.80`, `"": 1.00`, `"+": 1.25`, `"++": 1.50`, `"+++": 2.00`. `[AUDIT: generate.js emits Unicode minus "−", failing PHASE_MOD lookup.]`
- **Rarity Modifiers (`RARITY_MOD`):** `Common 1.0`, `Uncommon 1.5`, `Rare 3.0`, `Epic 6.0`, `Legendary 15.0`, `Unique 40.0`, `Mythic 100.0`. *(Note: Artifacts omit Common and set `starting_value` at Uncommon baseline directly; Creatures prompt rules cite `Apex ×80 / Mythic ×200`, unimplemented in JS.)*
- **Black Market Tier Multipliers (`BM_MULT`):** `bm-low` (Street) `×1.30`, `bm-mid` (Mid) `×1.60`, `bm-high` (Deep) `×2.20`, `bm-critical` (Core Trade) `×3.50` (`floor 5,000,000 ₵`), `bm-foreign` (Foreign Zone) `×2.80`.
- **Trade Route Distance (`ROUTE_MUL`):** Distance `0: 1.00`, `1: 1.10`, `2: 1.30`, `3: 1.60`, `4: 2.00`, `5: 2.60`.
  - Symmetric `10×10` distance matrix in `region-config.json` covers `9` human regions + `Anchor Port` (unknown/foreign routes default to cost `3` → `1.60×`).
  - **`tunnel_benefit_pairs` (`6` pairs):** Subtracts `1` from matrix cost, clamped to `>= 1` (`Aethelgard–Mordant`, `Aethelgard–Argent-Palar`, `Argent-Palar–Orenthellion`, `Argent-Palar–Vexton`, `Fenner–Mordant`, `Mardu–Mordant`).
  - **`sea_only_pairs` (`4` pairs):** Flagged `"Sea Only"` (`Fenner–Mardu`, `Fenner–Aethelgard`, `Mardu–Aethelgard`, `Solace–Vexton`).
  - **`prime_bridge_pairs` (`1` pair):** Flagged `"Prime-Bridge"` (`Orenthellion–Vexton`).
- **Regional Export Scarcity (`SCARCITY`, applied only when `origin !== viewRegion`):** `Mordant Dominion 1.15`, `Solace Meridian 1.12`, `Argent-Palar 1.08`, `Anchor Port 1.20` (all others `1.00`).
- **7 World States (`world-config.json`):**
  1. **Stable** (`#4a9a4a`): All flux `1.0`.
  2. **Wartime** (`#cc7a00`): `Weapons 1.8`, `Armor 1.8`, `Consumables 1.5`, `Supplements 1.4`, `Creatures 2.0`, `Services 2.0`, `Information 2.5`; **`foreign_suspended: true`**.
  3. **Dungeon Break** (`#cc2200`): `Materials 0.6`, `Crystals 0.7`, `Cores 0.75`, `Creatures 3.0`, `Services 2.5`, `Consumables 2.0`, `Equipment 1.6`.
  4. **ICA Crackdown** (`#4a8fff`): Hides `bm-low`, `bm-mid`; **`bm-high ×3.0`, `bm-critical ×5.0`, `bm-foreign ×3.5`**.
  5. **Economic Collapse** (`#888888`): `Crystals 2.5`, `Artifacts 2.0`, `Information 1.8`, `Consumables 1.7`, `Supplements 1.6`.
  6. **Fracture Witness** (`#9040cc`): Hides `bm-low`; `bm-mid ×2.0`, `bm-high ×3.5`, `bm-critical ×4.0`, `bm-foreign ×2.5`; `Materials 0.5`, `Crystals 0.6`, `Services 3.0`, `Information 4.0`, `Consumables 2.5`, `Equipment 2.0`, `Weapons 2.2`, `Armor 2.2`.
  7. **Silent Accord** (`#cc44ff`): Hides `bm-low`, `bm-mid`; `bm-high ×4.0`, `bm-critical ×6.0`, `bm-foreign ×3.0`; `Artifacts 3.0`, `Information 5.0`, `Services 2.5`, `Crystals 1.8`, `Weapons 1.5`; flags `commission_surge: true`, `gray_market_bonus: 1.3` *(both unused by current JS modules)*.

---

## 5. Commission Board Economics (`commissions.js` + `economy-reference.json` + `devour-prompts.json`)

### 5.1 Rank Tiers, Fees & Macroeconomics
- **Platform Age & Scope:** Operating `~400 years`; `286,248` total members (`286,240` fee-paying + `8` Sovereign). Estimated gross transaction volume **`80–120 billion ₵/year`**, generating **`9–14 billion ₵/year`** at blended `12%` fee.
- **Rank Hierarchy (`economy-reference.json L974–1022`, applied dynamically in `commissions.js`):**
  - `Open` (`200,000` members, **`12%`** fee) → `Listed` (`60,000`, **`12%`**) → `Verified` (`20,000`, **`11%`**) → `Recognized` (`5,000`, **`10%`**) → `Notable` (`1,000`, **`9%`**) → `Distinguished` (`200`, **`8%`**) → `Renowned` (`40`, **`6%`**) → `Sovereign` (`8`, **`0%`**).
- **`[AUDIT]`:** `market.js L739` Jobs tab hardcodes a flat `12% processing fee` banner rather than reading `commission_ranks`.

### 5.2 Contract Reward Calibration (`devour-prompts.json`)
| Rank | Low Danger (`₵`) | Moderate (`₵`) | High (`₵`) | Extreme (`₵`) | Notes / Modifiers |
|---|---|---|---|---|---|
| **F** | `3,000–8,000` | `10,000–25,000` | `30,000–80,000` | `100,000–300,000` | Multipliers: Bounty/Clearance `×1.0`, Collection/Retrieval `+20–50%`, Escort `+30–60%`, Taming `+50–100%`, Classified `×2–5`. |
| **E** | `50,000–100,000` | `150,000–500,000` | `600,000–2,000,000` | `2,500,000–8,000,000` | Exceeds `28k avg / 138k top` E-run yield. |
| **D** | `150,000–400,000` | `500,000–2,000,000` | `3,000,000–10,000,000` | `15,000,000–50,000,000` | Exceeds `75k avg / 350k top` D-run yield. |
| **C** | `600,000–2,000,000` | `3,000,000–10,000,000` | `15,000,000–50,000,000` | `80,000,000–300,000,000` | Exceeds `298.9k avg / 1.65M top` C-run yield. |
| **B** | Standard: `50M–200M` | — | `300M–1,000M` | `1,000M+` (`1B+`) | Anchored above B-rank spendable (`~10M–33.5M/yr`). |
| **A** | `500,000,000–10,000,000,000+ ₵` across all danger bands; often partially non-monetary (`Renowned`–`Sovereign` min). |
| **S** | `reward_classified: true`; political/sovereign concessions only (`Sovereign` visibility). |

---

## 6. Academy Points (`AP`) & Institutional Economy (`points.json` + `economy-reference.json`)

- **System:** `lmca_ap` — Lord Markham Corebearer Academy (`Oakhaven, Kest — Aethelgard Reach`).
- **Locked Internal Rate:** **`1 AP = 6 ₵`** (`$3.00 USD`). Cannot be transferred, sold, or cashed out externally (`points.json L13–14`).
- **Hard Accumulation Caps (`economy-reference.json L814–822`):** **`1,500 AP/semester`** (`9,000 ₵` value) and **`3,000 AP/year`** (`18,000 ₵` value) — designed to cover `35.7%` of `50,400 ₵` (`144 × 350 ₵`) annual Tier-0 entry costs. *(Note: `lmca_data.json` stores individual student balances `lmca_ap`, but `points.json` omits the cap field.)*
- **Earn Rates (`points.json L18–68`):**
  - *Kills:* F `1 AP`, E `3 AP`, D `8 AP`, C `20 AP`, B+ `Special assessment`.
  - *Dormant Academy Jobs:* Ichor Scrubber `50 AP/wk`, Guts-Hauler `60 AP/wk`, Suture-Tech `70 AP/wk`, Bone-Grinder `120 AP/wk`.
  - *Missions:* Environmental `5–10`, Dissection `5–15`, Anomaly `10–30`, Mapping `20–60`, Escort `25–50`, Nest `30–80`, Artifact `40–120`, Research `20–80`.
  - *Corporate / Sponsor Gray Area:* Benefactor AP grants have no enforced ceiling.
- **Spend Costs (`points.json L70–124`):**
  - *Dungeon Entry:* F `5`, E `15`, D `40`, C `90`, B `180`, A-observation `200 AP`.
  - *Armory Rental:* Blade `15`, Shield `40`, Null-Stone `60`, Amplifier `120 AP`.
  - *Training:* Group `25`, Advanced Sim `35`, Private `50–150 AP`.
  - *Medical:* Minor `Free`, Moderate `20–50`, Stabilization `80–200`, Surgery `500+ AP`.
  - *Meals & Consumables:* Standard Canteen `Free`, Core Supplement `8 AP`, High-grade Supplement `25 AP`, `De-Scent` bottle `10 AP` `[AUDIT: daily use note mismatch]`.
- **Penalties & Graduation:** Rule infractions `−10` to `−30 AP`, no salvage `−25 AP`, property damage `−50` to `−150 AP`, unauthorized dungeon `−200 AP`, attacking student `−300 AP`. Graduation requires **`500 AP` + `3` certified dungeon operations** (`6`-cohort deadline).

---

## 7. Complete Generated Asset Price Reference (`economy-reference.json` + `devour-prompts.json`)

| Rank | Weapons / Armor (`Common`, Lifespan) | Annual Weapon Cost | Utility / Support Equipment (`₵`) | Consumables (`₵`) | Core Supplements (`Legal` / `Gray`) | Bulk Materials (`/kg`) | Raw Crystals (`/kg`: Fractured → Pure) | Artifacts (`Uncommon` base) | Food / Mo & Housing / Mo |
|---|---|---|---|---|---|---|---|---|---|
| **F** | `2.5k–3k` (`1 yr`) | `2,750` | `1.5k–4k` / `4k–10k` | `50–150` *(active)* | `2k–5k` / `1.2k–3.75k` | `5–20` | `3k–6k` → `60k–100k` | `8k–20k` | Food `200–400`; Rent `3k–8k` |
| **E** | `300k–400k` (`2 yr`) | `175k` | `15k–40k` / `50k–150k` | `2k–5k` *(optional)* | `50k–200k` / `30k–140k` | `80–300` | `40k–80k` → `900k–2M` | `150k–400k` | Food `2k–5k`; Rent `3k–8k` |
| **D** | `1.5M–2M` (`3 yr`) | `583.3k` | `120k–350k` / `400k–1.2M` | `500–2k` *(civilians only)* | `150k–600k` / `90k–420k` | `1k–4k` | `300k–700k` → `8M–18M` | `1.5M–4M` | Food `15k–40k`; Rent `20k–60k` |
| **C** | `6M–8M` (`5 yr`) | `1.4M` | `800k–2.5M` / `2.5M–8M` | `500–2k` *(civilians only)* | `600k–2M` / *N/A* | `15k–50k` | `2M–5M` → `60M–150M` | `12M–30M` | Food `40k–100k`; Rent `100k–200k` |
| **B** | `18M–25M` (`10 yr`) | `2.15M` | `5M–15M` / `15M–45M` | *Irrelevant* | `5M+` (`bm-critical`) | `200k–600k` | `15M–40M` → `500M–1.2B` | `100M–300M` | Food `0` *(contract)*; Rent `120k–200k` |
| **A** | `150M–200M` (`20 yr`) | `8.75M` | `60M–150M` / `150M–400M` | *No function* | `30M+` (`bm-critical`) | `1M–4M` | `100M–300M` → `4B–10B` | `800M–2B` | Food `40k–100k`; Rent `120k–250k` |
| **S** | `10B+` (`singular`) | — | `5B+` (`singular`) | *Do not generate* | `1B+` (`bm-critical`) | `2B+` | `8B+` *(Fractured min)* | `10B+` (`bm` only) | National / Sovereign |

*(Note: Full E/D/C/B/A item price categories in `devour-prompts.json` were verified directly against JSON configs; `devour-prompts.json`'s `cat_context` and `region_context` also supply `world_orgs` including the `12`-member Benefactor Council, ICA divisions, CME, NullPath Transit, `3` cross-regional guilds, and `6` black-market factions.)*
