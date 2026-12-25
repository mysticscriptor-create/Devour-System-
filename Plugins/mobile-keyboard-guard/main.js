"use strict";

const { Plugin, Platform, PluginSettingTab, Setting, Notice } = require("obsidian");

const DEFAULT_SETTINGS = {
  enabled: true,
  blockOnSelection: true,
  blockOnFold: true,
  preventFoldScrollJump: true,
  blockOnCheckbox: true,
  showLockAction: true,
  keyboardLocked: false,
  enableOnDesktop: false,
  tapMaxDurationMs: 320,
  tapMaxMovePx: 10
};

const FOLD_TARGET_SELECTOR = [
  ".cm-fold-indicator",
  ".collapse-indicator",
  ".collapse-icon",
  ".cm-foldPlaceholder",
  ".cm-foldGutter .cm-gutterElement",
  ".heading-collapse-indicator",
  ".list-collapse-indicator",
  ".callout-fold",
  ".markdown-rendered .callout.is-collapsible .callout-title",
  ".metadata-properties-heading",
  ".metadata-properties-heading .collapse-indicator"
].join(", ");

const CHECKBOX_SELECTOR = "input.task-list-item-checkbox, .task-list-item-checkbox";
const VIEW_ACTION_ATTR = "data-mkg-lock-btn";

function normalizeTarget(target) {
  if (!target) return null;
  if (target.nodeType === 3) return target.parentElement || null;
  return target;
}

function hasNonCollapsedDomSelection(cmContent) {
  if (typeof window === "undefined" || typeof window.getSelection !== "function") {
    return false;
  }
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
    return false;
  }
  if (!cmContent) return true;
  const anchorNode = sel.anchorNode;
  const focusNode = sel.focusNode;
  return (
    (anchorNode && cmContent.contains(anchorNode)) ||
    (focusNode && cmContent.contains(focusNode))
  );
}

function getTouchPoint(ev) {
  if (ev && ev.touches && ev.touches.length > 0) {
    return { x: ev.touches[0].clientX, y: ev.touches[0].clientY };
  }
  if (ev && ev.changedTouches && ev.changedTouches.length > 0) {
    return { x: ev.changedTouches[0].clientX, y: ev.changedTouches[0].clientY };
  }
  if (ev && typeof ev.clientX === "number" && typeof ev.clientY === "number") {
    return { x: ev.clientX, y: ev.clientY };
  }
  return { x: 0, y: 0 };
}

class MobileKeyboardGuardPlugin extends Plugin {
  async onload() {
    await this.loadSettings();

    this._unloaded = false;
    this._guardedContents = new Set();
    this._attrObserver = null;
    this._domObserver = null;
    this._internalAttrChange = false;
    this._internalFocusChange = false;
    this._foldSession = null;
    this._foldTimers = [];
    this._touchSession = null;
    this._typingAllowedUntil = 0;
    this._typingContent = null;
    this._lastTypingActivityAt = 0;
    this._viewportResizeSupported = false;
    this._viewportWasShrunk = false;
    this._minShrunkViewportHeight = 0;
    this._vkOverlayWasOpen = false;
    this._resizeObserver = null;
    this._baselineViewportHeight = this.getEffectiveViewportHeight();
    this._lastViewportWidth = this.getEffectiveViewportWidth();
    this._keyboardLikelyOpen = false;
    this._origScrollIntoView = null;
    this._scrollLockUntil = 0;
    this._ribbonEl = null;

    this.addSettingTab(new MobileKeyboardGuardSettingTab(this.app, this));

    this.addCommand({
      id: "toggle-keyboard-lock",
      name: "Toggle Keyboard Lock (block popup keyboard on tap)",
      callback: () => {
        this.toggleKeyboardLock(true);
      }
    });

    this.addCommand({
      id: "open-keyboard-for-typing",
      name: "Allow & Show Keyboard at Active Editor",
      callback: () => {
        this.allowAndShowKeyboardNow();
      }
    });

    this.addRibbonIcon("lock", "Toggle Mobile Keyboard Lock", () => {
      this.toggleKeyboardLock(true);
    });

    this.installScrollIntoViewGuard();
    this.registerDomListeners();
    this.registerWorkspaceHooks();

    if (typeof this.app.workspace.onLayoutReady === "function") {
      this.app.workspace.onLayoutReady(() => {
        if (!this._unloaded) {
          this.refreshAll();
        }
      });
    } else {
      this.refreshAll();
    }
  }

  onunload() {
    this._unloaded = true;
    this.clearFoldTimers();
    this.uninstallScrollIntoViewGuard();

    if (this._attrObserver) {
      this._attrObserver.disconnect();
      this._attrObserver = null;
    }
    if (this._domObserver) {
      this._domObserver.disconnect();
      this._domObserver = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }

    for (const cmContent of this._guardedContents) {
      this.restoreContentAttributes(cmContent);
    }
    this._guardedContents.clear();
    this.removeAllViewActionButtons();

    if (typeof document !== "undefined" && document.body) {
      document.body.classList.remove("mkg-keyboard-locked");
    }
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this.refreshAll();
  }

  isActiveEnvironment() {
    if (!this.settings || !this.settings.enabled) return false;
    if (this.settings.enableOnDesktop) return true;
    if (Platform && (Platform.isMobileApp || Platform.isMobile)) return true;
    if (typeof document !== "undefined" && document.body) {
      if (
        document.body.classList.contains("is-mobile") ||
        document.body.classList.contains("is-phone") ||
        document.body.classList.contains("is-tablet")
      ) {
        return true;
      }
    }
    return false;
  }

  hideVirtualKeyboardSafe() {
    if (typeof navigator !== "undefined" && navigator.virtualKeyboard) {
      try {
        if (typeof navigator.virtualKeyboard.hide === "function") {
          navigator.virtualKeyboard.hide();
        }
      } catch (_err) {}
    }
  }

  showVirtualKeyboardSafe() {
    if (typeof navigator !== "undefined" && navigator.virtualKeyboard) {
      try {
        if (typeof navigator.virtualKeyboard.show === "function") {
          navigator.virtualKeyboard.show();
          return true;
        }
      } catch (_err) {}
    }
    return false;
  }

  setGuardMode(cmContent, mode /* "none" | "text" */) {
    if (!cmContent || !cmContent.isConnected) return;
    this._guardedContents.add(cmContent);

    if (!cmContent.hasAttribute("data-mkg-orig-inputmode")) {
      const orig = cmContent.getAttribute("inputmode");
      cmContent.setAttribute("data-mkg-orig-inputmode", orig === null ? "__null__" : orig);
    }
    if (!cmContent.hasAttribute("data-mkg-orig-vkpolicy")) {
      const origVk = cmContent.getAttribute("virtualkeyboardpolicy");
      cmContent.setAttribute("data-mkg-orig-vkpolicy", origVk === null ? "__null__" : origVk);
    }

    this._internalAttrChange = true;
    try {
      if (mode === "none") {
        if (cmContent.getAttribute("inputmode") !== "none") {
          cmContent.setAttribute("inputmode", "none");
        }
        if (cmContent.getAttribute("virtualkeyboardpolicy") !== "manual") {
          cmContent.setAttribute("virtualkeyboardpolicy", "manual");
        }
      } else {
        const orig = cmContent.getAttribute("data-mkg-orig-inputmode");
        if (!orig || orig === "__null__" || orig === "none") {
          cmContent.setAttribute("inputmode", "text");
        } else {
          cmContent.setAttribute("inputmode", orig);
        }
        const origVk = cmContent.getAttribute("data-mkg-orig-vkpolicy");
        if (!origVk || origVk === "__null__" || origVk === "manual") {
          cmContent.removeAttribute("virtualkeyboardpolicy");
        } else {
          cmContent.setAttribute("virtualkeyboardpolicy", origVk);
        }
      }
    } finally {
      this._internalAttrChange = false;
    }
  }

  restoreContentAttributes(cmContent) {
    if (!cmContent) return;
    this._internalAttrChange = true;
    try {
      if (cmContent.hasAttribute("data-mkg-orig-inputmode")) {
        const orig = cmContent.getAttribute("data-mkg-orig-inputmode");
        if (orig === "__null__") cmContent.removeAttribute("inputmode");
        else cmContent.setAttribute("inputmode", orig);
        cmContent.removeAttribute("data-mkg-orig-inputmode");
      }
      if (cmContent.hasAttribute("data-mkg-orig-vkpolicy")) {
        const origVk = cmContent.getAttribute("data-mkg-orig-vkpolicy");
        if (origVk === "__null__") cmContent.removeAttribute("virtualkeyboardpolicy");
        else cmContent.setAttribute("virtualkeyboardpolicy", origVk);
        cmContent.removeAttribute("data-mkg-orig-vkpolicy");
      }
    } finally {
      this._internalAttrChange = false;
    }
  }

  getEffectiveViewportWidth() {
    if (typeof window === "undefined") return 0;
    if (window.visualViewport && window.visualViewport.width > 0) {
      return window.visualViewport.width;
    }
    return window.innerWidth || 0;
  }

  getEffectiveViewportHeight() {
    if (typeof window === "undefined") return 0;
    let h = window.innerHeight || 0;
    if (window.visualViewport && window.visualViewport.height > 0) {
      h = h > 0 ? Math.min(h, window.visualViewport.height) : window.visualViewport.height;
    }
    if (typeof document !== "undefined") {
      const appContainer = document.querySelector(".app-container");
      if (
        appContainer &&
        appContainer.clientHeight > 100 &&
        (h === 0 || appContainer.clientHeight <= h + 2)
      ) {
        h = Math.min(h || appContainer.clientHeight, appContainer.clientHeight);
      }
    }
    return h;
  }

  isKeyboardUp(forFold = false) {
    if (!this.settings || this.settings.keyboardLocked) return false;
    if (
      typeof navigator !== "undefined" &&
      navigator.virtualKeyboard &&
      navigator.virtualKeyboard.boundingRect &&
      navigator.virtualKeyboard.boundingRect.height > 0
    ) {
      return true;
    }
    if (this._viewportWasShrunk || this._vkOverlayWasOpen) {
      return true;
    }
    // Only use bounded recent-typing fallback when the platform does NOT resize viewport on keyboard open
    if (!this._viewportResizeSupported && this._lastTypingActivityAt > 0) {
      const windowMs = forFold ? 1500 : 3500;
      if (Date.now() - this._lastTypingActivityAt < windowMs) {
        return true;
      }
    }
    return false;
  }

  shouldAllowTypingNow(cmContent) {
    if (!this.isActiveEnvironment()) return true;
    if (this.settings.keyboardLocked) return false;
    if (this.isKeyboardUp()) return true;
    if (this.settings.blockOnSelection && hasNonCollapsedDomSelection(cmContent)) return false;
    if (Date.now() < this._typingAllowedUntil && this._typingContent === cmContent) return true;
    return false;
  }

  syncAllEditors() {
    if (typeof document === "undefined") return;
    const active = this.isActiveEnvironment();

    if (document.body) {
      document.body.classList.toggle("mkg-keyboard-locked", active && !!this.settings.keyboardLocked);
    }

    const editors = document.querySelectorAll(".cm-editor .cm-content");
    for (const cmContent of editors) {
      if (!active) {
        this.restoreContentAttributes(cmContent);
        continue;
      }
      this.ensureAttrObserver(cmContent);
      if (this.shouldAllowTypingNow(cmContent)) {
        this.setGuardMode(cmContent, "text");
      } else {
        this.setGuardMode(cmContent, "none");
      }
    }
  }

  ensureAttrObserver(cmContent) {
    if (!cmContent || typeof MutationObserver !== "function") return;
    if (!this._attrObserver) {
      this._attrObserver = new MutationObserver((mutations) => {
        if (this._internalAttrChange || this._unloaded || !this.isActiveEnvironment()) return;
        for (const m of mutations) {
          const target = m.target;
          if (!target || !target.classList || !target.classList.contains("cm-content")) continue;
          if (!this.shouldAllowTypingNow(target)) {
            this.setGuardMode(target, "none");
          }
        }
      });
    }
    this._attrObserver.observe(cmContent, {
      attributes: true,
      attributeFilter: ["inputmode", "virtualkeyboardpolicy"]
    });
  }

  ensureDomObserver() {
    if (typeof document === "undefined" || !document.body || typeof MutationObserver !== "function") {
      return;
    }
    if (this._domObserver) return;
    this._domSyncPending = false;
    this._domObserver = new MutationObserver((mutations) => {
      if (this._unloaded || !this.isActiveEnvironment() || this._domSyncPending) return;
      let needsSync = false;
      for (const m of mutations) {
        if (!m.addedNodes || m.addedNodes.length === 0) continue;
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          const tag = node.tagName;
          if (tag === "SPAN" || tag === "BR" || tag === "P" || tag === "LI" || tag === "SVG" || tag === "PATH" || tag === "EM" || tag === "STRONG" || tag === "CODE" || tag === "A") continue;
          const cls = node.classList;
          if (cls && (cls.contains("cm-content") || cls.contains("cm-editor") || cls.contains("view-actions"))) {
            needsSync = true;
            break;
          }
          if (cls && (cls.contains("cm-line") || cls.contains("nav-file") || cls.contains("nav-folder"))) continue;
          if (node.firstElementChild && node.querySelector && node.querySelector(".cm-content, .view-actions")) {
            needsSync = true;
            break;
          }
        }
        if (needsSync) break;
      }
      if (needsSync) {
        this._domSyncPending = true;
        const run = () => {
          this._domSyncPending = false;
          if (this._unloaded || !this.isActiveEnvironment()) return;
          this.syncAllEditors();
          this.syncViewActionButtons();
        };
        if (typeof requestAnimationFrame === "function") {
          requestAnimationFrame(run);
        } else {
          setTimeout(run, 16);
        }
      }
    });
    this._domObserver.observe(document.body, { childList: true, subtree: true });
  }

  installScrollIntoViewGuard() {
    if (typeof Element === "undefined" || !Element.prototype || !Element.prototype.scrollIntoView) {
      return;
    }
    if (this._origScrollIntoView) return;
    const orig = Element.prototype.scrollIntoView;
    const plugin = this;
    this._origScrollIntoView = orig;

    Element.prototype.scrollIntoView = function (arg) {
      try {
        if (
          !plugin._unloaded &&
          plugin.isActiveEnvironment() &&
          plugin.settings.preventFoldScrollJump &&
          Date.now() < plugin._scrollLockUntil &&
          this &&
          typeof this.closest === "function" &&
          this.closest(".cm-editor")
        ) {
          return;
        }
      } catch (_err) {}
      return orig.apply(this, arguments);
    };
  }

  uninstallScrollIntoViewGuard() {
    if (this._origScrollIntoView && typeof Element !== "undefined" && Element.prototype) {
      Element.prototype.scrollIntoView = this._origScrollIntoView;
      this._origScrollIntoView = null;
    }
  }

  clearFoldTimers() {
    for (const id of this._foldTimers) {
      clearTimeout(id);
    }
    this._foldTimers = [];
  }

  isFoldTarget(target) {
    const el = normalizeTarget(target);
    if (!el || typeof el.closest !== "function") return false;
    return !!el.closest(FOLD_TARGET_SELECTOR);
  }

  isCheckboxTarget(target) {
    const el = normalizeTarget(target);
    if (!el || typeof el.closest !== "function") return false;
    return !!el.closest(CHECKBOX_SELECTOR);
  }

  isNonTypingUiTarget(target) {
    const el = normalizeTarget(target);
    if (!el || typeof el.closest !== "function") return false;
    return !!el.closest(
      "a, button, .clickable-icon, .external-link, .internal-link, .tag, .cm-hashtag, .cm-url, .cm-link"
    );
  }

  findEditorContext(target) {
    if (!target || typeof target.closest !== "function") return null;
    const cmEditor = target.closest(".cm-editor");
    if (cmEditor) {
      const cmContent = cmEditor.querySelector(".cm-content");
      const scroller = cmEditor.querySelector(".cm-scroller") || target.closest(".view-content");
      return { cmEditor, cmContent, scroller };
    }
    const viewContent = target.closest(".view-content");
    if (viewContent) {
      const cmContent = viewContent.querySelector(".cm-editor .cm-content");
      const cmEditor = cmContent ? cmContent.closest(".cm-editor") : null;
      const scroller =
        viewContent.querySelector(".cm-scroller") ||
        viewContent.querySelector(".markdown-preview-view") ||
        viewContent;
      return { cmEditor, cmContent, scroller };
    }
    return null;
  }

  beginFoldGuard(rawTarget) {
    const target = normalizeTarget(rawTarget);
    const ctx = this.findEditorContext(target);
    if (!ctx) return;

    const { cmContent, scroller } = ctx;
    const anchorEl = target.closest(".cm-line, .markdown-preview-section > div, .callout-title") || target;
    const anchorTopBefore =
      anchorEl && typeof anchorEl.getBoundingClientRect === "function"
        ? anchorEl.getBoundingClientRect().top
        : null;
    const keepKeyboardUp = this.isKeyboardUp(true);

    this._foldSession = {
      cmContent,
      scroller,
      prevScrollTop: scroller ? scroller.scrollTop : 0,
      anchorEl,
      anchorTopBefore,
      keepKeyboardUp,
      wasFocusedBefore: !!(cmContent && (document.activeElement === cmContent || cmContent.contains(document.activeElement))),
      startedAt: Date.now()
    };

    if (this.settings.preventFoldScrollJump) {
      this._scrollLockUntil = Date.now() + 450;
    }

    if (!keepKeyboardUp) {
      this._typingAllowedUntil = 0;
      this._typingContent = null;
      this._lastTypingActivityAt = 0;
      this._keyboardLikelyOpen = false;
      if (cmContent) {
        this.setGuardMode(cmContent, "none");
        if (document.activeElement === cmContent || cmContent.contains(document.activeElement)) {
          this._internalFocusChange = true;
          try {
            cmContent.blur();
          } finally {
            this._internalFocusChange = false;
          }
        }
      }
      this.hideVirtualKeyboardSafe();
    } else if (cmContent) {
      this.setGuardMode(cmContent, "text");
    }
  }

  finishFoldGuard() {
    const session = this._foldSession;
    if (!session) return;

    this.clearFoldTimers();
    const { cmContent, scroller, prevScrollTop, anchorEl, anchorTopBefore, keepKeyboardUp, wasFocusedBefore } = session;

    const enforce = () => {
      if (this._unloaded || !this.isActiveEnvironment()) return;
      if (cmContent) {
        if (keepKeyboardUp && !this.settings.keyboardLocked) {
          this.setGuardMode(cmContent, "text");
          if (wasFocusedBefore && document.activeElement !== cmContent) {
            this._internalFocusChange = true;
            try {
              cmContent.focus({ preventScroll: true });
            } finally {
              this._internalFocusChange = false;
            }
          }
        } else {
          this.setGuardMode(cmContent, "none");
          if (document.activeElement === cmContent || cmContent.contains(document.activeElement)) {
            this._internalFocusChange = true;
            try {
              cmContent.blur();
            } finally {
              this._internalFocusChange = false;
            }
          }
          this.hideVirtualKeyboardSafe();
        }
      } else if (!keepKeyboardUp) {
        this.hideVirtualKeyboardSafe();
      }

      if (this.settings.preventFoldScrollJump && scroller) {
        let restored = false;
        if (anchorEl && anchorEl.isConnected && anchorTopBefore !== null) {
          const rect = anchorEl.getBoundingClientRect();
          if (rect.height > 0) {
            const delta = rect.top - anchorTopBefore;
            if (Math.abs(delta) > 4) {
              const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
              scroller.scrollTop = Math.max(0, Math.min(maxTop, scroller.scrollTop + delta));
            }
            restored = true;
          }
        }
        if (!restored && Math.abs(scroller.scrollTop - prevScrollTop) > 100) {
          const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
          scroller.scrollTop = Math.max(0, Math.min(maxTop, prevScrollTop));
        }
      }
    };

    enforce();
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(enforce);
    }
    this._foldTimers.push(setTimeout(enforce, 45));
    this._foldTimers.push(setTimeout(enforce, 140));
    this._foldTimers.push(
      setTimeout(() => {
        enforce();
        this._foldSession = null;
      }, 280)
    );
  }

  registerDomListeners() {
    if (typeof document === "undefined") return;

    // 1. Touch / pointer capture to distinguish fold taps, selection gestures, and short edit taps
    this.registerDomEvent(
      document,
      "touchstart",
      (ev) => {
        if (!this.isActiveEnvironment()) return;
        const target = normalizeTarget(ev.target);

        if (this.settings.blockOnFold && this.isFoldTarget(target)) {
          this._touchSession = { kind: "fold" };
          this.beginFoldGuard(target);
          return;
        }

        if (this.settings.blockOnCheckbox && this.isCheckboxTarget(target)) {
          const ctx = this.findEditorContext(target);
          const keepUp = this.isKeyboardUp(true);
          this._touchSession = { kind: "checkbox", cmContent: ctx && ctx.cmContent, keepKeyboardUp: keepUp };
          if (!keepUp) {
            if (ctx && ctx.cmContent) this.setGuardMode(ctx.cmContent, "none");
            this.hideVirtualKeyboardSafe();
          }
          return;
        }

        const ctx = this.findEditorContext(target);
        if (!ctx || !ctx.cmContent) {
          this._touchSession = null;
          return;
        }

        const pt = getTouchPoint(ev);
        const hadSelection = hasNonCollapsedDomSelection(ctx.cmContent);
        const wasFocused = document.activeElement === ctx.cmContent;
        const wasGuarded = ctx.cmContent.getAttribute("inputmode") === "none";
        const keyboardWasUp = this.isKeyboardUp();

        this._touchSession = {
          kind: "editor",
          cmContent: ctx.cmContent,
          scroller: ctx.scroller,
          startX: pt.x,
          startY: pt.y,
          startScrollTop: ctx.scroller ? ctx.scroller.scrollTop : 0,
          startTime: Date.now(),
          moved: false,
          hadSelection,
          wasFocused,
          wasGuarded,
          keyboardWasUp,
          isNonTypingUi: this.isNonTypingUiTarget(target)
        };

        // Only enforce inputmode="none" on touchstart if keyboard is NOT already up
        if (this.settings.keyboardLocked || (!keyboardWasUp && this.settings.blockOnSelection)) {
          this.setGuardMode(ctx.cmContent, "none");
        }
      },
      { capture: true, passive: true }
    );

    this.registerDomEvent(
      document,
      "touchmove",
      (ev) => {
        if (!this._touchSession || this._touchSession.kind !== "editor") return;
        const pt = getTouchPoint(ev);
        const dx = Math.abs(pt.x - this._touchSession.startX);
        const dy = Math.abs(pt.y - this._touchSession.startY);
        if (dx > this.settings.tapMaxMovePx || dy > this.settings.tapMaxMovePx) {
          this._touchSession.moved = true;
        }
      },
      { capture: true, passive: true }
    );

    this.registerDomEvent(
      document,
      "touchend",
      (ev) => {
        if (!this.isActiveEnvironment()) return;
        const session = this._touchSession;
        this._touchSession = null;
        if (!session) return;

        if (session.kind === "fold") {
          this.finishFoldGuard();
          return;
        }

        if (session.kind === "checkbox") {
          if (!session.keepKeyboardUp || this.settings.keyboardLocked) {
            if (session.cmContent) {
              this.setGuardMode(session.cmContent, "none");
              if (document.activeElement === session.cmContent) {
                session.cmContent.blur();
              }
            }
            this.hideVirtualKeyboardSafe();
          }
          return;
        }

        if (session.kind === "editor") {
          const { cmContent, scroller, startScrollTop, startTime, moved, hadSelection, keyboardWasUp, isNonTypingUi } = session;
          const elapsed = Date.now() - startTime;
          const scrolled = scroller && Math.abs(scroller.scrollTop - startScrollTop) > 4;
          const hasSelectionNow = hasNonCollapsedDomSelection(cmContent);

          // If keyboard is genuinely up (and not locked), keep typing mode so selecting text doesn't dismiss it
          if (this.isKeyboardUp() && !this.settings.keyboardLocked) {
            this._typingAllowedUntil = Date.now() + 900;
            this._typingContent = cmContent;
            this.setGuardMode(cmContent, "text");
            return;
          }

          const isCleanEditTap =
            !this.settings.keyboardLocked &&
            !moved &&
            !scrolled &&
            !isNonTypingUi &&
            !hadSelection &&
            !hasSelectionNow &&
            elapsed <= this.settings.tapMaxDurationMs;

          if (isCleanEditTap) {
            this._typingAllowedUntil = Date.now() + 900;
            this._typingContent = cmContent;
            this.setGuardMode(cmContent, "text");
          } else {
            this._typingAllowedUntil = 0;
            this._typingContent = null;
            this._lastTypingActivityAt = 0;
            this.setGuardMode(cmContent, "none");
            if (hasSelectionNow || hadSelection || keyboardWasUp) {
              this.hideVirtualKeyboardSafe();
            }
          }
        }
      },
      { capture: true, passive: true }
    );

    this.registerDomEvent(
      document,
      "touchcancel",
      () => {
        if (this._touchSession && this._touchSession.kind === "fold") {
          this.finishFoldGuard();
        }
        this._touchSession = null;
      },
      { capture: true, passive: true }
    );

    // 2. Fallback click handler for stylus / mouse / simulated taps where touchstart didn't trigger
    this.registerDomEvent(
      document,
      "click",
      (ev) => {
        if (!this.isActiveEnvironment()) return;
        const target = normalizeTarget(ev.target);

        if (this.settings.blockOnFold && this.isFoldTarget(target)) {
          if (!this._foldSession) {
            this.beginFoldGuard(target);
          }
          this.finishFoldGuard();
          return;
        }

        // If CM6 detached/replaced the fold button on mousedown before click fired, still guard!
        if (
          this._foldSession &&
          !this._foldSession.keepKeyboardUp &&
          Date.now() - this._foldSession.startedAt < 350 &&
          target &&
          typeof target.closest === "function" &&
          target.closest(".cm-editor, .view-content")
        ) {
          this.finishFoldGuard();
          return;
        }

        if (this.settings.blockOnCheckbox && this.isCheckboxTarget(target)) {
          if (!this.isKeyboardUp(true) || this.settings.keyboardLocked) {
            const ctx = this.findEditorContext(target);
            if (ctx && ctx.cmContent) {
              this.setGuardMode(ctx.cmContent, "none");
              if (document.activeElement === ctx.cmContent) ctx.cmContent.blur();
            }
            this.hideVirtualKeyboardSafe();
          }
          return;
        }

        const ctx = this.findEditorContext(target);
        if (!ctx || !ctx.cmContent) return;

        if (
          !this.settings.keyboardLocked &&
          (this.isKeyboardUp() ||
            (Date.now() < this._typingAllowedUntil &&
              this._typingContent === ctx.cmContent &&
              !(this.settings.blockOnSelection && hasNonCollapsedDomSelection(ctx.cmContent))))
        ) {
          this.setGuardMode(ctx.cmContent, "text");
          // If .cm-content was already focused in "none" mode, wake IME on explicit edit tap
          if (document.activeElement === ctx.cmContent && !this.isKeyboardUp()) {
            const shown = this.showVirtualKeyboardSafe();
            if (!shown) {
              this._internalFocusChange = true;
              try {
                ctx.cmContent.blur();
                ctx.cmContent.focus({ preventScroll: true });
              } finally {
                this._internalFocusChange = false;
              }
            }
          }
        }
      },
      { capture: true }
    );

    // 3. Selection guard: only block keyboard on selection if keyboard was NOT already up
    this.registerDomEvent(document, "selectionchange", () => {
      if (!this.isActiveEnvironment() || !this.settings.blockOnSelection) return;
      if (this.isKeyboardUp() && !this.settings.keyboardLocked) return;
      const editors = document.querySelectorAll(".cm-editor .cm-content");
      for (const cmContent of editors) {
        if (hasNonCollapsedDomSelection(cmContent)) {
          this._typingAllowedUntil = 0;
          this._typingContent = null;
          this._lastTypingActivityAt = 0;
          this.setGuardMode(cmContent, "none");
          this.hideVirtualKeyboardSafe();
        }
      }
    });

    // 4. Contextmenu (long-press selection on Android): only block if keyboard was NOT already up
    this.registerDomEvent(
      document,
      "contextmenu",
      (ev) => {
        if (!this.isActiveEnvironment() || !this.settings.blockOnSelection) return;
        if (this.isKeyboardUp() && !this.settings.keyboardLocked) return;
        const ctx = this.findEditorContext(normalizeTarget(ev.target));
        if (ctx && ctx.cmContent) {
          this._typingAllowedUntil = 0;
          this._typingContent = null;
          this._lastTypingActivityAt = 0;
          this.setGuardMode(ctx.cmContent, "none");
          this.hideVirtualKeyboardSafe();
        }
      },
      { capture: true }
    );

    // 5a. Focusin trap during closed-keyboard fold or locked mode
    this.registerDomEvent(
      document,
      "focusin",
      (ev) => {
        if (this._internalFocusChange || !this.isActiveEnvironment()) return;
        const target = normalizeTarget(ev.target);
        if (!target || !target.classList || !target.classList.contains("cm-content")) return;

        const inClosedFold =
          this._foldSession &&
          !this._foldSession.keepKeyboardUp &&
          Date.now() - this._foldSession.startedAt < 450;

        if (this.settings.keyboardLocked || inClosedFold) {
          this.setGuardMode(target, "none");
          this.hideVirtualKeyboardSafe();
          this._internalFocusChange = true;
          try {
            target.blur();
          } finally {
            this._internalFocusChange = false;
          }
        }
      },
      { capture: true }
    );

    // 5b. Re-arm guard on blur/focusout (skip if we're in a keep-keyboard-up fold tap)
    this.registerDomEvent(
      document,
      "focusout",
      (ev) => {
        if (this._internalFocusChange || !this.isActiveEnvironment()) return;
        const target = normalizeTarget(ev.target);
        if (target && target.classList && target.classList.contains("cm-content")) {
          if (
            this._foldSession &&
            this._foldSession.keepKeyboardUp &&
            !this.settings.keyboardLocked &&
            Date.now() - this._foldSession.startedAt < 600
          ) {
            return;
          }
          this._typingAllowedUntil = 0;
          this._typingContent = null;
          this._lastTypingActivityAt = 0;
          this._keyboardLikelyOpen = false;
          this.setGuardMode(target, "none");
        }
      },
      { capture: true }
    );

    // 6. Track actual typing activity (keydown + beforeinput/input for Android IME composition)
    const onTypingActivity = (ev) => {
      if (!this.isActiveEnvironment() || this.settings.keyboardLocked) return;
      const target = normalizeTarget(ev.target);
      const cmContent =
        target && typeof target.closest === "function" ? target.closest(".cm-content") : null;
      if (cmContent) {
        this._typingAllowedUntil = Date.now() + 1500;
        this._typingContent = cmContent;
        this._lastTypingActivityAt = Date.now();
        this.setGuardMode(cmContent, "text");
      }
    };
    this.registerDomEvent(document, "keydown", onTypingActivity, { capture: true });
    this.registerDomEvent(document, "beforeinput", onTypingActivity, { capture: true });
    this.registerDomEvent(document, "input", onTypingActivity, { capture: true });

    // 7. Re-arm guard when user scrolls while keyboard is hidden
    this.registerDomEvent(
      document,
      "scroll",
      (ev) => {
        if (!this.isActiveEnvironment()) return;
        const t = normalizeTarget(ev.target);
        if (!t || typeof t.closest !== "function") return;
        const cmEditor = t.closest(".cm-editor");
        if (!cmEditor) return;
        const cmContent = cmEditor.querySelector(".cm-content");
        if (!cmContent) return;

        if (!this.isKeyboardUp() && Date.now() > this._typingAllowedUntil) {
          this.setGuardMode(cmContent, "none");
        }
      },
      { capture: true, passive: true }
    );

    // 8. Detect keyboard show/hide via visualViewport, window.resize, and .app-container ResizeObserver
    const handleViewportChange = () => {
      if (!this.isActiveEnvironment()) return;
      const vh = this.getEffectiveViewportHeight();
      const vw = this.getEffectiveViewportWidth();
      if (vh <= 0) return;

      if (Math.abs(vw - this._lastViewportWidth) > 80) {
        this._lastViewportWidth = vw;
        this._baselineViewportHeight = vh;
        this._viewportWasShrunk = false;
        this._minShrunkViewportHeight = 0;
        this._keyboardLikelyOpen = false;
        this._lastTypingActivityAt = 0;
        return;
      }

      if (vh > this._baselineViewportHeight) {
        this._baselineViewportHeight = vh;
      }

      const delta = this._baselineViewportHeight - vh;
      const restoreThreshold = Math.max(80, this._baselineViewportHeight * 0.14);

      if (delta > 80) {
        this._viewportResizeSupported = true;
        this._viewportWasShrunk = true;
        this._minShrunkViewportHeight =
          this._minShrunkViewportHeight > 0 ? Math.min(this._minShrunkViewportHeight, vh) : vh;

        // If a fold or selection just happened while keyboard was CLOSED, suppress it
        if (
          this.settings.keyboardLocked ||
          (this._foldSession && !this._foldSession.keepKeyboardUp && Date.now() - this._foldSession.startedAt < 600) ||
          (!this._keyboardLikelyOpen && this.settings.blockOnSelection && hasNonCollapsedDomSelection(document.activeElement))
        ) {
          this.hideVirtualKeyboardSafe();
          if (document.activeElement && document.activeElement.classList && document.activeElement.classList.contains("cm-content")) {
            this.setGuardMode(document.activeElement, "none");
          }
        } else {
          this._keyboardLikelyOpen = true;
          this.syncAllEditors();
        }
      } else if (
        this._viewportWasShrunk &&
        (delta < restoreThreshold ||
          (this._minShrunkViewportHeight > 0 && vh - this._minShrunkViewportHeight > 100 && delta < 120))
      ) {
        // Keyboard dismissed by user (e.g. Android Back/Hide button)
        this._viewportWasShrunk = false;
        this._minShrunkViewportHeight = 0;
        this._keyboardLikelyOpen = false;
        this._lastTypingActivityAt = 0;
        this._typingAllowedUntil = 0;
        this._typingContent = null;
        this.syncAllEditors();
      }
    };

    if (typeof window !== "undefined") {
      if (window.visualViewport) {
        this.registerDomEvent(window.visualViewport, "resize", handleViewportChange);
      }
      this.registerDomEvent(window, "resize", handleViewportChange);
    }

    if (typeof ResizeObserver === "function" && typeof document !== "undefined") {
      const appContainer = document.querySelector(".app-container");
      if (appContainer) {
        this._resizeObserver = new ResizeObserver(handleViewportChange);
        this._resizeObserver.observe(appContainer);
      }
    }

    if (typeof navigator !== "undefined" && navigator.virtualKeyboard && typeof navigator.virtualKeyboard.addEventListener === "function") {
      this.registerDomEvent(navigator.virtualKeyboard, "geometrychange", () => {
        if (!this.isActiveEnvironment()) return;
        const rect = navigator.virtualKeyboard.boundingRect;
        const h = rect ? rect.height : 0;
        if (h > 0) {
          this._vkOverlayWasOpen = true;
          this._keyboardLikelyOpen = true;
          this.syncAllEditors();
        } else if (this._vkOverlayWasOpen) {
          this._vkOverlayWasOpen = false;
          this._keyboardLikelyOpen = false;
          this._lastTypingActivityAt = 0;
          this._typingAllowedUntil = 0;
          this._typingContent = null;
          this.syncAllEditors();
        }
      });
    }
  }

  registerWorkspaceHooks() {
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => {
        this._typingAllowedUntil = 0;
        this._typingContent = null;
        this._lastTypingActivityAt = 0;
        this._keyboardLikelyOpen = false;
        this.refreshAll();
      })
    );
    this.registerEvent(
      this.app.workspace.on("layout-change", () => {
        this.refreshAll();
      })
    );
    this.registerEvent(
      this.app.workspace.on("file-open", () => {
        this._typingAllowedUntil = 0;
        this._typingContent = null;
        this._lastTypingActivityAt = 0;
        this._keyboardLikelyOpen = false;
        this.refreshAll();
      })
    );
  }

  refreshAll() {
    if (this._unloaded) return;
    this.ensureDomObserver();
    this.syncAllEditors();
    this.syncViewActionButtons();
  }

  toggleKeyboardLock(showNotice = false) {
    this.settings.keyboardLocked = !this.settings.keyboardLocked;
    if (this.settings.keyboardLocked) {
      this._typingAllowedUntil = 0;
      this._typingContent = null;
      this._lastTypingActivityAt = 0;
      this._keyboardLikelyOpen = false;
      this.hideVirtualKeyboardSafe();
      const active = document.activeElement;
      if (active && active.classList && active.classList.contains("cm-content")) {
        this.setGuardMode(active, "none");
        if (!hasNonCollapsedDomSelection(active)) {
          this._internalFocusChange = true;
          try {
            active.blur();
          } finally {
            this._internalFocusChange = false;
          }
        }
      }
    }
    this.saveSettings();
    if (showNotice) {
      new Notice(
        this.settings.keyboardLocked
          ? "Keyboard Locked (tap lock again to type)"
          : "Keyboard Guard: Smart Mode"
      );
    }
  }

  allowAndShowKeyboardNow() {
    const activeLeaf = this.app.workspace && this.app.workspace.activeLeaf;
    const rootEl =
      (activeLeaf && activeLeaf.containerEl) ||
      document.querySelector(".workspace-leaf.mod-active");
    const cmContent = rootEl && rootEl.querySelector(".cm-editor .cm-content");
    if (!cmContent) return;

    this.settings.keyboardLocked = false;
    this._typingAllowedUntil = Date.now() + 3000;
    this._typingContent = cmContent;
    this._lastTypingActivityAt = Date.now();
    this.setGuardMode(cmContent, "text");
    this.saveSettings();

    cmContent.focus({ preventScroll: false });
    this.showVirtualKeyboardSafe();
  }

  removeAllViewActionButtons() {
    if (typeof document === "undefined") return;
    const btns = document.querySelectorAll(`[${VIEW_ACTION_ATTR}="true"]`);
    for (const btn of btns) btn.remove();
  }

  syncViewActionButtons() {
    if (typeof document === "undefined") return;
    if (!this.isActiveEnvironment() || !this.settings.showLockAction) {
      this.removeAllViewActionButtons();
      return;
    }

    const actionBars = document.querySelectorAll(".workspace-split.mod-root .workspace-leaf .view-actions");
    for (const bar of actionBars) {
      const leaf = bar.closest(".workspace-leaf");
      if (leaf && leaf.querySelector(".full-page-db")) {
        const existingBtn = bar.querySelector(`[${VIEW_ACTION_ATTR}="true"]`);
        if (existingBtn) existingBtn.remove();
        continue;
      }
      let btn = bar.querySelector(`[${VIEW_ACTION_ATTR}="true"]`);
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "clickable-icon view-action mkg-lock-action";
        btn.setAttribute(VIEW_ACTION_ATTR, "true");
        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          this.toggleKeyboardLock(true);
        });
        bar.insertBefore(btn, bar.firstChild);
      }

      const locked = !!this.settings.keyboardLocked;
      btn.classList.toggle("is-locked", locked);
      btn.setAttribute("aria-pressed", String(locked));
      btn.setAttribute(
        "aria-label",
        locked ? "Keyboard Locked (tap to unlock typing)" : "Lock Mobile Keyboard"
      );
      btn.innerHTML = locked
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>`;
    }
  }
}

class MobileKeyboardGuardSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl("h2", { text: "Mobile Keyboard Guard" });

    new Setting(containerEl)
      .setName("Enable guard")
      .setDesc("Protect mobile editors from unwanted virtual keyboard popups.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enabled).onChange(async (val) => {
          this.plugin.settings.enabled = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Block keyboard when selecting text")
      .setDesc("Keep the soft keyboard closed during long-press text selection and handle dragging without clearing selection handles.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.blockOnSelection).onChange(async (val) => {
          this.plugin.settings.blockOnSelection = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Block keyboard on heading/list/callout fold")
      .setDesc("Prevent the soft keyboard from popping up when tapping collapse/expand arrows.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.blockOnFold).onChange(async (val) => {
          this.plugin.settings.blockOnFold = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Prevent scroll jump to caret on fold")
      .setDesc("Keep the tapped heading anchored in view instead of jumping back to where the cursor was previously placed.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.preventFoldScrollJump).onChange(async (val) => {
          this.plugin.settings.preventFoldScrollJump = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Block keyboard on task checkboxes")
      .setDesc("Prevent the soft keyboard from popping up when checking or unchecking task items.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.blockOnCheckbox).onChange(async (val) => {
          this.plugin.settings.blockOnCheckbox = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Always lock keyboard (Read-safe mode)")
      .setDesc("Block keyboard popups even on quick single taps until unlocked.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.keyboardLocked).onChange(async (val) => {
          this.plugin.settings.keyboardLocked = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Show Keyboard Lock icon in note actions")
      .setDesc("Adds a lock icon to the note view actions (automatically mirrored by Mobile Bottom Actions).")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.showLockAction).onChange(async (val) => {
          this.plugin.settings.showLockAction = val;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName("Enable on desktop (testing)")
      .setDesc("Apply the guard attributes on desktop Obsidian as well.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableOnDesktop).onChange(async (val) => {
          this.plugin.settings.enableOnDesktop = val;
          await this.plugin.saveSettings();
        })
      );
  }
}

module.exports = MobileKeyboardGuardPlugin;
