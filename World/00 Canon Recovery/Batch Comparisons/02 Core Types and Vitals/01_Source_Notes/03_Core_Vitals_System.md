# Source Notes — `World/(Core) Vitals System.md`

- **Exact Repository Path**: `World/(Core) Vitals System.md`
- **File Size**: 45,354 bytes (542 lines)
- **Title**: `# ⚔️ COREBEARER VITALS SYSTEM` / `### Complete Sub-Stat Architecture`
- **Scope**: Complete biological/mechanical breakdown of the Five Vitals (`Power, Speed, Vitality, Perception, Energy`), all **37 individual sub-stats** (`6–8` per Vital), the 28-entry Cross-Stat Influence Map (`+2%` to `+5%`), imbalance flag (`*`) mechanics, Marc's imbalanced profile (`Vitality D++`, `Power E`), and system interface visibility rules. **Does not define Core Types/Coremarks, Core Reach Vital allocation % tables, numerical sub-stat averaging weights, RV math, or Synchronization mechanics.**

---

## 1. Headings & Structure
- `# ⚔️ COREBEARER VITALS SYSTEM` / `### Complete Sub-Stat Architecture` (L1–2)
- `# THE FIVE VITALS — OVERVIEW` (L12)
- `# ① POWER` (L37) — `1.1` through `1.6` (6 sub-stats)
- `# ② SPEED` (L93) — `2.1` through `2.7` (7 sub-stats)
- `# ③ VITALITY` (L155) — `3.1` through `3.8` (8 sub-stats)
- `# ④ PERCEPTION` (L228) — `4.1` through `4.8` (8 sub-stats)
- `# ⑤ ENERGY` (L303) — `5.1` through `5.8` (8 sub-stats)
- `# CROSS-STAT SYSTEM — COMPLETE REFERENCE` (L380): `The Logic Behind It`, `Complete Cross-Stat Table` (L390), `Why These Numbers` (L468), `Imbalance Flags` (L489), `System Interface Display` (L509)
- Cross-references (L537–541)

---

## 2. Five Primary Vitals & Aggregation Mechanics (L4–31, L489–529)
- **Five Vitals:**
  1. `POWER` — *"The force the body generates outward"* (`output stat`)
  2. `SPEED` — *"The body's kinetic and temporal capability"* (`temporal stat`)
  3. `VITALITY` — *"Structural integrity and biological resilience"* (`integrity stat`)
  4. `PERCEPTION` — *"Sensory and cognitive processing"* (`intelligence stat`)
  5. `ENERGY` — *"The Core's output capacity and control"* (`resource stat`)
- **Aggregation Rule (L6–7, L27–28):** Vital score shown on the standard interface is the **"weighted average"** of its `6–8` individually tracked sub-stats. **Specific numerical weights per sub-stat are NOT given.**
- **Imbalance Flag `(*)` (L7, L28, L489–506):** Flagged when variance across a Vital's sub-stats is high (e.g., `Power E*`).
- **Interface Visibility (L509–529):** Standard Corebearer interface hides sub-stats (only shows the 5 Vital scores; full breakdown requires an ICA scan costing AP/ICA fees). **Marc's Devour System displays full sub-stat breakdowns by default (`L529`).**
- **Marc's Starting State Referenced (L497–505):** `Vitality D++` (passive World Core Shard hardening of Structural Density & Physical Resistance since childhood), `Power E` (single-event heart-devouring front-loading Energy Output Force & Strike Force), lower `Speed` & `Perception`, asterisks (`*`) across almost every stat.

---

## 3. Complete Inventory of All 37 Sub-Stats & Functions

### ① POWER (6 Sub-Stats, L46–89)
1. **1.1 — RAW FORCE:** Brute mechanical output (muscles, bone, Core reinforcement; lifting/pushing/grip/carrying). Increases with training/runs; plateaus at Core rank ceiling until breakthrough (`L46–52`).
2. **1.2 — STRIKE FORCE:** Concentrated output in a single blow via compression, technique, mechanics, Core circulation. Nonlinear scaling from `Speed (Attack Acceleration)` (`L53–59`).
3. **1.3 — ENERGY OUTPUT FORCE:** Destructive scaling of Core-powered techniques/blasts. `Power` sets ceiling, `Energy` supplies fuel (`L60–66`).
4. **1.4 — IMPACT AREA:** Concentration (point precision) vs area spread (shockwaves/area denial). Control-types skew point; Explosive-types skew area (`L67–75`).
5. **1.5 — STRUCTURAL FORCE:** Passive weight/solidity using body itself as impact weapon (tackles/running through obstacles). At `B-rank+`, creates measurable gravitational-adjacent presence effects (`L76–82`).
6. **1.6 — FORCE CONTROL:** Precision, calibration, restraint (writing with a pen without crushing it), maintaining form/accuracy at max output (`L83–89`).

### ② SPEED (7 Sub-Stats, L102–152)
7. **2.1 — MOVEMENT SPEED:** Raw displacement velocity (sprint/run); constrained by enclosed environments (`L102–108`).
8. **2.2 — REACTION TIME:** Neural/Core stimulus-to-response latency; covertly governed by `Perception` (`Threat Detection`, `Predictive Processing`) and combat experience (`L109–115`).
9. **2.3 — COMBAT REFLEX:** Automated unconscious combat library (counters, footwork, guard shifts) built only through real danger/dungeon exposure, not simulation (`L116–122`).
10. **2.4 — ATTACK ACCELERATION:** Velocity of strikes/techniques/projected abilities (wrist speed, launch speed); scales `Strike Force` (`L123–131`).
11. **2.5 — EVASION:** Combined ability to avoid attacks; ceiling partly governed by `Perception` (cannot dodge what isn't perceived) (`L132–138`).
12. **2.6 — AGILITY:** Multidirectional mobility, balance, 3D spatial control, close-quarters rotation (`L139–145`).
13. **2.7 — BURST VELOCITY:** Maximum instantaneous short-duration dash/first-step spike; usually far higher than sustainable Movement Speed (`L146–152`).

### ③ VITALITY (8 Sub-Stats, L164–225)
14. **3.1 — STRUCTURAL DENSITY:** Bone, connective tissue, Core-infused hardness & load-bearing capacity; advances rapidly at `E-rank Scaffolding (Skeletal Lock)`; feeds `Raw Force` (`L164–172`).
15. **3.2 — PHYSICAL RESISTANCE:** Outer tissue/skin/muscle mechanical tolerance; develops slowly at F, accelerates at D (`The Boil`), surges at B (cellular restructuring) (`L173–179`).
16. **3.3 — ENERGY RESISTANCE:** Tolerance to Core/dimensional energy attacks and dungeon ambient pressure zones (`L180–186`).
17. **3.4 — MENTAL FORTITUDE:** Biological neural hardness against mind interference, fear, compulsion; distinct from `Perception`'s active adaptability ("wall that keeps threats out", `L187–195`).
18. **3.5 — MUSCULAR INTEGRITY:** Muscle fiber quality/efficiency translating Core energy into clean movement; feeds `Strike Force` (Power) and `Agility` (Speed) (`L196–204`).
19. **3.6 — REGENERATION RATE:** Tissue/bone/energy repair speed (`F` minor cuts in hours, `A` lost limbs in hours, `S` real-time combat); **consumes Core Energy** (`L205–211`).
20. **3.7 — STAMINA:** Biological sustained endurance (oxygen, metabolism, waste clearing) independent of Core Energy fuel (`L212–218`).
21. **3.8 — TOXIN & PATHOGEN RESISTANCE:** Immunity to poisons, venoms, diseases, corrupted dungeon materials, and slow dimensional energy contamination (`D+` blood neutralizes conventional toxins; `A+` processes human-lethal materials) (`L219–225`).

### ④ PERCEPTION (8 Sub-Stats, L237–300)
22. **4.1 — SENSORY RANGE:** Physical reach of Core-extended senses (vision, hearing, heat through walls, heartbeats, vibrations, EM fields, S-rank 3D ambient sensing); bottlenecked by Sensory Processing (`L237–243`).
23. **4.2 — SENSORY PROCESSING:** Brain's filtering, prioritization, and noise suppression (`L244–250`).
24. **4.3 — THREAT DETECTION:** Danger-pattern recognition (pre-attack tells, intent, ambient pre-attack shifts); feeds `Reaction Time` (`L251–259`).
25. **4.4 — PREDICTIVE PROCESSING:** Combat pattern anticipation from weight/muscle/energy cues; feeds `Combat Reflex` (`L260–268`).
26. **4.5 — TARGETING PRECISION:** Accuracy hitting structural weak points, joints, and field gaps; feeds `Force Control` (`L269–275`).
27. **4.6 — ENERGY SENSITIVITY:** Detecting invisible Core/dungeon/ability/rift energy signatures and charging states; primary counter to stealth (`L276–284`).
28. **4.7 — BODY AWARENESS:** Internal proprioceptive monitoring (limb/muscle state, damage, remaining energy, approaching limits); feeds `Muscular Integrity` (`L285–293`).
29. **4.8 — COMBAT INTUITION:** Emergent un-trainable sixth-sense synthesis of all Perception sub-stats + real combat pattern library (`L294–300`).

### ⑤ ENERGY (8 Sub-Stats, L312–377)
30. **5.1 — ENERGY POOL:** Maximum stored Core energy (`EU` capacity: **notes `"F-rank caps at 100 EU"` at `L317`**, SSS functionally meaningless in traditional units) (`L312–318`).
31. **5.2 — REGENERATION EFFICIENCY:** Rate Pool refills; fuels `Regeneration Rate` (Vitality) and passive abilities (`L319–325`).
32. **5.3 — OUTPUT PRESSURE:** Energy density/quality per unit spent; directly scales `Energy Output Force` (`L326–334`).
33. **5.4 — BURST CAPACITY:** Short-duration overdrive spike above Sustained Output; repeated use risks `Core strain` / instability / Core feedback (`L335–343`).
34. **5.5 — SUSTAINED OUTPUT:** Indefinite expenditure rate balanced against Regeneration Efficiency (`L344–350`).
35. **5.6 — CORE CIRCULATION SPEED:** Flow speed from Core storage to application; reduces technique launch latency and feeds `Attack Acceleration` (`L351–359`).
36. **5.7 — CONTROL PRECISION:** Fine-increment expenditure (`1%` accuracy) and multi-ability stability; feeds `Targeting Precision` and `Force Control` (`L360–368`).
37. **5.8 — CORE SENSITIVITY:** Outward-sensing extension of the Core itself (detecting nearby Cores, dungeon edge, rift static); directly amplifies `Energy Sensitivity` ceiling (`L369–377`).

---

## 4. Complete 28-Link Cross-Stat Influence Map (`L390–464`)
- **From POWER:** `Vitality: Structural Density (+4%)`, `Vitality: Muscular Integrity (+2%)`, `Energy: Burst Capacity (+2%)`, `Energy: Control Precision (+3%)`.
- **From SPEED:** `Power: Strike Force (+3%)`, `Perception: Threat Detection (+3%)`, `Perception: Combat Intuition (+2%)`, `Energy: Burst Capacity (+2%)`.
- **From VITALITY:** `Power: Raw Force (+5%)`, `Power: Strike Force (+3%)`, `Speed: Agility (+2%)`, `Speed: Movement Speed, sustained (+2%)`, `Energy: Regeneration Efficiency (+4%)`, `Energy: Energy Pool (+2%)`.
- **From PERCEPTION:** `Power: Force Control (+2%)`, `Speed: Reaction Time (+4%)`, `Speed: Combat Reflex (+3%)`, `Vitality: Muscular Integrity (+2%)`, `Energy: Control Precision (+2%)`, `Energy: Core Sensitivity (+3% via Body Awareness)`.
- **From ENERGY:** `Power: Energy Output Force (+4%)`, `Power: Strike Force (+2%)`, `Speed: Attack Acceleration (+3%)`, `Speed: Burst Velocity (+3%)`, `Vitality: Regeneration Rate (+5%)`, `Vitality: Stamina (+3%)`, `Perception: Energy Sensitivity (+4%)`, `Perception: Targeting Precision (+2%)`.

---

## 5. Internal Inconsistencies & Notable Artifacts
1. **Regeneration Rate & Energy Pool Misstatement in `"Why These Numbers"` (`L472–475` vs Table `L426–456`):**
   - `L474` writes `"Energy Regeneration Rate → Vitality: energy is the literal fuel source for repair"` under the `5%` header (conflating Energy's `Regeneration Efficiency` with Vitality's `Regeneration Rate +5%` row at `L455`).
   - `L475` places `"Energy pool improvements from Vitality: structural density is the housing"` inside the **`5% (strongest cross-stat links)`** list, even though the Cross-Stat Table at `L428` gives `Energy: Energy Pool` only **`+2%`**!
2. **Legacy `100 EU` F-Rank Echo (`L317`):** States `"F-rank caps at 100 EU"` (matching `(Core) Ranks.md`, conflicting with `(Core) Rank System Complete.md`'s `100–800 EU`).
3. **Prose vs Overview (`L517` vs `L25`):** Overview matches `6–8` sub-stats (`6, 7, 8, 8, 8 = 37`).
4. **External Links:** Cites `[[_Core__Reach_Types.md]]`, `[[003_Core_Ranks.md]]`, `[[_Core__Rank_Visualization.md]]`.
