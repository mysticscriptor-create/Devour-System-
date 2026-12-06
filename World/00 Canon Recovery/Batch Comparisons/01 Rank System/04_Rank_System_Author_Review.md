# Batch 01 — Focused Author Review (Corebearer Rank System Only)

**Repository:** `mysticscriptor-create/Devour-System-` (`main` branch)  
**Scope:** Strictly Corebearer rank classifications, anchors, terminology, sub-ranks, EU/kill progression, breakthroughs, Core Potential ceilings, physical/biological progression, and post-`SSS` rank progression ceiling.  
*(Non-Batch-01 questions concerning Core Types/Vitals, Devour/Marc, Academy, Earth/Factions, Cosmology, Dungeons, and Trait Templates have been routed to `03_Cross_Batch_Findings_Parking_Lot.md`.)*

---

## Author-Confirmed Canon Decisions (Locked — Not Reopened)

1. **Single Dormant Rank:** Only **one `Dormant` rank** exists (`Dormant-1`, `Dormant-2`, and `Dormant-3` were temporary DataviewJS tests, not canonical ranks).
2. **Dormant RV Range:** Recovered **Dormant RV range is `3–5`**.
3. **Separate Rank vs. Vital Anchors:** **Earth Corebearer rank anchors** are separately defined from individual **Vital RV ranges**.

---

## Category 1 — Rank Anchors and Measurement Terminology

### 1.1 Lower-Rank Multipliers (`F` and `E`) & `Dormant` Baseline
* **Version A (`(Core) Ranks.md` `L19, L61`; `(COS) Cosmic Map Part1.md` `§10.2 L1105–1109`):**
  * **No separate `Dormant` tier in multiplier table** (`(Core) Ranks.md` omits `Dormant` entirely; `Part1 §10.2` adds `Dormant [Before F]` without a multiplier).
  * **`F` = `3×–10×`**, **`E` = `20×–50×`**, `D` = `100×–300×`, `C` = `800×–1,500×`, `B` = `2,500×–3,500×`, `A` = `5,000×–10,000×`, `S` = `15,000×–50,000×`, `SS` = `70,000×–300,000×`, `SSS` = `400,000×+`.
  * *Internal contradiction in `(Core) Ranks.md`:* `F, D, A, S, SS, SSS` measure multipliers against `"a normal human"`, whereas `E, C, B` measure against `"a Dormant human"` without defining Dormant.
* **Version B (`(Core) Rank System Complete.md` `L4–74`; `(Core) Rank Visualization.md` `L4–61`; `Templates/New Corebearers.md` `L33–81`):**
  * **`Dormant` = `3×–5×`** (`Enhanced human`; relative to `1× = peak trained human`). *(Matches confirmed Dormant RV `3–5` anchor.)*
  * **`F` = `10×–20×`** (`10, 13, 16, 20`), **`E` = `30×–50×`** (`30, 37, 44, 50`), matching `D–SSS+++` (`100` to `1,500,000`).
* **Version C (`_Overseer_Reference_Tables.md` `§6 L101–145`):**
  * Uses the exact `Version B` exponential curve from `F` (`10`) to `SSS+++` (`1,500,000`), but fixes **`Dormant` at integer `RV 3`** (the lower bound of `3–5`) and inserts **`F−` at `RV 8`** between `Dormant (3)` and `F (10)`.
  * **Author check:** Should the `F (10×–20×)` / `E (30×–50×)` scale (Version B) stand everywhere, and should `Dormant` be fixed at integer `RV 3` in database/table math or kept as `3–5`?

### 1.2 Rank Epithets (`C / B / A` and `SSS`)
* **Version A (`(Core) Rank System Complete.md`, `(Core) Ranks.md`, `Templates/New Corebearers.md`):**
  * `C` = **The Conqueror**, `B` = **The Bastion**, `A` = **The Ascendant**.
* **Version B (`(Core) Rank Visualization.md` `L206, L236, L268`):**
  * `C` = **The Commander**, `B` = **The Breaker**, `A` = **The Apex**. *(Plus Section 10 `L815–826` tactical threat descriptors: `Dangerous to civilians`, `Small unit equivalent`, `Heavy military asset`, `Urban myth`, `Military problem`, `Strategic anomaly`, `City-level`, `Country-level`, `Continental`.)*
* **`SSS` Alternate Alias (`(Core) Ranks.md` `L378`):**
  * Uses **`"The Singularity" *(Also: Supreme Sentinel)*`**, whereas all other rank docs use only `"The Singularity"`.

### 1.3 Measurement & Scale Terminology
* **Multipliers (`×`):** `(Core) Rank System Complete.md`, `(Core) Rank Visualization.md`, `(Core) Ranks.md`, `Templates/New Corebearers.md` (reference tables).
* **Rank Value (`RV`):** `_Overseer_Reference_Tables.md` (`RV 3`–`1,500,000`, `Max Rank Index 0–44`) and `Templates/New Corebearers.md` YAML key (`rank_value: ""`).
* **Essence Units (`EU`):** Primary unit in `(Core) Ranks.md`, `(Core) Rank System Complete.md`, `(Core) Ranks Beyond.md`, and `_Overseer_Reference_Tables.md` (`EU / Kill` & `EU Required`).
* **Note on Distinct Term:** `Templates/New T.md` / `New Trait*.md` also use **`rank_value`** for Traits on an unrelated `0.5–1000.0` scale.

---

## Category 2 — Sub-Rank Structure and Minus-Rank Meaning

### 2.1 Inclusion of `−` (Pseudo) Sub-Ranks & Table Coverage
* **Included (`E−` through `SS−`, 8 ranks):** `(Core) Rank System Complete.md` (`L36–76`), `(Core) Rank Visualization.md` (`L20–56`), and `_Overseer_Reference_Tables.md` (`§6 L106–136`). Defined as `Pseudo` phase where raw output exceeds current Core biological tier.
* **Excluded Entirely:** `(Core) Ranks.md` (`L3–12`) defines only 4 phases (`no suffix`, `+`, `++`, `+++`); `Templates/New Trait (updated).md` removes all `"-"` rows from `AMPLIFIER_TABLE` (`45 → 36` entries).
* **Partial Table (`Templates/New Corebearers.md` `L52–81`):** Defines `− (Minus)` generically at `L80`, displays `E−` (`21×–29×`) in the table (`L60`), omits `D−` through `SS−`, and omits `+`/`++` for `D` through `SSS` (listing `F..F+++`, `E−`, `E..E+++`, then Ignition base + `+++` Threshold only for `D..SSS`).

### 2.2 The `F−` (`6×–9×`) Gap vs. `_Overseer_Reference_Tables.md`
* **`(Core) Rank System Complete.md` & `Rank Visualization.md`:** Jump directly from `Dormant (3×–5×)` to `F (10×)`, leaving `6×–9×` unassigned (`No F−`).
* **`_Overseer_Reference_Tables.md` (`§6 L102`, `§7 L156`):** Inserts **`F−`** (`Implied Idx 1`, **`RV 8`**, **`EU / Kill 8`**, `EU Required = —` in §6, `F−→F = 104,464 EU / 13,058 kills / 871 base runs` in §7).
* **Author note:** Does `F−` belong in Corebearer canon, or was `Dormant (3–5×)` meant to jump straight to `F (10×)`? *(Confirmed: `Dormant` itself has NO sub-ranks — only one `Dormant` rank exists.)*

### 2.3 Universal `SSS−` (`300,001×–399,999×`) Gap
* **All Corebearer Docs (`Rank Complete`, `Visualization`, `Overseer`, `Ranks.md`, `New Corebearers`):** Jump directly from `SS+++` (`300,000×`) to `SSS` (`400,000×`), omitting `SSS−` (`300,001×–399,999×` unassigned). *(Conversely, `Templates/New T.md` / `New Trait.md` / `no sub` include `SSS-` at `400.0`.)*

### 2.4 Minus-Rank Values: Range vs. Exact Lower-Bound Integer
* **Multiplier Ranges:** `Rank System Complete.md`, `Rank Visualization.md`, and `New Corebearers.md` (`E−`) write ranges spanning up to the next rank (`E− = 21×–29×`, `D− = 51×–99×`, `C− = 301×–799×`, `B− = 1,501×–2,499×`, `A− = 3,501×–4,999×`, `S− = 10,001×–14,999×`, `SS− = 50,001×–69,999×`).
* **Single Lower-Bound Integers:** `_Overseer_Reference_Tables.md` (`§6`) assigns the exact floor integer (`E− = 21`, `D− = 51`, `C− = 301`, `B− = 1,501`, `A− = 3,501`, `S− = 10,001`, `SS− = 50,001`).

### 2.5 `+++` Phase Naming (`Threshold` vs. `Critical`)
* **`Threshold Phase`:** `(Core) Rank System Complete.md`, `(Core) Rank Visualization.md`, `(Core) Ranks.md`, `Templates/New Corebearers.md`.
* **`Critical Phase`:** `(Core) Ranks Beyond.md` consistently writes **`+++ Critical Phase`** across `SSS+++` and all 10 Ascension ranks (`L49–705`).

---

## Category 3 — EU Requirements and Progression

### 3.1 Core EU Capacity Scales (`~8×–10×` Split)
* **Scale A (`(Core) Ranks.md` `L19–382` & `(Core) Vitals System.md` `L317`):** `F = 100 EU`, `E = 1,000`, `D = 10,000`, `C = 50,000`, `B = 200,000`, `A = 1,000,000`, `S = 5,000,000`, `SS = 20,000,000`, `SSS = 100,000,000+`.
  * *Alignment note:* `(Core) Ranks Beyond.md` (`L34`) sets `Rank 1 Beyond SSS: Sovereign Soul = 500,000,000 EU`, stepping above Scale A's `100M+ SSS`.
* **Scale B (`(Core) Rank System Complete.md` `L1086–1097`):** `F = 100–800 EU`, `E = up to 8,000`, `D = up to 80,000`, `C = up to 500,000`, `B = up to 2,000,000`, `A = up to 10,000,000`, `S = up to 50,000,000`, `SS = up to 200,000,000`, `SSS = 1,000,000,000+`. *(Twice `Sovereign Soul`'s `500M` in `Ranks Beyond.md`.)*
* **Omitted / Outlier:** `(Core) Rank Visualization.md` omits EU entirely. `(SYS) Stat Mechanics & Interface.md` (`L477`) lists Dormant Marc's baseline at **`987 EU`** (exceeding Scale B's `800` F-cap and nearly matching Scale A's `1,000` E-cap).

### 3.2 Advancement EU, EU/Kill & Total Kills (`F → SSS`)
Three incompatible progression economies exist across the documents (with internal contradictions inside two of them):
* **Version A — `(Core) Rank System Complete.md` (`L719–726, L820–861, L1102–1111`):**
  * **EU/Kill (Same-rank):** `F = 50–80 (avg 65)`, `E = 150–250 (200)`, `D = 600–1,000 (800)`, `C = 2,500–4,000 (3,200)`, `B = 12,000–20,000 (16,000)`, `A = 80,000–150,000 (115,000)`, `S = 800k–2M`, `SS = 20M–50M`.
  * **Transition EU & Kills:** `F→E = 50k–70k EU` (`~6,000–10,000` F kills, `6–10 yrs`); `E→D = 400k–600k EU` (`~30k–50k` kills, `15–25 yrs`); `D→C = 3M–6M EU` (`~50k–90k` kills, `30–50 yrs`); `C→B = 15M–30M EU` (`~60k–100k`, `40–70 yrs`); `B→A = 80M–150M EU` (`~80k–120k`, `60–120 yrs`); `A→S = 600M+ EU` (`~100k+`, `80–200 yrs`); `S→SS` = Centuries; `SS→SSS` = Millennia / Event Horizon.
  * *Internal contradiction:* `50k–70k EU ÷ 65 EU/kill = 769–1,077 kills`, yet the same table prints `~6,000–10,000` kills (~9× higher; same ~10× gap at `E→D`, `D→C`, etc., even accounting for `"last 20% resistance"` at `L831`).
* **Version B — `(Core) Rank Visualization.md` (`L550–580, L832–841`):**
  * Gives identical **years** (`6–10` at F→E, ..., `80–200` at A→S) and **no EU numbers**, but prints **~10× fewer kills** than `Rank System Complete.md`: `F→E = ~500–900` F kills, `E→D = ~2,000–4,000`, `D→C = ~6,000–10,000`, `C→B = ~15,000–25,000`, `B→A = ~40,000–60,000`, `A→S = ~100,000+`.
  * *Internal contradiction:* `500–900` kills at `8–15 kills/day` takes `~33–113 days`, contradicting `6–10 years` in the adjacent column.
* **Version C — `_Overseer_Reference_Tables.md` (`§6–8 L99–205`):**
  * **Per-subrank EU/Kill:** `Dormant=3, F−=8, F=15, F+=22, F++=30, F+++=50, E−=60, E=80..E+++=200, D−=220..D+++=800, C−=900..C+++=3,200, B−=3,800..B+++=16,000, A−=20,000..A+++=115,000, S−=140,000..S+++=1,000,000, SS−=1,300,000..SS+++=12,000,000, SSS=20M, SSS+=40M, SSS++=80M, SSS+++=150M`.
  * **Per-subrank EU Required:** `104,464` (`F–F++`), `125,357` (`F+++/E−`), `1,035,714` (`E–E++`), `1,242,857` (`E+++/D−`), `6.845M` (`D–D++`), `8.214M` (`D+++/C−`), `38.333M` (`C–C++`), `46M` (`C+++/B−`), `337.857M` (`B–B++`), `405.429M` (`B+++/A−`), `3.571B` (`A–A++`), `4.286B` (`A+++/S−`), `50B` (`S–S++`), `60B` (`S+++/SS−`), `982.14B` (`SS–SS++`), `1.179T` (`SS+++`), `17.262T` (`SSS–SSS++`), `20.714T` (`SSS+++`).
  * **Summed F→E Transition (`§7 L156–160`):** `564,106 EU` across `F→F+→F++→F+++→E−→E` (`19,790` kills / `1,320` base runs at `15/day` — plus `104,464 EU / 13,058 kills / 871 runs` for `F−→F` = `32,848` kills / `668,570 EU` from `F−`).
  * *Internal ambiguities in `_Overseer_Reference_Tables.md`:* (1) §6 headers call the column `"EU Required to Reach"` (leaving `Dormant` & `F−` as `—`, pairing `+++`/`−`, and putting `20.714T` on `SSS+++`), while §7–8 treat each row's value as the **outbound cost** to reach the *next* sub-rank (making `SSS+++`'s `20.714T` value unused in §8). (2) §7 table header (`L153`) says `"Base Runs (15/day)"` across `F−..A−` even though row math divides by each rank's actual base (`15, 20, 25, 15, 10, 7`).

### 3.3 Corebearer Rank Ceiling Beyond `SSS` (Progression Limit Only)
*(Cosmology and cultivator tier comparisons belong to Batch 07; strictly the Corebearer rank-ladder question is recorded here.)*
* **Model A — 10 Ascension Ranks (`(Core) Ranks Beyond.md`; `(COS) Cosmic Map Part1 §10.2`, `Part2 §3.3`):** `SSS+++` opens directly into `1 Sovereign Soul (500M EU)` through `10 Primordial Candidate (Beyond measurement)`. Does not mention `EX` or `X`.
* **Model B — Hidden Ranks `EX` & `X` (`(COS) Cosmic Map Part1 §10.2, Part2 §3.2/§4, Part3`; `Templates/New Corebearers.md` `L97, L113`; `(Core) Rank System Complete.md` `L673`):** Adds **`EX`** (*The Exarch*, 3rd–5th Core) directly above `SSS` (`The Unmaking = SSS→EX`), and **`X`** (*The Xenith*, 3-Core Personal Star). `(Core) Ranks.md` (`L432`) and `Rank Complete` (`L594`) also hint at extra Core formation as the path to hidden ranks.
* **Model C — Hard Network Cap at `SSS` (`011 Worldbuilding_Complete.md` `L1063–1085`; `(world) WORLD.md` `L1171–1172`; `(DNG) Supplement.md`):** Holding-network connection destabilizes above `SSS`, capping Earth Corebearers permanently at `SSS`. *(And `_Overseer_Reference_Tables.md` stops at `SSS+++ [Idx 44]`.)*

---

## Category 4 — Breakthrough Placement

### 4.1 Preceding-Rank Section vs. Rank-Transition Boundary
* **Version A (`(Core) Ranks.md`, `(Core) Rank System Complete.md`, `(Core) Rank Visualization.md`):**
  * Places `Breakthrough: "The First Spin"` inside `F-Rank`, `"The Scaffolding"` inside `E-Rank`, `"The Boil"` inside `D-Rank`, `"The Whisper"` inside `C-Rank`, `"The Lattice"` inside `B-Rank`, `"The Empty Crossing"` inside `A-Rank`, `"The Shattering"` inside `S-Rank`, `"The World's Rejection"` inside `SS-Rank`, and `"The Unmaking"` inside `SSS-Rank`.
  * *Internal contradiction:* The descriptive prose at the top of `D-Rank` (`Rank Complete L231`: *"The Boil breakthrough rewrites blood chemistry"*) states `The Boil` *creates* `D-Rank` (`C→D` vs `D→C` mismatch across every rank `D–SSS`), while the `Breakthrough:` subsection at the bottom of `D-Rank` (`L270`) is also titled `Breakthrough: "The Boil"`.
* **Version B (`Templates/New Corebearers.md` `L85–97`):**
  * Explicitly assigns every named breakthrough to a **rank-to-rank transition**:
    * `F → E`: *The First Spin* (`800 EU`)
    * `E → D`: *The Scaffolding* (`8,000 EU`)
    * `D → C`: *The Boil* (`80,000 EU`)
    * `C → B`: *The Whisper* (`500,000 EU`)
    * `B → A`: *The Lattice* (`2,000,000 EU`)
    * `A → S`: *The Empty Crossing* (`10,000,000 EU`)
    * `S → SS`: *The Shattering* (`50,000,000 EU`)
    * `SS → SSS`: *The World's Rejection* (`200,000,000 EU`)
    * `SSS → EX`: *The Unmaking* (`1,000,000,000+ EU`)

### 4.2 `Venous Burn` Awakening vs. `First Spin`
* `(Core) Rank System Complete.md` names **Venous Burn** both at initial **F-rank awakening** (`L107`) and during **`The First Spin` at `800 EU`** (`L152`).
* `(Core) Rank Visualization.md` (`L96`) places **Venous Burn** at F-rank activation (`"The Core activates..."`).
* `(Core) Ranks.md` (`L34`) does **not** use the term `Venous Burn` at awakening (`100 EU` `The First Spin` only).

### 4.3 Breakthrough Omissions, Oversight Councils & Naming History
* `(Core) Rank Visualization.md` mentions only 4 breakthrough names casually in prose (`The Boil`, `The Lattice`, `The Empty Crossing`, `The Shattering`) and leaves `E`, `C`, `SS`, and `SSS` breakthroughs unnamed.
* `(Core) Ranks.md` preserves earlier italicized names (`The Reconstruction`, `The Resonance`, `The Dissolution`, `The Void-State`, `The Tribulation`, `Core Bifurcation [formerly SS]`, `Perfect Synchronization`, `The Great Reset`).
* Oversight phrasing inside `S-Rank Breakthrough: The Shattering` (`Rank Complete L484`; `Ranks.md L329`) requires `"an S-rank council"` / `"multi-S oversight"`, while `SS` (`The World's Rejection`) shifts to `"multi-S council"` (`L539`) and `SSS` (`The Unmaking`) shifts to `"multi-SS council"` (`Ranks.md L428` / `Rank Complete L588`).

---

## Category 5 — Core Potential Ceilings

### 5.1 Two-Rank Span Windows vs. Strict Single Sub-Rank Indices
* **Version A (`(Core) Rank System Complete.md` `L663–677`; `(Core) Rank Visualization.md` `L433–447`; `Templates/New Corebearers.md` `L105–114`):**
  * Gives broad ceiling ranges per Core tier (and omits run multipliers):
    * `F-Core`: `E or D`
    * `E-Core`: `D or C`
    * `D-Core`: `B or C` *(note `B or C` order vs ascending `C or B`)*
    * `C-Core`: `B or A`
    * `B-Core`: `A or S`
    * `A-Core`: `S or SS`
    * `S-Core`: `SS or SSS`
    * `SS-Core`: `SSS` *(plus `SSS` / `New Corebearers`: `SSS-Core → SSS+++ / EX threshold`)*
    * `SSS-Core`: **`SSS+++ / EX threshold`** (`L673` / `L445` / `L113`; note `New Corebearers.md` YAML comment `L337` lists only `'F-Core'..'S-Core'`)
    * **Devour System exception:** Listed as an explicit unknown/exception in all three files (`L675`).
* **Version B (`_Overseer_Reference_Tables.md` `§4 L58–68`):**
  * Locks each Core tier to an **exact single `+++` sub-rank cap (`Max Rank Index` 0–44)** and pairs each with a **Kill Limit Multiplier**:
    * `F-Core`: `×1.0` → **`D+++`** (`Idx 15`)
    * `E-Core`: `×1.5` → **`C+++`** (`Idx 20`)
    * `D-Core`: `×2.0` → **`B+++`** (`Idx 25`)
    * `C-Core`: `×2.5` → **`A+++`** (`Idx 30`)
    * `B-Core`: `×3.0` → **`S+++`** (`Idx 35`)
    * `A-Core`: `×3.75` → **`SS+++`** (`Idx 40`)
    * `S-Core`: `×4.5` → **`SSS+++`** (`Idx 44`)
    * `SS-Core`: `×5.5` → **`SSS+++`** (`Idx 44`)
    * `SSS-Core`: `×6.5` → **`SSS+++`** (`Idx 44`)
  * *Notable omissions in Version B:* No `EX` threshold, no `Unbound` row, and `S-Core`, `SS-Core`, and `SSS-Core` all share the identical `SSS+++ [44]` ceiling (differing only in their kill-limit multipliers `×4.5 / ×5.5 / ×6.5`).

---

## Category 6 — Physical Progression, Daily Limits, Healing and Lifespan

### 6.1 Daily Kill Limits (`Dormant` through `SSS`)
* **`(Core) Rank System Complete.md` (`L768–776`):** `F = 8–15` (`Offensive 12–15`, `Non-combat 8–10`), `E = 12–20`, `D = 15–25`, `C = 10–15`, `B = 6–10`, `A = 4–7`, `S = 2–4` (`Dormant`, `SS`, `SSS` not tabulated).
* **`(Core) Rank Visualization.md` (`L514–522, L847–855`):** Matches `F–D` (`8–15`, `12–20`, `15–25`), but sets **higher `C–S` caps**: `C = 10–18`, `B = 8–15`, `A = 6–12`, `S = 4–8`.
* **`_Overseer_Reference_Tables.md` (`§5 L78–89`):** Uses single integers matching the **top** of `Rank System Complete.md`'s ranges (`F=15, E=20, D=25, C=15, B=10, A=7, S=4`), **adds `Dormant = 15`, `SS = 4`, `SSS = 4`**, and multiplies these base caps by Core Potential (`×1.0–×6.5`).

### 6.2 Sleep & Rest Requirements (`Rank Visualization §2` vs. `§10`)
* **`Rank Visualization §2` (Rank-by-rank profiles):** `F: 4–5h`, `E: 3–4h`, `D: 2–3h`, `C: 1–2h`, `B: ≤1h`, `A: Meditation replaces sleep`, `S: None`.
* **`Rank Visualization §10` (`L847–855` Daily Rest Table):** `F: 4–8h`, `E: 4–6h`, `D: 3–5h`, `C: 3–4h`, `B: 2–3h`, `A: 1–2h`, `S: Meditation only`.
* **`Rank System Complete.md` (`L751`):** States Passive Refinement Mode requires `4–8 hours` of genuine rest generally (`C-rank The Furnace` removes sleep need for digestion at `L291`; `B-rank` needs `1h or less`; `A-rank` meditation; `S-rank` none).

### 6.3 Healing Speed (Within `Visualization` and vs. `Rank System Complete`)
* **`(Core) Rank System Complete.md` (`§8 L941–951`):**
  * `Dormant`: Broken bone `Months`, Limb `Never`.
  * `F`: Broken bone `Weeks`, Limb `Never`.
  * `E`: Broken bone `Days`, Limb `Never`.
  * `D`: Broken bone `Hours`, Limb `Fingers and toes in days; organs with rest`.
  * `C`: Broken bone `Hours`, Limb **`Full limb regenerates in days`**.
  * `B`: Broken bone `Minutes`, Limb **`Full limb in hours`**.
  * `A`: Limb `in hours`; `S`: Limb `in minutes`; `SS+`: `Instantly`.
* **`(Core) Rank Visualization.md` (`§2` prose vs. `§7` table `L685–695`):**
  * Internal conflict inside `Visualization`: `§2 L122` (`F` broken bone in `days`) vs `§7 L687` (`Weeks`); `§2 L231` (`C` severed limbs in `days`) vs `§7 L690` (`Fingers/toes only`); `§2 L263` (`B` limbs in `hours`) vs `§7 L691` (`Full limb in days`); `§7` puts `D` broken bones at `Days` (vs `Hours` in `Rank Complete`).

### 6.4 Lifting Scale & Food Transition (`Eating Cores`)
* **Lifting at `C+++` (`Rank Visualization.md`):** `L216` puts `C+++` at `150 tons` (`D+++ = 30t`, `B = 300t`), whereas `Section 10 L821` summarizes `C` as `80–150 tons`. (`Rank System Complete.md` does not print that `150t` line at `C+++`, using descriptive benchmarks.)
* **Consuming Creature Cores:**
  * `Rank System Complete.md §7 L910`: Core fragments from C-rank creatures become directly consumable food at **B-rank** (`C-rank` still eats meat & Tier-2+ flora).
  * `Rank Visualization.md`: Says **D-ranks** mix ground small creature cores into meals (`§6 L640`) and **C-ranks** eat small creature cores directly (`§2 L228`).

### 6.5 Lifespan, Biological Humanity Limit (`B-rank`) & Reproduction
* **Lifespan (`Rank Complete L924–935` & `Visualization L668–679`):** `Dormant 100–120y`, `F 120–140y`, `E 160–200y`, `D 250–350y`, `C 500–700y`, `B 1,000–1,500y`, `A 2,000–3,000y`, `S 3,000–5,000y`, `SS Essentially ageless`, `SSS Functionally immortal until harvested`.
* **Legal Humanity & Reproduction (`Rank Complete L389, L955–964`):** `B-rank` is noted as the final rank legally classified as *fully biologically human* under ICA law (`L389`), and `B-rank and above` carries risk to baseline human reproductive partners (`A-rank and above` becomes biologically complicated with partners `>1` full rank below).
* *(Note: `(Core) Ranks.md` and `_Overseer_Reference_Tables.md` omit lifespan, sleep, healing, food transition, and reproduction tables entirely.)*
