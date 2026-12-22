# Pricing Multipliers Review — Current vs. Proposed

**Repository:** `mysticscriptor-create/Devour-System-`  
**Branch / Base Commit:** `main` (`38354bb7ab2be5e689f96764b574498f408e71af`)  
**Status:** **Review Only** — No repository files have been edited yet.

### How Every Price Currently Stacks
```text
finalPrice = starting_value
           × PHASE_MOD
           × RARITY_MOD
           × ROUTE_MUL(routeCost after tunnel -1)
           × originScarcity (only when origin !== current region)
           × worldState.category_flux[major_cat]
           × (1 + shopMod / 100)
           × BM_MULT[bm_tier]             (if black market)
           × worldState.bm_tier_flux[bm_tier] (if black market)
```
*(Gray Market displays `Math.round(finalPrice × GRAY_DISCOUNT)`.)*

---

## 1. Core Pricing Multipliers (`000 1DataviewJS/_WORLD 1.md`)

| Multiplier | Current Values | Proposed Values | Rationale & Impact |
|---|---|---|---|
| **`ROUTE_MUL`** *(cost `0 → 5`)* | `0: 1.00`<br>`1: 1.10`<br>`2: 1.30`<br>`3: 1.60`<br>`4: 2.00`<br>`5: 2.60` | `0: 1.00`<br>`1: 1.05`<br>`2: 1.12`<br>`3: 1.22`<br>`4: 1.35`<br>`5: 1.55` | Current `+100%` to `+160%` is too steep for a world with **Null-Stone tunnels (`NullPath Transit`)**, **Prime-Bridge**, **Lumina's megaport**, and **CME logistics**. Proposed keeps imports meaningfully more expensive without pricing out the intended rank. |
| **`PHASE_MOD`** | `"-": 0.80`<br>`"": 1.00`<br>`"+": 1.25`<br>`"++": 1.50`<br>`"+++": 2.00` | **Keep as-is** | Smooth, intuitive scaling across sub-tier phases. *(Note: ensure item frontmatter uses ASCII `-` or normalize Unicode `−` if ever needed.)* |
| **`RARITY_MOD`** | `Common: 1.0`<br>`Uncommon: 1.5`<br>`Rare: 3.0`<br>`Epic: 6.0`<br>`Legendary: 15.0`<br>`Unique: 40.0`<br>`Mythic: 100.0` | **Keep as-is**<br>*(optional: add `Apex: 80.0` for Creatures; decide Creature `Mythic: 200.0` vs unified `100.0`)* | Fits progression fiction well. `devour-prompts.json` mentions Creature `Apex ×80` / `Mythic ×200`, which currently aren't handled in `_PRICE_MODS.RARITY_MOD`. |
| **`GRAY_DISCOUNT`** | `0.65` *(−35%)*<br>**Duplicated in 3 places:** `_WORLD 1.md:158`, `market.js:55`, `shop.js:29` | **`0.80` – `0.85`** *(−15% to −20%)*<br>+ read from `_WORLD 1.md` as single source of truth | Matches item lore (*"slight discounts to bypass corporate allotment quotas"*). At `0.65`, Gray Market currently wipes out most of a long import markup. |
| **`BM_MULT`** | `bm-low: 1.30`<br>`bm-mid: 1.60`<br>`bm-high: 2.20`<br>`bm-critical: 3.50`<br>`bm-foreign: 2.80` | **Keep as-is** | Reasonable baseline risk premiums on their own once `bm_tier_flux` stacking is toned down below. |
| **`BM_CRITICAL_FLOOR`** | `5,000,000 ₵` | **Keep as-is** | Ensures critical black-market goods never appear cheap. |

### Worked Example: `Rel-Spec Kinetic Poleaxe` (`C+`, Common, `7,200,000 ₵`, `Vexton Nexus → Aethelgard Reach`)
*(Current route cost `4` — note both draft maps also suggest `Vexton ↔ Aethelgard` should probably drop to cost `2–3` once your map is finalized.)*

| Scenario | Current (`ROUTE_MUL[4]=2.00`, `GRAY=0.65`) | Proposed (`ROUTE_MUL[4]=1.35`, `GRAY=0.82`) | Proposed + Route Cost `2` (`1.12`) |
|---|---|---|---|
| **Local (Vexton Nexus)** | `9,000,000 ₵` | `9,000,000 ₵` | `9,000,000 ₵` |
| **Aethelgard Legal** | `18,000,000 ₵` *(> top C-rank spendable `15.7M`)* | **`12,150,000 ₵`** *(high-earning C-rank can save/buy)* | **`10,080,000 ₵`** |
| **Aethelgard Gray Market** | `11,700,000 ₵` | **`9,963,000 ₵`** | **`8,265,600 ₵`** |

---

## 2. Regional Origin Scarcity (`Dataviewjs_Dependacies/World/config/region-config.json`)
*(Applied only when exporting outside the item's origin region: `origin !== currentRegion`.)*

| Region | Current | Proposed | Notes |
|---|---|---|---|
| `Mordant Dominion` | `1.15` | **Keep as-is** | Mild, believable export premium. |
| `Solace Meridian` | `1.12` | **Keep as-is** | Mild maritime export premium. |
| `Argent-Palar` | `1.08` | **Keep as-is** | Mild northern/luxury export premium. |
| `Anchor Port` | `1.20` | **Keep as-is** *(pending `Fen` vs `Cresthaven` canon decision)* | Mild Nagarae-trade bottleneck premium. |
| Other 6 regions | `1.00` (default) | **Keep as-is** | Neutral baseline. |

---

## 3. World State Flux Multipliers (`Dataviewjs_Dependacies/World/data/world-config.json`)

| World State | Current `category_flux` | Current `bm_tier_flux` | Special Flags | Proposed Adjustment |
|---|---|---|---|---|
| **`Stable`** | *(none)* | *(none)* | — | **Keep as-is** |
| **`Wartime`** | `Weapons 1.8`, `Armor 1.8`, `Consumables 1.5`, `Supplements 1.4`, `Creatures 2.0`, `Services 2.0`, `Information 2.5` | *(none)* | `foreign_suspended: true` | **Keep as-is** *(or trim `Weapons/Armor` to `1.4–1.5` if stacked with route markups)* |
| **`Dungeon Break`** | `Materials 0.6`, `Crystals 0.7`, `Cores 0.75`, `Creatures 3.0`, `Services 2.5`, `Consumables 2.0`, `Equipment 1.6` | *(none)* | — | **Keep as-is** |
| **`ICA Crackdown`** | *(none)* | `bm-high 3.0`<br>`bm-critical 5.0`<br>`bm-foreign 3.5` | `hide_bm_tiers: ["bm-low", "bm-mid"]` | **Proposed:** `bm-high 1.5`, `bm-critical 2.2`, `bm-foreign 1.8`<br>*(currently `bm-critical` hits **`3.5 × 5 = 17.5×`** before route/rarity!)* |
| **`Economic Collapse`** | `Crystals 2.5`, `Artifacts 2.0`, `Information 1.8`, `Consumables 1.7`, `Supplements 1.6` | *(none)* | — | **Keep as-is** *(crisis state)* |
| **`Fracture Witness`** | `Materials 0.5`, `Crystals 0.6`, `Services 3.0`, `Information 4.0`, `Consumables 2.5`, `Equipment 2.0`, `Weapons 2.2`, `Armor 2.2` | `bm-mid 2.0`<br>`bm-high 3.5`<br>`bm-critical 4.0`<br>`bm-foreign 2.5` | `hide_bm_tiers: ["bm-low"]` | **Proposed:** `bm-mid 1.3`, `bm-high 1.8`, `bm-critical 2.2`, `bm-foreign 1.6`<br>*(currently `bm-critical` hits **`14×`** before route/rarity!)* |
| **`Silent Accord`** | `Artifacts 3.0`, `Information 5.0`, `Services 2.5`, `Crystals 1.8`, `Weapons 1.5` | `bm-high 4.0`<br>`bm-critical 6.0`<br>`bm-foreign 3.0` | `hide_bm_tiers: ["bm-low", "bm-mid"]`<br>`gray_market_bonus: 1.3` *(currently unused!)* | **Proposed:** `bm-high 1.8`, `bm-critical 2.5`, `bm-foreign 1.8`<br>*(currently `bm-critical` hits **`21×`** before route/rarity!)*<br>+ decide whether to wire up or remove `gray_market_bonus`. |

---

## 4. Related Logic Mismatches Identified

1. **Foreign Item Double-Pricing Bug (`devour-prompts.json` → `foreign_material_note`):**
   - Currently instructs the AI generator to *"Apply a `2.8×` premium on top of equivalent human-rank pricing"* when setting `starting_value`, while `_WORLD 1.md` **also** multiplies `bm-foreign` by **`2.80×`** at runtime → risk of **`7.84×` double-pricing**.
   - **Proposed fix:** Update prompt text so AI outputs normal human-rank baseline `starting_value` and lets the runtime script apply `bm-foreign × 2.80` once.
2. **Duplicate `GRAY_DISCOUNT` constant:**
   - Currently hardcoded separately in `_WORLD 1.md:158`, `market.js:55`, and `shop.js:29`.
   - **Proposed fix:** Have `market.js` and `shop.js` read `DEVOUR.utils._PRICE_MODS.GRAY_DISCOUNT` so future edits only happen in one place.
3. **Creature Rarity Drift (`devour-prompts.json` vs `_WORLD 1.md`):**
   - `devour-prompts.json` mentions Creature `Apex ×80` and `Mythic ×200`, while `_PRICE_MODS.RARITY_MOD` only has `Mythic: 100.0` and no `Apex`.
4. **Unused `Silent Accord` Field (`world-config.json`):**
   - `gray_market_bonus: 1.3` is defined in JSON but ignored by `calcItemPrice()`.

---

## 5. Quick Decision Checklist (Reply With Your Choices)

- [ ] **`ROUTE_MUL`:** Approve `1.00 / 1.05 / 1.12 / 1.22 / 1.35 / 1.55` — or specify your own values.
- [ ] **`GRAY_DISCOUNT`:** Approve `0.80`, `0.82`, `0.85`, or keep `0.65`? Consolidate to single source of truth?
- [ ] **`bm_tier_flux`:** Approve toned-down `ICA Crackdown` / `Fracture Witness` / `Silent Accord` values — or specify custom ones?
- [ ] **`Wartime` `Weapons`/`Armor`:** Keep `1.8` or lower to `1.4–1.5`?
- [ ] **`bm-foreign` prompt fix:** Update `devour-prompts.json` to prevent `7.84×` double-pricing?
- [ ] **Creature rarity (`Apex ×80` / `Mythic ×200`):** Wire into `_WORLD 1.md` or align prompt text to `100×`?
- [ ] **`Silent Accord` `gray_market_bonus: 1.3`:** Wire into Gray Market pricing or remove?
- [ ] **`Anchor Port` canon & trade routes:** Wait until your final map is ready before changing `region-config.json`?
