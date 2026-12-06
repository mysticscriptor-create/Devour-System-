# Source Notes — `World/_Overseer_Reference_Tables.md`

- **Exact Repository Path**: `World/_Overseer_Reference_Tables.md`
- **File Size**: 16,199 bytes (249 lines)
- **Title**: `# Dimensional Overseer — Reference Tables` (*Quick-reference for all calculated systems in the Overseer database*)
- **Scope**: Database-mirrored numerical formulas for Core Reach (`8` categories) → 5 Vitals distribution (`40% / 25% / 11.67%` and `Origin 20%`), Vital Synergy Modifiers, 6-step Vital calculation pipeline (`RV → Base Vitals → Synergy Deltas → % Boosts`), Core Potential ceilings/multipliers, Daily Kill limits, 45-row Rank/RV/EU tables, and a D-rank Force Core worked example (`§11`). **Contains no Coremarks, no narrative Core Type abilities, and no 37 biological sub-stats.**

---

## 1. Headings & Structure Relevant to Batch 02
- `## 1. Core Reach → Vitals Allocation` (L6–21)
- `## 2. Vital Synergy Modifiers` (L25–37)
- `## 3. Vital Calculation: Step-by-Step` (L41–50)
- `## 6. Full Rank Table — All Sub-Phases` (L95–145 — `RV` scale `3` to `1,500,000`)
- `## 11. Quick Vitals Example — Force Core at D Rank (RV 100)` (L234–244)
- *(Sections 4, 5, 7, 8, 9, 10 cover Core Potential, Daily Kill Limits, EU/Kill transition math, Timeline Analysis, and EU notation — primarily Batch 01, noted for `RV` anchoring.)*
- Footer note (`L248`): *"Source: Dimensional Overseer v6.5 — all values reverse-engineered from `RANKS`, `POTENTIALS`, `MAX_DAILY_LIMITS`, and `calculateVitals()` logic."*

---

## 2. Core Reaches & Historical Vital Allocation Model (`§1 L6–21`)

**Historical Universal Formula:**
- **Formula (`L21`):** `Main = RV × 0.40 · Secondary = RV × 0.25 · Others = (RV × 0.35) ÷ 3` *(printed as `11.67%`; `40 + 25 + 3 × 11.67 = 100.01%` rounded, `35% ÷ 3 = 11.666...%` exact)*.
- **Origin exception (`L19`):** `All 5 vitals get 20% RV equally`.

| Core Reach | Main Vital (`40% RV`) | Secondary Vital (`25% RV`) | Remaining 3 Vitals (`11.67% RV` each) |
|---|---|---|---|
| **Substance** | `Vitality` | `Power` | `Speed, Perception, Energy` |
| **Force** | `Power` | `Speed` | `Vitality, Perception, Energy` |
| **Space** | `Perception` | `Energy` | `Power, Speed, Vitality` |
| **Mind** | `Perception` | `Energy` | `Power, Speed, Vitality` |
| **Soul** | `Vitality` | `Energy` | `Power, Speed, Perception` |
| **Time** | `Speed` | `Perception` | `Power, Vitality, Energy` |
| **Void** | `Energy` | `Perception` | `Power, Speed, Vitality` |
| **Origin** | **`20%` RV to each** (`Power, Speed, Vitality, Perception, Energy`) | `←` | `←` |

*(Conflict/Historical Note vs `AUTHOR_CONFIRMED` Batch 02 Distributions: Author confirmed custom per-type percentages replacing the universal `40 / 25 / 11.67` split for the 7 non-Origin Reaches, e.g., `Space` and `Mind` are no longer identical as they are in `L14–15`.)*

---

## 3. Vital Synergy Modifiers & Step-by-Step Formula (`§2–§3 L25–50`)

### Synergy Formulas (`§2 L29–35`)
Applied to **base Vital values** after Core Reach allocation and before `%` boosts (`L27, L37`):
- **`Power`**: `+5% of Vitality + 2% of Energy` (*"Toughness & reserves push raw strength"*)
- **`Speed`**: `+3% of Power + 4% of Energy` (*"Strength & reserves improve agility"*)
- **`Vitality`**: `+5% of Energy` (*"Reserves reinforce durability"*)
- **`Perception`**: `+4% of Energy` (*"Reserves sharpen awareness"*)
- **`Energy`**: `*(no synergy bonus)*` (*"Energy is a pure base stat"*)

### 6-Step Calculation Pipeline (`§3 L43–50`)
1. Obtain **`Rank Value (RV)`** from §6 rank table (`Dormant = 3`, `F− = 8`, `F = 10`, ..., `SSS+++ = 1,500,000`).
2. Compute **Base Vitals** by multiplying `RV` by Core Reach `%` allocation (`40% / 25% / 11.67%`, or `20%` each for Origin).
3. Calculate **Synergy Deltas** from base vitals using §2 percentages.
4. Add synergy deltas → **Post-Synergy Vitals**.
5. Apply character-file `%` boost fields (`pwr_boost`, `spd_boost`, etc.).
6. **`Final Vital = Post-Synergy × (1 + boost% / 100)`** (`L50`).

---

## 4. Worked Example & Internal Numerical Discrepancy (`§11 L234–244`)

**Stated Example (`Force Core at D Rank, RV 100`):**
| Vital | Allocation | Base Value | Stated Synergy Formula | Document's Post-Synergy | Direct Math from §2 Formula (`Base + Synergy`) |
|---|---|---|---|---|---|
| `Power` | `40% RV` | `40.00` | `+5% Vit + 2% Energy` | **`≈ 41.52`** | `40 + 0.05(11.67) + 0.02(11.67) = 40.8167` (**`40.82`**) — **difference of `+0.70`** |
| `Speed` | `25% RV` | `25.00` | `+3% Pwr + 4% Energy` | **`≈ 26.39`** | `25 + 0.03(40.00) + 0.04(11.67) = 26.6667` (**`26.67`**) — **difference of `-0.28`** |
| `Vitality` | `11.67% RV` | `11.67` | `+5% Energy` | **`≈ 12.25`** | `11.67 + 0.05(11.67) = 12.2535` (**`12.25`**) — matches |
| `Perception` | `11.67% RV` | `11.67` | `+4% Energy` | **`≈ 12.15`** | `11.67 + 0.04(11.67) = 12.1368` (**`12.14` / `12.13`**) — **difference of `+0.01–0.02`** |
| `Energy` | `11.67% RV` | `11.67` | `*(none)*` | `11.67` | `11.67` — matches |

*(Notice `41.52` and `26.39` do not reconcile with applying §2's formulas to `Base Value = 40.00, 25.00, 11.67`.)*

---

## 5. Unique Details & Structural Gaps vs. Other Vitals Docs
- **Only Markdown document defining numeric Vital % distributions across Core Reaches** (both the legacy `40/25/11.67` table and the `Origin 20%` equal split) and numeric **`calculateVitals()` RV arithmetic**.
- **Duplicate `Space` & `Mind` Rows (`L14–15`):** Both have identical `40% Perception / 25% Energy / 11.67% Power, Speed, Vitality`.
- **No Sub-Stats or Imbalance Flags:** Computes directly at the 5-Vital RV level without the 37 biological sub-stats (`(Core) Vitals System.md`).
- **Energy as "Pure Base Stat" (`L35`):** Gives `Energy` zero incoming synergy bonus, conflicting with `(Core) Vitals System.md` where `Power`, `Speed`, `Vitality`, and `Perception` all feed back into Energy sub-stats (`+2%` to `+4%`).
- **Total Vital RV Sum Note:** Before boosts, the sum of Base Vitals equals `100% × RV` (e.g., `100.00`), whereas adding Synergy Deltas increases Total Post-Synergy RV above `100% × RV`.
