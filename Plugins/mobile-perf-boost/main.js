"use strict";

const { Plugin, PluginSettingTab, Setting, Platform } = require("obsidian");

const DEFAULT_SETTINGS = {
  enabled: true,
  enableOnDesktop: false,
  pinNavbar: true,
  noAnimations: true,
  noBlur: true,
  noShadows: true,
  keepStripShadow: true,
  noMasks: true,
  fastEditor: true,
  disableSpellcheck: true,
  ultraFlat: false
};

const CLASS_MAP = [
  ["pinNavbar", "mpb-pin-navbar"],
  ["noAnimations", "mpb-no-animations"],
  ["noBlur", "mpb-no-blur"],
  ["noShadows", "mpb-no-shadows"],
  ["keepStripShadow", "mpb-keep-strip-shadow"],
  ["noMasks", "mpb-no-masks"],
  ["fastEditor", "mpb-fast-editor"],
  ["ultraFlat", "mpb-ultra-flat"]
];

const STATE_CLASSES = ["mpb-drawer-open", "mpb-keyboard-open"];

function isDrawerElementOpen(el) {
  if (!el) return false;
  if (el.classList && el.classList.contains("is-collapsed")) return false;
  if (el.style && (el.style.display === "none" || el.style.visibility === "hidden" || el.style.opacity === "0")) {
    return false;
  }
  const t = (el.style && el.style.transform) || "";
  if (t.includes("-100%") || t.includes("100%")) return false;
  if (el.classList && el.classList.contains("is-open")) return true;
  if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
    const cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
  }
  return !!(el.classList && el.classList.contains("workspace-drawer"));
}

class MobilePerfBoostSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl("h2", { text: "Mobile Perf Boost" });

    const addToggle = (key, name, desc) => {
      new Setting(containerEl)
        .setName(name)
        .setDesc(desc)
        .addToggle((toggle) =>
          toggle.setValue(!!this.plugin.settings[key]).onChange(async (val) => {
            this.plugin.settings[key] = val;
            await this.plugin.saveSettings();
          })
        );
    };

    addToggle("enabled", "Enable performance mode", "Master switch for all optimizations below.");
    addToggle("pinNavbar", "Always show bottom navbar in notes", "Keeps the note navbar visible while scrolling, and hides it automatically when File Manager, right sidebar, or keyboard is open.");
    addToggle("noAnimations", "Disable animations & transitions", "Uses Obsidian's native timing tokens (1ms) so fade/slide animations feel instant without breaking drawers or startup.");
    addToggle("noBlur", "Disable blur effects", "Removes backdrop-filter blur from bars, popovers, modals, and headers.");
    addToggle("noShadows", "Disable shadows", "Removes box-shadow and text-shadow across notes and UI surfaces.");
    addToggle("keepStripShadow", "Keep File Explorer strip shadow", "Preserves only the subtle elevation shadow on your bottom File Explorer strip.");
    addToggle("noMasks", "Disable note fade masks & bar gradients", "Removes scroll-edge fade masks on notes and decorative gradients on bars/popups.");
    addToggle("fastEditor", "Note scroll optimizations", "Reduces overscroll compositing churn and unnecessary will-change hints inside open notes.");
    addToggle("disableSpellcheck", "Disable spellcheck in Live Preview", "Reduces typing and scroll lag on long notes on older phones.");
    addToggle("ultraFlat", "Ultra-flat mode (optional)", "Removes rounded corners on cards, callouts, headings, and popups.");
    addToggle("enableOnDesktop", "Also apply on desktop", "Off by default so desktop styling stays untouched.");
  }
}

class MobilePerfBoostPlugin extends Plugin {
  async onload() {
    this._unloaded = false;
    this._drawerObservers = [];
    this._maxViewportHeight = 0;
    this._onViewportResize = null;
    this._rafId = null;

    await this.loadSettings();
    this.addSettingTab(new MobilePerfBoostSettingTab(this.app, this));

    // Apply lightweight token classes immediately; defer DOM probes until layout is ready
    // so startup paints cleanly without blank frames.
    this.applyBodyClasses();

    const refresh = () => {
      if (this._unloaded) return;
      this.scheduleStateSync();
    };

    this.registerEvent(this.app.workspace.on("layout-change", refresh));
    this.registerEvent(this.app.workspace.on("active-leaf-change", refresh));

    this.installViewportListener();

    if (typeof this.app.workspace.onLayoutReady === "function") {
      this.app.workspace.onLayoutReady(() => {
        if (!this._unloaded) {
          this.applyBodyClasses();
          this.attachDrawerObservers();
          this.syncDrawerState();
          this.applyEditorAttrs();
        }
      });
    } else {
      window.setTimeout(() => {
        if (!this._unloaded) {
          this.attachDrawerObservers();
          this.syncDrawerState();
          this.applyEditorAttrs();
        }
      }, 150);
    }
  }

  onunload() {
    this._unloaded = true;
    if (this._rafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this.disconnectDrawerObservers();
    this.removeViewportListener();
    this.clearBodyClasses();
    this.restoreEditorAttrs();
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this.applyBodyClasses();
    this.syncDrawerState();
    this.applyEditorAttrs();
  }

  isActiveEnvironment() {
    if (!this.settings || !this.settings.enabled) return false;
    if (this.settings.enableOnDesktop) return true;
    if (Platform && (Platform.isMobileApp || Platform.isMobile)) return true;
    return !!(
      typeof document !== "undefined" &&
      document.body &&
      (document.body.classList.contains("is-mobile") ||
        document.body.classList.contains("is-phone") ||
        document.body.classList.contains("is-tablet"))
    );
  }

  scheduleStateSync() {
    if (this._unloaded || typeof requestAnimationFrame !== "function") {
      this.syncDrawerState();
      this.applyEditorAttrs();
      return;
    }
    if (this._rafId !== null) return;
    this._rafId = requestAnimationFrame(() => {
      this._rafId = null;
      if (this._unloaded) return;
      this.attachDrawerObservers();
      this.syncDrawerState();
      this.applyEditorAttrs();
    });
  }

  attachDrawerObservers() {
    if (typeof document === "undefined" || typeof MutationObserver !== "function") return;
    if (this._drawerObservers.length > 0) return;

    const drawers = document.querySelectorAll(".workspace-drawer.mod-left, .workspace-drawer.mod-right");
    if (!drawers || drawers.length === 0) return;

    // Attribute-only observer on the 2 drawer elements (NO subtree, NO body scan).
    for (const drawer of drawers) {
      const obs = new MutationObserver(() => this.syncDrawerState());
      obs.observe(drawer, { attributes: true, attributeFilter: ["class", "style"] });
      this._drawerObservers.push(obs);
    }
  }

  disconnectDrawerObservers() {
    for (const obs of this._drawerObservers) {
      obs.disconnect();
    }
    this._drawerObservers = [];
  }

  syncDrawerState() {
    if (typeof document === "undefined" || !document.body) return;
    if (!this.isActiveEnvironment()) {
      document.body.classList.remove("mpb-drawer-open");
      return;
    }

    const leftDrawer = document.querySelector(".workspace-drawer.mod-left");
    const rightDrawer = document.querySelector(".workspace-drawer.mod-right");
    let open = false;

    if (leftDrawer || rightDrawer) {
      open = isDrawerElementOpen(leftDrawer) || isDrawerElementOpen(rightDrawer);
    } else {
      const ws = this.app && this.app.workspace;
      if (ws && ((ws.leftSplit && ws.leftSplit.collapsed === false) || (ws.rightSplit && ws.rightSplit.collapsed === false))) {
        open = true;
      }
    }

    document.body.classList.toggle("mpb-drawer-open", open);
  }

  installViewportListener() {
    if (typeof window === "undefined" || !window.visualViewport) return;
    const vv = window.visualViewport;
    this._maxViewportHeight = vv.height || window.innerHeight || 0;
    this._onViewportResize = () => {
      if (this._unloaded || typeof document === "undefined" || !document.body) return;
      const h = vv.height || window.innerHeight || 0;
      if (h > this._maxViewportHeight) this._maxViewportHeight = h;
      const kbOpen = this.isActiveEnvironment() && this._maxViewportHeight - h > 140;
      document.body.classList.toggle("mpb-keyboard-open", kbOpen);
    };
    vv.addEventListener("resize", this._onViewportResize);
  }

  removeViewportListener() {
    if (this._onViewportResize && typeof window !== "undefined" && window.visualViewport) {
      window.visualViewport.removeEventListener("resize", this._onViewportResize);
    }
    this._onViewportResize = null;
  }

  clearBodyClasses() {
    if (typeof document === "undefined" || !document.body) return;
    for (const [, cls] of CLASS_MAP) {
      document.body.classList.remove(cls);
    }
    for (const cls of STATE_CLASSES) {
      document.body.classList.remove(cls);
    }
  }

  applyBodyClasses() {
    if (typeof document === "undefined" || !document.body) return;
    const active = this.isActiveEnvironment();
    for (const [key, cls] of CLASS_MAP) {
      document.body.classList.toggle(cls, active && !!this.settings[key]);
    }
    if (!active) {
      for (const cls of STATE_CLASSES) {
        document.body.classList.remove(cls);
      }
    }
  }

  applyEditorAttrs() {
    if (typeof document === "undefined") return;
    const active = this.isActiveEnvironment() && !!this.settings.disableSpellcheck;
    const editors = document.querySelectorAll(".workspace-split.mod-root .cm-editor .cm-content");
    for (const el of editors) {
      if (active) {
        if (!el.hasAttribute("data-mpb-orig-spellcheck")) {
          el.setAttribute("data-mpb-orig-spellcheck", el.getAttribute("spellcheck") || "");
        }
        el.setAttribute("spellcheck", "false");
        el.setAttribute("autocorrect", "off");
      } else if (el.hasAttribute("data-mpb-orig-spellcheck")) {
        const orig = el.getAttribute("data-mpb-orig-spellcheck");
        el.removeAttribute("data-mpb-orig-spellcheck");
        if (orig) {
          el.setAttribute("spellcheck", orig);
        } else {
          el.removeAttribute("spellcheck");
        }
        el.removeAttribute("autocorrect");
      }
    }
  }

  restoreEditorAttrs() {
    if (typeof document === "undefined") return;
    const editors = document.querySelectorAll(".cm-editor .cm-content[data-mpb-orig-spellcheck]");
    for (const el of editors) {
      const orig = el.getAttribute("data-mpb-orig-spellcheck");
      el.removeAttribute("data-mpb-orig-spellcheck");
      if (orig) {
        el.setAttribute("spellcheck", orig);
      } else {
        el.removeAttribute("spellcheck");
      }
      el.removeAttribute("autocorrect");
    }
  }
}

module.exports = MobilePerfBoostPlugin;
