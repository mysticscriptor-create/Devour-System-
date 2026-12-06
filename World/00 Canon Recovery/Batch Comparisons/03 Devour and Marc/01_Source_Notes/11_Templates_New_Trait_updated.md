# Source Notes — `Templates/New Trait (updated).md`

- **Exact Repository Path**: `Templates/New Trait (updated).md`
- **File Size**: 20,649 bytes (542 lines)
- **Title**: `# Devour System World Bible v3` / `**Core Lore & AI Prompt for Trait Generation**` (`L8–9`)

---

## 1. Headings & Structure
- `## SYSTEM ROLE` (`L14–23`)
- `## WORLD BACKGROUND` (`L26–37`)
- `## FIVE CATEGORIES` (`L41–100`)
- `## RANK SYSTEM` (`L104–137`)
- `## COMPLEXITY RULES` (`L141–248`)
- `## STAT SYSTEM` (`L252–299`)
- `## LOAD / FORM / STATUS` (`L303–321`)
- `## GENERATION WORKFLOW` (`L325–349`)
- `## YAML FRONTMATTER` (`L354–411`)
- `## MARKDOWN BODY` (`L415–508`)
- `## ALL DEVOURED TRAITS (Synergy Reference)` (`L512–541`)

---

## 2. Major Rule Changes & Unique Mechanics (`World Bible v3`)
- **Random Devour Acquisition (`L32`):** *"trigger: RANDOM on contact with any remain. High-rank remain may yield low/useless trait. Same species → different traits possible. Same trait can repeat."* (Directly contrasts with `D-System`/`Devour System`'s deterministic "single most essential origin trait" + Resonance stacking.)
- **Steals Anything Possessed in Life (`L31`):** System *"Permanently steals anything a creature possessed in life"* (`Devour` + `Cancel` only in notification, `L500`).
- **Core Status & Flow Lock (`L34, L75, L199`):** Core is fractured → **ALL `Flow` traits are LOCKED** (`Elemental`, `Aura`, `Reserve`, `Dimensional` pocket space, `System`) until Marc's core heals, though they *"Can be devoured and stored silently."*
- **Body Replacement Rule (`L47`):** Body traits (`Structural`, `Organ`, `Limb`, `Integument`, `Gland`, `Size`) *"Replaces Marc's current equivalent part."*
- **Expanded Five Categories & Subcategories (`L44–99`):**
  - `Body`: `Structural, Organ, Limb, Integument, Gland, Size` → `Power, Speed, Vitality`.
  - `Cognition`: `Sense, Instinct, Talent, Mastery, Spatial` → **`Perception` (drops Cognition Divide; all Cognition maps to Perception!)**. `Cognition NEVER grants active attacks.` `Talent` (raises floor) & `Mastery` (raises ceiling) stack, are always-on, and have **no cooldowns/costs**. *(Note: `Spatial` overlaps `Flow → Dimensional` for pocket storage at `L60` vs `L72`!)*
  - `Flow`: `Elemental, Aura, Reserve, Dimensional, System` → `Energy`. Same-type `Reserve` stacks additively (`Mana, Ki, Stamina, Spirit, Willpower, Lifeforce`).
  - `Expression`: `Awakened, Innate, Ritual, Reactive, Domain` → `[]` stats. Must define `primary_effect`, `cascade`, and `cost_or_limit` (`Limitless valid ONLY at SS+`).
  - `Origin`: `Bloodline, Evolutionary, Core` → `[]` stats.
    - `Bloodline / Evolutionary`: Requires `baseline_identity`, `sub_effects`, `assimilation_gate` (`20/40/60/80/100%`), and mandatory `identity_cost` (`EX` = living entity using Marc as vessel).
    - **`Origin → Core` (`L91, L96, L237–245, L320, L476, L484`):** **Entirely hidden from Marc's UI — no notification, no stat display, author-only.** Multiple devoured cores stack silently (`minor leak` at F–D up to `identity fracture` at EX).
- **Rank Complexity & Stat Updates (`L144–298`):**
  - Per-tier `COMPLEXITY` formulas for every category and rank band (`F–D`, `C–B`, `A–S`, `SS+`, `EX`).
  - `AMPLIFIER_TABLE` (`L288–298`) drops all pseudo (`"-"`) keys.
  - `load` adds **`None`** (`Always-on. No cost`); `activation` adds **`Hidden`** (`Core sub only`).
  - `status`: `Form-Free` (`Human AND Hybrid`) vs `Form-Bound` (`Active in one form only`).
- **All 24 Devoured Traits With `sub:` Labels (`L517–540`):**
  - `Monarch's Bloodlust — B- | Cognition | sub: Instinct`
  - Body (`14`): `Giant's Frame` (`Size`), `Iron Scale Hide` (`Integument`), `Razorwhip Tail` (`Limb`), `Obsidian Talons` (`Limb`), `Warborn Endurance` (`Structural`), `Venom Resistance` (`Structural`), `Drakebone Skull` (`Structural`), `Pressure Lungs` (`Organ`), `Stone Tendons` (`Structural`), `Dense Blood` (`Organ`), `Serpentine Spine` (`Structural`), `Ossified Fortification` (`Integument`), `Iron Digestion` (`Organ`), `Strength Enhancement` (`Structural`).
  - Cognition (`9`): `Monarch's Bloodlust` (`Instinct`), `Keen Reflexes` (`Instinct`), `Tremor Sense` (`Sense`), `Pain Tolerance` (`Instinct`), `Rapid Climbing` (`Instinct`), `Bark Sense` (`Sense`), `Keen Smell` (`Sense`), `Silent Heartbeat` (`Instinct`), `Branch Balance` (`Instinct`), `Hard Grip` (`Instinct`) — **wait**: lines `517–540` contain **14 Body + 10 Cognition = 24 total** (counting `Monarch's Bloodlust` inside Cognition at `L517`!). `Burst Sprint` is omitted.
