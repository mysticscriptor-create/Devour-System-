# Source Notes — `Templates/New Trait (updated).md`

- **Exact Repository Path**: `Templates/New Trait (updated).md`
- **File Size**: 20,649 bytes (542 lines)
- **Title**: `# Devour System World Bible v3 — Core Lore & AI Prompt for Trait Generation` (`L8–9`)
- **Scope**: Version 3 Trait Generator removing all 37 sub-stats, introducing subcategory taxonomies per Trait Category (`Body, Cognition, Flow, Expression, Origin`), `STAT_MAP`, `distribute_stats()`, `override_a()`, `AMPLIFIER_TABLE`, hidden `Origin → Core` mechanics, and 24-trait list. **Contains NO 8 Core Types, NO Coremarks, NO 37 sub-stats, and NO cross-stat percentage synergy table.**

---

## 1. Headings & Structure
- `# Devour System World Bible v3` (`L8`)
- `## SYSTEM ROLE` (`L14`) / `## WORLD BACKGROUND` (`L26`)
- `## FIVE CATEGORIES` (`L41`)
- `## RANK SYSTEM` (`L104`)
- `## COMPLEXITY RULES` (`L141`)
- `## STAT SYSTEM` (`L252`)
- `## LOAD / FORM / STATUS` (`L303`)
- `## GENERATION WORKFLOW` (`L325`)
- `## YAML FRONTMATTER` (`L354`) / `## MARKDOWN BODY` (`L415`)
- `## ALL DEVOURED TRAITS (Synergy Reference)` (`L512–541`)

---

## 2. Major Architectural Changes vs `New T.md` & `New Trait.md`
1. **37 Sub-Stats Removed (`L359–375`):** YAML frontmatter contains only `stat_power, boost_power, stat_speed, boost_speed, stat_vitality, boost_vitality, stat_perception, boost_perception, stat_energy, boost_energy` — no sub-stat fields or sub-stat summation validation.
2. **All `Cognition` Traits Map to `Perception` (`L52–63, L258`):** Replaces the `Sensory vs Mental` split ("Cognition Divide") with five `Cognition` subcategories (`Sense, Instinct, Talent, Mastery, Spatial`), all giving `["Perception"]` (`"Cognition NEVER grants active attacks. Output is informational, positional, or passive proficiency."`).
3. **`Flow` Energy Mechanics Expanded (`L65–76, L179–200, L259`):** `Flow` gives `["Energy"]`, covers Mana/Ki/Stamina/Spirit/Willpower/Lifeforce/Elemental/Dimensional/System energies; **same-type `Reserve` traits stack additively** while different types form separate pools (`L66, L192`). All `Flow` traits are locked until Marc's core heals (`L34, L75, L199`).
4. **Hidden `Origin → Core` Sub-Type (`L90–98, L237–246`):** Multiple devoured cores stack as hidden layers (`0` flat stats, invisible on Marc's UI, author-only), manifesting as domain enhancements (`F–D` 1 domain minor leak, `C–B` 1 domain, `A–S` 2 domains, `SS+` 3 domains, `EX` identity fracture risk).
5. **Category → Vital Mapping (`STAT_MAP`, `L256–262`):** `Body → ["Power", "Speed", "Vitality"]`; `Cognition → ["Perception"]`; `Flow → ["Energy"]`; `Expression → []`; `Origin → []`.
6. **Reverted Pseudo Rank Values & Reduced `AMPLIFIER_TABLE` (`L107–124, L288–298`):**
   - `RANK_VALUES` stores sub-phases as single numbers (`F+=0.7 ... SSS+++=999.0`), **but reverts pseudo-ranks (`E-`..`SSS-`) to text range strings (`"1.1–1.4"` ... `"351.0–499.9"`**, with `SS-` printed as `"131.0–169.0"` instead of `169.9`).
   - `AMPLIFIER_TABLE` removes all Pseudo (`-`) columns (`4` tiers per rank instead of `5`: `Base, +, ++, +++`).
7. **24-Trait Inventory (`L517–540`):** Includes `Monarch's Bloodlust — B- | Cognition | sub: Instinct` (`L517`).

---

## 3. Internal Contradictions / Notes
1. **`STAT_MAP` vs `Body`/`Cognition`/`Flow` (`L256–262`)**: Cleanly consistent internally (`Body` no longer gives `Perception` or `Energy`, `Cognition` gives `Perception` only), though `RANK_VALUES` storing strings for pseudo-ranks prevents `distribute_stats(rank_value, ...)` from doing arithmetic directly on pseudo-ranks without choosing a number.
2. **Slight Numerical Drift (`L123`):** `SS-` = `"131.0–169.0"` vs `"131.0–169.9"` in `New T.md`.
