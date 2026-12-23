"use strict";

const { Plugin, Platform, PluginSettingTab, Setting, Notice } = require("obsidian");

const DEFAULT_SETTINGS = {
  enabled: true,
  enableOnDesktop: false,
  restrictToAllowlist: false,
  allowedPaths: []
};

function normalizeVaultPath(p) {
  if (typeof p !== "string") return "";
  return p.trim().replace(/\\/g, "/").replace(/^\/+/, "");
}

function parseAllowedPathsText(text) {
  const seen = new Set();
  const out = [];
  String(text || "")
    .split(/\r?\n/)
    .forEach((line) => {
      const n = normalizeVaultPath(line);
      if (n && !seen.has(n)) {
        seen.add(n);
        out.push(n);
      }
    });
  return out;
}

class MobileBackBridgePlugin extends Plugin {
  async onload() {
    await this.loadSettings();

    this._handlers = new Map();
    this._nextRegSeq = 1;
    this._nextActSeq = 1;
    this._nextAutoId = 1;
    this._isHandlingBack = false;

    this._patchedProto = null;
    this._origBack = null;
    this._wrappedBack = null;

    this._api = this.createPublicApi();
    window.MobileBackBridge = this._api;

    this.addSettingTab(new MobileBackBridgeSettingTab(this.app, this));

    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.syncPatchState())
    );
    this.registerEvent(
      this.app.workspace.on("file-open", () => this.syncPatchState())
    );

    this.syncPatchState();
  }

  onunload() {
    this.unpatchHistoryBack();
    if (this._handlers) {
      this._handlers.clear();
    }
    if (window.MobileBackBridge === this._api) {
      delete window.MobileBackBridge;
    }
  }

  async loadSettings() {
    const raw = await this.loadData();
    this.settings = Object.assign({}, DEFAULT_SETTINGS, raw || {});
    this.settings.allowedPaths = Array.isArray(this.settings.allowedPaths)
      ? parseAllowedPathsText(this.settings.allowedPaths.join("\n"))
      : [];
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this.syncPatchState();
  }

  shouldRunOnPlatform() {
    return Boolean(Platform.isMobileApp || this.settings.enableOnDesktop);
  }

  shouldIntercept() {
    return Boolean(this.settings.enabled && this.shouldRunOnPlatform());
  }

  isPathAllowed(notePath) {
    if (!this.settings.restrictToAllowlist) return true;
    const norm = normalizeVaultPath(notePath);
    if (!norm) return false;
    return this.settings.allowedPaths.includes(norm);
  }

  getCandidateLeaf() {
    const ws = this.app && this.app.workspace;
    if (!ws) return null;
    return (
      ws.activeLeaf ||
      (typeof ws.getMostRecentLeaf === "function" ? ws.getMostRecentLeaf() : null)
    );
  }

  syncPatchState() {
    if (!this.shouldIntercept() || !this._handlers || this._handlers.size === 0) {
      this.unpatchHistoryBack();
      return;
    }
    this.ensurePatched();
  }

  ensurePatched() {
    if (this._patchedProto && this._wrappedBack) return true;

    const leaf = this.getCandidateLeaf();
    const history = leaf && leaf.history ? leaf.history : null;
    if (!history) return false;

    const proto = Object.getPrototypeOf(history);
    if (!proto || typeof proto.back !== "function") return false;

    const plugin = this;
    const origBack = proto.back;
    const wrappedBack = function (...args) {
      const handled = plugin.tryHandleBack(this);
      if (handled) return;
      return origBack.apply(this, args);
    };

    this._patchedProto = proto;
    this._origBack = origBack;
    this._wrappedBack = wrappedBack;
    proto.back = wrappedBack;
    return true;
  }

  unpatchHistoryBack() {
    if (this._patchedProto && this._wrappedBack) {
      if (this._patchedProto.back === this._wrappedBack) {
        this._patchedProto.back = this._origBack;
      }
    }
    this._patchedProto = null;
    this._origBack = null;
    this._wrappedBack = null;
  }

  tryHandleBack(historyInstance) {
    if (!this.shouldIntercept() || this._isHandlingBack) return false;
    if (!this._handlers || this._handlers.size === 0) return false;

    const leaf = historyInstance && historyInstance.owner ? historyInstance.owner : null;
    const notePath =
      leaf && leaf.view && leaf.view.file
        ? normalizeVaultPath(leaf.view.file.path)
        : "";

    if (this.settings.restrictToAllowlist && !this.isPathAllowed(notePath)) {
      return false;
    }

    const candidates = [];
    for (const entry of this._handlers.values()) {
      if (entry.containerEl) {
        if (entry.containerEl.isConnected) {
          entry.hasBeenConnected = true;
        } else {
          continue;
        }
      }
      if (entry.leaf && entry.leaf !== leaf) continue;
      if (entry.notePath && entry.notePath !== notePath) continue;

      let active = false;
      try {
        active = entry.isActive ? Boolean(entry.isActive()) : true;
      } catch (err) {
        console.error("[MobileBackBridge] isActive error for", entry.id, err);
        continue;
      }
      if (active) candidates.push(entry);
    }

    if (candidates.length === 0) return false;

    candidates.sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      if (b.activationSeq !== a.activationSeq) return b.activationSeq - a.activationSeq;
      return b.regSeq - a.regSeq;
    });

    this._isHandlingBack = true;
    try {
      for (const entry of candidates) {
        try {
          if (entry.onBack() === true) {
            return true;
          }
        } catch (err) {
          console.error("[MobileBackBridge] onBack error for", entry.id, err);
        }
      }
    } finally {
      this._isHandlingBack = false;
    }

    return false;
  }

  registerHandler(options) {
    if (!options || typeof options.onBack !== "function") {
      throw new Error("[MobileBackBridge] register() requires an onBack function");
    }

    const id =
      typeof options.id === "string" && options.id.trim()
        ? options.id.trim()
        : `mbb-${this._nextAutoId++}`;

    const entry = {
      id,
      ownerId: typeof options.ownerId === "string" ? options.ownerId : "",
      notePath: normalizeVaultPath(options.notePath || ""),
      leaf: options.leaf || null,
      containerEl: options.containerEl || null,
      hasBeenConnected: Boolean(options.containerEl && options.containerEl.isConnected),
      priority: Number.isFinite(options.priority) ? options.priority : 0,
      isActive: typeof options.isActive === "function" ? options.isActive : null,
      onBack: options.onBack,
      regSeq: this._nextRegSeq++,
      activationSeq: this._nextActSeq++
    };

    // Prune registrations whose previously-mounted container was removed (e.g. Dataview re-render)
    for (const [existingId, existing] of this._handlers.entries()) {
      if (existing.hasBeenConnected && existing.containerEl && !existing.containerEl.isConnected) {
        this._handlers.delete(existingId);
      }
    }

    this._handlers.set(id, entry);
    this.syncPatchState();

    const plugin = this;
    const dispose = function () {
      plugin.unregisterHandler(id);
    };
    dispose.id = id;
    dispose.markActive = function () {
      plugin.markActive(id);
    };
    return dispose;
  }

  unregisterHandler(id) {
    if (!id || !this._handlers) return false;
    const deleted = this._handlers.delete(id);
    if (deleted) this.syncPatchState();
    return deleted;
  }

  unregisterByOwner(ownerId) {
    if (!ownerId || !this._handlers) return 0;
    let count = 0;
    for (const [id, entry] of this._handlers.entries()) {
      if (entry.ownerId === ownerId) {
        this._handlers.delete(id);
        count++;
      }
    }
    if (count > 0) this.syncPatchState();
    return count;
  }

  markActive(id) {
    const entry = this._handlers ? this._handlers.get(id) : null;
    if (!entry) return false;
    entry.activationSeq = this._nextActSeq++;
    return true;
  }

  createPublicApi() {
    const plugin = this;
    return {
      version: "1.0.0",
      register(options) {
        return plugin.registerHandler(options);
      },
      unregister(id) {
        return plugin.unregisterHandler(id);
      },
      unregisterByOwner(ownerId) {
        return plugin.unregisterByOwner(ownerId);
      },
      markActive(id) {
        return plugin.markActive(id);
      },
      isEnabled() {
        return plugin.shouldIntercept();
      },
      getStatus() {
        return {
          enabled: plugin.shouldIntercept(),
          patched: Boolean(plugin._patchedProto),
          handlerCount: plugin._handlers ? plugin._handlers.size : 0,
          restrictToAllowlist: Boolean(plugin.settings.restrictToAllowlist),
          allowedPaths: plugin.settings.allowedPaths.slice()
        };
      }
    };
  }
}

class MobileBackBridgeSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl("h2", { text: "Mobile Back Bridge" });

    new Setting(containerEl)
      .setName("Enable Mobile Back Bridge")
      .setDesc(
        "Allows opted-in DataviewJS notes to return to their main view on Android Back via leaf.history.back()."
      )
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enabled).onChange(async (val) => {
          this.plugin.settings.enabled = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Enable on desktop (testing)")
      .setDesc("Also allow interception when navigating back via leaf.history.back() on desktop.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableOnDesktop).onChange(async (val) => {
          this.plugin.settings.enableOnDesktop = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Restrict to allowed note paths")
      .setDesc(
        "When enabled, only DataviewJS notes listed below may intercept Back navigation."
      )
      .addToggle((t) =>
        t.setValue(this.plugin.settings.restrictToAllowlist).onChange(async (val) => {
          this.plugin.settings.restrictToAllowlist = val;
          await this.plugin.saveSettings();
        })
      );

    let areaEl = null;

    new Setting(containerEl)
      .setName("Allowed note paths")
      .setDesc("One vault-relative note path per line (e.g. 000 1DataviewJS/_Overseer_Database.md).")
      .addTextArea((ta) => {
        areaEl = ta;
        ta.setPlaceholder("000 1DataviewJS/_Overseer_Database.md")
          .setValue(this.plugin.settings.allowedPaths.join("\n"))
          .onChange(async (val) => {
            this.plugin.settings.allowedPaths = parseAllowedPathsText(val);
            await this.plugin.saveSettings();
          });
        ta.inputEl.rows = 5;
        ta.inputEl.style.width = "100%";
      });

    new Setting(containerEl)
      .setName("Add active note")
      .setDesc("Append the currently open note's path to the allowlist.")
      .addButton((b) =>
        b.setButtonText("Add Active Note").onClick(async () => {
          const activeFile = this.app.workspace.getActiveFile();
          if (!activeFile) {
            new Notice("No active note found.");
            return;
          }
          const norm = normalizeVaultPath(activeFile.path);
          if (!this.plugin.settings.allowedPaths.includes(norm)) {
            this.plugin.settings.allowedPaths.push(norm);
            await this.plugin.saveSettings();
            if (areaEl) areaEl.setValue(this.plugin.settings.allowedPaths.join("\n"));
            new Notice("Added: " + norm);
          } else {
            new Notice("Already in allowlist.");
          }
        })
      );
  }
}

module.exports = MobileBackBridgePlugin;
