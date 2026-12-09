# Source Note 31: `Templates/` Trait Generation Templates (`New T.md`, `New Trait (updated).md`, `New Trait.md`, `New Trait (no sub).md`)

- **Exact paths & sizes:**
  - `Templates/New T.md`: `23,816` bytes (`695` lines)
  - `Templates/New Trait (updated).md`: `20,649` bytes (`542` lines)
  - `Templates/New Trait.md`: `17,698` bytes (`612` lines)
  - `Templates/New Trait (no sub).md`: `13,472` bytes (`488` lines)
- **Role in lore:** Iterative Obsidian Copilot system prompts defining how Marc's devoured traits map to numerical `rank_value` pools, `% boost` amplifiers (`Override B`), energy upkeep costs, mental load levels, and active/storage rules.

## Economic, Upkeep, Value-Pool & Discrepancy Data
- **Monetary Currency / Prices:** None. Establishes **abstract point-budget & upkeep economics** for traits (`rank_value` pools, `load` mental-cost tiers, `Reserve` pool stacking, and `Expression` ongoing upkeep).
- **Trait Power-Budget (`rank_value`) Scale (`New T` L91–119; `New Trait (updated)` L107–124; `New Trait` L57–75; `New Trait (no sub)` L57–75):**
  - Completely separate numeric scale from Corebearer `RV` (`10–1,500,000×` in `Rank System Complete` / `_Overseer_Reference_Tables`):
    - `F = 0.5` (`F+..+++: 0.7–1.0`), `E = 1.5` (`1.8–2.5`), `D = 3.5` (`4.0–5.5`), `C = 7.0` (`8.0–11.0`), `B = 14.0` (`16.0–22.0`), `A = 30.0` (`35.0–55.0`), `S = 70.0` (`85.0–130.0`), `SS = 170.0` (`200.0–350.0`), `SSS = 500.0` (`600.0–999.0`), `EX = 1000.0+`.
  - **Amplifier Percentage Table (`Override B`):** Ranges from `F−: 0.5%` / `F: 1.0%` through `SSS+++: 2,000.0%` (`New T` L175–185; `New Trait (updated)` L288–298; `New Trait` L201–212).
  - **Concentration Multiplier (`Override A`):** Single-stat traits multiply `rank_value × 1.5` (`New T` L169; `New Trait (updated)` L284–285).
- **Upkeep & Storage Mechanics (`New T` L343–348, L436; `New Trait (updated)` L66–75, L187–200):**
  - Example `Master Of The Dead (S)` cites *"extremely high energy drain per hour per slave"* (`New T` L348); `Explosive Seal (S)` caps simultaneous investments at `9 active seals` (`New T` L436).
  - `New Trait (updated)` explicitly governs **`Reserve`** traits (`same energy type stacks additively; different types = separate pools`, `L66, L192`) and **`Dimensional`** pocket-storage tiers (`F–D` small non-combat object pocket → `A–S` multi-chamber / brief living storage / 10m sense → `SS+` near-infinite storage, `L195–198`), all **locked while Marc's Core is fractured** (`L75, L199`).
- **Arithmetic & Count Discrepancies Inside Templates:**
  - `New T.md` worked example (`L154–162`) uses **`Rapid Climbing (D+)`** with `Rank Value: 3.5` (`3.5` is **D**, not `D+ = 4.0`!), giving `2.06 + 1.03 + 0.41 = 3.50`, whereas `New Trait.md` (`L180–182`) and `New Trait (no sub).md` (`L195–197`) correctly use **`D+ = 4.0`** (`2.35 + 1.18 + 0.47 = 4.00`).
  - `New T.md` (`L668–692`) lists `25` traits ending with `25. Burst Sprint — D-`, whereas `New Trait (updated).md` (`L517–540`), `New Trait.md` (`L586–609`), and `New Trait (no sub).md` (`L462–485`) list **`24`** traits (omitting `Burst Sprint`).
  - `New Trait (updated).md` (`L119`) assigns **`SSS+++ = 999.0`**, while line `L123` uses `"SS-": "131.0–169.0"` (`169.0` instead of `169.9` in `New T.md` L113).
