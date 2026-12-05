# Source Note 14 — `Templates/New T.md`

- **Exact Path:** `Templates/New T.md`
- **File Size:** 23,816 bytes
- **Line Count:** 695 lines

## Headings & Subsections
- `# Devour System World Bible` (L8)
  - `## 📖 System Role` (L16)
  - `## 🌑 Core World & Story Background` (L27)
  - `## ⚙️ Trait Creation Rules (Strict)` (L39)
    - `### Rank Value System (for Traits)` (L85)
  - `## RANK VALUE REFERENCE (Use these exact numbers)` (L89)
  - `## 📊 STAT ALLOCATION DIRECTIVE (IMPORTANT)` (L124)
    - `### 1️⃣ THE VITALS BREAKDOWN` (L128)
    - `### 2️⃣ BASE ALLOCATION RULES` (L137)
    - `### 3️⃣ VALUE POOL & RELEVANCE RATIO` (L145)
    - `### 4️⃣ SPECIAL STAT MODIFIERS` (L164)
      - `#### Override A: Pure Stat Concentration (Flat Base Boost)` (L166)
      - `#### Override B: The Amplifier Class (Percentage Boost)` (L171)
    - `### 5️⃣ SUB-STAT ALLOCATION (Apply after Step 4)` (L189)
      - `#### SUB-STAT MAPS` (L195)
      - `#### ALLOCATION RULE` (L256)
      - `#### Validation Check` (L269)
- `# Examples Traits` (L281)
  - `## 1. Master Of The Dead (S-rank Expression)` (L285)
  - `## 2. Explosive Seal (S-rank Expression)` (L378)
- `# Trait Template` (L460)
  - `## 📋 Exact Output Format` (L466)
  - `## 🔗 Register Trait (Manual Auto-System)` (L658)
  - `## All Devoured Traits (with Short Description)` (L664)

## Extracted Rank System Definitions, Values & Rules

### 1. Narrative Trait Rank Descriptions (`L48–L52`)
- `F / E` → weak but still dangerous traits (`L49`)
- `D / D+ / D++` → useful traits (`L50`)
- `C- / C / C+ / C++ / C+++` → World's elites, traits that are considered elite/extremely dangerous (`L51`)
- `B+ and above` → Extremely horrifyingly powerful with heavy backlash (`L52`)

### 2. Trait Complexity & Scaling Rule (`L75–L81`, `L120`)
- Higher-rank traits contain multiple layers of enhancement, additional effects, better efficiency, wider range, stronger passives, or secondary abilities (`L76–L77`, `L120`).
- Example progression (`L78–L81`): `Rapid Climbing` at `D+` (basic instinctual route calc) → `C+` (+ energy-efficient movement, grip adhesion, reduced stamina cost) → `S` (+ mid-air adjustments, temporary gliding, climbing energy-based surfaces).

### 3. Trait Rank Value (`rank_value`) Table (`L89–L119`)
*(Entirely separate numerical scale from Corebearer RV / Power Multiplier scales; used for **Traits**)*

| Rank | `rank_value` | Tier | Logic & Scaling (`L91–L119`) |
|---|---|---|---|
| **F** | **0.5** | Base | Weakest support level. |
| **F+ / F++ / F+++** | **0.7 — 1.0** | Tiers | Linear growth at the bottom. |
| **E− (Pseudo)** | **1.1 — 1.4** | Buffer | Pseudo-Rank Gap |
| **E** | **1.5** | Base | Standard combat entry. |
| **E+ / E++ / E+++** | **1.8 — 2.5** | Tiers | The "Professional" baseline. |
| **D− (Pseudo)** | **2.6 — 3.4** | Buffer | Pseudo-Rank Gap |
| **D** | **3.5** | Base | Elite combatant / Specialist. |
| **D+ / D++ / D+++** | **4.0 — 5.5** | Tiers | High-efficiency squad leader. |
| **C− (Pseudo)** | **5.6 — 6.9** | Buffer | Pseudo-Rank Gap |
| **C** | **7.0** | Base | Conqueror-level; Strategic power. |
| **C+ / C++ / C+++** | **8.0 — 11.0** | Tiers | Peak of the common ranks. |
| **B− (Pseudo)** | **11.1 — 13.9** | Buffer | Pseudo-Rank Gap |
| **B** | **14.0** | Base | Bastion-level; National assets. |
| **B+ / B++ / B+++** | **16.0 — 22.0** | Tiers | High-tier catastrophic power. |
| **A− (Pseudo)** | **22.1 — 29.9** | Buffer | Pseudo-Rank Gap |
| **A** | **30.0** | Base | Ascendant-rank. |
| **A+ / A++ / A+++** | **35.0 — 55.0** | Tiers | Near-Sovereign potential. |
| **S− (Pseudo)** | **56.0 — 69.9** | Buffer | Pseudo-Rank Gap |
| **S** | **70.0** | Base | Sovereign-level. |
| **S+ / S++ / S+++** | **85.0 — 130.0** | Tiers | Reality-warping sovereignty. |
| **SS− (Pseudo)** | **131.0 — 169.9** | Buffer | Pseudo-Rank Gap |
| **SS** | **170.0** | Base | Supra-Sovereign. |
| **SS+ / SS++ / SS+++** | **200.0 — 350.0** | Tiers | Existence-defining power. |
| **SSS− (Pseudo)** | **351.0 — 499.9** | Buffer | Pseudo-Rank Gap |
| **SSS** | **500.0** | Base | Singularity. |
| **SSS+ / SSS++ / SSS+++** | **600.0 — 999.0** | Tiers | The absolute edge of biology. |
| **EX** | **1000.0+** | Ω | *(blank cell)* |

*(Note: Excludes `F−`, includes `SSS−`, adds `EX` with tier `Ω` and `rank_value: 1000.0+`. Uses Corebearer names `Conqueror` [C], `Bastion` [B], `Ascendant` [A], `Singularity` [SSS], and introduces `Sovereign-level` for `S` and `Supra-Sovereign` for `SS`—note that other documents use `Sovereign` for `Rank 1 Sovereign Soul` post-SSS or `Ascendant`/`Apex` for A.)*

### 4. Stat Allocation, Override A & Amplifier Table (`L128–L187`)
- **Base Allocation Rules (`L137–L143`)**: Body (Power, Speed, Vitality) and Flow (Energy) > 0; Cognition divides into Sensory/Detection (`Perception`) vs Mental/Utility (`0 stats`); Pure Utility (`Expression`, `Origin`) = `0`.
- **Relevance Weights (`L148–L152`)**: Primary `×1.0`, Secondary `×0.5`, Minor `×0.2`. Total `stat_*` sum = `rank_value`.
  - *Internal inconsistency (`L154–L162`)*: Example writes **`Rapid Climbing (D+) | Rank Value: 3.5`**, giving `stat_speed: 2.06`, `stat_power: 1.03`, `stat_perception: 0.41` (Total `3.5`). However, the file's own table (`L99–L100`) assigns `3.5` to **`D`** and `4.0 — 5.5` to **`D+ / D++ / D+++`**.
- **Override A (`L166–L169`)**: Pure Stat Concentration multiplies `rank_value` by `1.5×`, assigned to one stat.
- **Override B (`L171–L187`)**: Amplifier Class gives `0` flat stats/sub-stats and populates `boost_*` percentage from the 45-cell table (9 ranks `F`–`SSS` × 5 sub-ranks `Pseudo (-)` through `Threshold (+++)`):
  - Column headers: `Pseudo (-)` | `Ignition (Base)` | `Flood (+)` | `Forge (++)` | `Threshold (+++)`
  - `F`: `0.5%` / `1.0%` / `1.2%` / `1.4%` / `1.6%`
  - `E`: `2.0%` / `3.0%` / `3.5%` / `4.0%` / `4.5%`
  - `D`: `4.8%` / `5.0%` / `6.5%` / `8.0%` / `9.5%`
  - `C`: `9.8%` / `10.0%` / `13.0%` / `16.0%` / `19.0%`
  - `B`: `19.5%` / `20.0%` / `25.0%` / `30.0%` / `35.0%`
  - `A`: `38.0%` / `40.0%` / `55.0%` / `70.0%` / `85.0%`
  - `S`: `95.0%` / `100.0%` / `150.0%` / `200.0%` / `250.0%`
  - `SS`: `280.0%` / `300.0%` / `400.0%` / `500.0%` / `600.0%`
  - `SSS`: `800.0%` / `1,000.0%` / `1,250.0%` / `1,500.0%` / `2,000.0%`

### 5. Sub-Stats & Devoured Traits Snapshot (`L195–L277`, `L664–L692`)
- Full sub-stat schema: 6 Power, 7 Speed, 8 Vitality, 8 Perception, 8 Energy = 37 sub-stats (`L197–L253`).
- Lists **25** devoured traits (`L668–L692`), including `#25. Burst Sprint — D- ()` (`L692`) with empty type parentheses.
- Example 1 (`L288`) & Example 2 (`L381`): both `S`-rank Expression traits have `rank_value: 70` (no `stat_*` fields included in YAML example).
