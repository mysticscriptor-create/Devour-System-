# Phase 1 — Corrective Pass Handoff Report: Currency Source of Truth & Payment Eligibility

## 1. Starting HEAD & Resulting Commit
- **Repository:** `mysticscriptor-create/Devour-System-`
- **Branch:** `main`
- **Starting HEAD verified on `origin/main`:** `02bf0bfa0fa96e00064323243d4ed75104a4c57a`
- **Resulting commit SHA:** Reported in the final delivery message (a commit cannot embed its own SHA inside a committed file).

## 2. Files Changed & Exact Reasons
| File | Reason for change |
|---|---|
| `_WORLD 1.md` | Removed `_DEFAULT_CONVERSION_TABLE` and hardcoded `500000000` Core fallback; changed `formatUSD()` to return `""` when `credit_usd` is missing; removed `opts.includeCores` and `total >= coreRate` bypasses; blocked direct `"CORE▣"` bypasses in `calcPaymentBreakdown()`; prevented `item.accept_cores`/`item.allow_cores` from overriding `opts.allowCores` in `openItemPopup()`; validated `initialCode` in `renderPayInBlock()`; removed unreachable unauthorized Core warning path in `renderPayInBlock()`/`bindPayInBlock()`. |
| `World_Json/currency-reference.json` | Established `conversion_table[].rate` as the single canonical numeric Credit rate; removed duplicate `to_credits`, `tiers[].base_value`, `tiers[].grades[].value_credits`, `tiers[].grades[].value_credits_display`, `void_shards.provisional_credits_equivalent`, and static `conversion_reference`; added `code` linkage on tiers/grades; converted all priced tier examples to Credit-only values. |
| `Sub-js/market.js` | Changed `accept_cores` and `allow_cores` loading to tri-state (`true` / `false` / `null`) so explicit `false` flags remain distinguishable for Shop restriction logic; passed `allowCores: false` for Market cards and popups because no transaction-level Market Core permission exists. |
| `Sub-js/shop.js` | Removed dead `RANK_MULT` and `CAT_FLOOR` constants; updated `buildCard()` and the card-click popup handler so `allowCores` requires `shop.accept_cores === true` and allows explicit item-level `false` flags to further restrict (never bypass merchant rejection). |
| `Sub-js/economy.js` | Read all denomination rates canonically from `conversion_table[].rate`; linked `LOW◈`, `MID◈`, and `HIGH◈` bidirectionally in `propagateRateChange()` with divisibility validation (`1:100` and `1:10,000`); routed tier-editor grade rate changes through `propagateRateChange()`; stripped duplicate tier fields on save; hid edit/delete controls on invariant `CRED`; dynamically generated the Conversion Reference table (`buildDerivedConversionReference()`) with whole-unit ratios and valuation-only labeling. |
| `World/00 Canon Recovery/Batch Comparisons/09 Economy and Currency/05_Phase1_Currency_Corrective_Pass_Handoff.md` | Added this corrective pass handoff report. |

`Sub-js/commissions.js` required no edits because it already delegated formatting to `DEVOUR.utils.formatPrice()` and explicitly passed `{ allowCores: false }` to `DEVOUR.utils.renderPayInBlock()`.

## 3. Dungeon Core Payment Eligibility Enforcement
- `DEVOUR.utils.getCurrencyDenominations({ allowCores })` includes `CORE▣` **only** when `allowCores === true` (the `includeCores` escape hatch was removed).
- `DEVOUR.utils.getPayInOptions(rawCredits, { allowCores })` removed `allowCores || total >= coreRate`. `CORE▣` appears only when **both** `allowCores === true` **and** `total >= coreRate` (at least 1 whole Core).
- `DEVOUR.utils.calcPaymentBreakdown(rawCredits, startDenomCode, { allowCores })` forces `requestedCode === "CORE▣"` back to `"BEST"` among eligible denominations when `allowCores !== true`. Direct callers cannot bypass eligibility.
- `DEVOUR.utils.renderPayInBlock()` validates `initialCode` against the eligible `payOpts` list and falls back to `"BEST"` if unauthorized.
- `DEVOUR.utils.bindPayInBlock()` guards against `CORE▣` click events when `data-allow-cores !== "1"`.
- `DEVOUR.utils.openItemPopup()` uses `var allowCores = opts.allowCores === true;` and no longer lets item flags override the caller.
- **Shop:** `allowCores = !!(shop && shop.accept_cores === true) && !(item.accept_cores === false || item.allow_cores === false)`. Merchant rejection cannot be bypassed by an item flag.
- **Market & Commissions:** No transaction-level Core permission exists in the repository; both default to `allowCores: false`.
- **Existing shop data:** `Vanguard Team` in `World_Json/shops-config.json` has no `accept_cores` field (`undefined`), so it defaults to `false`.

## 4. Single Currency Source of Truth
- `World_Json/currency-reference.json` → `conversion_table[].rate` is the sole canonical numeric Credit rate for every denomination (`CRED`, `LOW◈`, `MID◈`, `HIGH◈`, `CORE▣`, and provisional `VOID✦`).
- `DEVOUR.utils._DEFAULT_CONVERSION_TABLE` and the hardcoded `return 500000000;` fallback in `getCoreRate()` were removed.
- When `DEVOUR.cfg.currency` or `conversion_table` is missing or empty, `getCurrencyDenominations()` returns only the invariant baseline (`CRED = 1 ₵`), `getCoreRate()` returns `null`, and `formatUSD()` returns `""`. No Crystal, Core, or USD rates are invented.
- Visual metadata (labels, plurals, symbols, CSS classes) remains in JS (`DEVOUR.utils._CURR_META`).

## 5. Duplicate Currency Fields — Removed, Derived, or Retained
- **Removed from `World_Json/currency-reference.json`:**
  - `conversion_table[].to_credits` (no consumers outside `_WORLD 1.md` and `economy.js`).
  - `tiers[].base_value`.
  - `tiers[].grades[].value_credits`.
  - `tiers[].grades[].value_credits_display`.
  - `tiers[void_shards].provisional_credits_equivalent`.
  - Static `conversion_reference` array.
- **Derived at runtime in JS:**
  - Tier grade Credit values and formatted `"… ₵"` displays (`economy.js`: `getCanonicalRate(resolveGradeCode(g))`).
  - Exchange-rate table displays and Cross-Reference Matrix (`economy.js`: read from `conversion_table[].rate`).
  - Conversion Reference table (`economy.js`: `buildDerivedConversionReference()`), clearly labeled **Valuation Only** with whole-unit relationships (`100 Low ◈ = 1 Mid ◈`, `5 High ◈ = 1 ▣`, `1,000 ▣` provisional for `1 ✦`) and no fractional physical units presented as payable.
- **Retained for compatibility/metadata:**
  - `credit_usd` (`0.5`), `ap_credit_rate` (`6`), `void_shards.provisional_rate` (`"1 ✦ = 1,000 ▣"`), `void_shards.provisional_only: true`, `void_shards.locked: true`, `conversion_table[].provisional: true`, and `real_world_benchmarks`.
  - `tiers[].grades[].code` (`LOW◈`, `MID◈`, `HIGH◈`, `CORE▣`) added solely as foreign-key links to `conversion_table[].code`.

## 6. Economy Editor Synchronization
- `propagateRateChange(changedCode, newRate)` now updates `LOW◈`, `MID◈`, and `HIGH◈` bidirectionally while enforcing exact `1:100` (`Low ↔ Mid`) and `1:10,000` (`Low ↔ High`) ratios.
- Non-divisible edits to `MID◈` or `HIGH◈` are rejected with an alert instead of silently rounding into contradictory rates.
- `CRED` edit/delete buttons are hidden because `1 ₵` is the invariant baseline.
- Tier-editor saves (`te-save`) now route grade rate changes through `propagateRateChange()` instead of mutating disconnected fields on `tier.grades[]`.
- `stripDuplicateTierFields()` prevents legacy duplicate fields from being re-persisted.
- Conversion table creation (`nc-save`) and edits (`ce-save`) store numeric `rate` only (no `to_credits` string).

## 7. Credit-Only Examples Corrected (`World_Json/currency-reference.json`)
### Essence Crystals (`tiers[essence_crystals].examples[]`)
- `Tier-2 dungeon entry`: `10,000 ₵/day`
- `D-rank Core Supplement (legal)`: `150,000–600,000 ₵`
- `D-rank core (top-range)`: `3,000–20,000 ₵`
- `C-rank core`: `20,000–150,000 ₵`
- `D-rank weapon (Common)`: `1,500,000–2,000,000 ₵`
- `C-rank weapon (Common)`: `6,000,000–8,000,000 ₵`
- `Tier-3 dungeon entry`: `50,000–100,000 ₵/day`
- `Commission: tame Emberscale Hawk`: `60,000 ₵`
- `Commission: off-record escort`: `140,000 ₵`
- `B-rank weapon (Common)`: `18,000,000–25,000,000 ₵`
- `B-rank institutional contract (small)`: `10,000,000–50,000,000 ₵`
- `C-rank Core Supplement (legal)`: `600,000–2,000,000 ₵`

### Dungeon Cores (`tiers[dungeon_cores].examples[]`)
- `S-rank item (base)`: `10,000,000,000+ ₵`
- `Mid-sized city economic value`: `~6,000,000,000,000 ₵`
- `A-rank weapon (Common)`: `150,000,000–200,000,000 ₵`
- `A-rank institutional contract (single)`: `500,000,000–5,000,000,000 ₵`
- `National military deployment contract`: `2,500,000,000–25,000,000,000 ₵`
- `High-grade ◈ in ▣ terms`: `5 High ◈ = 1 ▣` (whole-unit denomination ratio; no fractional `0.2 ▣`).
- `Dungeon access license (Tier-4)`: left as `"▣ range"` (**unresolved** — no Credit value is established in canon).

## 8. Preservation of Existing Rates & Boundaries
Confirmed unchanged:
- `CRED` = `1 ₵`, `LOW◈` = `10,000 ₵`, `MID◈` = `1,000,000 ₵`, `HIGH◈` = `100,000,000 ₵`, `CORE▣` = `500,000,000 ₵`, `VOID✦` = `500,000,000,000 ₵` (`provisional: true`).
- `credit_usd` = `0.5`, `ap_credit_rate` = `6`.
- `real_world_benchmarks`, AP rules, monster core prices, dungeon yields, Corebearer income/expenses, commission rewards/fees, Inventory Markdown frontmatter, lore, Pay in layout, and Crystal CSS palette were not modified.
- Market and Shop both delegate item pricing solely to `DEVOUR.utils.calcItemPrice()` (verified `150,000,000 ₵` at 0% shop modifier and `165,000,000 ₵` at +10%). Dead `RANK_MULT` and `CAT_FLOOR` constants were removed from `Sub-js/shop.js`.

## 9. Static Validation & Arithmetic Verification Results
All executed in Node.js v22.24.0 against the updated repo files — **all passed**:
- JSON validity & duplicate-field absence checks on `currency-reference.json`, `economy-reference.json`, `region-config.json`, `world-config.json`.
- Syntax checks (`new Function`) on `market.js`, `shop.js`, `commissions.js`, `economy.js`, and the full `dataviewjs` block in `_WORLD 1.md`.
- Static checks confirming removal of `_DEFAULT_CONVERSION_TABLE`, `return 500000000;`, `total >= coreRate`, `RANK_MULT`, and `CAT_FLOOR`.
- Whole-unit breakdowns (Cores **not** accepted):
  - `9,999 ₵` → `9,999 ₵`
  - `10,000 ₵` → `1 Low Crystal`
  - `15,000 ₵` → `1 Low Crystal + 5,000 ₵`
  - `1,000,000 ₵` → `1 Mid Crystal`
  - `1,250,000 ₵` → `1 Mid Crystal + 25 Low Crystals`
  - `100,000,000 ₵` → `1 High Crystal`
  - `120,502,345 ₵` → `1 High Crystal + 20 Mid Crystals + 50 Low Crystals + 2,345 ₵`
  - `500,000,000 ₵` → `5 High Crystals`
  - `600,000,000 ₵` → `6 High Crystals`
  - `600,000,000,000 ₵` → `6,000 High Crystals` (Void Shard excluded)
- Whole-unit breakdowns (Cores **explicitly** accepted):
  - `500,000,000 ₵` → `1 Dungeon Core`
  - `600,000,000 ₵` → `1 Dungeon Core + 1 High Crystal`
  - `499,999,999 ₵` → `4 High Crystals + 99 Mid Crystals + 99 Low Crystals + 9,999 ₵`
- Exact-sum & integer-count invariants passed on every case.
- Individual Pay in modes verified: `CRED` (`120,502,345 ₵`), `LOW◈` (`125 Low Crystals`), `MID◈` (`120 Mid Crystals + 50 Low Crystals + 2,345 ₵`), `HIGH◈` (`6 High Crystals`).
- Direct bypass tests passed: passing `"CORE▣"` with `allowCores: false` or `{}` falls back to `"BEST"` without Core units; `renderPayInBlock()` drops unauthorized `"CORE▣"` `initialCode`; `openItemPopup()` ignores `item.accept_cores: true` / `item.allow_cores: true` when `opts.allowCores` is `false`.
- Shop eligibility matrix passed for all combinations of `shop.accept_cores` and `item.accept_cores`/`item.allow_cores`.
- Missing currency config test passed: returns `["CRED"]` only, `getCoreRate() === null`, `formatUSD() === ""`, no invented rates.
- Economy bidirectional sync tests passed: editing `MID◈` to `2,000,000` updates `LOW◈` → `20,000` and `HIGH◈` → `200,000,000`; editing `HIGH◈` to `300,000,000` updates `LOW◈` → `30,000` and `MID◈` → `3,000,000`; non-divisible `MID◈`/`HIGH◈` edits are rejected with no drift; rendered tier panel, conversion panel, derived reference table, and saved JSON all agree with no duplicate fields.

## 10. Unresolved Author Decisions
1. **Dungeon access license (Tier-4):** Currently `"▣ range"` in `currency-reference.json` with no canon Credit figure established.
2. **Market-level / Commission-level Core eligibility:** Neither Market listings nor Commissions currently have a transaction-level `accept_cores` concept (and no Inventory Markdown notes in this repo set `accept_cores` or `allow_cores`). Both now default to `allowCores: false`. Author decision needed if specific institutional/national Market listings or Commissions should ever permit Core payment.
3. **Custom currency linking:** Newly added custom currencies are stored standalone in `conversion_table` with no fixed ratio links to Essence Crystals.

## 11. Runtime Behaviours Not Verified
- The live **Obsidian desktop/mobile runtime UI** (DataviewJS eval loading, `app.vault.modify` saves to `config/currency-reference.json`, interactive tab switching in the Economy editor, and modal interactions inside Obsidian) was **not** opened or tested during this corrective pass.
- Verification was performed statically and via isolated Node.js VM execution of the actual module code and JSON configs.
