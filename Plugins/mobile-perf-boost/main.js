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
    addToggle("pinNavbar", "Always show bottom navigation bar", "Prevents the mobile bottom navbar from hiding/reappearing on scroll.");
    addToggle("noAnimations", "Disable animations & transitions", "Turns off built-in CSS animations, transitions, fade-in/out, and smooth scrolling.");
    addToggle("noBlur", "Disable blur & visual filters", "Turns off backdrop-filter blur and CSS filter effects (major GPU speedup).");
    addToggle("noShadows", "Disable box & text shadows", "Removes shadows across notes and UI for faster rendering.");
    addToggle("keepStripShadow", "Keep File Explorer strip shadow", "Keeps only the tiny elevation shadow on your bottom File Explorer strip.");
    addToggle("noMasks", "Disable fade masks & bar gradients", "Removes top/bottom scroll fade masks and decorative gradients on bars/popups.");
    addToggle("fastEditor", "Live Preview rendering boost", "Removes unnecessary will-change hints and keeps images immediately visible.");
    addToggle("disableSpellcheck", "Disable spellcheck in Live Preview", "Reduces typing and scroll lag on long notes on older phones.");
    addToggle("ultraFlat", "Ultra-flat mode (optional)", "Removes rounded corners to reduce clipping cost. May look sharper/boxier.");
    addToggle("enableOnDesktop", "Also apply on desktop", "Off by default so desktop styling stays untouched.");
  }
}

class MobilePerfBoostPlugin extends Plugin {
  async onload() {
    this._unloaded = false;
    await this.loadSettings();
    this.addSettingTab(new MobilePerfBoostSettingTab(this.app, this));

    this.applyBodyClasses();
    this.applyEditorAttrs();

    // Event-only updates (zero background polling, zero body MutationObserver).
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => {
        if (!this._unloaded) this.applyEditorAttrs();
      })
    );
    this.registerEvent(
      this.app.workspace.on("layout-change", () => {
        if (!this._unloaded) this.applyEditorAttrs();
      })
    );

    if (typeof this.app.workspace.onLayoutReady === "function") {
      this.app.workspace.onLayoutReady(() => {
        if (!this._unloaded) {
          this.applyBodyClasses();
          this.applyEditorAttrs();
        }
      });
    }
  }

  onunload() {
    this._unloaded = true;
    this.clearBodyClasses();
    this.restoreEditorAttrs();
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this.applyBodyClasses();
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

  clearBodyClasses() {
    if (typeof document === "undefined" || !document.body) return;
    for (const [, cls] of CLASS_MAP) {
      document.body.classList.remove(cls);
    }
  }

  applyBodyClasses() {
    if (typeof document === "undefined" || !document.body) return;
    const active = this.isActiveEnvironment();
    for (const [key, cls] of CLASS_MAP) {
      document.body.classList.toggle(cls, active && !!this.settings[key]);
    }
  }

  applyEditorAttrs() {
    if (typeof document === "undefined") return;
    const active = this.isActiveEnvironment() && !!this.settings.disableSpellcheck;
    const editors = document.querySelectorAll(".cm-editor .cm-content");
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
