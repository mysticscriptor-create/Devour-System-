# Source Notes — `World/(SYS) Stat Mechanics & Interface.md`

- **Exact Repository Path**: `World/(SYS) Stat Mechanics & Interface.md`
- **File Size**: 41,142 bytes (937 lines)
- **Role / Title**: `# ◈ The Devour System — Stat Mechanics & Interface Reference` (*Complete rules for traits, vitals, forms, and progression*)

---

## 1. Headings & Structure

- `# ◈ The Devour System — Stat Mechanics & Interface Reference` (L1)
- `# Section 1 — Trait Mechanics` (L14)
  - `## 1.1 — Trait Rank vs Corebearer Rank` (L19)
  - `## 1.2 — The Five Trait Categories` (L43)
  - `## 1.3 — Form-Bound vs Form-Free` (L57)
  - `## 1.4 — How Traits Affect Stats` (L69)
  - `## 1.5 — Mind Load` (L89)
- `# Section 2 — Stat Framework` (L103)
  - `## The Five Vitals` (L108)
  - `## Stat Dependency Web` (L123)
  - `## Sub-Rank Phases` (L136)
- `# Section 3 — The System Interface` (L147)
  - `## Monster Form Interface` (L151)
  - `## Human Form Interface` (L199)
- `# Section 4 — Starting Vitals Explained` (L248)
  - `## Monster Form Vitals — Reasoning` (L253)
  - `## Human Form Vitals — Reasoning` (L309)
- `# Section 5 — All 25 Traits Categorized` (L337)
  - `## 🔱 BODY TRAITS — Form-Bound` (L342)
  - `## 👁 COGNITION TRAITS` (L629)
  - `## ⚡ FLOW & RESERVE TRAITS` (L825)
  - `## 🩸 ORIGIN TRAITS` (L831)
  - `## 👑 EXPRESSION TRAITS` (L872)
- `# Section 6 — Quick Reference Tables` (L878)
  - `## Trait Count by Category` (L882)
  - `## Active Traits by Form` (L895 — empty section)
  - `## Vital Comparison — Both Forms` (L901)
  - `## Trait Rank Expression Cap (by Current Corebearer Rank)` (L913)
- Cross-references (L932–936)

---

## 2. Rank, Sub-Rank & Stat Mechanics

- **Sub-Rank Phases (Section 2, L136–144)**:
  - `Base (no plus)` = **Ignition**
  - `+` = **Flood**
  - `++` = **Forge**
  - `+++` = **Threshold**
  - *(Note: `-` / `Pseudo` sub-ranks appear in actual Vital readouts [`C−`, `D−`] and Trait Ranks [`C−`, `D−`, `B−`], even though the `Sub-Rank Phases` table in L136–144 omits the minus row! Also omits `Dormant`, `RV`, and numeric multipliers `×`.)*
- **Trait Rank vs Corebearer Rank (Section 1.1, L19–40)**:
  - **Corebearer Rank**: total biological whole-person power.
  - **Trait Rank**: isolated biological feature rating (e.g., `E`, `E+`, `D`, `D+`, `D++`, `C−`, `C`, `C+`, `C++`, `C+++`, `B−`).
  - **Rule 1 — Expression Cap**: Trait output capped by host Corebearer rank; **Mind Load** limits simultaneous trait count/rank (warns at `10+`, `20+`, and `25` approaching edge).
  - **Rule 2 — Accumulation Does Not Stack Into Rank**: Absorbing `300` D-rank traits does not make someone D-rank; traits expand the ceiling of what a Vital can express and enrich breakthrough potential rather than granting rank directly.
- **Trait Rank Expression Cap Table (at F-rank Corebearer, L913–925)**:
  - `E / E+ / E++ / E+++`: `90–100%`
  - `D− / D / D+ / D++ / D+++`: `70–90%`
  - `C− / C / C+`: `40–60%`
  - `C++ / C+++`: `25–40%`
  - `B−`: `15–20%`
  - `B and above`: `<15%`
- **Five Vitals + Core Stability (Section 2, L108–132)**: `Power`, `Speed`, `Vitality`, `Perception`, `Energy`, plus `[HIDDEN]` `Core Stability` (classified as `fractured-but-stabilizing` for Marc, L119) and `[SEALED]` `Core Potential` (L174). Same dependency formulas (`Power` ≤ `Vitality` + 1 tier; `Speed` capped by `Perception`; `Energy` ≤ `Core Stability`; `Recovery = Vitality × Energy efficiency`; `Resistance = Vitality × Rank tier`; `Output Efficiency = Energy × Control`).
- **Marc's Starting Vitals (Two-Form Version, Sections 3, 4 & 6)**:
  - **Abyssal Hybrid (Monster Form, Active)**: Power `D+`, Speed `E`, Vitality `C−`, Perception `D++`, Energy `F+`. (Explicitly differs from `Rank System Complete.md` / `Rank Visualization.md`, where `Form: Monster [Active]` has Power `E`, Speed `F++`, Vitality `D++`, Perception `F+`, Energy `F`!)
  - **Human Hybrid (Human Form)**: Power `F++`, Speed `F+`, Vitality `D−`, Perception `E+`, Energy `F`.

---

## 3. Internal Contradictions & Anomalies in This Document

1. **Trait Count Math (`24` vs `25`)**: Header & tables (L183, L891) state `25 / 25 slots filled` and `Total: 25`, yet the sum of categories listed in L184–188 & L886–890 is `14 Body + 9 Cognition + 0 Flow + 1 Origin + 0 Expression = 24`. Furthermore, Section 5 actually contains `14` Body + `9` Cognition + `1` Origin = `24` trait cards.
2. **Form-Free Cognition & Dormant Count Mismatch**: Human Form Interface (L232–238) lists `2 Body + 5 Cognition + 1 Origin = 8 active` and `17 traits dormant` (`8 + 17 = 25`), whereas Section 6 table (L887) says Cognition has `6 Form-Free / 3 Form-Bound` — and in Section 5 cards, `8` of the `9` Cognition traits are labeled `Form-Free` or `Form-Free (partial)` (`Rapid Climbing` is labeled `Status: Form-Free` at L767 yet its text says `"suppressed in Human Form"` at L776, and `Hard Grip` is `Form-Free (partial)` at L789)!
3. **`Monarch's Bloodlust` Category Mismatch**: Placed under `## 🩸 ORIGIN TRAITS` (L831), counted as `Origin [1 trait]` (L187, L889), and L52 calls it `Origin` (borderline), yet its trait card (L845) reads `Type: Cognition`.
4. **Expression Cap Internal Contradictions**:
   - L922 limits `C+++` at F-rank to `25–40%` expression, yet L501 states `Giant's Frame (C+++)` operates at `(60% cap)`!
   - L923 lists `B−` expression cap at `15–20%`, L34 says Marc expressed `"maybe 20–30%"` of `Monarch's Bloodlust (B−)`, and L863 warns against `"above 15% capacity"`.
5. **Sub-Rank Phases Table Incomplete**: L138–143 omits `−` (`Pseudo`), despite `C−`, `D−`, and `B−` being used extensively throughout the document.
6. **Empty Section**: `## Active Traits by Form` (L895–899) has no content.
7. **Broken Cross-Reference Names**: References `[[004_Rank_Visualization_Complete.md]]` and `[[002_Zenith_Inheritance.md]]` (different from `Rank System Complete.md`'s `[[002_Dungeon_System.md]]` / `[[012_Cosmic_Map_Complete.md]]`).
