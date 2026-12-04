"use strict";

const { Plugin, Platform } = require("obsidian");

const PROXY_ATTR = "data-mba-proxy";
const PROXY_CLASS = "mba-mirrored-action";

function isButtonHidden(el) {
  if (!el) return true;
  if (el.hidden) return true;
  if (el.classList && el.classList.contains("is-hidden")) return true;
  if (el.style && (el.style.display === "none" || el.style.visibility === "hidden")) {
    return true;
  }
  if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
    const cs = window.getComputedStyle(el);
    if (cs && (cs.display === "none" || cs.visibility === "hidden")) {
      return true;
    }
  }
  return false;
}

class MobileBottomActionsPlugin extends Plugin {
  onload() {
    this.activeActionsEl = null;
    this.actionsObserver = null;
    this.bodyObserver = null;
    this.syncTimer = null;
    this.rafId = null;
    this._unloaded = false;

    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => {
        this.scheduleSync();
      })
    );
    this.registerEvent(
      this.app.workspace.on("layout-change", () => {
        this.scheduleSync();
      })
    );
    this.registerEvent(
      this.app.workspace.on("file-open", () => {
        this.scheduleSync();
      })
    );

    if (typeof this.app.workspace.onLayoutReady === "function") {
      this.app.workspace.onLayoutReady(() => {
        if (!this._unloaded) {
          this.syncActions();
          this.ensureNavbarObserver();
        }
      });
    } else {
      this.scheduleSync();
    }
  }

  onunload() {
    this._unloaded = true;
    this.clearTimers();
    this.disconnectActionsObserver();
    this.disconnectBodyObserver();
    this.clearProxies();
  }

  isMobileEnvironment() {
    if (Platform && (Platform.isMobileApp || Platform.isMobile)) {
      return true;
    }
    if (typeof document !== "undefined" && document.body) {
      if (
        document.body.classList.contains("is-mobile") ||
        document.body.classList.contains("is-phone")
      ) {
        return true;
      }
    }
    return !!this.getMainNavbarActions();
  }

  clearTimers() {
    if (this.syncTimer !== null) {
      clearTimeout(this.syncTimer);
      this.syncTimer = null;
    }
    if (this.rafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  scheduleSync(delayMs = 0) {
    if (this._unloaded) return;
    if (delayMs > 0) {
      if (this.syncTimer !== null) {
        clearTimeout(this.syncTimer);
      }
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        if (!this._unloaded) {
          this.syncActions();
        }
      }, delayMs);
      return;
    }

    if (typeof requestAnimationFrame === "function") {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
      }
      this.rafId = requestAnimationFrame(() => {
        this.rafId = null;
        if (!this._unloaded) {
          this.syncActions();
        }
      });
    } else {
      this.syncActions();
    }
  }

  ensureNavbarObserver() {
    if (this._unloaded || typeof MutationObserver !== "function" || typeof document === "undefined") {
      return;
    }
    if (this.getMainNavbarActions()) {
      this.disconnectBodyObserver();
      return;
    }
    if (this.bodyObserver || !document.body) {
      return;
    }
    this.bodyObserver = new MutationObserver(() => {
      if (this.getMainNavbarActions()) {
        this.disconnectBodyObserver();
        this.scheduleSync();
      }
    });
    this.bodyObserver.observe(document.body, { childList: true, subtree: true });
  }

  disconnectBodyObserver() {
    if (this.bodyObserver) {
      this.bodyObserver.disconnect();
      this.bodyObserver = null;
    }
  }

  disconnectActionsObserver() {
    if (this.actionsObserver) {
      this.actionsObserver.disconnect();
      this.actionsObserver = null;
    }
    this.activeActionsEl = null;
  }

  observeActionsContainer(actionsEl) {
    if (this.activeActionsEl === actionsEl) {
      return;
    }
    this.disconnectActionsObserver();
    if (!actionsEl || typeof MutationObserver !== "function") {
      return;
    }
    this.activeActionsEl = actionsEl;
    this.actionsObserver = new MutationObserver(() => {
      this.scheduleSync();
    });
    this.actionsObserver.observe(actionsEl, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "aria-label", "title", "hidden", "disabled", "aria-disabled"]
    });
  }

  getMainNavbarActions() {
    if (typeof document === "undefined") return null;
    const candidates = Array.from(document.querySelectorAll(".mobile-navbar-actions"));
    for (const el of candidates) {
      if (typeof el.closest === "function" && el.closest(".workspace-drawer")) {
        continue;
      }
      return el;
    }
    return null;
  }

  getActiveLeafElement() {
    const workspace = this.app && this.app.workspace;
    if (workspace) {
      let leaf = null;
      if (typeof workspace.getMostRecentLeaf === "function" && workspace.rootSplit) {
        leaf = workspace.getMostRecentLeaf(workspace.rootSplit);
      }
      if (!leaf && workspace.activeLeaf) {
        const containerEl = workspace.activeLeaf.containerEl;
        if (
          !containerEl ||
          typeof containerEl.closest !== "function" ||
          !containerEl.closest(".workspace-drawer, .mod-left-split, .mod-right-split")
        ) {
          leaf = workspace.activeLeaf;
        }
      }
      if (leaf && leaf.containerEl) {
        return leaf.containerEl;
      }
    }
    if (typeof document === "undefined") return null;
    return (
      document.querySelector(".workspace-split.mod-root .workspace-leaf.mod-active") ||
      document.querySelector(".mod-root .workspace-leaf.mod-active") ||
      document.querySelector(".workspace-leaf.mod-active")
    );
  }

  getSourceActionButtons(actionsEl) {
    if (!actionsEl) return [];
    const candidates = Array.from(actionsEl.querySelectorAll(".view-action, .clickable-icon"));
    const results = [];
    for (const btn of candidates) {
      const parentBtn =
        btn.parentElement && typeof btn.parentElement.closest === "function"
          ? btn.parentElement.closest(".view-action, .clickable-icon")
          : null;
      if (parentBtn && actionsEl.contains(parentBtn)) {
        continue;
      }
      if (isButtonHidden(btn)) {
        continue;
      }
      results.push(btn);
    }
    return results;
  }

  clearProxies() {
    if (typeof document === "undefined") return;
    const existing = document.querySelectorAll(`[${PROXY_ATTR}="true"]`);
    for (const node of existing) {
      node.remove();
    }
  }

  createProxyButton(sourceBtn) {
    const proxy = document.createElement("div");
    proxy.className = `mobile-navbar-action clickable-icon ${PROXY_CLASS}`;
    proxy.setAttribute(PROXY_ATTR, "true");
    proxy.setAttribute("role", "button");
    proxy.setAttribute("tabindex", "0");

    const label = sourceBtn.getAttribute("aria-label") || sourceBtn.getAttribute("title") || "";
    if (label) {
      proxy.setAttribute("aria-label", label);
    }
    if (sourceBtn.hasAttribute("data-tooltip-position")) {
      proxy.setAttribute("data-tooltip-position", sourceBtn.getAttribute("data-tooltip-position"));
    }

    const syncFlags = ["is-active", "mod-checked", "is-disabled", "mod-warning", "has-active-menu"];
    for (const cls of syncFlags) {
      if (sourceBtn.classList && sourceBtn.classList.contains(cls)) {
        proxy.classList.add(cls);
      }
    }
    if (sourceBtn.disabled || sourceBtn.getAttribute("aria-disabled") === "true") {
      proxy.classList.add("is-disabled");
      proxy.setAttribute("aria-disabled", "true");
    }
    if (sourceBtn.hasAttribute("aria-pressed")) {
      proxy.setAttribute("aria-pressed", sourceBtn.getAttribute("aria-pressed"));
    }

    const svg = sourceBtn.querySelector("svg");
    if (svg) {
      const clonedSvg = svg.cloneNode(true);
      if (clonedSvg.classList && !clonedSvg.classList.contains("svg-icon")) {
        clonedSvg.classList.add("svg-icon");
      }
      proxy.appendChild(clonedSvg);
    } else if (sourceBtn.textContent && sourceBtn.textContent.trim()) {
      const textEl = document.createElement("span");
      textEl.className = "mba-mirrored-label";
      textEl.textContent = sourceBtn.textContent.trim();
      proxy.appendChild(textEl);
    }

    const activateSource = (ev) => {
      if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      if (
        sourceBtn.disabled ||
        sourceBtn.getAttribute("aria-disabled") === "true" ||
        (sourceBtn.classList && sourceBtn.classList.contains("is-disabled"))
      ) {
        return;
      }

      const rect = typeof proxy.getBoundingClientRect === "function"
        ? proxy.getBoundingClientRect()
        : { left: 0, top: 0, width: 40, height: 40 };
      const clientX = Math.round(rect.left + rect.width / 2);
      const clientY = Math.round(rect.top + 4);
      const screenX = Math.round((typeof window !== "undefined" ? window.screenX || 0 : 0) + clientX);
      const screenY = Math.round((typeof window !== "undefined" ? window.screenY || 0 : 0) + clientY);

      try {
        const clickEvent = new MouseEvent("click", {
          bubbles: true,
          cancelable: true,
          view: typeof window !== "undefined" ? window : undefined,
          detail: 1,
          button: 0,
          clientX,
          clientY,
          screenX,
          screenY
        });
        sourceBtn.dispatchEvent(clickEvent);
      } catch (_err) {
        if (typeof sourceBtn.click === "function") {
          sourceBtn.click();
        }
      }

      this.scheduleSync();
      this.scheduleSync(60);
    };

    proxy.addEventListener("click", activateSource);
    proxy.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        activateSource(ev);
      }
    });

    return proxy;
  }

  syncActions() {
    if (this._unloaded || typeof document === "undefined") return;
    if (!this.isMobileEnvironment()) {
      this.clearProxies();
      this.disconnectActionsObserver();
      return;
    }

    const navbarActions = this.getMainNavbarActions();
    if (!navbarActions) {
      this.clearProxies();
      this.ensureNavbarObserver();
      return;
    }

    const leafEl = this.getActiveLeafElement();
    if (!leafEl) {
      this.clearProxies();
      this.disconnectActionsObserver();
      return;
    }

    if (
      (leafEl.classList && leafEl.classList.contains("full-page-db")) ||
      leafEl.querySelector(".full-page-db")
    ) {
      this.clearProxies();
      this.disconnectActionsObserver();
      return;
    }

    const actionsEl =
      leafEl.querySelector(".view-header .view-actions") || leafEl.querySelector(".view-actions");
    if (!actionsEl) {
      this.clearProxies();
      this.disconnectActionsObserver();
      return;
    }

    this.observeActionsContainer(actionsEl);
    const sourceButtons = this.getSourceActionButtons(actionsEl);

    this.clearProxies();
    if (sourceButtons.length === 0) {
      return;
    }

    const nativeChildren = Array.from(navbarActions.children).filter(
      (child) => !(child.getAttribute && child.getAttribute(PROXY_ATTR) === "true")
    );
    const insertBeforeAnchor =
      nativeChildren.length >= 2 ? nativeChildren[nativeChildren.length - 1] : null;

    for (const sourceBtn of sourceButtons) {
      const proxy = this.createProxyButton(sourceBtn);
      if (insertBeforeAnchor) {
        navbarActions.insertBefore(proxy, insertBeforeAnchor);
      } else {
        navbarActions.appendChild(proxy);
      }
    }
  }
}

module.exports = MobileBottomActionsPlugin;
