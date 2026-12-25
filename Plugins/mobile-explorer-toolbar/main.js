"use strict";

const { Plugin, Platform, Modal, Notice, normalizePath, setIcon } = require("obsidian");

const TOOLBAR_CLASS = "met-explorer-actions";
const DRAWER_ACTIVE_CLASS = "met-has-explorer-toolbar";
const BTN_CLASS = "met-explorer-btn";
const MIRROR_CLASS = "met-explorer-mirror-btn";

function isButtonHidden(el) {
  if (!el) return true;
  if (el.hidden) return true;
  if (el.classList && (el.classList.contains("is-hidden") || el.classList.contains("ui-tweaker-explorer-button-hidden"))) {
    return true;
  }
  if (el.style && (el.style.display === "none" || el.style.visibility === "hidden")) {
    return true;
  }
  return false;
}

function isReplacedCoreAction(btn) {
  const label = ((btn.getAttribute && btn.getAttribute("aria-label")) || "").toLowerCase();
  if (!label) return false;
  return (
    label.includes("new note") ||
    label.includes("new file") ||
    label.includes("new folder") ||
    label.includes("collapse all") ||
    label.includes("expand all") ||
    label.includes("auto-reveal") ||
    label.includes("reveal active") ||
    label.includes("change sort") ||
    label.includes("sort order") ||
    label.includes("open settings") ||
    label === "settings" ||
    label.includes("more options") ||
    label === "more"
  );
}

class NewFolderModal extends Modal {
  constructor(app, onSubmit) {
    super(app);
    this.onSubmit = onSubmit;
    this.value = "";
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: "New folder" });

    const input = contentEl.createEl("input", {
      type: "text",
      placeholder: "Folder name",
      cls: "met-folder-input"
    });
    input.style.width = "100%";
    input.style.marginTop = "8px";
    input.style.marginBottom = "16px";
    input.style.padding = "10px 12px";

    const submit = () => {
      const name = input.value.trim();
      if (!name) return;
      this.close();
      this.onSubmit(name);
    };

    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        submit();
      }
    });

    const row = contentEl.createDiv();
    row.style.display = "flex";
    row.style.justifyContent = "flex-end";
    row.style.gap = "8px";

    const cancelBtn = row.createEl("button", { text: "Cancel" });
    cancelBtn.addEventListener("click", () => this.close());

    const createBtn = row.createEl("button", { text: "Create", cls: "mod-cta" });
    createBtn.addEventListener("click", submit);

    window.setTimeout(() => input.focus(), 20);
  }

  onClose() {
    this.contentEl.empty();
  }
}

class MobileExplorerToolbarPlugin extends Plugin {
  onload() {
    this._unloaded = false;
    this._rafId = null;
    this._syncTimer = null;
    this._observer = null;
    this._observedContainer = null;
    this._collapseBtn = null;
    this._lastMirrorKey = null;
    this._lastExpandedState = null;

    this.registerEvent(
      this.app.workspace.on("layout-change", () => this.scheduleSync())
    );
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.scheduleSync())
    );
    this.registerEvent(
      this.app.workspace.on("file-open", () => this.scheduleSync())
    );

    if (typeof this.app.workspace.onLayoutReady === "function") {
      this.app.workspace.onLayoutReady(() => {
        if (!this._unloaded) {
          this.syncToolbar();
        }
      });
    } else {
      this.scheduleSync(150);
    }
  }

  onunload() {
    this._unloaded = true;
    if (this._rafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    if (this._syncTimer !== null) {
      clearTimeout(this._syncTimer);
      this._syncTimer = null;
    }
    if (this._observer) {
      this._observer.disconnect();
      this._observer = null;
      this._observedContainer = null;
    }
    this.teardown();
  }

  isPhone() {
    if (Platform && Platform.isPhone) return true;
    if (Platform && Platform.isMobileApp) return true;
    return !!(
      typeof document !== "undefined" &&
      document.body &&
      document.body.classList.contains("is-phone")
    );
  }

  getDrawer() {
    if (typeof document === "undefined") return null;
    return document.querySelector(".workspace-drawer.mod-left");
  }

  getDrawerInner() {
    const drawer = this.getDrawer();
    if (!drawer) return null;
    return drawer.querySelector(".workspace-drawer-inner") || drawer;
  }

  getFileExplorerView() {
    const leaves = this.app.workspace.getLeavesOfType("file-explorer");
    if (!leaves || leaves.length === 0) return null;
    return leaves[0].view || null;
  }

  teardown() {
    if (typeof document === "undefined") return;
    document.querySelectorAll("." + TOOLBAR_CLASS).forEach((el) => el.remove());
    document.querySelectorAll("." + DRAWER_ACTIVE_CLASS).forEach((el) => {
      el.classList.remove(DRAWER_ACTIVE_CLASS);
    });
    this._collapseBtn = null;
    this._lastMirrorKey = null;
    this._lastExpandedState = null;
  }

  scheduleSync(delayMs = 0) {
    if (this._unloaded) return;
    if (delayMs > 0) {
      if (this._syncTimer !== null) clearTimeout(this._syncTimer);
      this._syncTimer = setTimeout(() => {
        this._syncTimer = null;
        if (!this._unloaded) this.syncToolbar();
      }, delayMs);
      return;
    }
    if (typeof requestAnimationFrame === "function") {
      if (this._rafId !== null) cancelAnimationFrame(this._rafId);
      this._rafId = requestAnimationFrame(() => {
        this._rafId = null;
        if (!this._unloaded) this.syncToolbar();
      });
    } else {
      this.scheduleSync(50);
    }
  }

  observeExplorerButtons(view) {
    if (!view || !view.containerEl || typeof MutationObserver === "undefined") return;
    const target = view.containerEl.querySelector(".nav-buttons-container");
    if (!target || target === this._observedContainer) return;
    if (this._observer) this._observer.disconnect();
    this._observedContainer = target;
    this._observer = new MutationObserver(() => this.scheduleSync(30));
    this._observer.observe(target, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "aria-label", "hidden"]
    });
  }

  createActionButton(toolbar, iconName, label, onClick, extraClass) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "clickable-icon " + BTN_CLASS + (extraClass ? " " + extraClass : "");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    setIcon(btn, iconName);
    btn.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      onClick(btn);
    });
    toolbar.appendChild(btn);
    return btn;
  }

  createMirroredButton(toolbar, sourceBtn) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "clickable-icon " + BTN_CLASS + " " + MIRROR_CLASS;
    const label = (sourceBtn.getAttribute && sourceBtn.getAttribute("aria-label")) || "Action";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);

    // Clone the icon SVG and preserve inline/computed color (e.g., red gear icon).
    const svg = sourceBtn.querySelector("svg");
    if (svg) {
      btn.appendChild(svg.cloneNode(true));
    }
    const svgColor = svg && typeof window !== "undefined" && typeof window.getComputedStyle === "function" ? window.getComputedStyle(svg).color : "";
    const btnColor = (sourceBtn.style && sourceBtn.style.color) || (typeof window !== "undefined" && typeof window.getComputedStyle === "function" ? window.getComputedStyle(sourceBtn).color : "");
    if (svgColor) {
      const clonedSvg = btn.querySelector("svg");
      if (clonedSvg) clonedSvg.style.color = svgColor;
    }
    if (btnColor) btn.style.color = btnColor;

    btn.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      try {
        sourceBtn.click();
      } catch (_err) {
        sourceBtn.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
      }
      this.scheduleSync(80);
    });
    toolbar.appendChild(btn);
    return btn;
  }

  openSettings() {
    if (this.app.commands && typeof this.app.commands.executeCommandById === "function") {
      const ok = this.app.commands.executeCommandById("app:open-settings");
      if (ok) return;
    }
    if (this.app.setting && typeof this.app.setting.open === "function") {
      this.app.setting.open();
    }
  }

  async createNewNote() {
    if (this.app.commands && typeof this.app.commands.executeCommandById === "function") {
      const ok = this.app.commands.executeCommandById("file-explorer:new-file");
      if (ok) return;
    }
    try {
      const root = this.app.vault.getRoot();
      const file = await this.app.fileManager.createNewMarkdownFile(root);
      if (file) {
        const leaf = this.app.workspace.getLeaf(false);
        await leaf.openFile(file);
      }
    } catch (err) {
      new Notice("Could not create note: " + (err && err.message ? err.message : String(err)));
    }
  }

  createNewFolder() {
    const view = this.getFileExplorerView();
    if (this.app.commands && typeof this.app.commands.executeCommandById === "function") {
      if (this.app.commands.executeCommandById("file-explorer:new-folder")) return;
    }
    if (view && typeof view.createFolder === "function") {
      try {
        view.createFolder(this.app.vault.getRoot());
        return;
      } catch (_err) {
        // Fall through to modal fallback below.
      }
    }
    new NewFolderModal(this.app, async (rawName) => {
      try {
        const folderPath = normalizePath(rawName);
        if (!folderPath || folderPath === "/") return;
        await this.app.vault.createFolder(folderPath);
        new Notice("Created folder: " + folderPath);
      } catch (err) {
        new Notice("Could not create folder: " + (err && err.message ? err.message : String(err)));
      }
    }).open();
  }

  hasAnyExpandedFolder(view) {
    if (!view || !view.fileItems) {
      const openFolders = document.querySelectorAll(
        '.workspace-drawer.mod-left .workspace-leaf-content[data-type="file-explorer"] .nav-folder:not(.is-collapsed):not(.mod-root)'
      );
      return openFolders.length > 0;
    }
    for (const path of Object.keys(view.fileItems)) {
      if (!path || path === "/") continue;
      const item = view.fileItems[path];
      if (item && typeof item.setCollapsed === "function" && !item.collapsed) {
        return true;
      }
    }
    return false;
  }

  updateCollapseIcon(view) {
    if (!this._collapseBtn) return;
    const anyExpanded = this.hasAnyExpandedFolder(view);
    if (this._lastExpandedState === anyExpanded) return;
    this._lastExpandedState = anyExpanded;
    this._collapseBtn.empty();
    setIcon(this._collapseBtn, anyExpanded ? "chevrons-down-up" : "chevrons-up-down");
    const label = anyExpanded ? "Collapse all folders" : "Expand all folders";
    this._collapseBtn.setAttribute("aria-label", label);
    this._collapseBtn.setAttribute("title", label);
  }

  toggleCollapseAll() {
    const view = this.getFileExplorerView();
    const shouldCollapse = this.hasAnyExpandedFolder(view);

    if (view && view.fileItems) {
      for (const path of Object.keys(view.fileItems)) {
        if (!path || path === "/") continue;
        const item = view.fileItems[path];
        if (item && typeof item.setCollapsed === "function") {
          item.setCollapsed(shouldCollapse);
        }
      }
    } else {
      const titles = document.querySelectorAll(
        '.workspace-drawer.mod-left .workspace-leaf-content[data-type="file-explorer"] .nav-folder:not(.mod-root) > .nav-folder-title'
      );
      titles.forEach((titleEl) => {
        const folderEl = titleEl.parentElement;
        const isCollapsed = folderEl && folderEl.classList.contains("is-collapsed");
        if (shouldCollapse && !isCollapsed) titleEl.click();
        if (!shouldCollapse && isCollapsed) titleEl.click();
      });
    }

    this.scheduleSync(60);
  }

  syncToolbar() {
    if (this._unloaded || typeof document === "undefined") return;
    if (!this.isPhone()) {
      this.teardown();
      return;
    }

    const drawer = this.getDrawer();
    const drawerInner = this.getDrawerInner();
    if (!drawer || !drawerInner) return;

    drawer.classList.add(DRAWER_ACTIVE_CLASS);

    const view = this.getFileExplorerView();
    if (view) {
      this.observeExplorerButtons(view);
    }

    let toolbar = drawerInner.querySelector("." + TOOLBAR_CLASS);
    const mirrorSources = [];
    if (view && view.containerEl) {
      const buttons = view.containerEl.querySelectorAll(".nav-buttons-container .nav-action-button");
      for (const srcBtn of buttons) {
        if (isButtonHidden(srcBtn) || isReplacedCoreAction(srcBtn)) continue;
        mirrorSources.push(srcBtn);
      }
    }
    const mirrorKey = mirrorSources
      .map((el) => (el.getAttribute("aria-label") || "") + "|" + (el.className || ""))
      .join(";");

    if (toolbar && this._lastMirrorKey === mirrorKey) {
      this.updateCollapseIcon(view);
      return;
    }

    if (!toolbar) {
      toolbar = document.createElement("div");
      toolbar.className = TOOLBAR_CLASS;
      drawerInner.appendChild(toolbar);
    }

    this._lastMirrorKey = mirrorKey;
    this._lastExpandedState = null;
    toolbar.empty();

    // 1. Mirror any custom plugin buttons (e.g. red gear) still inside .nav-buttons-container
    for (const srcBtn of mirrorSources) {
      this.createMirroredButton(toolbar, srcBtn);
    }

    // 2. Settings, New Note, New Folder, Collapse/Expand All (right next to "...")
    this.createActionButton(toolbar, "settings", "Settings", () => this.openSettings());
    this.createActionButton(toolbar, "square-pen", "New note", () => this.createNewNote());
    this.createActionButton(toolbar, "folder-plus", "New folder", () => this.createNewFolder());
    this._collapseBtn = this.createActionButton(
      toolbar,
      "chevrons-down-up",
      "Collapse all folders",
      () => this.toggleCollapseAll()
    );
    this.updateCollapseIcon(view);
  }
}

module.exports = MobileExplorerToolbarPlugin;
