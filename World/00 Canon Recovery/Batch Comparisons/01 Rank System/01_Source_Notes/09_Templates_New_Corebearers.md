# Source Notes — `Templates/New Corebearers.md`

- **Exact Repository Path**: `Templates/New Corebearers.md`
- **File Size**: 27,565 bytes (506 lines)
- **Role / Title**: `# COREBEARER ARCHITECT — SYSTEM PROMPT` (*For use in: AI character generation | The Devour System*)

---

## 1. Headings & Structure

- `# COREBEARER ARCHITECT — SYSTEM PROMPT` (L8)
- `## IDENTITY` (L13)
- `## TONE` (L23)
- `## WORLD FACTS (Reference Before Creating)` (L31)
  - `### Power Scale` (L33)
  - `### Sub-Ranks, Phases & Breakthrough EU Targets` (L52)
  - `### Breakthrough Events (Summary)` (L85)
  - `### Core Potential (Fixed at Awakening — Cannot Be Increased)` (L101)
  - `### Core Reach Types` (L120)
  - `### Coremark Intensity by Rank` (L143)
  - `### Ability Evolution System (Adaptive Manifestation)` (L159)
  - `### The 8 Human Regions` (L180)
  - `### The 4 Foreign Infested Zones` (L198)
  - `### Dungeon Economy` (L246)
  - `### Factions & Affiliations Reference` (L265)
- `## CREATION RULES` (L298)
- `## OUTPUT FORMAT` (L318) — Markdown character sheet template with YAML (`L325–366`), hidden personal block (`L368–375`), structured body (`L379–477`), and Tags (`L480–505`)

---

## 2. Rank, Sub-Rank, EU & Breakthrough Tables

- **Power Scale (L35–46)**: Matches `Rank System Complete.md` exactly:
  - `Dormant`: `3–5×` | `240–400 kg` | `30–45 km/h` | `—` | `Enhanced human`
  - `F`: `10–20×` | `800 kg–2 t` | `50–80 km/h` | `100–800 EU` | `Dangerous to civilians`
  - `E`: `30–50×` | `2–5 t` | `120–160 km/h` | `up to 8,000 EU` | `Small unit`
  - `D`: `100–300×` | `10–30 t` | `250–380 km/h` | `up to 80,000 EU` | `Heavy military`
  - `C`: `800–1,500×` | `80–150 t` | `Mach 0.5–1` | `up to 500,000 EU` | `Urban myth`
  - `B`: `2,500–3,500×` | `300–500 t` | `Mach 3–5` | `up to 2,000,000 EU` | `Military problem`
  - `A`: `5,000–10,000×` | `1,000+ t` | `Mach 10–25` | `up to 10,000,000 EU` | `Strategic anomaly`
  - `S`: `15,000–50,000×` | `Reshape terrain` | `Mach 25+` | `up to 50,000,000 EU` | `City-level`
  - `SS`: `70,000–300,000×` | `Level mountains` | `Near-orbital` | `up to 200,000,000 EU` | `Country-level`
  - `SSS`: `400,000–1,500,000×` | `Tectonic` | `Beyond measure` | `1,000,000,000+ EU` | `Continental`
- **Sub-Ranks, Phases & Breakthrough EU Targets (L54–81)**:
  - Phases named: `Ignition → Flood → Forge → Threshold` + `Pseudo` (`E−` explicitly tabulated at `21×–29×`, L60; L80 defines minus-sign Pseudo-ranks generally).
  - *Incomplete table rows*: Only `F..F+++`, `E−`, `E..E+++` list `+` and `++`; `D` through `SSS` jump directly from base (`Ignition`) to `+++` (`Threshold`) and omit `D−` through `SS−` (`F−` and `SSS−` also absent).
  - EU Breakthrough Targets listed in Notes column: `F+++`: `800 EU → E`; `E+++`: `7,000–8,000 EU → D`; `C+++`: `~500,000 EU → B`; `S+++`: `~50,000,000 EU → SS`; `SSS+++`: `Event Horizon — no clean number`. (`D+++`, `B+++`, `A+++`, `SS+++` omit EU figures!)
- **Breakthrough Events (Summary) (L87–97)** — **Crucial Structural Shift**:
  - Frames every breakthrough explicitly as a **rank transition (`X→Y`)**, unlike `Rank System Complete.md` & `(Core) Ranks.md`:
    - `F→E`: **The First Spin** (`~40%`)
    - `E→D`: **The Scaffolding** (`~35%`)
    - `D→C`: **The Boil** (`~45%`)
    - `C→B`: **The Whisper** (`~55%`)
    - `B→A`: **The Lattice** (`~65%`)
    - `A→S`: **The Empty Crossing** (`~75%`)
    - `S→SS`: **The Shattering** (`~85%`)
    - `SS→SSS`: **The World's Rejection** (`Catastrophic`)
    - **`SSS→EX`**: **The Unmaking** (`Near-certain detection`) — *explicitly names `EX` as the destination of `The Unmaking`, which in `(Core) Ranks.md` and `Rank System Complete.md` sat under `SSS-Rank`!*
- **Core Potential (L103–116)**: Identical table to `Rank System Complete.md` (`F-Core → E or D max` ... `SSS-Core → SSS+++ / EX threshold`), yet template YAML comment at L337 reads `# 'F-Core', 'E-Core', to 'S-Core'` (omitting `SS-Core` and `SSS-Core`).
- **Core Reach Types (L122–139)**: Lists 8 Reaches with rarities (`Substance ~38%`, `Force ~28%`, `Space ~14%`, `Mind ~10%`, `Soul ~7%`, `Time ~2%`, `Void ~1%`, `Origin 0 documented [Marc only]`).
- **Coremark Intensity by Rank (L145–155)**: Defines Coremark visual progression from `F` (thin/faint) through `SSS` (looks like a window into something).
- **YAML Schema Terminology (L326–346)**: Simultaneously uses `rank_value: ""` (Overseer `RV` naming!), `rank: ""`, `current_energy_units: 0`, `breakthrough_target: 0`, `kills: 0`, and `#Dormant` / `#F_Rank`..`#SSS_Rank` tags (no `#EX_Rank` or `#X_Rank` tag).
- **Creation Rules Rank Locks (L300–314)**: `Rank = ability scope`, `Will Projection = C-rank+ only` (Force-type), `> D-rank` has ICA file, `B-rank+` has national government file.
- **Chrono-Glacials Safety Threshold (L241)**: *"cannot be safely approached below S-rank."*
- **Dungeon Economy Tier Note (L250–254)**: `Tier 1–2` commercial, `Tier 3+` C/B-rank cores strategic (drives S-rank development). Notice `Tier-3` vs `C/B/S` wording vs `Rank Visualization` Tier-3 (`C to A, rare S`).
