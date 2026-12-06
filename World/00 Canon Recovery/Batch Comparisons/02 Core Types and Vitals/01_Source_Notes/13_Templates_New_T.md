# Source Notes — `Templates/New T.md`

- **Exact Repository Path**: `Templates/New T.md`
- **File Size**: 23,816 bytes (695 lines)
- **Title**: `# Devour System World Bible — Core Lore & AI System Prompt for Trait Generation` (`L8–10`)
- **Scope**: AI Trait Generator prompt defining the 5 Trait Categories, Rank Value (`rank_value`) scale (`F`–`EX`), the Five Vitals, Base Vital Allocation rules, Relevance Ratio formula, Override A (`1.5×`) & Override B (`boost_*` percentage amplifiers), all **37 sub-stats** (`pow_*`, `spd_*`, `vit_*`, `per_*`, `eng_*`) with additive summation validation (`sub-stats sum to parent`), example traits, YAML output schema, and 25-trait inventory (`L668–692`). **Contains NO 8 Core Types (`Substance/Force/...`), NO Coremarks, and NO cross-stat percentage synergy table.**

---

## 1. Headings & Structure
- `# Devour System World Bible` (`L8`)
- `## 📖 System Role` (`L16`)
- `## 🌑 Core World & Story Background` (`L27`)
- `## ⚙️ Trait Creation Rules (Strict)` (`L39`)
- `### Rank Value System (for Traits)` (`L85`) / `## RANK VALUE REFERENCE` (`L89–120`)
- `## 📊 STAT ALLOCATION DIRECTIVE (IMPORTANT)` (`L124–277`):
  - `1️⃣ THE VITALS BREAKDOWN` (`L128`)
  - `2️⃣ BASE ALLOCATION RULES` (`L137`)
  - `3️⃣ VALUE POOL & RELEVANCE RATIO` (`L145`)
  - `4️⃣ SPECIAL STAT MODIFIERS` (`L164`: Override A `L166`, Override B `L171`)
  - `5️⃣ SUB-STAT ALLOCATION (Apply after Step 4)` (`L189`: `SUB-STAT MAPS` `L195`, `ALLOCATION RULE` `L256`, `Validation Check` `L269`)
- `# Examples Traits` (`L281`): `Master Of The Dead` (`L285`), `Explosive Seal` (`L378`)
- `# Trait Template` (`L460–693`): `Exact Output Format` (`L466`), `Register Trait` (`L658`), `All Devoured Traits` (`L664–692`)

---

## 2. Five Vitals & 37 Sub-Stats (`L128–136, L195–277`)
- **Vital Definitions (`L130–135`):** *"Vitals represent raw mathematical output."*
  - **Power (`6` sub-stats):** Physical force (`Strength, striking force, lifting, destructive scale`). Fields: `pow_raw_force`, `pow_strike_force`, `pow_output_force`, `pow_impact_area`, `pow_structural_force`, `pow_control`.
  - **Speed (`7` sub-stats):** Kinetic capability (`Agility, reaction time, movement speed, evasion`). Fields: `spd_movement`, `spd_burst`, `spd_attack_accel`, `spd_reaction`, `spd_reflex`, `spd_evasion`, `spd_agility`.
  - **Vitality (`8` sub-stats):** Structural durability (`Physical/energy resistance, stamina, regeneration`). Fields: `vit_structural_density`, `vit_physical_resist`, `vit_energy_resist`, `vit_mental_fortitude`, `vit_muscular_integrity`, `vit_regen_rate`, `vit_stamina`, `vit_toxin_resist`.
  - **Perception (`8` sub-stats):** Cognitive/sensory superiority (`Threat detection, sensory range, combat intuition`). Fields: `per_sensory_range`, `per_sensory_processing`, `per_threat_detection`, `per_predictive`, `per_targeting`, `per_energy_sense`, `per_body_awareness`, `per_combat_intuition` (*"Emergent synthesis of all Perception sub-stats"*).
  - **Energy (`8` sub-stats):** Internal core output (`Fuel tank, aura strength, skill duration/capacity`). Fields: `eng_pool`, `eng_regen_efficiency`, `eng_output_pressure`, `eng_burst_capacity`, `eng_sustained_output`, `eng_circulation_speed`, `eng_control_precision`, `eng_core_sensitivity`.
- **Total sub-stats:** `6 + 7 + 8 + 8 + 8 = 37` (identical sub-stat list to `(Core) Vitals System.md`, rendered in YAML field format).

---

## 3. Attribute Formulas, Multipliers & Aggregation Rules (`L89–277`)
1. **Trait Rank Values (`L91–119`):** Scale runs `F = 0.5`, `F+/++/+++ = 0.7–1.0`, `E− = 1.1–1.4`, `E = 1.5`, `E+/++/+++ = 1.8–2.5`, `D− = 2.6–3.4`, `D = 3.5`, `D+/++/+++ = 4.0–5.5`, `C− = 5.6–6.9`, `C = 7.0`, `C+/++/+++ = 8.0–11.0`, `B− = 11.1–13.9`, `B = 14.0`, `B+/++/+++ = 16.0–22.0`, `A− = 22.1–29.9`, `A = 30.0`, `A+/++/+++ = 35.0–55.0`, `S− = 56.0–69.9`, `S = 70.0`, `S+/++/+++ = 85.0–130.0`, `SS− = 131.0–169.9`, `SS = 170.0`, `SS+/++/+++ = 200.0–350.0`, `SSS− = 351.0–499.9`, `SSS = 500.0`, `SSS+/++/+++ = 600.0–999.0`, `EX = 1000.0+`. *(This is the Trait-scale `rank_value` system, completely distinct numerically from the Corebearer `100 × 2.5` RV scale in `_Overseer_Reference_Tables.md`.)*
2. **Trait Category → Vital Mapping (`L42–46, L137–143`):**
   - `Body` → `Power, Speed, Vitality` (`Stats > 0`).
   - `Flow` *(note: called `Flow & Reserve` in `(SYS) Stat Mechanics`)* → `Energy` (`Stats > 0`).
   - `Cognition`: Split rule (*"The Cognition Divide"*):
     - *Sensory/Detection* → strictly `Perception` (`Stats > 0`).
     - *Mental/Utility* (e.g., `Pain Tolerance`) → `0 stats`.
   - `Expression` & `Origin` → strictly `0` for all `stat_` values (`L143`).
3. **Relevance Ratio Formula (`L145–162`):**
   - `sum(stat_X) = rank_value`.
   - Weights: `Primary = 1.0`, `Secondary = 0.5`, `Minor = 0.2`.
   - Worked Example (`Rapid Climbing D+`, given as `RV = 3.5`): `Speed (1.0)`, `Power (0.5)`, `Perception (0.2)`, total weight = `1.7` → `stat_speed = 3.5 × 1.0 / 1.7 = 2.06`, `stat_power = 3.5 × 0.5 / 1.7 = 1.03`, `stat_perception = 3.5 × 0.2 / 1.7 = 0.41` (sum = `3.5`).
4. **Override A — Pure Stat Concentration (`L166–170`):**
   - `stat_target = rank_value × 1.5` (for traits designed purely to boost a raw stat with no secondary utility, e.g., `Thick Muscle Fibers`).
5. **Override B — Amplifier Class (`boost_*` Percentage Boosts, `L171–187`):**
   - All `stat_*` and sub-stat fields `= 0`; populates `boost_power / boost_speed / boost_vitality / boost_perception / boost_energy` by rank:
     - `F`: `− 0.5%`, `Base 1.0%`, `+ 1.2%`, `++ 1.4%`, `+++ 1.6%`
     - `E`: `− 2.0%`, `Base 3.0%`, `+ 3.5%`, `++ 4.0%`, `+++ 4.5%`
     - `D`: `− 4.8%`, `Base 5.0%`, `+ 6.5%`, `++ 8.0%`, `+++ 9.5%`
     - `C`: `− 9.8%`, `Base 10.0%`, `+ 13.0%`, `++ 16.0%`, `+++ 19.0%`
     - `B`: `− 19.5%`, `Base 20.0%`, `+ 25.0%`, `++ 30.0%`, `+++ 35.0%`
     - `A`: `− 38.0%`, `Base 40.0%`, `+ 55.0%`, `++ 70.0%`, `+++ 85.0%`
     - `S`: `− 95.0%`, `Base 100.0%`, `+ 150.0%`, `++ 200.0%`, `+++ 250.0%`
     - `SS`: `− 280.0%`, `Base 300.0%`, `+ 400.0%`, `++ 500.0%`, `+++ 600.0%`
     - `SSS`: `− 800.0%`, `Base 1,000.0%`, `+ 1,250.0%`, `++ 1,500.0%`, `+++ 2,000.0%`
   - Example: `Strength Enhancement [D]`: `stat_power: 0`, `boost_power: 5.0`.
6. **Sub-Stat Aggregation Rule (`L191, L256–276`):**
   - **Sub-stats MUST sum to their parent `stat_X` value** (`Primary ~50–60%`, `Secondary ~25–35%`, `Minor ~10–20%`, unaffected `= 0`; single-function trait puts `100%` into one sub-stat).
   - *(Directly differs from `(Core) Vitals System.md`, which defines each Vital as a **"weighted average"** of its sub-stats rather than a sum of sub-stats.)*
   - *(Note on `boost_*` wording: YAML uses `boost_power: 5.0` for `5.0%` — raw percentage value without `%` sign.)*

---

## 4. Internal Inconsistencies & Formatting Errors
1. **Worked Example Rank vs RV Mismatch (`L154` vs `L99–100`):** Lists `Rapid Climbing (D+)` with `Rank Value: 3.5`, whereas the Rank Value Reference table assigns `3.5` to `D` (`Base`) and `4.0–5.5` to `D+ / D++ / D+++`.
2. **Core Fracture Note (`L33`) vs Example Output (`L154–162`) / Master List (`L678`):** `L33` says Marc *"can't use any trait that uses energy until it's healed"*, while `(SYS) Stat Mechanics & Interface.md` states Energy traits (`Flow & Reserve`) exist as `0` active in Marc's deck (`Pressure Lungs` is listed under `Body` here at `L678` despite giving Energy in `(SYS) Stat Mechanics`).
3. **25-Trait List Artifacts (`L668–692`):** Literal `\n> -` escape strings appear on lines `668–692`; `Burst Sprint — D- ()` (`L692`) has empty category parentheses.
4. **Cognition Divide (`L142`) vs `Pain Tolerance` (`L682`) vs `Rapid Climbing` (`L154–162`):** `L142` states Cognition traits give `Perception` only for Sensory/Detection and `0 stats` for Mental/Utility, yet `L155–161` gives `Rapid Climbing` (`Cognition`, `L683`) `Speed (Primary)` + `Power (Secondary)` + `Perception (Minor)` — directly violating `L139–141`'s rule that `Power/Speed/Vitality` come from `Body` traits and `Cognition` maps strictly to `Perception` or `0`!
