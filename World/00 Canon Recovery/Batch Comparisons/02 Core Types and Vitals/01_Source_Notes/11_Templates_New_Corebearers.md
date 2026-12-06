# Source Notes — `Templates/New Corebearers.md`

- **Exact Repository Path**: `Templates/New Corebearers.md`
- **File Size**: 27,565 bytes (506 lines)
- **Title**: `# COREBEARER ARCHITECT — SYSTEM PROMPT` (`L8`)
- **Scope**: AI character creation prompt/template for *The Devour System* containing Power Scale (`Dormant`–`SSS`), Sub-Ranks, Breakthrough Events, Core Potential, **Core Reach Types** (all `8` types + Coremark appearance/feel + rarity + ICA monitor level + rules), **Coremark Intensity by Rank (`F`–`SSS`)**, Ability Evolution, 8 Human Regions, 4 Foreign Infested Zones, Factions, Creation Rules (`#1–15`), and YAML/Markdown character sheet schema. **Contains NO Vital definitions, NO 37 sub-stats, NO Vital allocation percentages, NO cross-stat formulas, and NO RV calculation formulas (only `rank_value: ""`).**

---

## 1. Headings & Structure
- `## IDENTITY` (`L13`) / `## TONE` (`L23`)
- `## WORLD FACTS (Reference Before Creating)` (`L31`):
  - `### Power Scale` (`L33`)
  - `### Sub-Ranks, Phases & Breakthrough EU Targets` (`L52`)
  - `### Breakthrough Events (Summary)` (`L85`)
  - `### Core Potential (Fixed at Awakening — Cannot Be Increased)` (`L101`)
  - `### Core Reach Types` (`L120`)
  - `### Coremark Intensity by Rank` (`L143`)
  - `### Ability Evolution System (Adaptive Manifestation)` (`L159`)
  - `### The 8 Human Regions` (`L180`)
  - `### The 4 Foreign Infested Zones` (`L198`)
  - `### Dungeon Economy` (`L246`)
  - `### Factions & Affiliations Reference` (`L265`)
- `## CREATION RULES` (`L298`)
- `## OUTPUT FORMAT` (`L318–505`): YAML frontmatter (`L325–366`), hidden `PERSONAL` block (`L368–375`), Markdown sections (`L379–477`), Tags (`L480–504`).

---

## 2. Core Reach Types & Classifications (`L120–140, L303–310, L484–485`)

| Type | What It Controls | Mark Look | Mark Feel | Rarity | ICA Monitor Level |
|---|---|---|---|---|---|
| **Substance** | Matter — fire, water, earth, metal, acid, biology, radiation | Precise geometry, lattices, technical angles | Cool to touch | ~38% | Standard |
| **Force** | Movement — kinetics, barriers, vibration, will projection, gravity-adjacent | Radial lines from empty center point | Faint pressure felt nearby | ~28% | Standard |
| **Space** | Location — teleport, portals, spatial cuts, pocket dimensions, anchoring | Impossible overlapping geometry | Shifts with viewing angle | ~14% | Elevated |
| **Mind** | Consciousness — thoughts, illusions, compulsion, telepathy, memory | Flowing script in no known language | Feeling of being read | ~10% | High |
| **Soul** | Life — healing, death, soul tethering, life sense, resurrection-adjacent | Organic branches, roots, veins, mycelium | Slightly warmer than skin | ~7% | High |
| **Time** | Temporal flow — slow, rewind, accelerate, precognition, age | Spirals inside spirals, no end point | Brief déjà vu in observers | ~2% | Very High |
| **Void** | Absence — nullification, erasure, dimensional decay, unmaking | Defined emptiness, bounded negative space | Resists sustained eye contact | ~1% | Tier 1 |
| **Origin** | Source identity of existence — Marc only | No standard mark / or everything at once | Unreadable by ICA scanners | 0 documented | — |

*(Sum of documented non-Origin rarities: `38 + 28 + 14 + 10 + 7 + 2 + 1 = 100%`.)*

### Behavioral Notes & Creation Rules (`L133–139, L302–310`)
- **Substance (`L133, L303`):** Reshapes what already exists; cannot create from nothing; always environment-dependent.
- **Force (`L134, L309, L430`):** Precision; redirecting beats enduring. **Will Projection** (`L309, L430`) is **`C-rank+ only`** — defined as a **Force-type expression** where concentrated intent becomes directional physical pressure.
- **Space (`L135`):** Scales disproportionately at high ranks; requires knowing the environment first.
- **Mind (`L136, L306`):** Works on any nervous system; leaves no physical trace; most regulated type (`Compulsion` abilities require ICA monitoring status note).
- **Soul (`L137`):** Ethically complex; high-rank Soul-types can influence death itself.
- **Time (`L138, L307`):** Every documented Time-type is under permanent ICA surveillance.
- **Void (`L139, L308`):** Some expressions erase the *record* of something, not the thing itself; ICA **Tier 1** threat.
- **Origin (`L116, L131`):** Marc only; Core Potential effect *"undefined by any existing classification"*; mark is *"No standard mark / or everything at once"*, unreadable by ICA scanners; `0 documented`.
- **Mixed Coremarks (`L305`):** Fewer than **`30` documented in `650` years** — major story signal, not cosmetic flavor.

---

## 3. Coremark Intensity by Rank (`L143–156`)
- **F:** Thin, faint — barely committed
- **E:** Slightly thicker, settled
- **D:** Full-weight lines, visible in normal light
- **C:** Deepens; first faint glow in darkness
- **B:** Clear luminescence in low light; full design complexity reached
- **A:** Pulses faintly in sync with energy output
- **S:** Always slightly glowing, even in daylight
- **SS:** Secondary energy organ — measurable output at all times
- **SSS:** Appears to exist slightly outside the skin — looks like a window into something

*(Note: `Dormant` has no entry in the Coremark Intensity by Rank table.)*

---

## 4. Core Potential, Breakthroughs & Other Attributes
- **Core Potential (`L101–116`):** Fixed at Awakening — cannot be increased (`F-Core` max `E or D`, `E-Core` `D or C`, `D-Core` `B or C`, `C-Core` `B or A`, `B-Core` `A or S`, `A-Core` `S or SS`, `S-Core` `SS or SSS`, `SS-Core` `SSS`, `SSS-Core` `SSS+++ / EX threshold`). YAML comment `L337` restricts schema example to `'F-Core', 'E-Core', to 'S-Core'`.
- **Breakthroughs (`L85–97`):** Breakthrough event names match `(Core) Rank System Complete.md` (`B→A The Lattice`, `A→S The Empty Crossing`, `S→SS The Shattering`, `SS→SSS The World's Rejection`, `SSS→EX The Unmaking`), while omitting all `Core State` (`The Seed`–`The Collapse`) and Dual-Core synchronization descriptions.
- **Character Sheet Fields (`L326–442`):**
  - YAML uses `rank_value: ""`, `rank: ""`, `core_reach: ""`, `core_potential: ""`, `coremark_location: ""`, `coremark_description: ""`, `current_energy_units: 0`, `breakthrough_target: 0`.
  - Body has `### 🧬 Core Information` (`Type, Rank, Coremark, Affiliation`), `Core Stability:` (`L432`), and `### 🎯 Coremark Details` (`Location, Description, Special Note`).
  - **No Vital fields (`Power/Speed/Vitality/Perception/Energy`) appear in the character sheet output schema.**

---

## 5. Relevant Cross-Document Differences Spotted
1. **Mixed Coremark Count / Timeframe (`L305`):** `fewer than 30 documented in 650 years` — check against `(Core) Types Coremarks.md` (`650y` vs `580y` Hel Vaur framework).
2. **Time Rarity (`L129`):** Lists `~2%` (consistent with `(Core) Types Coremarks.md` table `L482`, conflicting with `(Core) Types Coremarks.md` prose `L313` `<1 in 10,000`).
3. **Origin Coremark (`L131`):** Described as `"No standard mark / or everything at once"` and `"Unreadable by ICA scanners"`.
4. **Coremark Luminescence Start (`L150` vs `013 CORE TYPES & COREMARKS.md`):** Starts faint glow in darkness at **`C`** (`L150`) and clear luminescence in low light at **`B`** (`L151`).
5. **Will Projection (`L309, L430`):** Strictly **`C-rank+` Force-type expression** here (compare `(Core) Types Coremarks.md`).
6. **Dormant Baseline (`L37`):** `3–5×` (`240–400 kg`, `30–45 km/h`, `—` EU capacity) — consistent with Batch 01 locked anchor.
