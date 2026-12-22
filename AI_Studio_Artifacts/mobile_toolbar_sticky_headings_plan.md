# Mobile Toolbar Relocation & Styled Sticky Headings

Unclutter the top of Obsidian Mobile so sticky headings display without overlap, mirror the active note's top-right actions into the bottom navigation bar, and upgrade sticky headings to preserve your Jewel heading colors, left accent bars, and soft tints.

### User Review & Critical Decisions

> [!IMPORTANT]
> Your confirmed choices from clarification govern the implementation below. Review the layout and interaction approach before approving.

- **Bottom Toolbar Integration (Confirmed):** Use a lightweight companion plugin that dynamically mirrors the active note's live top-right actions (such as settings gear, Reading/Editing toggle, and More Options) into the bottom navigation bar, paired with a mobile CSS snippet.
- **Bottom Toolbar Spacing (Confirmed):** Hide the Back and Forward navigation arrows in the bottom mobile bar via CSS so Search, New Tab, Tabs overview, Ribbon menu, and the mirrored note actions fit cleanly with comfortable mobile tap targets.
- **Sticky Heading Styling (Confirmed):** Upgrade the sticky headings plugin so each pinned heading preserves its level color, a compact left accent bar, and a light background tint in both Reading View and Live Preview, across light and dark modes.

---

### 1. Overview & Core Concept

- **What It Does:**
  1. Removes the top-left sidebar toggle button and top-right floating pill container from Obsidian Mobile notes, freeing the top viewport edge for unobstructed sticky headings.
  2. Mirrors the active note's live view actions directly into the bottom floating navigation pill, removing Back/Forward arrows so all essential actions remain one thumb-tap away.
  3. Enhances the sticky headings renderer so pinned headings inherit true Markdown heading level (`H1`–`H6`) styling—emerald, sapphire, amethyst, copper, teal, and slate accents—rather than displaying in uniform plain text with link-blue icons.
- **Target Context:** Obsidian Mobile (`1.15.x`) used on a smartphone portrait screen, seamlessly coexisting with your existing Jewel heading theme, clean left-drawer snippet, and full-page dashboard views.
- **Key Value:** Zero overlap between sticky headings and Obsidian navigation controls, immediate visual hierarchy inside the sticky stack, and ergonomic one-handed bottom access to note controls.

---

### 2. User Experience & Visual Design

- **Key User Flows:**
  1. **Reading & Scrolling:** Opening any note shows the note title and content cleanly below the phone status bar with no floating buttons covering the upper corners. As you scroll past headings, sticky headings pin neatly at the top edge.
  2. **Visual Hierarchy in Sticky Stack:** Each pinned heading displays its level icon and title tinted in its matching Jewel level color (`H1` emerald, `H2` sapphire, `H3` amethyst, `H4` copper, `H5` teal, `H6` slate), framed by a crisp left accent stripe and a subtle translucent background tint over the sticky container's theme surface.
  3. **Bottom Toolbar Actions:** At the bottom of the screen, Back/Forward arrows are hidden; Search, New Tab, Tabs counter, and Drawer/Menu sit alongside the mirrored live note actions (gear, Reading/Editing view toggle, and More Options). Tapping Reading/Editing switches modes and immediately updates the mirrored icon (`book` ↔ `pencil`) and sticky heading styling. Tapping More Options opens the native note menu anchored cleanly above the bottom bar.
  4. **Plugin Settings Control:** In the sticky headings settings tab, a dedicated toggle lets you enable or disable preserved heading styling without editing CSS.
- **Visual Identity & Theme:**
  - *Aesthetic Direction:* Editorial manuscript precision—compact sticky strips that echo your full-width Jewel headings without consuming excessive vertical space on a narrow phone viewport.
  - *Color & Surface Tokens:* Dynamically reads active heading colors and falls back cleanly to your Jewel tokens (`--jewel-h1` through `--jewel-h6` and `--jewel-h1-bg` through `--jewel-h5-bg`) and Obsidian's built-in heading variables (`--h1-color` through `--h6-color`), supporting both Light and Dark themes.
  - *Layout & Density:* Sticky rows maintain tight vertical rhythm (`line-height` and compact vertical padding) with a `3px` left accent border, rounded corners, and `currentColor` level icons so stacked headings stay scannable above the fold.
- **Interactive Feedback:**
  - Tapping any sticky heading scrolls smoothly (or instantly, per your existing setting) to that section.
  - Mirrored bottom buttons show native active/pressed feedback and stay synchronized across tab switches, split changes, and Reading/Live Preview transitions.

---

### 3. Key Product Decisions & Trade-Offs

- **Companion Mirroring Plugin vs. Command-Only Toolbar Replacement**
  - *Chosen Approach:* A dedicated lightweight companion plugin that observes the active leaf's `.view-actions` and mirrors each button into `.mobile-navbar-actions`.
  - *Why:* Obsidian has no built-in command-palette trigger for the `⋮` More Options menu or third-party plugin view actions (such as your top-right gear button). Mirroring preserves every button and dynamically reflects icon/state changes (like Reading vs. Editing mode).
  - *Alternatives Considered:* Using *Navbar Composer* alone (cannot expose `⋮` or arbitrary plugin view actions) or pure CSS `position: fixed` repositioning (impossible to weave reliably into `.mobile-navbar`'s flex row across independent leaf DOM trees).

- **Separate Companion Plugin vs. Bundling Into Sticky Headings**
  - *Chosen Approach:* Keep the mobile bottom-toolbar bridge as its own standalone minimal plugin while limiting sticky-heading changes strictly to sticky heading level attributes, style mirroring, and settings.
  - *Why:* Clean separation of concerns makes each component independently toggleable, easier to maintain across Obsidian updates, and avoids bloating the sticky headings bundle with unrelated mobile navbar logic.

- **True Heading Level Tagging + Live Style Sampling vs. CSS-Only Selector Hacks**
  - *Chosen Approach:* Emit `data-heading-level` (`1`–`6`, plus `0` for auto filename) directly on each sticky row, sample live computed heading colors/tints from the note (with Jewel CSS variable fallbacks), and ship compact styled defaults controlled by a plugin setting.
  - *Why:* Currently, sticky rows only expose relative `data-indent-level`, and Edit/Live Preview mode renders `#` text instead of SVG icons—making CSS-only `:has()` level detection fragile and broken in Edit mode. Native level attributes work uniformly in Reading View and Live Preview, even if icons are hidden.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram:**

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         OBSIDIAN MOBILE WORKSPACE                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────────────────────┐     ┌──────────────────────────────┐  │
│  │  Active Markdown Leaf        │     │  Mobile CSS Snippet          │  │
│  │  • .view-header (hidden via  │     │  • Scope: body.is-mobile     │  │
│  │    CSS, off-flow / zero box) │     │  • Excludes full-page DBs    │  │
│  │  • .view-actions             │     │  • Hides top-left toggle &   │  │
│  │    [Gear] [Read/Edit] [⋮]    │     │    top .view-header bar      │  │
│  └──────────────┬───────────────┘     │  • Hides Back/Forward in     │  │
│                 │                     │    .mobile-navbar-actions    │  │
│        Workspace Events +             └──────────────┬───────────────┘  │
│        MutationObserver                              │                  │
│                 │                                    │                  │
│                 ▼                                    ▼                  │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Companion Mobile Actions Bridge Plugin                           │  │
│  │  • Watches active-leaf-change & layout-change                     │  │
│  │  • Clones icon SVG, aria-label & order into .mobile-navbar-actions│  │
│  │  • Proxies tap events & handles bottom-anchored popover coordinates│  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Another Sticky Headings Plugin (Enhanced)                        │  │
│  │  • Tags sticky rows with data-heading-level="0..6"                │  │
│  │  • Reads live computed colors / --jewel-h* / --h*-color tokens    │  │
│  │  • Applies heading color, 3px left accent bar & soft level tint   │  │
│  │  • Exposes "Preserve heading style" toggle in plugin settings     │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

- **DOM & State Synchronization Mapping:**
  1. **Top Header Hiding & Safe-Area Alignment:** On mobile (`body.is-mobile` / `body.is-phone`), CSS collapses `.view-header` (including the left sidebar toggle button and top-right floating pill container) while leaving the active leaf's `.view-actions` nodes mounted in the DOM so their click listeners and plugin handlers remain intact. Full-page dashboard views remain explicitly unaffected.
  2. **Bottom Navbar Mirroring & Popover Anchoring:**
     - The companion plugin locates `.mobile-navbar-actions` (waiting safely if Obsidian initializes it asynchronously on startup) and manages a dedicated tagged group of proxy buttons marked with a custom data attribute so re-renders are idempotent and clean up cleanly on `onunload()`.
     - A `MutationObserver` on the active leaf's `.view-actions` detects dynamically added plugin icons, active/checked state classes, and icon swaps (e.g., Reading vs. Live Preview).
     - **Menu Anchoring Edge Case:** Because the real `.view-header` is collapsed, dispatching an unpositioned `.click()` on the hidden `⋮` More Options button can cause Obsidian's native menu to anchor at `(0, 0)`. The proxy handler dispatches synthetic pointer/mouse events with the bottom proxy button's bounding coordinates (and falls back cleanly if needed via Obsidian's leaf pane menu API) so dropdown menus pop up cleanly from the bottom toolbar.
  3. **Sticky Headings Level & Style Pipeline:**
     - Both the rendered heading row and shadow measurement row carry `data-heading-level` (`1`–`6`, or `0` for auto-shown file name) alongside the existing `data-indent-level`.
     - When the "Preserve heading style" setting is enabled (default on), the plugin computes/applies per-level CSS custom properties (`--sticky-h1-color`..`--sticky-h6-color`, `--sticky-h1-bg`..`--sticky-h6-bg`, `--sticky-h1-border`..`--sticky-h6-border`) sourced from the active view's heading rules (`h1..h6` / `.HyperMD-header-*`), falling back to `--jewel-h*` and Obsidian `--h*-color` tokens.
     - Sticky row styling sets icon color to `currentColor`, adds a subtle `3px` `border-inline-start`, soft translucent level tint, and slight border radius while keeping compact single-line truncation and zero changes to scroll-offset math.
- **Verification Strategy (Post-Approval):**
  - Validate JavaScript syntax (`node --check` and Node `vm.Script`) and CSS brace/selector balance on all produced assets.
  - Run isolated Node DOM-mock tests covering: active-leaf action mirroring, `MutationObserver` icon sync, cleanup on unload, `data-heading-level` assignment, style-preservation toggle persistence via `applySettings()`, and no regressions to `PluginSettingTab.update()`.
