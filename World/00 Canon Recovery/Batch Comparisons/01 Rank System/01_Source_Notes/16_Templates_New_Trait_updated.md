# Source Note 16 — `Templates/New Trait (updated).md`

- **Exact Path:** `Templates/New Trait (updated).md`
- **File Size:** 20,649 bytes
- **Line Count:** 542 lines

## Headings & Subsections
- `# Devour System World Bible v3` (L8)
  - `## SYSTEM ROLE` (L14)
  - `## WORLD BACKGROUND` (L26)
  - `## FIVE CATEGORIES` (L41)
  - `## RANK SYSTEM` (L104)
  - `## COMPLEXITY RULES` (L141)
  - `## STAT SYSTEM` (L252)
  - `## LOAD / FORM / STATUS` (L303)
  - `## GENERATION WORKFLOW` (L325)
  - `## YAML FRONTMATTER` (L354)
  - `## MARKDOWN BODY` (L415)
  - `## ALL DEVOURED TRAITS (Synergy Reference)` (L512)

## Extracted Rank System Definitions, Values & Rules

### 1. World Background & Category Changes (`L28–L100`)
- Adds randomness rule (`L32`): trait trigger is `RANDOM on contact with any remain. High-rank remain may yield low/useless trait. Same species → different traits possible. Same trait can repeat.`
- `Body` (`L47`) now states: `"Replaces Marc's current equivalent part."`
- `Cognition` (`L52–L63`) expands to 5 subcategories (`Sense`, `Instinct`, `Talent`, `Mastery`, `Spatial`) and unconditionally gives `["Perception"]` stats (`STAT_MAP["Cognition"] = ["Perception"]` at `L258`, removing the Sensory vs Mental divide).
- `Origin` adds subcategory `Core` (`L96`, `L237–L245`): completely hidden from Marc's UI, author-only.

### 2. Python `RANK_VALUES` and `RANK_TIERS` (`L107–L136`)
- `RANK_VALUES` (`L107–L124`):
  - Base & `+`/`++`/`+++` values match `New Trait (no sub).md` (`"F": 0.5` ... `"EX": 1000.0`).
  - Pseudo ranks (`L121–L123`) are quoted string ranges: `"E-":"1.1–1.4"`, `"D-":"2.6–3.4"`, `"C-":"5.6–6.9"`, `"B-":"11.1–13.9"`, `"A-":"22.1–29.9"`, `"S-":"56.0–69.9"`, **`"SS-":"131.0–169.0"`** *(upper bound `169.0`, vs `169.9` in `New T.md`)*, `"SSS-":"351.0–499.9"`. No `F-`.
- `RANK_TIERS` (`L126–L136`): Compressed labels matching the 9 brackets of `New Trait (no sub).md`: `"F–E"`, `"D"`, `"C"`, `"B+"`, `"A+"`, `"S"`, `"SS+"`, `"SSS+"`, `"EX"`.

### 3. Category-Specific Complexity Rules by Rank Tier (`L144–L247`)
Unique to `v3`: defines scaling across **5 rank brackets** (`F–D`, `C–B`, `A–S`, `SS+`, `EX`) per category/subcategory:
- **Body (`L146–L152`)**: `F–D` (1 change/effect/limit) → `C–B` (+1 passive secondary) → `A–S` (+2 secondaries +1 conditional trigger) → `SS+` (reshapes biology, secondaries interact, passive aura/field) → `EX` (biological laws don't apply).
- **Cognition (`L154–L177`)**:
  - `Sense|Instinct|Spatial`: `F–D` → `C–B` → `A–S` → `SS+` (no `EX` tier listed here).
  - `Talent`: `F–D` → `C–B` → `A–S` → `SS+` (no `EX` tier listed; always-on instinct, no cooldowns/costs).
  - `Mastery`: `F–D` (ceiling raised 1 tier) → `C–B` → `A–S` → `SS+` → `EX` (`Absolute dominion`).
- **Flow (`L179–L200`)**:
  - `Elemental|Aura|System`: `F–D` → `C–B` → `A–S` → `SS+` → `EX`.
  - `Reserve` / `Dimensional`: `F–D` → `C–B` → `A–S` → `SS+` (no `EX` row).
- **Expression (`L202–L220`)**:
  - `F–D` (Primary + 1 cascade + 1 hard limit) → `C–B` (Primary + 2 cascades, scaling cost) → `A–S` (Primary + 3 cascades, sub-mechanic) → `SS+` (Limitless valid ONLY at `SS+`) → `EX` (Limits are philosophical, not mechanical).
- **Origin (`L222–L246`)**:
  - `Bloodline|Evolutionary`: `F–D` (2 sub_effects) → `C–B` (3) → `A–S` (4) → `SS+` (5; full assimilation risks identity replacement) → `EX` (living entity using Marc as vessel). Assimilation gates at `20/40/60/80/100%` (`L227`).
  - `Core`: `F–D` (minor leak, 1 domain) → `C–B` (1 domain clearly enhanced) → `A–S` (2 domains + urges) → `SS+` (3 domains + dreams/voice) → `EX` (catastrophic assimilation risk).

### 4. Stat System & Amplifier Table Difference (`L254–L299`)
- **No sub-stats** in YAML (`L365–L374`).
- `distribute_stats` (`L274–L281`) and `override_a` (`L284–L285`, `×1.5`) match `New Trait (no sub).md`.
- **`AMPLIFIER_TABLE` (`L288–L298`)**: Drops the `"-"` (Pseudo) sub-rank entirely! Only 36 entries (`""`, `"+"`, `"++"`, `"+++"` across `F`–`SSS`), unlike `New T.md`, `New Trait (no sub).md`, and `New Trait.md` which all have 45 entries including `"-"`.

### 5. Load & Devoured Traits (`L305–L311`, `L516–L541`)
- `load` adds `"None"` (`"Always-on. No cost."`) above `Low`/`Medium`/`High` (`L307`).
- Lists **24** traits (`1. Monarch's Bloodlust — B-` to `24. Hard Grip — E`) annotated with v3 categories and subcategories (`L517–L540`).
