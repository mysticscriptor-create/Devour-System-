# Source Notes — `Templates/New T.md`

- **Exact Repository Path**: `Templates/New T.md`
- **File Size**: 23,816 bytes (695 lines)
- **Title**: `# Devour System World Bible` / `**Core Lore & AI System Prompt for Trait Generation**` (`L8–10`)

---

## 1. Headings & Structure
- `## 📖 System Role` (`L16–24`) — Copilot prompt framing; references `@vault read '000 A System/0 MASTER TABLE'`.
- `## 🌑 Core World & Story Background` (`L27–36`)
- `## ⚙️ Trait Creation Rules (Strict)` (`L39–120`): includes `Rank Value System (for Traits)` (`L85–120`).
- `## 📊 STAT ALLOCATION DIRECTIVE (IMPORTANT)` (`L124–277`): Vitals, Base Allocation Rules, Value Pool & Relevance Ratio, Special Stat Modifiers (`Override A` & `Override B`), Sub-Stat Maps & Validation Check.
- `# Examples Traits` (`L281–459`): `Master Of The Dead (S)` (`L285`), `Explosive Seal (S)` (`L378`).
- `# Trait Template` (`L460–693`): Exact Output Format (`L466`), Register Trait (`L658`), `## All Devoured Traits (with Short Description)` (`L664–693`).

---

## 2. Core World Rules, Forms & Core Condition (`L27–82`)
- **Marc's Awakening Origin (`L28–29`):** *"Marc is a weak, cursed boy who fell into an ancient underground cavern and devoured a mysterious beating heart."*
- **Touch Trigger (`L29`):** Whenever Marc touches fallen creature remains or ancient skeletal remains, a system notification pops up (`【 DEVOUR 】 【 CANCEL 】` only at `L652` — no `【 CONVERT 】`).
- **Core Structural Fractures & Energy Lock (`L33`):** *"his Core has structural fractures, that's why he can't use any trait that uses energy until it's healed. But he can still devour them."*
- **Forms (`L31–32, L60–66`):**
  - Can switch between a **Human** form and a **monstrous Hybrid** form (notes *"in future he might get another form"* at `L32` and `L65`).
  - **Self-contradiction on `Form-Bound`:** `L31` defines `Form-Bound` as *"only available in a form that trait is devoured"* (`devoured_in: Human or Hybrid`, `L64–65`), whereas `L60` defines `Form-Bound` as *"Only works in monster/hybrid form."*
  - `Form-Free`: Works in both Human and Monster/Hybrid forms (`more valuable`).
- **Mind/Backlash (`L34, L54–57, L72`):** Overusing high-rank traits causes backlash, mental strain, or instinctual pressure (higher rank → stronger behavioral instinctual pressure). Three `Load` tiers: `Low`, `Medium`, `High`.

---

## 3. Trait Categories, Rank Scaling & Stat/Sub-Stat Formulas (`L41–277`)
- **Five Types (`L41–46`):**
  1. `Body` (Most): scales, bones, organs, claws, tail, size, muscles, wings, eyes.
  2. `Cognition` (rare): sensory, instincts, reflexes, pain processing, awareness, intents (*"what Marc can perceive and feels before he thinks"*).
  3. `Origin` (mythic): Bloodline Traits, Core Traits, Evolutionary essence, deep identity changes.
  4. `Flow` (epic): Energy Traits, elemental output, internal energy systems, resource mechanics, pocket storage.
  5. `Expression` (legendary): Awakened Abilities, System-granted powers, rule-breaking mechanics (`Explosive Seal`, `Master Of The Dead`).
- **Multi-Layer Rank Rule (`L75–82, L120`):** Higher-rank traits aren't just stronger numbers—they add layered effects (e.g., `Rapid Climbing D+` = basic route calculation → `C+` adds energy-efficient movement + grip adhesion + reduced stamina cost → `S` adds mid-air adjustments + gliding + climbing on energy surfaces).
- **Trait Rank Value Table (`L89–119`):** `F` `0.5` (`F+..F+++` `0.7–1.0`), `E−` `1.1–1.4`, `E` `1.5` (`E+..E+++` `1.8–2.5`), `D−` `2.6–3.4`, `D` `3.5` (`D+..D+++` `4.0–5.5`), `C−` `5.6–6.9`, `C` `7.0` (`C+..C+++` `8.0–11.0`), `B−` `11.1–13.9`, `B` `14.0` (`B+..B+++` `16.0–22.0`), `A−` `22.1–29.9`, `A` `30.0` (`A+..A+++` `35.0–55.0`), `S−` `56.0–69.9`, `S` `70.0` (`S+..S+++` `85.0–130.0`), `SS−` `131.0–169.9`, `SS` `170.0` (`SS+..SS+++` `200.0–350.0`), `SSS−` `351.0–499.9`, `SSS` `500.0` (`SSS+..SSS+++` `600.0–999.0`), `EX` `1000.0+`. *(Note worked example at `L154` uses `Rapid Climbing (D+) | Rank Value: 3.5`, which is actually `D`'s table value rather than `D+`'s `4.0`!)*
- **Stat Allocation (`L137–188`):**
  - `Body` → Power/Speed/Vitality; `Flow` → Energy.
  - **The Cognition Divide (`L140–142`):** Sensory/Detection → strictly **Perception**; Mental/Utility (e.g., `Pain Tolerance`) → **0 stats**.
  - Pure Utility (`Expression`, `Origin`, non-sensory Cognition) → **0 stats**.
  - **Relevance Ratio:** Primary `×1.0`, Secondary `×0.5`, Minor `×0.2`, normalized so sum = `rank_value`.
  - **Override A (`Pure Stat Concentration`, `L166–169`):** Multiply `rank_value × 1.5` into single targeted stat.
  - **Override B (`Amplifier Class`, `L171–187`):** `0` flat stats & `0` sub-stats; assigns `boost_X %` via table spanning `F− (0.5%)` to `SSS+++ (2,000.0%)` (e.g., `Strength Enhancement [D]` = `boost_power: 5.0`). Also adds phase names in header: `Pseudo (-) | Ignition (Base) | Flood (+) | Forge (++) | Threshold (+++)`.
- **Sub-Stat Maps (`L195–276`):**
  - **Power (6):** `pow_raw_force`, `pow_strike_force`, `pow_output_force`, `pow_impact_area`, `pow_structural_force`, `pow_control`.
  - **Speed (7):** `spd_movement`, `spd_burst`, `spd_attack_accel`, `spd_reaction`, `spd_reflex`, `spd_evasion`, `spd_agility`.
  - **Vitality (8):** `vit_structural_density`, `vit_physical_resist`, `vit_energy_resist`, `vit_mental_fortitude`, `vit_muscular_integrity`, `vit_regen_rate`, `vit_stamina`, `vit_toxin_resist`.
  - **Perception (8):** `per_sensory_range`, `per_sensory_processing`, `per_threat_detection`, `per_predictive`, `per_targeting`, `per_energy_sense`, `per_body_awareness`, `per_combat_intuition`.
  - **Energy (8):** `eng_pool`, `eng_regen_efficiency`, `eng_output_pressure`, `eng_burst_capacity`, `eng_sustained_output`, `eng_circulation_speed`, `eng_control_precision`, `eng_core_sensitivity`.
  - Primary ~50–60%, Secondary ~25–35%, Minor ~10–20%.

---

## 4. Examples & All 25 Devoured Traits List (`L285–459, L664–692`)
- **Two S-rank Example Traits (`L285–459`):** `Master Of The Dead (S)` (Expression / Layer: Control / Subcategory: Summoning; Undead Realm slave access) and `Explosive Seal (S)` (Expression / Layer: Offense / Subcategory: Trap; max 9 remote seals).
- **Notification Box (`L634–655`):** Shows `Creature`, `Rank`, `Type`, `Status`, 6-line `Description`, and ONLY `【 DEVOUR 】 【 CANCEL 】`.
- **Complete 25-Trait List (`L668–692`):**
  1. `Monarch's Bloodlust — B- (Cognition)` (*"Materialized killing intent. Weaker creatures die or freeze instantly. High mental strain."*)
  2. `Giant's Frame — C+++ (Body)`
  3. `Iron Scale Hide — C+++ (Body)`
  4. `Razorwhip Tail — C+++ (Body)`
  5. `Obsidian Talons — C++ (Body)`
  6. `Warborn Endurance — C++ (Body)`
  7. `Keen Reflexes — C++ (Cognition)`
  8. `Tremor Sense — C+ (Cognition)`
  9. `Venom Resistance — C (Body)`
  10. `Drakebone Skull — C− (Body)`
  11. `Pressure Lungs — C− (Body)`
  12. `Stone Tendons — C− (Body)`
  13. `Dense Blood — C− (Body)`
  14. `Serpentine Spine — D++ (Body)`
  15. `Pain Tolerance — D++ (Cognition)`
  16. `Rapid Climbing — D+ (Cognition)`
  17. `Bark Sense — D+ (Cognition)`
  18. `Ossified Fortification — D+ (Body)`
  19. `Iron Digestion — D+ (Body)`
  20. `Keen Smell — D (Cognition)`
  21. `Strength Enhancement — D (Body)`
  22. `Silent Heartbeat — D (Cognition)`
  23. `Branch Balance — E+ (Cognition)`
  24. `Hard Grip — E (Cognition)`
  25. `Burst Sprint — D- ()` *(parentheses blank — confirms `Burst Sprint (D−)` as the 25th trait missing from `Stat Mechanics & Interface.md`!)*
