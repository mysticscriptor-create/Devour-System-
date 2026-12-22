# Revised Migration Plan & Audit: DataviewJS Dependency Consolidation

**Repository:** `mysticscriptor-create/Devour-System-`  
**Branch:** `main`  
**Base Commit SHA:** `75cdf02888fabe1a2c8f847954e8fc45a6cb69b2`  
**Status:** **Revised Plan — Ready for Approval** *(No repository files have been moved, edited, committed, or pushed yet.)*

### Summary of Revisions Applied
1. **Main dependency root renamed** from `System/` → **`JS/JSON/`** (creates folder `JS/` with subfolder `JSON/` — see note below).
2. **All 7 DataviewJS entry-point notes** will move into **`000 1DataviewJS/`**.
3. **Full repository reorganization included:** After updating every path reference, all relevant `.js`, `.json`, and DataviewJS `.md` files will be moved directly into `JS/JSON/...` and `000 1DataviewJS/...` inside the repository (and legacy empty folders/placeholders cleaned up).
4. **Empty folders for missing/untracked vault files:** Every folder needed for files absent from the repo will be created with a `.gitkeep` file so Git preserves them, with an exact drop-in placement checklist for you.

> **Path Slash Note (`JS/JSON/`):** Because `/` is the directory separator in Git, Obsidian, and Android, `"JS/JSON"` creates a nested 2-level path: folder `JS` → subfolder `JSON` → `Shared/`, `World/`, `Overseer/`, `ProwessTracker/`. All code references, repo folders, and `.gitkeep` directories will use the exact path `JS/JSON/...`. *(If you'd prefer a single top-level folder instead, let me know a non-slash name such as `JS_JSON` or `JS-JSON` before approving.)*

---

## A. Starting Repository State

- **HEAD Commit SHA:** `75cdf02888fabe1a2c8f847954e8fc45a6cb69b2`
- **Commit Date:** `2026-12-19 09:48:19 +0000`
- **Author:** `mysticscriptor-create`
- **Subject:** `Phase 1 corrective pass: enforce Core eligibility, single currency source, Economy sync, and Credit-only examples`
- **Repo File Inventory Totals (excluding `.git/`):**
  - `189` `.md` files (7 DataviewJS entry points, lore/canon docs in `World/`, 5 templates, 1 `Css/List.md` placeholder)
  - `27` `.css` files (`25` in `Css/`, `2` in `Plugins/`) — **kept outside `JS/JSON/`**
  - `18` `.json` files (`8` in `World_Json/`, `6` at root, `4` in `Plugins/`)
  - `17` `.js` files (`14` in `Sub-js/`, `3` in `Plugins/`)
  - `16` `.txt` files (`15` in `Chapter/`, `1` `Plugins/mobile-bottom-actions/main.txt`)
  - `5` extensionless 1-byte placeholders (`Sub-js/Lists`, `World_Json/Lists`, `World/List`, `Templates/List`, `Plugins/List`)

### Current Repository Mirror vs. Current Obsidian Runtime Paths
| File Category | Current Repo Path | Current Runtime Path in Code (Vault) | New Unified Path (Repo **&** Vault) |
|---|---|---|---|
| DataviewJS dashboard notes (7) | Root (`*.md`) | Vault root (or user folder) | **`000 1DataviewJS/*.md`** |
| World Dashboard modules (10) | `Sub-js/*.js` | `System/modules/*.js` | **`JS/JSON/World/modules/*.js`** |
| World Dashboard configs (6) | `World_Json/*.json` + root `devour-prompts.json` | `config/*.json` + root | **`JS/JSON/World/config/*.json`** |
| World Dashboard data/state (5) | `World_Json/*.json` (3 present, 2 absent) | `config/*.json` | **`JS/JSON/World/data/*.json`** |
| Shared Prowess scripts (3) | `Sub-js/*.js` | `Meta/Scripts/*.js` | **`JS/JSON/Shared/scripts/*.js`** |
| Shared Prowess config/data/assets/cache | Root JSONs (3 present, 4 absent) | Vault root | **`JS/JSON/Shared/{config,data,assets,cache}/`** |
| Overseer script/config/cache | `Sub-js/LMCA.js`, root JSONs | `Meta/Scripts/LMCA.js`, root | **`JS/JSON/Overseer/{scripts,config,cache}/`** |
| Prowess Tracker data/cache | *(absent in repo)* | `Prowess/*` | **`JS/JSON/ProwessTracker/{data,cache}/`** |
| CSS snippets (25) | `Css/*.css` | `.obsidian/snippets/` | **Unchanged — stays outside `JS/JSON/`** |
| Obsidian plugins (3) | `Plugins/*` | `.obsidian/plugins/*` | **Unchanged — stays outside `JS/JSON/`** |

---

## B. DataviewJS Entry-Point Inventory (All Moving to `000 1DataviewJS/`)

All **7 Markdown notes** containing ```` ```dataviewjs ```` blocks will be moved into `000 1DataviewJS/`:

| # | Current Repo Path | New Repo & Vault Path | Owning System | Block Start | `cssclasses` |
|---|---|---|---|---|---|
| 1 | `_WORLD 1.md` | `000 1DataviewJS/_WORLD 1.md` | World Dashboard (`DEVOUR`) | L7 | `full-page-db` |
| 2 | `_Overseer_Database.md` | `000 1DataviewJS/_Overseer_Database.md` | Dimensional Overseer (+ LMCA tab) | L8 | `performance-mode`, `full-page-db` |
| 3 | `_Corebearer Cal.md` | `000 1DataviewJS/_Corebearer Cal.md` | Corebearer Progression Calculator | L6 | `full-page-db` |
| 4 | `_INHERITANCE.md` | `000 1DataviewJS/_INHERITANCE.md` | Zenith Inheritance Reader | L9 | `performance-mode`, `full-page-db` |
| 5 | `prowess-tracker.md` | `000 1DataviewJS/prowess-tracker.md` | Prowess Chapter Analysis Tracker v2.0 | L7 | `full-page-db` |
| 6 | `Prowess editor.md` | `000 1DataviewJS/Prowess editor.md` | Prowess JSON Editor Launcher | L5 | *(none)* |
| 7 | `Untitled 11.md` | `000 1DataviewJS/Untitled 11.md` | Devour System HUD (Marc — Human/Hybrid V3) | L8 | `full-page-db` |

> **Verified:** None of these 7 notes reference one another by file path, so moving them into `000 1DataviewJS/` breaks zero cross-note links. None of the 3 plugins in `Plugins/` or templates in `Templates/` use DataviewJS.

---

## C. Proposed Final Folder Tree (Both Repository & Vault)

```text
000 1DataviewJS/
├── _WORLD 1.md
├── _Overseer_Database.md
├── _Corebearer Cal.md
├── _INHERITANCE.md
├── prowess-tracker.md
├── Prowess editor.md
└── Untitled 11.md

JS/
└── JSON/
    ├── Shared/
    │   ├── config/
    │   │   └── .gitkeep                 ← [MISSING IN REPO] Put prowess_config.json here (NEVER commit!)
    │   ├── data/
    │   │   ├── prowess_base.json        ← Moved from root (R/W via Editor)
    │   │   ├── prowess_cache.json       ← Moved from root (R/W via Editor)
    │   │   ├── prowess_icon_modes.json  ← Moved from root (R/W)
    │   │   └── [marc_prowess_cache.json]← [MISSING IN REPO] Put here if present in vault
    │   ├── assets/
    │   │   └── .gitkeep                 ← [MISSING IN REPO] Put sprite.svg here
    │   ├── cache/
    │   │   └── .gitkeep                 ← [MISSING IN REPO] Put prowess_sprite.json here (or auto-rebuild)
    │   └── scripts/
    │       ├── prowess_v4.js            ← Moved from Sub-js/ (Overseer + Corebearer Cal)
    │       ├── marc_prowess.js          ← Moved from Sub-js/ (Untitled 11)
    │       └── prowess_editor_v2.js     ← Moved from Sub-js/ (Prowess editor)
    │
    ├── World/
    │   ├── modules/
    │   │   ├── market.js                ← Moved from Sub-js/
    │   │   ├── commissions.js           ← Moved from Sub-js/
    │   │   ├── dungeons.js              ← Moved from Sub-js/ (placeholder)
    │   │   ├── guilds.js                ← Moved from Sub-js/ (placeholder)
    │   │   ├── factions.js              ← Moved from Sub-js/ (placeholder)
    │   │   ├── calendar.js              ← Moved from Sub-js/ (placeholder)
    │   │   ├── regions.js               ← Moved from Sub-js/
    │   │   ├── economy.js               ← Moved from Sub-js/
    │   │   ├── shop.js                  ← Moved from Sub-js/
    │   │   └── generate.js              ← Moved from Sub-js/
    │   ├── config/
    │   │   ├── economy-reference.json   ← Moved from World_Json/ (R/W via Economy tab)
    │   │   ├── currency-reference.json  ← Moved from World_Json/ (R/W via Economy tab)
    │   │   ├── region-config.json       ← Moved from World_Json/ (R)
    │   │   ├── region-lore.json         ← Moved from World_Json/ (R)
    │   │   ├── points.json              ← Moved from World_Json/ (R)
    │   │   └── devour-prompts.json      ← Moved from root (R, used by generate.js)
    │   └── data/
    │       ├── world-config.json        ← Moved from World_Json/ (R/W config + active date/state)
    │       ├── devour-state.json        ← Moved from World_Json/ (R/W shell/tab overrides)
    │       ├── shops-config.json        ← Moved from World_Json/ (R/W, 404 KB incl. base64 media)
    │       ├── [assets-cache.json]      ← [MISSING IN REPO] Put here if present in vault
    │       └── [region-assets-cache.json]← [MISSING IN REPO] Put here if present in vault
    │
    ├── Overseer/
    │   ├── scripts/
    │   │   └── LMCA.js                  ← Moved from Sub-js/
    │   ├── config/
    │   │   └── lmca_data.json           ← Moved from root (R)
    │   └── cache/
    │       └── overseer_sigil_cache.json← Moved from root (R/W, regenerable SVG cache)
    │
    └── ProwessTracker/
        ├── data/
        │   ├── .gitkeep                 ← [MISSING IN REPO] Put settings.json here (update folder paths!)
        │   ├── Chapters/
        │   │   └── .gitkeep             ← [MISSING IN REPO] Move Prowess/Chapters/* here
        │   ├── RawChapters/
        │   │   └── .gitkeep             ← [MISSING IN REPO] Move Prowess/RawChapters/* here
        │   └── Characters/
        │       └── .gitkeep             ← [MISSING IN REPO] Move Prowess/Characters/* here
        └── cache/
            └── .gitkeep                 ← [MISSING IN REPO] Put image_cache.json here
```

### Legacy Repo Folders Cleaned Up After Moving
- `Sub-js/` — emptied once all 14 `.js` files move; remove 1-byte `Sub-js/Lists` placeholder and empty folder.
- `World_Json/` — emptied once all 8 `.json` files move; remove 1-byte `World_Json/Lists` placeholder and empty folder.

### Stays Strictly Outside `JS/JSON/` & `000 1DataviewJS/`
- `Css/*.css` (all 25 Obsidian CSS snippets)
- `Plugins/*` (all 3 Obsidian plugins)
- `Chapter/*.txt`, `Templates/*`, `World/*` (including `World/00 Canon Recovery/`)
- Story/media vault folders absent from repo: `Inventory/`, `Inventory/Services/Commission/`, `character/`, `_corebearers_assets/`, `000 A System/MARC/00 Zenith File.md`, `000 A System/Traits/`, `00 System Human`, `000 A System/00 System Hybrid.md`

---

## D. Where to Place Missing / Untracked Files (Manual User Action Guide)

These files/folders are **absent from the GitHub repository** (either secrets, large media caches, or local runtime data). Once the repo folders are created, place any existing copies from your Obsidian vault here:

| Missing File / Folder (Old Vault Location) | Exact New Location to Put It | Empty Folder `.gitkeep` Created? | Notes |
|---|---|---|---|
| `prowess_config.json` (vault root) | `JS/JSON/Shared/config/prowess_config.json` | **Yes** (`JS/JSON/Shared/config/`) | **Contains API keys — DO NOT commit to GitHub!** |
| `marc_prowess_cache.json` (vault root) | `JS/JSON/Shared/data/marc_prowess_cache.json` | Folder populated by other JSONs | Preserves Marc's Human/Hybrid prose (editable). |
| `sprite.svg` (vault root) | `JS/JSON/Shared/assets/sprite.svg` | **Yes** (`JS/JSON/Shared/assets/`) | Master SVG icon sheet read by `prowess_v4.js`. |
| `prowess_sprite.json` (vault root) | `JS/JSON/Shared/cache/prowess_sprite.json` | **Yes** (`JS/JSON/Shared/cache/`) | Optional — auto-rebuilt from `sprite.svg` if omitted. |
| `config/assets-cache.json` | `JS/JSON/World/data/assets-cache.json` | Folder populated by other JSONs | **Persistent uploaded shop SVGs/images** — copy carefully! |
| `config/region-assets-cache.json` | `JS/JSON/World/data/region-assets-cache.json` | Folder populated by other JSONs | **Persistent uploaded region media** — copy carefully! (Auto-creates empty file if absent.) |
| `Prowess/settings.json` | `JS/JSON/ProwessTracker/data/settings.json` | **Yes** (`JS/JSON/ProwessTracker/data/`) | **Update 3 folder fields inside it** to `JS/JSON/ProwessTracker/data/{Chapters,RawChapters,Characters}`! |
| `Prowess/Chapters/*` | `JS/JSON/ProwessTracker/data/Chapters/` | **Yes** (`.../Chapters/`) | Analyzed chapter `.json` records. |
| `Prowess/RawChapters/*` | `JS/JSON/ProwessTracker/data/RawChapters/` | **Yes** (`.../RawChapters/`) | Raw chapter `.txt` source files. |
| `Prowess/Characters/*` | `JS/JSON/ProwessTracker/data/Characters/` | **Yes** (`.../Characters/`) | Character tracker `.json` records. |
| `Prowess/image_cache.json` | `JS/JSON/ProwessTracker/cache/image_cache.json` | **Yes** (`JS/JSON/ProwessTracker/cache/`) | Optional background image base64 cache. |

> **Keep outside `JS/JSON/`:** Do **not** move `Inventory/`, `character/`, `_corebearers_assets/`, or `000 A System/...` — those remain content/media folders queried in place.

---

## E. Complete JSON Classification & Shared Dependency Matrix

| File | Size | Class | R/W Behavior | Consumers |
|---|---|---|---|---|
| `world-config.json` | 3.5 KB | B (hybrid config+state) | R/W | `_WORLD 1.md` |
| `devour-state.json` | 186 B | B (runtime state) | R/W, auto-create | `_WORLD 1.md`, `market.js` |
| `shops-config.json` | **404.1 KB** | B (user shops + base64 media) | R/W | `_WORLD 1.md`, `shop.js` |
| `assets-cache.json` *(absent)* | Unknown | B/C (uploaded shop media) | R/W, auto-create | `_WORLD 1.md`, `shop.js` |
| `region-assets-cache.json` *(absent)* | Unknown | B/C (uploaded region media) | R/W, auto-create | `_WORLD 1.md`, `regions.js` |
| `economy-reference.json` | 89.4 KB | A/B (editable reference) | R/W | `_WORLD 1.md`, `economy.js` |
| `currency-reference.json` | 13.0 KB | A/B (editable reference) | R/W | `_WORLD 1.md`, `economy.js` |
| `region-config.json` | 3.8 KB | A (static config) | R | `_WORLD 1.md` |
| `region-lore.json` | 48.2 KB | A (static config) | R | `_WORLD 1.md`, `regions.js` (msg) |
| `points.json` | 11.2 KB | A (static config) | R | `economy.js` |
| `devour-prompts.json` | 86.1 KB | A (static prompts) | R | `generate.js` |
| `lmca_data.json` | 21.9 KB | A (static config) | R | `LMCA.js` |
| `overseer_sigil_cache.json` | 11.8 KB | C (regenerable SVG cache) | R/W, auto-rebuild | `_Overseer_Database.md` |
| `prowess_config.json` *(absent)* | Unknown | A/B (API keys + active model) | **R/W** | `prowess_v4.js` (R/W), `marc_prowess.js` (R/W), `generate.js` (R), `prowess-tracker.md` (R) |
| `prowess_base.json` | **371.4 KB** | A/B (editable reference) | R/W | `prowess_v4.js` (R), `marc_prowess.js` (R), `prowess_editor_v2.js` (R/W) |
| `prowess_cache.json` | 9.5 KB | B/C (AI + hand-edited prose) | R/W | `prowess_v4.js` (R/W), `prowess_editor_v2.js` (R/W) |
| `marc_prowess_cache.json` *(absent)* | Unknown | B/C (AI + hand-edited prose) | R/W, auto-create | `marc_prowess.js` (R/W), `prowess_editor_v2.js` (R/W) |
| `prowess_icon_modes.json` | 1.3 KB | B (display prefs) | R/W | `prowess_v4.js` (R/W), `marc_prowess.js` (R/W) |
| `sprite.svg` *(absent)* | Unknown | A (SVG asset) | R | `prowess_v4.js` |
| `prowess_sprite.json` *(absent)* | Unknown | C (regenerable compiled cache) | R/W/Del | `prowess_v4.js` (R/W/Del), `marc_prowess.js` (R) |
| `settings.json` *(absent)* | Unknown | B (settings + saved folder paths) | R/W, auto-create | `prowess-tracker.md` |
| `image_cache.json` *(absent)* | Unknown | C (bg image cache) | R/W/Del | `prowess-tracker.md` |
| `Chapters/`, `RawChapters/`, `Characters/` | Unknown | B (user tracker records) | R/W/Del | `prowess-tracker.md` |

---

## F. Complete File Migration Map (Repository Moves)

| Current Repo Path | Current Vault Path (in Code) | New Repo & Vault Path | Owner |
|---|---|---|---|
| `_WORLD 1.md` | `_WORLD 1.md` / `System/_WORLD.md` | `000 1DataviewJS/_WORLD 1.md` | World |
| `_Overseer_Database.md` | `_Overseer_Database.md` | `000 1DataviewJS/_Overseer_Database.md` | Overseer |
| `_Corebearer Cal.md` | `_Corebearer Cal.md` | `000 1DataviewJS/_Corebearer Cal.md` | Overseer / Cal |
| `_INHERITANCE.md` | `_INHERITANCE.md` | `000 1DataviewJS/_INHERITANCE.md` | Marc Lore |
| `prowess-tracker.md` | `prowess-tracker.md` | `000 1DataviewJS/prowess-tracker.md` | ProwessTracker |
| `Prowess editor.md` | `Prowess editor.md` | `000 1DataviewJS/Prowess editor.md` | Shared |
| `Untitled 11.md` | `Untitled 11.md` | `000 1DataviewJS/Untitled 11.md` | Marc HUD |
| `Sub-js/market.js` | `System/modules/market.js` | `JS/JSON/World/modules/market.js` | World |
| `Sub-js/commissions.js` | `System/modules/commissions.js` | `JS/JSON/World/modules/commissions.js` | World |
| `Sub-js/dungeons.js` | `System/modules/dungeons.js` | `JS/JSON/World/modules/dungeons.js` | World |
| `Sub-js/guilds.js` | `System/modules/guilds.js` | `JS/JSON/World/modules/guilds.js` | World |
| `Sub-js/factions.js` | `System/modules/factions.js` | `JS/JSON/World/modules/factions.js` | World |
| `Sub-js/calendar.js` | `System/modules/calendar.js` | `JS/JSON/World/modules/calendar.js` | World |
| `Sub-js/regions.js` | `System/modules/regions.js` | `JS/JSON/World/modules/regions.js` | World |
| `Sub-js/economy.js` | `System/modules/economy.js` | `JS/JSON/World/modules/economy.js` | World |
| `Sub-js/shop.js` | `System/modules/shop.js` | `JS/JSON/World/modules/shop.js` | World |
| `Sub-js/generate.js` | `System/modules/generate.js` | `JS/JSON/World/modules/generate.js` | World |
| `Sub-js/LMCA.js` | `Meta/Scripts/LMCA.js` | `JS/JSON/Overseer/scripts/LMCA.js` | Overseer |
| `Sub-js/prowess_v4.js` | `Meta/Scripts/prowess_v4.js` | `JS/JSON/Shared/scripts/prowess_v4.js` | Shared |
| `Sub-js/marc_prowess.js` | `Meta/Scripts/marc_prowess.js` | `JS/JSON/Shared/scripts/marc_prowess.js` | Shared |
| `Sub-js/prowess_editor_v2.js` | `Meta/Scripts/prowess_editor_v2.js` | `JS/JSON/Shared/scripts/prowess_editor_v2.js` | Shared |
| `World_Json/economy-reference.json` | `config/economy-reference.json` | `JS/JSON/World/config/economy-reference.json` | World |
| `World_Json/currency-reference.json` | `config/currency-reference.json` | `JS/JSON/World/config/currency-reference.json` | World |
| `World_Json/region-config.json` | `config/region-config.json` | `JS/JSON/World/config/region-config.json` | World |
| `World_Json/region-lore.json` | `config/region-lore.json` | `JS/JSON/World/config/region-lore.json` | World |
| `World_Json/points.json` | `config/points.json` | `JS/JSON/World/config/points.json` | World |
| `devour-prompts.json` | `devour-prompts.json` | `JS/JSON/World/config/devour-prompts.json` | World |
| `World_Json/world-config.json` | `config/world-config.json` | `JS/JSON/World/data/world-config.json` | World |
| `World_Json/devour-state.json` | `config/devour-state.json` | `JS/JSON/World/data/devour-state.json` | World |
| `World_Json/shops-config.json` | `config/shops-config.json` | `JS/JSON/World/data/shops-config.json` | World |
| `lmca_data.json` | `lmca_data.json` | `JS/JSON/Overseer/config/lmca_data.json` | Overseer |
| `overseer_sigil_cache.json` | `overseer_sigil_cache.json` | `JS/JSON/Overseer/cache/overseer_sigil_cache.json` | Overseer |
| `prowess_base.json` | `prowess_base.json` | `JS/JSON/Shared/data/prowess_base.json` | Shared |
| `prowess_cache.json` | `prowess_cache.json` | `JS/JSON/Shared/data/prowess_cache.json` | Shared |
| `prowess_icon_modes.json` | `prowess_icon_modes.json` | `JS/JSON/Shared/data/prowess_icon_modes.json` | Shared |

---

## G. Exact Code & Reference Updates to Perform

Every single file, function, and line number below will be updated cleanly:

### 1. `000 1DataviewJS/_WORLD 1.md`
- **L10–12:** Update header comment (`Shell: 000 1DataviewJS/_WORLD 1.md`, `Modules: JS/JSON/World/modules/*.js`, `Configs: JS/JSON/World/{config,data}/*.json`).
- **L93–108 (`DEVOUR.utils.saveConfig`):** Replace single prefix `"config/" + filename + ".json"` with an explicit `CFG_PATH_MAP` covering all 8 keys (`world-config`, `devour-state`, `shops-config`, `assets-cache`, `region-assets-cache` → `JS/JSON/World/data/`; `economy-reference`, `currency-reference`, `region-config`, `region-lore` → `JS/JSON/World/config/`), plus recursive parent-folder creation before `app.vault.create()`.
- **L823, L849, L853 (`loadPersistedOverrides` / `savePersistedOverrides`):** Update `config/devour-state.json` → `JS/JSON/World/data/devour-state.json` (with parent-folder check).
- **L862–871 (`TAB_DEFS`):** Update all 10 `System/modules/*.js` → `JS/JSON/World/modules/*.js`.
- **L1107:** `saveConfig("world-config", DEVOUR.cfg.world)` resolves automatically via `CFG_PATH_MAP`.
- **L1137–1144 (reload `Promise.all`) & L1351–1358 (boot `cfgDefs`):** Update all 8 JSON paths to their exact `JS/JSON/World/config/` or `JS/JSON/World/data/` locations.
- **L1390:** Update error text referencing `world-config.json` / `region-config.json` locations.

### 2. `000 1DataviewJS/_Overseer_Database.md`
- **L292 (`SIGIL_CACHE_PATH`):** `"overseer_sigil_cache.json"` → `"JS/JSON/Overseer/cache/overseer_sigil_cache.json"` (plus ensure parent folder in `buildSigilCache` L323).
- **L507:** Update error text `"Meta/Scripts/LMCA.js"` → `"JS/JSON/Overseer/scripts/LMCA.js"`.
- **L795–796 (`loadLMCA`):** `"Meta/Scripts/LMCA.js"` → `"JS/JSON/Overseer/scripts/LMCA.js"`.
- **L1299:** `dv.view("Meta/Scripts/prowess_v4", ...)` → `dv.view("JS/JSON/Shared/scripts/prowess_v4", ...)`.
- *(Keep L254 `_corebearers_assets` unchanged — user media folder.)*

### 3. `000 1DataviewJS/_Corebearer Cal.md`
- **L233 (`renderProwess`):** `await dv.view("Meta/Scripts/prowess_v4", ...)` → `await dv.view("JS/JSON/Shared/scripts/prowess_v4", ...)`.

### 4. `000 1DataviewJS/Prowess editor.md`
- **L6:** `await dv.view("Meta/Scripts/prowess_editor_v2")` → `await dv.view("JS/JSON/Shared/scripts/prowess_editor_v2")`.

### 5. `000 1DataviewJS/Untitled 11.md`
- **L924:** `await dv.view("Meta/Scripts/marc_prowess", ...)` → `await dv.view("JS/JSON/Shared/scripts/marc_prowess", ...)`.
- *(Keep L68, L69, L195 note/Traits queries unchanged.)*

### 6. `000 1DataviewJS/prowess-tracker.md`
- **L23–29 (`PROWESS`):**
  - `configPath`: `"JS/JSON/Shared/config/prowess_config.json"`
  - `chaptersFolder`: `"JS/JSON/ProwessTracker/data/Chapters"`
  - `rawChaptersFolder`: `"JS/JSON/ProwessTracker/data/RawChapters"`
  - `charactersFolder`: `"JS/JSON/ProwessTracker/data/Characters"`
  - `settingsPath`: `"JS/JSON/ProwessTracker/data/settings.json"`
  - `imageCachePath`: `"JS/JSON/ProwessTracker/cache/image_cache.json"`
- **L38–40 (`DEFAULT_SETTINGS`):** Update the 3 folder defaults to match `PROWESS`.
- **L92 & L116 (`saveSettings`, `saveImageCache`):** Replace hardcoded `const folder = "Prowess";` with `await ensureFolder("JS/JSON/ProwessTracker/data")` and `await ensureFolder("JS/JSON/ProwessTracker/cache")`.
- **L1206 & L3715:** Update input placeholder & missing-config help text to `JS/JSON/ProwessTracker/data/RawChapters` and `JS/JSON/Shared/config/prowess_config.json`.

### 7. `000 1DataviewJS/_INHERITANCE.md`
- File moved to `000 1DataviewJS/_INHERITANCE.md`; **no internal path edits needed**.

### 8. `JS/JSON/World/modules/market.js`
- **L87 (`PERSIST_PATH`):** `"JS/JSON/World/data/devour-state.json"`.
- *(Pre-existing bug note — see Section H: `cachedRead` without `await` + partial overwrite of `devour-state.json`. Will keep flagged separately unless you approve fixing it during migration.)*

### 9. `JS/JSON/World/modules/economy.js`
- **L24 (`ptsPaths`):** `["JS/JSON/World/config/points.json"]` *(single canonical path — eliminates stale fallback reads)*.
- **L126 (`saveCurrencyConfig`):** `"JS/JSON/World/config/currency-reference.json"`.
- **L127 (`saveEconomyConfig`):** `"JS/JSON/World/config/economy-reference.json"`.
- **L1616:** Update loading subtitle text to `"Reading JS/JSON/World/config/points.json"`.
- Add recursive parent-folder creation check in `saveJSON()` before `app.vault.create()`.

### 10. `JS/JSON/World/modules/shop.js`
- **L143, L146 (`saveShops`):** `"JS/JSON/World/data/shops-config.json"`.
- **L154, L157 (`saveAssets`):** `"JS/JSON/World/data/assets-cache.json"`.
- Add parent-folder check before `app.vault.create()`.

### 11. `JS/JSON/World/modules/regions.js`
- **L44 (`RegionAssets.CACHE_PATH`):** `"JS/JSON/World/data/region-assets-cache.json"`.
- **L1754:** Update error text to `JS/JSON/World/config/region-lore.json`.
- Ensure parent folder exists before `adapter.write()`.

### 12. `JS/JSON/World/modules/generate.js`
- **L4–5:** Update header comments.
- **L75–76 (`loadConfig`):** `"JS/JSON/Shared/config/prowess_config.json"`.
- **L88–89 (`loadPrompts`):** `"JS/JSON/World/config/devour-prompts.json"`.

### 13. `JS/JSON/Overseer/scripts/LMCA.js`
- **L27–32 (`_loadLMCAData`):** `paths = ["JS/JSON/Overseer/config/lmca_data.json"]` *(eliminates stale fallback reads)*.
- **L55–59 (`_injectCSS`):** Leave untouched / CSS remains an Obsidian snippet outside `JS/JSON/`.

### 14. `JS/JSON/Shared/scripts/prowess_v4.js`
- **L8–13:**
  - `CACHE_PATH = "JS/JSON/Shared/data/prowess_cache.json"`
  - `CONFIG_PATH = "JS/JSON/Shared/config/prowess_config.json"`
  - `BASE_PATH = "JS/JSON/Shared/data/prowess_base.json"`
  - `SPRITE_PATH = "JS/JSON/Shared/assets/sprite.svg"`
  - `SPRITE_JSON_PATH = "JS/JSON/Shared/cache/prowess_sprite.json"`
  - `ICON_MODES_PATH = "JS/JSON/Shared/data/prowess_icon_modes.json"`
- **L176, L212, L970, L1159:** Update notice/error strings to match new paths.
- Ensure parent folder exists before `adapter.write()`.

### 15. `JS/JSON/Shared/scripts/marc_prowess.js`
- **L21–25:**
  - `CONFIG_PATH = "JS/JSON/Shared/config/prowess_config.json"`
  - `BASE_PATH = "JS/JSON/Shared/data/prowess_base.json"`
  - `CACHE_PATH = "JS/JSON/Shared/data/marc_prowess_cache.json"`
  - `SPRITE_JSON_PATH = "JS/JSON/Shared/cache/prowess_sprite.json"`
  - `ICON_MODES_PATH = "JS/JSON/Shared/data/prowess_icon_modes.json"`
- **L543, L829:** Update notice/error strings.
- Ensure parent folder exists before `adapter.write()`.

### 16. `JS/JSON/Shared/scripts/prowess_editor_v2.js`
- **L15–17:**
  - `BASE_PATH = "JS/JSON/Shared/data/prowess_base.json"`
  - `CACHE_PATH = "JS/JSON/Shared/data/prowess_cache.json"`
  - `MARC_PATH = "JS/JSON/Shared/data/marc_prowess_cache.json"`
- Ensure parent folder exists before `adapter.write()`.

### 17. Unchanged JS Modules (Moved Only)
- `commissions.js`, `calendar.js`, `dungeons.js`, `factions.js`, `guilds.js` — zero path edits required inside them.

---

## H. Risks & Precautions Carried Into Execution

1. **Parent folder auto-creation gap (Android/Obsidian):** `app.vault.create()` and `adapter.write()` fail if parent folders don't exist. We will both create `.gitkeep` folders in the repo **and** add lightweight `ensureParentFolder()` guards on write helpers where missing.
2. **Pre-existing `market.js` persistence bugs (`devour-state.json`):** `cachedRead(f)` at L93 lacks `await`, and `savePersistedState()` overwrites `_commOverride`, `activeModule`, `showAuthorNotes`, and `_savedAt`. *(Recommended: keep strictly out of the path-migration commit or flag clearly as a tiny separate follow-up fix.)*
3. **Secrets safety (`prowess_config.json`):** Lives in `JS/JSON/Shared/config/` in your vault — **never committed to Git**. Consider confirming it is gitignored if you ever sync via Git on mobile.
4. **Embedded media in JSON (`shops-config.json` = 404.1 KB, plus `assets-cache.json` & `region-assets-cache.json`):** Verify exact byte sizes after moving. Treat `*-assets-cache.json` as persistent user data.
5. **Saved path overrides in `Prowess/settings.json`:** Update `chaptersFolder`, `rawChaptersFolder`, and `charactersFolder` inside `JS/JSON/ProwessTracker/data/settings.json` after moving it from your vault.
6. **Single-prefix `saveConfig()` in `_WORLD 1.md`:** Fixed by replacing `"config/" + filename + ".json"` with `CFG_PATH_MAP`.
7. **`LMCA.css` stays outside `JS/JSON/`:** Verify `LMCA.css` is enabled in Obsidian → Settings → Appearance → CSS snippets.
8. **Fallback arrays removed from `economy.js` and `LMCA.js`:** Prevents accidentally reading stale old copies left in the vault root or `config/`.
9. **Case sensitivity & duplicate copies:** Match exact casing (`JS/JSON/...`, `000 1DataviewJS/...`) and delete/archive old vault copies once verification passes.
10. **Historical docs untouched:** `World/00 Canon Recovery/` docs reference old paths historically and will NOT be altered during the migration.

---

## I. Execution & Verification Plan (Runs Once You Approve)

1. **Create target directory tree** in repo (`000 1DataviewJS/`, `JS/JSON/{Shared,World,Overseer,ProwessTracker}/...`) plus `.gitkeep` files for all 7 empty folders listed in Section D.
2. **Move all 35 tracked files** (7 DataviewJS `.md`, 14 `.js`, 14 `.json`) to their exact destinations via `git mv` (preserving history).
3. **Apply every path edit listed in Section G** across all 15 affected files (`_WORLD 1.md`, `_Overseer_Database.md`, `_Corebearer Cal.md`, `Prowess editor.md`, `Untitled 11.md`, `prowess-tracker.md`, `market.js`, `economy.js`, `shop.js`, `regions.js`, `generate.js`, `LMCA.js`, `prowess_v4.js`, `marc_prowess.js`, `prowess_editor_v2.js`), including `CFG_PATH_MAP` and parent-folder creation guards.
4. **Remove obsolete empty repo folders** (`Sub-js/` + `Sub-js/Lists`, `World_Json/` + `World_Json/Lists`).
5. **Automated static verification:**
   - Check JS syntax (`node --check` on every `.js` file and extracted dataviewjs blocks where applicable).
   - Check all moved `.json` files parse cleanly and byte sizes match pre-move originals (especially `shops-config.json` = 404,103 bytes, `prowess_base.json` = 371,380 bytes).
   - Run full-repo grep across `000 1DataviewJS/` and `JS/JSON/` confirming **zero stale references** to `System/modules/`, `Meta/Scripts/`, `"config/`, `"Prowess/`, or bare root `.json` paths.
   - Verify zero CSS or Plugin files were modified or moved.
6. **Commit & push to `origin/main`**, verify remote HEAD SHA matches, and provide a concise drop-in guide for your untracked vault files.
7. **Post-push Obsidian Mobile verification checklist** (for you to test on device): cold boot `_WORLD 1.md`, open Market/Commissions/Shops/Regions/Economy/Generate, test `_Overseer_Database.md` (+ LMCA + Prowess v4), `_Corebearer Cal.md`, `Untitled 11.md`, `Prowess editor.md`, `prowess-tracker.md`, and `_INHERITANCE.md`.

---

*Ready to execute once you approve this revised plan (and confirm whether you want `JS/JSON/` kept as nested `JS` → `JSON`, and whether to leave `market.js`'s pre-existing `devour-state.json` bug for a separate commit).*
