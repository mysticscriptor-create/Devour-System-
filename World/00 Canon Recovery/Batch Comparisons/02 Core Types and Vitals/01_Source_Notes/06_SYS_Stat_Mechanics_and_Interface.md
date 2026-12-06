# Source Notes — `World/(SYS) Stat Mechanics & Interface.md`

- **Exact Repository Path**: `World/(SYS) Stat Mechanics & Interface.md`
- **File Size**: 41,142 bytes (937 lines)
- **Title**: `# ◈ The Devour System — Stat Mechanics & Interface Reference` (*Complete rules for traits, vitals, forms, and progression*)
- **Scope**: System mechanics explaining how Traits, Forms (`Abyssal Hybrid` vs `Human Hybrid`), Mind Load, and Core Rank interact with the Five Vitals (`Power, Speed, Vitality, Perception, Energy`), plus the Stat Dependency Web, hidden `Core Stability` / `Core Potential`, Expression % caps, and dual-form Marc Vital readouts. **Contains NO Core Types/Coremarks, NO 37 sub-stat breakdown, NO Core Reach % allocations, and NO RV arithmetic.**

---

## 1. Headings & Structure
- `# Section 1 — Trait Mechanics` (L14): `1.1 Trait Rank vs Corebearer Rank`, `1.2 The Five Trait Categories`, `1.3 Form-Bound vs Form-Free`, `1.4 How Traits Affect Stats`, `1.5 Mind Load`
- `# Section 2 — Stat Framework` (L103): `The Five Vitals`, `Core Stability (Hidden)`, `Stat Dependency Web`, `Sub-Rank Phases`
- `# Section 3 — The System Interface` (L147): `Monster Form Interface` (`Abyssal Hybrid`), `Human Form Interface` (`Human Hybrid`)
- `# Section 4 — Starting Vitals Explained` (L248): `Monster Form Vitals — Reasoning`, `Human Form Vitals — Reasoning`
- `# Section 5 — All 25 Traits Categorized` (L337): `BODY TRAITS`, `COGNITION TRAITS`, `FLOW & RESERVE TRAITS`, `ORIGIN TRAITS`, `EXPRESSION TRAITS`
- `# Section 6 — Quick Reference Tables` (L878): `Trait Count by Category`, `Active Traits by Form` *(blank)*, `Vital Comparison — Both Forms`, `Trait Rank Expression Cap`

---

## 2. Five Vitals, Stat Dependency Web & Hidden Parameters (`§2 L103–144`)

| Vital | Definition / Measures | Dependency Rule |
|---|---|---|
| **Power** | Force exerted outward — strength, striking force, energy projection damage | Cannot exceed `Vitality` by `> 1 tier` |
| **Speed** | Kinetic capability — movement speed, reaction time, combat reflexes, evasion | Effectiveness capped by `Perception` |
| **Vitality** | Structural durability & biological resilience — resistance, recovery, stamina, regeneration | Foundation stat (`Power` & `Recovery` cannot outscale it) |
| **Perception** | Cognitive & sensory superiority — awareness, instinct, threat detection, sensory range | Secretly governs effective reaction time |
| **Energy** | Internal core output — energy pool, aura strength, ability activation, burst potential | Cannot exceed `Core Stability` (`[HIDDEN]`) |

- **Hidden Parameters:**
  - **`Core Stability [HIDDEN]` (`L118–119`):** Structural integrity of the Core (overload resistance, breakthrough success, backlash resistance, Devour compatibility, energy circulation efficiency). Marc's is `fractured-but-stabilizing`. *(Note: Wait — no `68%` value appears in this file! In this file it is strictly `[HIDDEN]` at L119, L173, L221.)*
  - **`Core Potential [SEALED]` (`L174, L222`).**
- **Stat Dependency Web (`L125–132`):**
  - `Power ↔ Vitality`: `Power` cannot exceed `Vitality` by more than `1` tier.
  - `Speed ↔ Perception`: Moving faster than you can process is wasted movement.
  - `Energy ↔ Core Stability`: Fuel cannot exceed tank integrity.
  - `Recovery` = `Vitality × Energy efficiency`
  - `Resistance` = `Vitality × Rank tier`
  - `Output Efficiency` = `Energy × Control (derived from Perception)`
- **Sub-Rank Phases (`L138–143`):** `Base (Ignition)`, `+ (Flood)`, `++ (Forge)`, `+++ (Threshold)` (`−` Pseudo phase is absent from §2's phase table, though `−` appears in `C−, D−` Vital scores and `B−, C−, D−` trait ranks).

---

## 3. Attribute Mechanics: How Traits, Forms & Expression Caps Affect Vitals (`§1, §4, §6`)

1. **Traits Expand Vital Ceilings (`§1.4 L73–85`):**
   - *"Traits do not directly change Vital stat numbers."*
   - Traits add biological hardware expanding what a Vital can express; the displayed Vital score reflects *effective output* actively online at the host's current Corebearer rank.
   - High-rank traits provide partial expression boosts even when suppressed by rank (e.g., `C+++ Iron Scale Hide` running at `40%` expression).
2. **Expression Cap by Current F-Rank Host (`§1.1 L31–34`, `§6 L917–924`):**
   - `E / E+ / E++ / E+++`: `90–100%`
   - `D− / D / D+ / D++ / D+++`: `70–90%`
   - `C− / C / C+`: `40–60%`
   - `C++ / C+++`: `25–40%`
   - `B−`: `15–20%`
   - `B and above`: `<15%`
3. **Dual-Form Vital Split (`§3–4, §6 L901–910`):**
   - **Abyssal Hybrid (Monster Form, Active):** `Power D+`, `Speed E`, `Vitality C−`, `Perception D++`, `Energy F+`.
   - **Human Hybrid (Human Form, Available):** `Power F++`, `Speed F+`, `Vitality D−`, `Perception E+`, `Energy F`.
   - Switching to Human Form suppresses `Form-Bound` Body hardware (dropping `Power` `D+ → F++`, `Vitality` `C− → D−`, `Energy` `F+ → F`), while `Form-Free (partial)` biological baselines (`Ossified Fortification` bone density, `Dense Blood` chemistry) and `Form-Free` Cognition traits (`Tremor Sense`, `Keen Smell`, `Bark Sense`, `Keen Reflexes`, `Pain Tolerance`, `Silent Heartbeat`, `Branch Balance`) persist, keeping `Perception` at `E+` and reducing `Mind Load` (`L99`).
   - Also notes `Giant's Frame (C+++)` increased mass actually *penalized* `Speed (E)` while boosting `Power (D+)` (`L267`), and `Pressure Lungs (C−)` provided the `+` bump on `Energy (F+)` via breath/compression (`L303, L333`).
4. **Five Trait Categories (`§1.2 L47–53`):** `Body (🔱)`, `Cognition (👁)`, `Flow & Reserve (⚡)`, `Origin (🩸)`, `Expression (👑)`. *(Noted for Batch 03 overlap.)*

---

## 4. Internal Contradictions & Missing Entries
1. **Expression % Mismatches (`§1.1, §5` vs `§6`):**
   - `Giant's Frame (C+++)` card (`L501`) says `60% cap`, contradicting §6 `C++ / C+++ = 25–40%` (`L922`).
   - `Monarch's Bloodlust (B−)`: `L34` prose says `20–30%`, card `L863` warns `>15% risks hemorrhage`, §6 `L923` gives `15–20%`.
2. **Trait Count & Form Status Accounting (`25` vs `24`, `Burst Sprint` Missing Card):**
   - `L9, L61, L183, L200, L311, L891` state **`25` traits**, yet `L184–188` sum `14 + 9 + 0 + 1 + 0 = 24` cards in Section 5 (`Burst Sprint (D−)` is cited in Speed reasoning at `L269` but has no trait card in §5).
   - `L232–238` state `8 active` (`2 Body + 5 Cognition + 1 Origin`) and `17 dormant`, matching `L887` (`Cognition: 6 Form-Free / 3 Form-Bound`), whereas all `9` Cognition cards in §5 list `Status : Form-Free` or `Form-Free (partial)` (with `Rapid Climbing` noting Human-form claw suppression in prose at `L776`).
   - `Monarch's Bloodlust` (`L839–846`) is under `ORIGIN TRAITS` (`L187, L889`) yet prints `Type : Cognition` at `L845`.
3. **Blank Section (`L895–899`):** `## Active Traits by Form` has empty body.
4. *(Note: No `987 EU` or `68% Core Stability` appears in this file — `Core Stability` is `[HIDDEN]` throughout.)*
