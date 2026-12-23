---
obsidianUIMode: preview
cssclasses:
  - full-page-db
---

```dataviewjs
// ╔══════════════════════════════════════════════════════════════╗
// ║  DEVOUR SYSTEM — WORLD DASHBOARD  v3.2                      ║
// ║  Shell: 000 1DataviewJS/_WORLD 1.md                          ║
// ║  Modules: Dataviewjs_Dependacies/World/modules/*.js  (eval-injected)       ║
// ║  Configs: Dataviewjs_Dependacies/World/{config,data}/*.json                 ║
// ╚══════════════════════════════════════════════════════════════╝

// ── 0. NAMESPACE ─────────────────────────────────────────────
var DEVOUR = {
  cfg:     {},
  modules: {},
  state:   {},
  utils:   {},
  _sharedItems: [],
  _sharedState: {},
  _persistedLoaded: false,
};

// ── 1. CONFIG LOADER ─────────────────────────────────────────
async function loadJSON(path) {
  try {
    var f = app.vault.getAbstractFileByPath(path);
    if (!f) throw new Error("Not found: " + path);
    return JSON.parse(await app.vault.cachedRead(f));
  } catch(e) {
    console.error("[DEVOUR] Config error:", path, e);
    return null;
  }
}

// ── 2. MODULE LOADER ─────────────────────────────────────────
async function loadModule(path) {
  var t0 = performance.now();
  try {
    var f = app.vault.getAbstractFileByPath(path);
    if (!f) throw new Error("Module not found: " + path);
    var src = await app.vault.cachedRead(f);
    var wrapped = "(function(DEVOUR){\n" + src + "\n})(DEVOUR);";
    eval(wrapped);
    var ms = (performance.now() - t0).toFixed(1);
    console.log("[DEVOUR] Module loaded:", path, "(" + ms + "ms)");
    return { ok: true };
  } catch(e) {
    console.error("[DEVOUR] Module load error:", path, e);
    return { ok: false, error: e };
  }
}

// ── 3. SHARED UTILITIES ──────────────────────────────────────
DEVOUR.utils.el = function(tag, attrs, inner) {
  var a = "";
  if (attrs) {
    var ks = Object.keys(attrs);
    for (var i = 0; i < ks.length; i++) {
      var v = attrs[ks[i]];
      if (v !== null && v !== undefined && v !== false)
        a += " " + ks[i] + '="' + String(v).replace(/"/g,'&quot;') + '"';
    }
  }
  return "<" + tag + a + ">" + (inner || "") + "</" + tag + ">";
};
DEVOUR.utils.div  = function(cls, inner) { return DEVOUR.utils.el("div",  {"class": cls}, inner); };
DEVOUR.utils.span = function(cls, inner) { return DEVOUR.utils.el("span", {"class": cls}, inner); };

DEVOUR.utils.escapeHtml = function(s) {
  return String(s || "")
    .replace(/&/g,"&amp;")
    .replace(/</g,"&lt;")
    .replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;");
};
var esc = DEVOUR.utils.escapeHtml;

DEVOUR.utils.getAssetSVG = function(key) {
  var cache = (DEVOUR.cfg.assets && DEVOUR.cfg.assets.svg) || {};
  return cache[key] || null;
};
DEVOUR.utils.getAssetImg = function(key) {
  var cache = (DEVOUR.cfg.assets && DEVOUR.cfg.assets.webp) || {};
  var b64 = cache[key];
  if (!b64) return null;
  return "data:" + (b64.mime || "image/webp") + ";base64," + b64.data;
};

// ── 3c. CONFIG SAVE UTILITY ──────────────────────────────────
DEVOUR.utils.CFG_PATH_MAP = {
  "world-config":        "Dataviewjs_Dependacies/World/data/world-config.json",
  "devour-state":        "Dataviewjs_Dependacies/World/data/devour-state.json",
  "shops-config":        "Dataviewjs_Dependacies/World/data/shops-config.json",
  "assets-cache":        "Dataviewjs_Dependacies/World/data/assets-cache.json",
  "region-assets-cache": "Dataviewjs_Dependacies/World/data/region-assets-cache.json",
  "economy-reference":   "Dataviewjs_Dependacies/World/config/economy-reference.json",
  "currency-reference":  "Dataviewjs_Dependacies/World/config/currency-reference.json",
  "region-config":       "Dataviewjs_Dependacies/World/config/region-config.json",
  "region-lore":         "Dataviewjs_Dependacies/World/config/region-lore.json",
};

DEVOUR.utils.ensureParentFolder = async function(filePath) {
  var idx = filePath.lastIndexOf("/");
  if (idx === -1) return;
  var parts = filePath.slice(0, idx).split("/");
  var cur = "";
  for (var i = 0; i < parts.length; i++) {
    cur = cur ? cur + "/" + parts[i] : parts[i];
    if (!app.vault.getAbstractFileByPath(cur)) {
      await app.vault.createFolder(cur);
    }
  }
};

DEVOUR.utils.saveConfig = async function(filename, data) {
  try {
    var path = DEVOUR.utils.CFG_PATH_MAP[filename] || ("Dataviewjs_Dependacies/World/config/" + filename + ".json");
    var content = JSON.stringify(data, null, 2);
    var f = app.vault.getAbstractFileByPath(path);
    if (f) {
      await app.vault.modify(f, content);
    } else {
      await DEVOUR.utils.ensureParentFolder(path);
      await app.vault.create(path, content);
    }
    if (filename === "region-assets-cache") {
      DEVOUR.cfg.regionAssetsCache = data;
    }
  } catch(e) {
    console.error("[DEVOUR] saveConfig error:", filename, e);
  }
};

// ── 3d. SHARED CURRENCY, PRICING & PAY-IN UTILITIES ──────────
DEVOUR.utils._CURR_META = {
  "CORE▣": { label: "Dungeon Core", plural: "Dungeon Cores", shortLabel: "Core",   symbol: "▣", cls: "price-core",         physical: true,  nationalOnly: true  },
  "HIGH◈": { label: "High Crystal", plural: "High Crystals", shortLabel: "High ◈", symbol: "◈", cls: "price-crystal-high", physical: true,  nationalOnly: false },
  "MID◈":  { label: "Mid Crystal",  plural: "Mid Crystals",  shortLabel: "Mid ◈",  symbol: "◈", cls: "price-crystal-mid",  physical: true,  nationalOnly: false },
  "LOW◈":  { label: "Low Crystal",  plural: "Low Crystals",  shortLabel: "Low ◈",  symbol: "◈", cls: "price-crystal-low",  physical: true,  nationalOnly: false },
  "CRED":  { label: "Credits",      plural: "Credits",       shortLabel: "₵",      symbol: "₵", cls: "price-credit",       physical: false, nationalOnly: false }
};

DEVOUR.utils._PRICE_MODS = {
  ROUTE_MUL: {0:1.00,1:1.05,2:1.12,3:1.22,4:1.35,5:1.55},
  PHASE_MOD: {"-":0.80,"":1.00,"+":1.25,"++":1.50,"+++":2.00},
  RARITY_MOD: {
    "Common":1.0,"Uncommon":1.5,"Rare":3.0,
    "Epic":6.0,"Legendary":15.0,"Unique":40.0,"Mythic":100.0
  },
  ARTIFACT_MOD: 2.0,
  BM_MULT: {
    "bm-low":1.30,"bm-mid":1.60,"bm-high":2.20,
    "bm-critical":3.50,"bm-foreign":2.80
  },
  BM_CRITICAL_FLOOR: 5000000,
  GRAY_DISCOUNT: 0.65
};

DEVOUR.utils.getCurrencyDenominations = function(opts) {
  opts = opts || {};
  var cfg = DEVOUR.cfg.currency;
  var rawTable = (cfg && Array.isArray(cfg.conversion_table)) ? cfg.conversion_table : [];
  var allowCores = opts.allowCores === true;
  var list = [];

  for (var i = 0; i < rawTable.length; i++) {
    var row = rawTable[i];
    if (!row || row.provisional === true) continue;
    var rate = Number(row.rate);
    if (!rate || !isFinite(rate) || rate <= 0) continue;
    if (row.code === "CORE▣" && !allowCores) continue;
    var meta = DEVOUR.utils._CURR_META[row.code];
    if (!meta) {
      meta = {
        label: row.name || row.code,
        plural: (row.name || row.code) + "s",
        shortLabel: row.code,
        symbol: row.code,
        cls: "price-credit",
        physical: rate > 1,
        nationalOnly: false
      };
    }
    list.push({
      code: row.code,
      name: row.name || meta.label,
      label: meta.label,
      plural: meta.plural,
      shortLabel: meta.shortLabel,
      symbol: meta.symbol,
      rate: Math.round(rate),
      cls: meta.cls,
      physical: meta.physical,
      nationalOnly: meta.nationalOnly
    });
  }

  // Ensure Credits baseline (1 ₵) always exists even if currency config is unavailable
  var hasCred = false;
  for (var j = 0; j < list.length; j++) {
    if (list[j].code === "CRED") { hasCred = true; break; }
  }
  if (!hasCred) {
    list.push({
      code: "CRED", name: "Credits", label: "Credits", plural: "Credits",
      shortLabel: "₵", symbol: "₵", rate: 1, cls: "price-credit",
      physical: false, nationalOnly: false
    });
  }

  list.sort(function(a, b) { return b.rate - a.rate; });
  return list;
};

DEVOUR.utils.getCoreRate = function() {
  var cfg = DEVOUR.cfg.currency;
  var rawTable = (cfg && Array.isArray(cfg.conversion_table)) ? cfg.conversion_table : [];
  for (var i = 0; i < rawTable.length; i++) {
    var row = rawTable[i];
    if (row && row.code === "CORE▣" && row.provisional !== true) {
      var rate = Number(row.rate);
      if (rate && isFinite(rate) && rate > 0) return Math.round(rate);
    }
  }
  return null;
};

DEVOUR.utils.formatUSD = function(rawCredits) {
  var cfg = DEVOUR.cfg.currency;
  if (!cfg || typeof cfg.credit_usd !== "number" || !isFinite(cfg.credit_usd) || cfg.credit_usd <= 0) {
    return "";
  }
  var uv = Math.max(0, Number(rawCredits) || 0) * cfg.credit_usd;
  if      (uv >= 1000000000) return "$" + (uv / 1000000000).toFixed(1) + "B";
  else if (uv >= 1000000)    return "$" + (uv / 1000000).toFixed(1) + "M";
  else if (uv >= 1000)       return "$" + Math.round(uv / 1000) + "K";
  else                       return "$" + Math.round(uv).toLocaleString();
};

DEVOUR.utils.formatDenomPart = function(part, compact) {
  var countStr = part.count.toLocaleString();
  if (part.code === "CRED") {
    return countStr + " ₵";
  }
  if (compact) {
    return countStr + " " + part.shortLabel;
  }
  return countStr + " " + (part.count === 1 ? part.label : part.plural);
};

DEVOUR.utils.calcPaymentBreakdown = function(rawCredits, startDenomCode, opts) {
  opts = opts || {};
  var total = Math.max(0, Math.round(Number(rawCredits) || 0));
  var allowCores = opts.allowCores === true;
  var requestedCode = startDenomCode || "BEST";
  // Unauthorized callers cannot bypass Dungeon Core restriction by passing "CORE▣" directly
  var code = (requestedCode === "CORE▣" && !allowCores) ? "BEST" : requestedCode;
  var denoms = DEVOUR.utils.getCurrencyDenominations({ allowCores: allowCores });

  if (total === 0) {
    return {
      total: 0,
      startCode: code,
      parts: [],
      text: "0 ₵",
      compactText: "0 ₵",
      html: '<span class="price-credit">0 ₵</span>',
      compactHtml: '<span class="price-credit">0 ₵</span>'
    };
  }

  var maxRate = Infinity;
  if (code !== "BEST") {
    var matched = null;
    for (var mi = 0; mi < denoms.length; mi++) {
      if (denoms[mi].code === code) { matched = denoms[mi]; break; }
    }
    if (matched) {
      maxRate = matched.rate;
    } else {
      code = "BEST";
    }
  }

  var remaining = total;
  var parts = [];
  for (var i = 0; i < denoms.length; i++) {
    var d = denoms[i];
    if (d.rate > maxRate) continue;
    if (d.rate === 1) {
      if (remaining > 0) {
        parts.push({
          code: d.code, count: remaining, rate: 1, label: d.label,
          plural: d.plural, shortLabel: d.shortLabel, symbol: d.symbol,
          cls: d.cls, nationalOnly: d.nationalOnly
        });
        remaining = 0;
      }
    } else if (remaining >= d.rate) {
      var count = Math.floor(remaining / d.rate);
      if (count > 0) {
        parts.push({
          code: d.code, count: count, rate: d.rate, label: d.label,
          plural: d.plural, shortLabel: d.shortLabel, symbol: d.symbol,
          cls: d.cls, nationalOnly: d.nationalOnly
        });
        remaining -= count * d.rate;
      }
    }
  }

  var textArr = [];
  var compactArr = [];
  var htmlArr = [];
  var compactHtmlArr = [];
  for (var p = 0; p < parts.length; p++) {
    var pt = parts[p];
    var fullTxt = DEVOUR.utils.formatDenomPart(pt, false);
    var cmpTxt = DEVOUR.utils.formatDenomPart(pt, true);
    textArr.push(fullTxt);
    compactArr.push(cmpTxt);
    htmlArr.push('<span class="dv-pay-part ' + pt.cls + '">' + esc(fullTxt) + '</span>');
    compactHtmlArr.push('<span class="' + pt.cls + '">' + esc(cmpTxt) + '</span>');
  }

  return {
    total: total,
    startCode: code,
    parts: parts,
    text: textArr.join(" + "),
    compactText: compactArr.join(" + "),
    html: htmlArr.join('<span class="dv-pay-plus"> + </span>'),
    compactHtml: compactHtmlArr.join('<span class="dv-pay-plus"> + </span>')
  };
};

DEVOUR.utils.formatPrice = function(rawCredits, showUSD, opts) {
  opts = opts || {};
  var total = Math.max(0, Math.round(Number(rawCredits) || 0));
  var allowCores = opts.allowCores === true;
  var creditsText = total.toLocaleString() + " ₵";
  var breakdown = DEVOUR.utils.calcPaymentBreakdown(total, "BEST", { allowCores: allowCores });
  var lead = breakdown.parts[0] || {
    code: "CRED", count: total, label: "Credits", plural: "Credits",
    shortLabel: "₵", cls: "price-credit"
  };

  var maxParts = opts.maxCompactParts || 2;
  var compactParts = breakdown.parts.slice(0, maxParts);
  var compactPartsHtml = [];
  for (var i = 0; i < compactParts.length; i++) {
    var pt = compactParts[i];
    compactPartsHtml.push('<span class="' + pt.cls + '">' + esc(DEVOUR.utils.formatDenomPart(pt, true)) + '</span>');
  }
  var hasMore = breakdown.parts.length > maxParts;
  var equivHtml = "";
  if (breakdown.parts.length > 0 && lead.code !== "CRED") {
    equivHtml = compactPartsHtml.join('<span class="dv-pay-plus"> + </span>') +
      (hasMore ? '<span class="dv-pay-more"> + …</span>' : '');
  }

  var result = {
    raw: total,
    creditsText: creditsText,
    amount: lead.count.toLocaleString(),
    symbol: lead.code === "CRED" ? "₵" : (lead.count === 1 ? lead.label : lead.plural),
    short: lead.code === "CRED" ? "₵" : lead.shortLabel,
    cls: lead.cls,
    leadCode: lead.code,
    breakdown: breakdown,
    equivHtml: equivHtml,
    hasCrystalOrCore: lead.code !== "CRED"
  };

  if (showUSD) {
    result.usd = DEVOUR.utils.formatUSD(total);
  }
  return result;
};

DEVOUR.utils.isRoutePair = function(pairs, a, b) {
  if (!pairs || !pairs.length) return false;
  for (var i = 0; i < pairs.length; i++) {
    if ((pairs[i][0] === a && pairs[i][1] === b) || (pairs[i][1] === a && pairs[i][0] === b)) return true;
  }
  return false;
};

DEVOUR.utils.getRouteCost = function(o, d) {
  if (!o || !d || o === d) return 0;
  var rc = DEVOUR.cfg.regions || {};
  var routes = rc.trade_routes || {};
  var cost = (routes[o] && routes[o][d] !== undefined) ? routes[o][d] : 3;
  if (DEVOUR.utils.isRoutePair(rc.tunnel_benefit_pairs || [], o, d)) {
    cost = Math.max(1, cost - 1);
  }
  return cost;
};

DEVOUR.utils.calcItemPrice = function(item, region, ws, shopMod) {
  var sv = (item && item.starting_value && Number(item.starting_value) > 0)
    ? Number(item.starting_value) : 0;
  if (!sv) return 0;
  var M = DEVOUR.utils._PRICE_MODS;
  var rc = DEVOUR.cfg.regions || {};
  var pm = M.PHASE_MOD[item.phase || ""] || 1.0;
  var rar = M.RARITY_MOD[item.rarity || "Common"] || 1.0;
  var art = item.artifact === true ? M.ARTIFACT_MOD : 1.0;
  var orig = item.origin || "Aethelgard Reach";
  var cost = DEVOUR.utils.getRouteCost(orig, region);
  var rm2 = M.ROUTE_MUL[cost] || 1.0;
  var sc = orig !== region ? ((rc.scarcity && rc.scarcity[orig]) || 1.0) : 1.0;
  var wf = (ws && ws.category_flux && ws.category_flux[item.major_cat]) || 1.0;
  var sm = (shopMod !== undefined && shopMod !== null) ? (1 + shopMod / 100) : 1.0;
  var p = sv * pm * rar * art * rm2 * sc * wf * sm;
  if (item.bm_tier) {
    p *= M.BM_MULT[item.bm_tier] || 1.0;
    p *= (ws && ws.bm_tier_flux && ws.bm_tier_flux[item.bm_tier]) || 1.0;
  }
  if (item.bm_tier === "bm-critical") p = Math.max(p, M.BM_CRITICAL_FLOOR);
  return Math.round(p);
};

DEVOUR.utils.getPayInOptions = function(rawCredits, opts) {
  opts = opts || {};
  var total = Math.max(0, Math.round(Number(rawCredits) || 0));
  var allowCores = opts.allowCores === true;
  var denoms = DEVOUR.utils.getCurrencyDenominations({ allowCores: allowCores });

  var options = [{ code: "BEST", label: "Best mix", cls: "price-credit", nationalOnly: false }];
  for (var i = 0; i < denoms.length; i++) {
    var d = denoms[i];
    if (d.code === "CRED") {
      options.push({ code: "CRED", label: "Credits", cls: d.cls, nationalOnly: false });
    } else if (d.code === "CORE▣") {
      // Dungeon Cores require explicit transaction-level permission AND at least 1 whole Core
      if (allowCores && total >= d.rate) {
        options.push({ code: "CORE▣", label: "Core ▣", cls: d.cls, nationalOnly: true });
      }
    } else if (total >= d.rate) {
      options.push({ code: d.code, label: d.shortLabel, cls: d.cls, nationalOnly: false });
    }
  }
  return options;
};

DEVOUR.utils.renderPayInBlock = function(rawCredits, opts) {
  opts = opts || {};
  var total = Math.max(0, Math.round(Number(rawCredits) || 0));
  if (!total) return "";
  var allowCores = opts.allowCores === true;
  var payOpts = DEVOUR.utils.getPayInOptions(total, { allowCores: allowCores });
  if (payOpts.length <= 2) {
    // Only Best mix + Credits (price below lowest eligible physical denomination)
    return '<div class="dv-payin-wrap">' +
      '<div class="dv-payin-head">Payment breakdown</div>' +
      '<div class="dv-payin-result"><span class="dv-pay-part price-credit">' + esc(total.toLocaleString() + " ₵") + '</span></div>' +
    '</div>';
  }

  var initial = opts.initialCode || "BEST";
  var validInitial = false;
  for (var vi = 0; vi < payOpts.length; vi++) {
    if (payOpts[vi].code === initial) { validInitial = true; break; }
  }
  if (!validInitial) initial = "BEST";

  var btns = "";
  for (var i = 0; i < payOpts.length; i++) {
    var o = payOpts[i];
    btns += '<button type="button" class="dv-payin-btn ' + o.cls + (o.code === initial ? ' active' : '') +
      '" data-pay-code="' + esc(o.code) + '"' +
      (o.nationalOnly ? ' data-national-only="1"' : '') + '>' +
      esc(o.label) + '</button>';
  }

  var bd = DEVOUR.utils.calcPaymentBreakdown(total, initial, { allowCores: allowCores });
  var note = "";
  if (opts.shopMod && opts.shopMod !== 0) {
    note = '<div class="dv-payin-note">Includes ' + (opts.shopMod > 0 ? '+' : '') + opts.shopMod + '% shop modifier. Exact total: ' + esc(total.toLocaleString() + " ₵") + '</div>';
  }

  return '<div class="dv-payin-wrap" data-payin-total="' + total + '" data-allow-cores="' + (allowCores ? '1' : '0') + '">' +
    '<div class="dv-payin-head">Pay in <span class="dv-payin-sub">exact whole units</span></div>' +
    '<div class="dv-payin-tabs">' + btns + '</div>' +
    '<div class="dv-payin-result">' + bd.html + '</div>' +
    '<div class="dv-payin-note-slot">' + note + '</div>' +
  '</div>';
};

DEVOUR.utils.bindPayInBlock = function(rootEl, rawCredits, opts) {
  if (!rootEl) return;
  opts = opts || {};
  var wrap = rootEl.querySelector ? rootEl.querySelector(".dv-payin-wrap[data-payin-total]") : null;
  if (!wrap) return;
  var total = Number(wrap.getAttribute("data-payin-total")) || Math.round(Number(rawCredits) || 0);
  var allowCores = wrap.getAttribute("data-allow-cores") === "1";
  var resEl = wrap.querySelector(".dv-payin-result");
  var noteEl = wrap.querySelector(".dv-payin-note-slot");
  var btns = wrap.querySelectorAll(".dv-payin-btn");

  btns.forEach(function(btn) {
    btn.addEventListener("click", function() {
      var code = btn.getAttribute("data-pay-code") || "BEST";
      if (code === "CORE▣" && !allowCores) code = "BEST";
      btns.forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var bd = DEVOUR.utils.calcPaymentBreakdown(total, code, { allowCores: allowCores });
      if (resEl) resEl.innerHTML = bd.html;
      if (noteEl) {
        noteEl.innerHTML = '<div class="dv-payin-note">Exact total: ' + esc(total.toLocaleString() + " ₵") + '</div>';
      }
    });
  });
};

DEVOUR.utils.ensurePopupStyles = function() {
  if (document.getElementById("dv-popup-styles")) return;
  var styleEl = document.createElement("style");
  styleEl.id = "dv-popup-styles";
  styleEl.textContent = [
    ".dv-popup-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.68);z-index:9999;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .18s ease;}",
    ".dv-popup-overlay.dv-popup-in{opacity:1;}",
    ".dv-popup-panel{background:var(--background-primary,#11161f);border:1px solid #2a3a4a;border-radius:10px;width:min(700px,94vw);max-height:88vh;overflow-y:auto;box-shadow:0 8px 40px rgba(0,0,0,0.72);display:flex;flex-direction:column;transform:translateY(12px);transition:transform .18s ease;}",
    ".dv-popup-overlay.dv-popup-in .dv-popup-panel{transform:translateY(0);}",
    ".pop-header{display:flex;align-items:flex-start;justify-content:space-between;padding:18px 20px 14px;border-bottom:1px solid #1e2e3e;gap:10px;}",
    ".pop-header-left{display:flex;flex-direction:column;gap:6px;}",
    ".pop-name{font-size:1.15em;font-weight:700;color:var(--text-normal,#cdd6e0);line-height:1.25;}",
    ".pop-meta{display:flex;flex-wrap:wrap;gap:5px;align-items:center;}",
    ".pop-close{background:none;border:none;color:#607080;font-size:1.15em;cursor:pointer;padding:2px 6px;border-radius:4px;line-height:1;transition:color .1s;flex-shrink:0;}",
    ".pop-close:hover{color:#cdd6e0;}",
    ".pop-body{display:grid;grid-template-columns:1fr 1fr;gap:0;padding:14px 20px;}",
    "@media(max-width:560px){.pop-body{grid-template-columns:1fr;padding:12px 14px;}.pop-col+.pop-col{padding-left:0!important;border-left:none!important;margin-top:8px;padding-top:8px;border-top:1px solid #1e2e3e;}}",
    ".pop-col{display:flex;flex-direction:column;gap:6px;padding-right:12px;}",
    ".pop-col+.pop-col{padding-right:0;padding-left:12px;border-left:1px solid #1e2e3e;}",
    ".pop-section-title{font-size:0.7em;letter-spacing:.08em;text-transform:uppercase;color:#68788a;margin:8px 0 3px;font-weight:600;}",
    ".pop-detail-row{display:flex;align-items:center;gap:8px;padding:3px 0;border-bottom:1px solid #111a22;}",
    ".pop-detail-label{font-size:0.78em;color:#687a8c;min-width:90px;flex-shrink:0;}",
    ".pop-detail-val{font-size:0.82em;color:#a8bdd0;display:flex;align-items:center;gap:4px;flex-wrap:wrap;}",
    ".pop-price-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid #111a22;flex-wrap:wrap;}",
    ".pop-price-label{font-size:0.78em;color:#687a8c;flex-shrink:0;}",
    ".pop-price-val-wrap{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;justify-content:flex-end;text-align:right;}",
    ".pop-price-val{font-size:0.98em;font-weight:700;font-family:var(--dv-font-mono,monospace);}",
    ".pop-payin-block{padding:6px 20px 14px;border-top:1px solid #1e2e3e;}",
    ".dv-payin-wrap{display:flex;flex-direction:column;gap:8px;margin-top:6px;}",
    ".dv-payin-head{font-size:0.72em;letter-spacing:.08em;text-transform:uppercase;color:#7a8da0;font-weight:600;display:flex;align-items:center;justify-content:space-between;gap:8px;}",
    ".dv-payin-sub{font-size:0.9em;letter-spacing:.04em;text-transform:none;color:#556677;font-weight:400;}",
    ".dv-payin-tabs{display:flex;flex-wrap:wrap;gap:6px;}",
    ".dv-payin-btn{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.12);border-radius:4px;padding:5px 10px;font-family:var(--dv-font-mono,monospace);font-size:11px;cursor:pointer;transition:background .12s,border-color .12s,box-shadow .12s;min-height:32px;}",
    ".dv-payin-btn:hover{background:rgba(255,255,255,0.07);border-color:currentColor;}",
    ".dv-payin-btn.active{background:rgba(255,255,255,0.09);border-color:currentColor;box-shadow:0 0 10px currentColor;font-weight:700;}",
    ".dv-payin-result{padding:10px 12px;border-radius:6px;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.07);font-family:var(--dv-font-mono,monospace);font-size:13px;font-weight:600;display:flex;flex-wrap:wrap;align-items:center;gap:4px;line-height:1.5;}",
    ".dv-pay-plus{color:#5a6a7a;font-weight:400;}",
    ".dv-pay-more{color:#6a7a8c;font-size:0.9em;}",
    ".dv-payin-note{font-size:10px;color:#6f8092;font-family:var(--dv-font-mono,monospace);line-height:1.4;}",
    ".pop-desc-block{padding:6px 20px 14px;border-top:1px solid #1e2e3e;}",
    ".pop-desc{font-size:0.84em;color:#8fa4b8;line-height:1.6;margin-top:4px;}",
    ".pop-footer{padding:12px 20px;border-top:1px solid #1e2e3e;display:flex;justify-content:flex-end;}",
    ".pop-open-link{font-size:0.8em;color:#4a8fff;text-decoration:none;opacity:0.85;transition:opacity .1s;}",
    ".pop-open-link:hover{opacity:1;}",
    ".item-card[data-item-path]{cursor:pointer;transition:border-color .12s,box-shadow .12s;}",
    ".item-card[data-item-path]:hover{border-color:#2a4a6a;box-shadow:0 2px 12px rgba(0,0,0,0.4);}"
  ].join("\n");
  document.head.appendChild(styleEl);
};

DEVOUR.utils.openItemPopup = function(item, opts) {
  opts = opts || {};
  DEVOUR.utils.ensurePopupStyles();

  var existing = document.getElementById("dv-item-popup-overlay");
  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

  var viewRegion = opts.region || "Aethelgard Reach";
  var ws = opts.ws || ((DEVOUR.cfg.world && DEVOUR.cfg.world.world_states && DEVOUR.cfg.world.world_states["Stable"]) || {});
  var showUSD = !!opts.showUSD;
  var shopMod = (opts.shopMod !== undefined && opts.shopMod !== null) ? opts.shopMod : 0;
  var allowCores = opts.allowCores === true;
  var orig = item.origin || "Aethelgard Reach";
  var cost = DEVOUR.utils.getRouteCost(orig, viewRegion);
  var rawLocal = DEVOUR.utils.calcItemPrice(item, viewRegion, ws, shopMod);
  var rawOrig = DEVOUR.utils.calcItemPrice(item, orig, ws, 0);
  var grayDiscount = DEVOUR.utils._PRICE_MODS.GRAY_DISCOUNT;

  var RANK_COLORS = {"F":"#888","E":"#4aaa4a","D":"#4a8fff","C":"#cc44cc","B":"#ff8c00","A":"#ff4444","S":"#ffdd00","SS":"#ff88ff","SSS":"#00ffee"};
  var RARITY_COLORS = {"Common":"#607080","Uncommon":"#4a9a4a","Rare":"#4a8fff","Epic":"#aa44cc","Legendary":"#ff8c00","Unique":"#ff4444","Mythic":"#00ffee"};

  function rBadge(rank) {
    if (!rank) return "";
    var c = RANK_COLORS[String(rank).toUpperCase()] || "#888";
    return '<span class="badge rank-badge" style="color:' + c + ';border-color:' + c + '50;background:' + c + '12">' + esc(rank) + '</span>';
  }
  function pBadge(ph) {
    if (!ph) return "";
    var m = {"-":"#888","+":"#4aaa4a","++":"#ff8c00","+++":"#ff4444"};
    return '<span class="badge phase-badge" style="color:' + (m[ph] || "#888") + '">' + esc(ph) + '</span>';
  }
  function rarTag(rar) {
    if (!rar) return "";
    var c = RARITY_COLORS[rar] || "#607080";
    return '<span class="tag-rarity" style="color:' + c + '">' + esc(rar) + '</span>';
  }
  function lyrBadge(lyr) {
    var labels = {"legal":"Legal","gray":"Gray","bm-low":"Street BM","bm-mid":"Mid BM","bm-high":"Deep BM","bm-critical":"CRITICAL","bm-foreign":"Foreign"};
    return '<span class="layer-badge layer-' + esc(lyr || "legal") + '">' + esc(labels[lyr] || lyr || "Legal") + '</span>';
  }
  function dPips(c) {
    var h = "";
    for (var i = 1; i <= 5; i++) h += '<span class="dpip ' + (i <= c ? "dpip-on" : "dpip-off") + '"></span>';
    return '<span class="dist-pips">' + h + '</span>';
  }

  var layer = item.bm_tier ? item.bm_tier : (item.market_legal ? "legal" : (item.market_gray ? "gray" : "bm-low"));

  var priceBlock = "";
  if (!rawLocal) {
    priceBlock = '<span class="price-missing">— no value set —</span>';
  } else {
    var usdStr = showUSD ? DEVOUR.utils.formatUSD(rawLocal) : "";
    priceBlock = '<div class="pop-price-row">' +
      '<span class="pop-price-label">' + esc(opts.priceLabel || ("Price (" + viewRegion + ")")) + '</span>' +
      '<span class="pop-price-val-wrap">' +
        '<span class="price-credit pop-price-val">' + esc(rawLocal.toLocaleString() + " ₵") + '</span>' +
        (usdStr ? '<span class="price-usd">' + esc(usdStr) + '</span>' : '') +
      '</span>' +
    '</div>';
    if (orig !== viewRegion && rawOrig) {
      priceBlock += '<div class="pop-price-row">' +
        '<span class="pop-price-label">Source (' + esc(orig) + ')</span>' +
        '<span class="pop-price-val-wrap"><span class="price-credit pop-price-val" style="opacity:0.8">' + esc(rawOrig.toLocaleString() + " ₵") + '</span></span>' +
      '</div>';
    }
    if (item.market_legal && item.market_gray) {
      var grayRaw = Math.round(rawLocal * grayDiscount);
      priceBlock += '<div class="pop-price-row">' +
        '<span class="pop-price-label">Gray market</span>' +
        '<span class="pop-price-val-wrap"><span class="price-credit pop-price-val" style="opacity:0.75">' + esc(grayRaw.toLocaleString() + " ₵") + '</span></span>' +
      '</div>';
    }
  }

  var artBadge = item.artifact === true ? ' <span class="badge artifact-badge" style="color:#e07840;border-color:#e0784060;background:#e0784018">Artifact</span>' : '';
  var mkts = [];
  if (item.market_legal) mkts.push('<span class="layer-badge layer-legal">Legal</span>');
  if (item.market_gray)  mkts.push('<span class="layer-badge layer-gray">Gray</span>');
  if (item.market_black && item.bm_tier) mkts.push(lyrBadge(item.bm_tier));
  var mktRow = mkts.join(" ") || '<span class="layer-badge layer-gray">Unknown</span>';

  var routeRow = orig !== viewRegion
    ? '<div class="pop-detail-row"><span class="pop-detail-label">Trade route</span><span class="pop-detail-val">' + dPips(cost) + (opts.routeTag ? ' ' + opts.routeTag : '') + '</span></div>'
    : '';

  var commBlock = item.commission
    ? '<div class="pop-section-title">Contract Details</div>' +
      (item.difficulty ? '<div class="pop-detail-row"><span class="pop-detail-label">Min Rank</span><span class="pop-detail-val">' + rBadge(item.difficulty) + '</span></div>' : '') +
      (item.poster     ? '<div class="pop-detail-row"><span class="pop-detail-label">Posted by</span><span class="pop-detail-val">' + esc(item.poster) + '</span></div>' : '')
    : '';

  var payInBlock = rawLocal
    ? '<div class="pop-payin-block">' + DEVOUR.utils.renderPayInBlock(rawLocal, { allowCores: allowCores, shopMod: shopMod }) + '</div>'
    : '';

  var descBlock = item.description
    ? '<div class="pop-desc-block"><div class="pop-section-title">Description</div><div class="pop-desc">' + esc(item.description) + '</div></div>'
    : '';

  var catLine = item.sub_cat ? item.major_cat + ' › ' + item.sub_cat : item.major_cat;
  var overlay = document.createElement("div");
  overlay.id = "dv-item-popup-overlay";
  overlay.className = "dv-popup-overlay";
  overlay.innerHTML =
    '<div class="dv-popup-panel" id="dv-popup-panel">' +
      '<div class="pop-header">' +
        '<div class="pop-header-left">' +
          '<div class="pop-name">' + esc(item.name) + (item.lore_hidden ? ' <span class="hidden-tag">HIDDEN</span>' : '') + '</div>' +
          '<div class="pop-meta">' + rBadge(item.rank) + ' ' + pBadge(item.phase) + ' ' + rarTag(item.rarity) + artBadge + ' ' + lyrBadge(layer) + '</div>' +
        '</div>' +
        '<button class="pop-close" id="dv-popup-close" type="button">✕</button>' +
      '</div>' +
      '<div class="pop-body">' +
        '<div class="pop-col">' +
          '<div class="pop-section-title">Origin & Category</div>' +
          '<div class="pop-detail-row"><span class="pop-detail-label">Origin</span><span class="pop-detail-val">' + esc(orig) + '</span></div>' +
          '<div class="pop-detail-row"><span class="pop-detail-label">Category</span><span class="pop-detail-val">' + esc(catLine) + '</span></div>' +
          '<div class="pop-detail-row"><span class="pop-detail-label">Rank</span><span class="pop-detail-val">' + rBadge(item.rank) + (item.phase ? ' ' + pBadge(item.phase) : '') + '</span></div>' +
          '<div class="pop-detail-row"><span class="pop-detail-label">Rarity</span><span class="pop-detail-val">' + rarTag(item.rarity) + '</span></div>' +
          (item.artifact === true ? '<div class="pop-detail-row"><span class="pop-detail-label">Property</span><span class="pop-detail-val">' + artBadge + '</span></div>' : '') +
          routeRow + commBlock +
        '</div>' +
        '<div class="pop-col">' +
          '<div class="pop-section-title">Market & Pricing</div>' +
          '<div class="pop-detail-row"><span class="pop-detail-label">Available</span><span class="pop-detail-val">' + mktRow + '</span></div>' +
          (shopMod ? '<div class="pop-detail-row"><span class="pop-detail-label">Shop modifier</span><span class="pop-detail-val">' + (shopMod > 0 ? '+' : '') + shopMod + '%</span></div>' : '') +
          priceBlock +
        '</div>' +
      '</div>' +
      payInBlock +
      descBlock +
      '<div class="pop-footer"><a class="pop-open-link" href="' + esc(item.path) + '">Open in vault ↗</a></div>' +
    '</div>';

  document.body.appendChild(overlay);
  if (rawLocal) DEVOUR.utils.bindPayInBlock(overlay, rawLocal, { allowCores: allowCores, shopMod: shopMod });

  function closePopup() {
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    if (e.key === "Escape") closePopup();
  }
  overlay.addEventListener("click", function(e) { if (e.target === overlay) closePopup(); });
  var closeBtn = overlay.querySelector("#dv-popup-close");
  if (closeBtn) closeBtn.addEventListener("click", closePopup);
  document.addEventListener("keydown", onKey);
  requestAnimationFrame(function() { overlay.classList.add("dv-popup-in"); });
};

// ── 3b. CUSTOM SELECT UTILITY ────────────────────────────────
// Replaces ALL native <select class="mkt-sel"> elements found
// inside a container with fully styled custom dropdowns.
// Modules can also call DEVOUR.utils.makeSelect() directly.
//
// Usage (from module HTML):
//   <select class="mkt-sel" data-dv-select id="myId">
//     <option value="a">Label A</option>
//   </select>
//
// Or imperatively:
//   DEVOUR.utils.upgradeSelects(panelEl);
//
// The custom element fires a native "change" event so existing
// module listeners (addEventListener("change", ...)) keep working.

DEVOUR.utils.upgradeSelects = function(root) {
  // Close any open dropdowns when clicking outside
  if (!window._dvSelectOutsideHandler) {
    window._dvSelectOutsideHandler = true;
    document.addEventListener("click", function(e) {
      if (!e.target.closest(".dv-sel-wrap")) {
        document.querySelectorAll(".dv-sel-wrap.open").forEach(function(w) {
          w.classList.remove("open");
        });
      }
    });
  }

  root.querySelectorAll("select.mkt-sel, select[data-dv-select]").forEach(function(sel) {
    if (sel.dataset.dvUpgraded) return;
    sel.dataset.dvUpgraded = "1";

    var opts    = Array.from(sel.options);
    var current = sel.value || (opts[0] && opts[0].value) || "";
    var label   = (sel.options[sel.selectedIndex] && sel.options[sel.selectedIndex].text) || current;

    // Build wrapper
    var wrap = document.createElement("div");
    wrap.className = "dv-sel-wrap";
    if (sel.className) wrap.dataset.origClass = sel.className;
    // copy any data attributes for width hints etc
    if (sel.style.maxWidth) wrap.style.maxWidth = sel.style.maxWidth;

    // Trigger button
    var trigger = document.createElement("button");
    trigger.className = "dv-sel-trigger";
    trigger.type = "button";
    trigger.innerHTML =
      '<span class="dv-sel-label">' + esc(label) + '</span>'
      + '<span class="dv-sel-arrow">▾</span>';

    // Dropdown panel
    var dropdown = document.createElement("div");
    dropdown.className = "dv-sel-dropdown";

    opts.forEach(function(o) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "dv-sel-item" + (o.value === current ? " active" : "");
      item.textContent = o.text;
      item.dataset.val = o.value;
      item.addEventListener("click", function(e) {
        e.stopPropagation();
        current = o.value;
        label   = o.text;
        trigger.querySelector(".dv-sel-label").textContent = o.text;
        dropdown.querySelectorAll(".dv-sel-item").forEach(function(i) { i.classList.remove("active"); });
        item.classList.add("active");
        wrap.classList.remove("open");
        // Sync hidden select + fire change
        sel.value = o.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      });
      dropdown.appendChild(item);
    });

    trigger.addEventListener("click", function(e) {
      e.stopPropagation();
      var isOpen = wrap.classList.contains("open");
      // close all others
      document.querySelectorAll(".dv-sel-wrap.open").forEach(function(w) { w.classList.remove("open"); });
      if (!isOpen) wrap.classList.add("open");
    });

    wrap.appendChild(trigger);
    wrap.appendChild(dropdown);

    // Hide the original select but keep it in DOM for value reads
    sel.style.display = "none";
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
  });
};

// Auto-upgrade whenever a module renders — hook into MutationObserver
// Scoped to the DataviewJS container to avoid colliding with other DV blocks.
// Called once during bootstrap after the shell is in the DOM.
DEVOUR.utils.initSelectObserver = function(root) {
  if (root._dvSelectObserver) return; // already attached
  var mo = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      m.addedNodes.forEach(function(n) {
        if (n.nodeType === 1) {
          if (n.matches && (n.matches("select.mkt-sel") || n.matches("select[data-dv-select]"))) {
            DEVOUR.utils.upgradeSelects(n.parentNode || root);
          } else if (n.querySelectorAll) {
            var sels = n.querySelectorAll("select.mkt-sel, select[data-dv-select]");
            if (sels.length) DEVOUR.utils.upgradeSelects(n);
          }
        }
      });
    });
  });
  mo.observe(root, { childList: true, subtree: true });
  root._dvSelectObserver = mo;
};

// ── 4. SHELL STATE ───────────────────────────────────────────
DEVOUR.state = {
  activeModule:    "market",
  _wsOverride:     null,
  _clrOverride:    null,
  _commOverride:   null,
  showUSD:         false,
  showAuthorNotes: false,
};

// ── 5. PERSISTENCE ───────────────────────────────────────────
async function loadPersistedOverrides() {
  try {
    var f = app.vault.getAbstractFileByPath("Dataviewjs_Dependacies/World/data/devour-state.json");
    if (f) {
      var raw = await app.vault.cachedRead(f);
      var parsed = JSON.parse(raw);
      if (parsed._wsOverride)    DEVOUR.state._wsOverride      = parsed._wsOverride;
      if (parsed._clrOverride)   DEVOUR.state._clrOverride     = parsed._clrOverride;
      if (parsed._commOverride)  DEVOUR.state._commOverride    = parsed._commOverride;
      if (parsed.activeModule)   DEVOUR.state.activeModule     = parsed.activeModule;
      if (parsed.showAuthorNotes !== undefined) DEVOUR.state.showAuthorNotes = parsed.showAuthorNotes;
      DEVOUR._persistedLoaded = true;
    }
  } catch(e) {
    console.log("[DEVOUR] No persisted overrides.", e);
  }
}

async function savePersistedOverrides() {
  try {
    var data = JSON.stringify({
      _wsOverride:     DEVOUR.state._wsOverride,
      _clrOverride:    DEVOUR.state._clrOverride,
      _commOverride:   DEVOUR.state._commOverride,
      activeModule:    DEVOUR.state.activeModule,
      showAuthorNotes: DEVOUR.state.showAuthorNotes,
      _savedAt:        new Date().toISOString(),
    }, null, 2);
    var f = app.vault.getAbstractFileByPath("Dataviewjs_Dependacies/World/data/devour-state.json");
    if (f) {
      await app.vault.modify(f, data);
    } else {
      await DEVOUR.utils.ensureParentFolder("Dataviewjs_Dependacies/World/data/devour-state.json");
      await app.vault.create("Dataviewjs_Dependacies/World/data/devour-state.json", data);
    }
  } catch(e) {
    console.error("[DEVOUR] Failed to save overrides:", e);
  }
}

// ── 6. TABS CONFIG ───────────────────────────────────────────
var TAB_DEFS = [
  { id: "market",      label: "Market",      icon: "&#9876;",   module: "Dataviewjs_Dependacies/World/modules/market.js"      },
  { id: "commissions", label: "Commissions", icon: "&#128203;", module: "Dataviewjs_Dependacies/World/modules/commissions.js" },
  { id: "dungeons",    label: "Dungeons",    icon: "&#11041;",  module: "Dataviewjs_Dependacies/World/modules/dungeons.js"    },
  { id: "guilds",      label: "Guilds",      icon: "&#9873;",   module: "Dataviewjs_Dependacies/World/modules/guilds.js"      },
  { id: "factions",    label: "Factions",    icon: "&#9670;",   module: "Dataviewjs_Dependacies/World/modules/factions.js"    },
  { id: "calendar",    label: "Calendar",    icon: "&#9716;",   module: "Dataviewjs_Dependacies/World/modules/calendar.js"    },
  { id: "regions",     label: "Regions",     icon: "&#9673;",   module: "Dataviewjs_Dependacies/World/modules/regions.js"      },
  { id: "economy",     label: "Economy",     icon: "&#9838;",   module: "Dataviewjs_Dependacies/World/modules/economy.js"     },
  { id: "shop",        label: "Shops",       icon: "&#9962;",   module: "Dataviewjs_Dependacies/World/modules/shop.js"        },
  { id: "generate",    label: "Generate",    icon: "&#9997;",   module: "Dataviewjs_Dependacies/World/modules/generate.js"    },
];

function getActiveTabDef() {
  for (var i = 0; i < TAB_DEFS.length; i++) {
    if (TAB_DEFS[i].id === DEVOUR.state.activeModule) return TAB_DEFS[i];
  }
  return TAB_DEFS[0];
}

// ── 7. SHELL CSS → main styles in MKT_World_v3.css
// ── 7. SHELL CSS → see _MKT_world.css (v3.3 sections appended)


// ── 8. MODAL BUILDER ─────────────────────────────────────────
function buildShellModal(id, title, options, currentVal, stateKey) {
  var opts = "";
  for (var i = 0; i < options.length; i++) {
    var o   = options[i];
    var cls = "dv-modal-opt" + (o.value === currentVal ? " active" : "");
    opts += '<button class="' + cls + '" data-state="' + stateKey + '" data-val="' + o.value + '">'
          + esc(o.label) + '</button>';
  }
  return '<div class="dv-modal-overlay" id="dv-modal-' + id + '">'
       + '<div class="dv-modal-box">'
       + '<div class="dv-modal-title">' + title + '</div>'
       + '<div class="dv-modal-opts">' + opts + '</div>'
       + '<button class="dv-modal-close dv-modal-dismiss">Close</button>'
       + '</div></div>';
}


// ── 9. SHELL RENDER ──────────────────────────────────────────
// Performs a FULL initial render (called once or after config reload).
// Pill clicks and tab clicks patch the DOM in-place via patchHeader() /
// patchTabs() to avoid tearing down the panel and reattaching listeners.

function _buildClrColors() {
  return {
    "F":"#888","E":"#4aaa4a","D":"#4a8fff","C":"#cc44cc",
    "B":"#ff8c00","A":"#ff4444","S":"#ffdd00","SS":"#ff88ff","SSS":"#00ffee"
  };
}

// ── Patch header stat lines only (no DOM rebuild) ─────────────
function patchHeader(container) {
  var wCfg     = DEVOUR.cfg.world;
  var wsKey    = DEVOUR.state._wsOverride  || (wCfg && wCfg.world_state)    || "Stable";
  var clrLvl   = DEVOUR.state._clrOverride || (wCfg && wCfg.clearance_level) || "F";
  var wsColor  = (wCfg && wCfg.world_states[wsKey] && wCfg.world_states[wsKey].color) || "#4a9a4a";
  var clrColor = _buildClrColors()[clrLvl] || "#888";

  // Stat value spans
  var wsVal  = container.querySelector(".dv-ws-val");
  var clrVal = container.querySelector(".dv-clr-val");
  if (wsVal)  { wsVal.textContent  = wsKey;          wsVal.style.color  = wsColor;  }
  if (clrVal) { clrVal.textContent = clrLvl + "-CLR"; clrVal.style.color = clrColor; }

  // Active pill highlight — world state
  container.querySelectorAll(".dv-ws-pill").forEach(function(b) {
    b.classList.toggle("active", b.dataset.ws === wsKey);
  });
  // Active pill highlight — clearance
  container.querySelectorAll(".dv-clr-pill").forEach(function(b) {
    b.classList.toggle("active", b.dataset.clr === clrLvl);
  });
}

// ── Patch tab bar only (no DOM rebuild) ──────────────────────
function patchTabs(container) {
  var id = DEVOUR.state.activeModule;
  // Tab button highlights
  container.querySelectorAll(".dv-tab").forEach(function(b) {
    b.classList.toggle("active", b.dataset.tab === id);
  });
  // Header title text
  var titleEl = container.querySelector(".dv-world-title");
  if (titleEl) titleEl.textContent = getActiveTabDef().label.toUpperCase();
}

function renderShell(container) {
  var wCfg   = DEVOUR.cfg.world;
  var wsKey  = DEVOUR.state._wsOverride  || (wCfg && wCfg.world_state)     || "Stable";
  var clrLvl = DEVOUR.state._clrOverride || (wCfg && wCfg.clearance_level)  || "F";
  var date   = (wCfg && wCfg.active_date) || "--";

  var wsStates  = wCfg ? Object.keys(wCfg.world_states) : ["Stable"];
  var clrRanks  = (wCfg && wCfg.clearance_ranks) || ["F","E","D","C","B","A","S","SS","SSS"];
  var wsColor   = (wCfg && wCfg.world_states[wsKey] && wCfg.world_states[wsKey].color) || "#4a9a4a";
  var clrColors = _buildClrColors();
  var clrColor  = clrColors[clrLvl] || "#888";

  // Active tab label shown as the main title
  var activeTabDef = getActiveTabDef();
  var titleText    = activeTabDef.label.toUpperCase();

  // ── HEADER ───────────────────────────────────────────────
  var header =
    '<div class="dv-header dv-world-header">'
    + '<div class="dv-world-boot">&gt; SYSTEM BOOT SEQUENCE COMPLETE_</div>'
    // Main title = active tab name
    + '<div class="dv-header-title dv-world-title">' + esc(titleText) + '</div>'
    // Sub = "PRIMAL EXPANSE REGISTRY" (static branding)
    + '<div class="dv-header-subtitle">PRIMAL EXPANSE REGISTRY</div>'
    // World state line — ids used by patchHeader()
    + '<div class="dv-world-ws-line">'
    +   '<span class="dv-wsl-label">WORLD STATE: </span>'
    +   '<span class="dv-wsl-val dv-ws-val" style="color:' + wsColor + '">' + esc(wsKey) + '</span>'
    + '</div>'
    // Clearance line — id used by patchHeader()
    + '<div class="dv-world-stat-line">'
    +   '<span class="dv-wsl-label">CLEARANCE: </span>'
    +   '<span class="dv-wsl-val dv-clr-val" style="color:' + clrColor + '">' + esc(clrLvl) + '-CLR</span>'
    + '</div>'
    // Tap-line
    + '<div class="dv-world-tapline" id="dv-tapline">'
    +   '<span class="dv-world-tapline-text">&#9135;&#9135;&#9135; TAP TO CONFIGURE &#9135;&#9135;&#9135;</span>'
    + '</div>'
    // Hidden control panel
    + '<div class="dv-world-controls hidden" id="dv-controls">'
    // World state pills
    + '<div class="dv-world-ctrl-row">'
    +   '<span class="dv-world-ctrl-label">World State</span>'
    +   '<div class="dv-world-pill-group">';

  wsStates.forEach(function(ws) {
    var c = (wCfg && wCfg.world_states[ws] && wCfg.world_states[ws].color) || "#888";
    var active = ws === wsKey ? " active" : "";
    header += '<button class="dv-pill dv-ws-pill' + active + '" data-ws="' + esc(ws) + '" style="color:' + c + '">' + esc(ws) + '</button>';
  });

  header += '</div></div>'
    // Clearance pills
    + '<div class="dv-world-ctrl-row">'
    +   '<span class="dv-world-ctrl-label">Clearance</span>'
    +   '<div class="dv-world-pill-group">';

  clrRanks.forEach(function(cl) {
    var c = clrColors[cl] || "#888";
    var active = cl === clrLvl ? " active" : "";
    header += '<button class="dv-pill dv-clr-pill' + active + '" data-clr="' + esc(cl) + '" style="color:' + c + '">' + esc(cl) + '-CLR</button>';
  });

  // Date row — editable input writes back to world-config.json
  header += '</div></div>'
    + '<div class="dv-world-ctrl-row dv-date-row">'
    +   '<span class="dv-world-ctrl-label">Date</span>'
    +   '<div class="dv-date-field">'
    +     '<input id="dv-date-input" class="dv-date-input" type="text" value="' + esc(date) + '" '
    +       'placeholder="e.g. Year 3, Day 14" />'
    +     '<button class="dv-date-save" id="dv-date-save" title="Save date">&#10003;</button>'
    +   '</div>'
    + '</div>'
    // Dev tools row — force reload + config reload
    + '<div class="dv-world-ctrl-row dv-devtools-row">'
    +   '<span class="dv-world-ctrl-label">Dev Tools</span>'
    +   '<div class="dv-devtools-group">'
    +     '<button class="dv-dev-btn dv-dev-btn-full" id="dv-btn-force-reload" title="Clear module cache and reload active module">&#x1F504; Force Reload</button>'
    +     '<button class="dv-dev-btn dv-dev-btn-full" id="dv-btn-cfg-reload"   title="Re-read all config JSON files">&#x2699;&#xFE0F; Reload Configs</button>'
    +     '<button class="dv-dev-btn dv-dev-btn-full' + (DEVOUR.state.showAuthorNotes ? ' dv-dev-btn-active' : '') + '" id="dv-btn-author-notes" title="Show/hide author notes in all modules">&#x270E; Author Notes: ' + (DEVOUR.state.showAuthorNotes ? 'ON' : 'OFF') + '</button>'
    +   '</div>'
    + '</div>'
    + '</div>'  // close dv-world-controls
    + '</div>'; // close dv-header

  // ── TABS (3-per-row grid) ─────────────────────────────────
  var tabHtml = '<div class="dv-tabs" id="dv-tabs-bar">';
  for (var i = 0; i < TAB_DEFS.length; i++) {
    var t   = TAB_DEFS[i];
    var cls = "dv-tab" + (DEVOUR.state.activeModule === t.id ? " active" : "");
    tabHtml += '<button class="' + cls + '" data-tab="' + t.id + '">'
             + '<span class="tab-icon">' + t.icon + '</span>' + t.label + '</button>';
  }
  tabHtml += '</div>';

  // ── MODALS (kept for legacy module use) ───────────────────
  var wsOpts  = wsStates.map(function(k) { return {value:k, label:k}; });
  var clrOpts = clrRanks.map(function(r) { return {value:r, label:r+"-Clearance"}; });
  var modals  = buildShellModal("ws",  "World State",     wsOpts,  wsKey,  "ws")
              + buildShellModal("clr", "Clearance Level", clrOpts, clrLvl, "clr");

  // ── PANEL ─────────────────────────────────────────────────
  var panel = '<div class="dv-panel-wrap" id="dv-panel">'
            + '<div class="dv-loading" id="dv-panel-loading">Loading module...</div>'
            + '</div>';

  container.innerHTML = modals
    + '<div class="dv-root">' + header + tabHtml + panel + '</div>';

  // ── EVENTS ───────────────────────────────────────────────

  // Tap-line toggle
  var tapLine  = container.querySelector("#dv-tapline");
  var controls = container.querySelector("#dv-controls");
  var panelOpen = false;
  tapLine.addEventListener("click", function() {
    panelOpen = !panelOpen;
    controls.classList.toggle("hidden", !panelOpen);
    tapLine.classList.toggle("open", panelOpen);
  });

  // World state pills — patch in-place, no full re-render
  container.querySelectorAll(".dv-ws-pill").forEach(function(btn) {
    btn.addEventListener("click", async function() {
      DEVOUR.state._wsOverride = btn.dataset.ws;
      await savePersistedOverrides();
      patchHeader(container);
    });
  });

  // Clearance pills — patch in-place, no full re-render
  container.querySelectorAll(".dv-clr-pill").forEach(function(btn) {
    btn.addEventListener("click", async function() {
      DEVOUR.state._clrOverride = btn.dataset.clr;
      await savePersistedOverrides();
      patchHeader(container);
    });
  });

  // Tabs — patch tab bar + title, then mount new module panel
  container.querySelectorAll(".dv-tab").forEach(function(btn) {
    btn.addEventListener("click", async function() {
      DEVOUR.state.activeModule = btn.dataset.tab;
      await savePersistedOverrides();
      patchTabs(container);
      mountActiveModule(container);
    });
  });

  // Editable date — save on ✓ button or Enter key
  var dateInput = container.querySelector("#dv-date-input");
  var dateSave  = container.querySelector("#dv-date-save");
  async function saveDateValue() {
    var val = dateInput ? dateInput.value.trim() : "";
    if (!val || !DEVOUR.cfg.world) return;
    DEVOUR.cfg.world.active_date = val;
    await DEVOUR.utils.saveConfig("world-config", DEVOUR.cfg.world);
    // Flash the save button to confirm
    if (dateSave) { dateSave.textContent = "✓"; setTimeout(function() { dateSave.textContent = "✓"; }, 800); }
    console.log("[DEVOUR] Date saved:", val);
  }
  if (dateSave)  dateSave.addEventListener("click", saveDateValue);
  if (dateInput) dateInput.addEventListener("keydown", function(e) { if (e.key === "Enter") saveDateValue(); });

  // 🔄 Force-reload: clear module cache for active module then remount
  var btnForce = container.querySelector("#dv-btn-force-reload");
  if (btnForce) {
    btnForce.addEventListener("click", async function() {
      var id     = DEVOUR.state.activeModule;
      var tabDef = getActiveTabDef();
      console.log("[DEVOUR] Force-reload:", id);
      delete DEVOUR.modules[id];
      delete _loadedModules[tabDef.module];
      await mountActiveModule(container);
    });
  }

  // ⚙️ Config hot-reload: re-read all JSON configs then remount current module
  var btnCfg = container.querySelector("#dv-btn-cfg-reload");
  if (btnCfg) {
    btnCfg.addEventListener("click", async function() {
      var t0 = performance.now();
      btnCfg.disabled = true;
      btnCfg.textContent = "…";
      console.log("[DEVOUR] Config reload started");
      var results = await Promise.all([
        loadJSON("Dataviewjs_Dependacies/World/data/world-config.json"),
        loadJSON("Dataviewjs_Dependacies/World/config/economy-reference.json"),
        loadJSON("Dataviewjs_Dependacies/World/config/region-config.json"),
        loadJSON("Dataviewjs_Dependacies/World/config/currency-reference.json"),
        loadJSON("Dataviewjs_Dependacies/World/data/assets-cache.json"),
        loadJSON("Dataviewjs_Dependacies/World/data/shops-config.json"),
        loadJSON("Dataviewjs_Dependacies/World/config/region-lore.json"),
        loadJSON("Dataviewjs_Dependacies/World/data/region-assets-cache.json"),
      ]);
      DEVOUR.cfg.world             = results[0] || DEVOUR.cfg.world;
      DEVOUR.cfg.economy           = results[1] || DEVOUR.cfg.economy;
      DEVOUR.cfg.regions           = results[2] || DEVOUR.cfg.regions;
      DEVOUR.cfg.currency          = results[3] || DEVOUR.cfg.currency;
      DEVOUR.cfg.assets            = results[4] || DEVOUR.cfg.assets;
      DEVOUR.cfg.shops             = results[5] || DEVOUR.cfg.shops;
      DEVOUR.cfg.regionLore        = results[6] || DEVOUR.cfg.regionLore;
      DEVOUR.cfg.regionAssetsCache = results[7] || DEVOUR.cfg.regionAssetsCache;
      var ms = (performance.now() - t0).toFixed(1);
      console.log("[DEVOUR] Config reload complete (" + ms + "ms)");
      btnCfg.disabled = false;
      btnCfg.textContent = "⚙️";
      // Re-render shell so header reflects any world-config changes, then remount
      renderShell(container);
      await mountActiveModule(container);
    });
  }

  // ✎ Author Notes toggle — flip flag, persist, patch button label in-place, remount module only
  var btnAuthor = container.querySelector("#dv-btn-author-notes");
  if (btnAuthor) {
    btnAuthor.addEventListener("click", async function() {
      DEVOUR.state.showAuthorNotes = !DEVOUR.state.showAuthorNotes;
      await savePersistedOverrides();
      // Patch button label and active state without rebuilding shell DOM
      var isOn = DEVOUR.state.showAuthorNotes;
      btnAuthor.textContent = "✎ Author Notes: " + (isOn ? "ON" : "OFF");
      btnAuthor.classList.toggle("dv-dev-btn-active", isOn);
      // Remount module so showAuthorNotes is re-read
      await mountActiveModule(container);
    });
  }

  // Legacy modal opts
  container.querySelectorAll(".dv-modal-opt").forEach(function(btn) {
    btn.addEventListener("click", async function() {
      if (btn.dataset.state === "ws")  DEVOUR.state._wsOverride  = btn.dataset.val;
      if (btn.dataset.state === "clr") DEVOUR.state._clrOverride = btn.dataset.val;
      await savePersistedOverrides();
      container.querySelectorAll(".dv-modal-overlay").forEach(function(m) { m.classList.remove("open"); });
      patchHeader(container);
    });
  });

  container.querySelectorAll(".dv-modal-dismiss").forEach(function(btn) {
    btn.addEventListener("click", function() {
      container.querySelectorAll(".dv-modal-overlay").forEach(function(m) { m.classList.remove("open"); });
    });
  });
  container.querySelectorAll(".dv-modal-overlay").forEach(function(ov) {
    ov.addEventListener("click", function(e) {
      if (e.target === ov) ov.classList.remove("open");
    });
  });
}

// ── 10. MODULE MOUNT ─────────────────────────────────────────
var _loadedModules = {};

async function mountActiveModule(container) {
  var t0     = performance.now();
  var id     = DEVOUR.state.activeModule;
  var tabDef = null;
  for (var i = 0; i < TAB_DEFS.length; i++) {
    if (TAB_DEFS[i].id === id) { tabDef = TAB_DEFS[i]; break; }
  }
  if (!tabDef) {
    console.warn("[DEVOUR] mountActiveModule: unknown module id:", id, "— falling back to first tab");
    DEVOUR.state.activeModule = TAB_DEFS[0].id;
    tabDef = TAB_DEFS[0];
  }

  var panel = container.querySelector("#dv-panel");
  if (!panel) return;

  // ── Load the .js file if not yet cached ──────────────────
  if (!DEVOUR.modules[id]) {
    panel.innerHTML = '<div class="dv-loading">Loading ' + esc(tabDef.label) + '...</div>';
    if (!_loadedModules[tabDef.module]) {
      var result = await loadModule(tabDef.module);
      _loadedModules[tabDef.module] = result;
      if (!result.ok) {
        var errMsg = esc((result.error && result.error.message) || "Unknown error");
        panel.innerHTML =
          '<div class="dv-error">'
          + '<strong>Failed to load module:</strong> ' + esc(tabDef.module) + '<br>'
          + '<span class="dv-error-detail">' + errMsg + '</span><br><br>'
          + '<button class="dv-pill dv-retry-btn" id="dv-retry-btn">&#x21BA; Retry</button>'
          + '</div>';
        var retryBtn = panel.querySelector("#dv-retry-btn");
        if (retryBtn) retryBtn.addEventListener("click", function() { mountActiveModule(container); });
        return;
      }
    }
  }

  // ── Render ───────────────────────────────────────────────
  if (DEVOUR.modules[id]) {
    try {
      var t1 = performance.now();
      DEVOUR.modules[id](DEVOUR, panel, DEVOUR.state);
      DEVOUR.utils.upgradeSelects(panel);
      var ms = (performance.now() - t0).toFixed(1);
      console.log("[DEVOUR] Module mounted:", id, "(" + ms + "ms total)");
    } catch(e) {
      var errMsg = esc(e.message || String(e));
      panel.innerHTML =
        '<div class="dv-error">'
        + '<strong>Module error:</strong> ' + esc(id) + '<br>'
        + '<span class="dv-error-detail">' + errMsg + '</span><br><br>'
        + '<button class="dv-pill dv-retry-btn" id="dv-retry-btn">&#x21BA; Retry</button>'
        + '</div>';
      var retryBtn = panel.querySelector("#dv-retry-btn");
      if (retryBtn) retryBtn.addEventListener("click", function() { mountActiveModule(container); });
      console.error("[DEVOUR] Module render error:", id, e);
    }
  } else {
    panel.innerHTML = '<div class="dv-loading" style="color:var(--dv-muted)">Module <em>'
      + esc(tabDef.label) + '</em> not yet implemented.</div>';
  }
}

// ── 11. BOOTSTRAP ────────────────────────────────────────────
(async function(C) {

  var tBoot = performance.now();
  console.log("[DEVOUR] Bootstrap start");

  // ── Boot screen helpers ───────────────────────────────────
  // Steps: index matches cfgFiles order + 2 extras at end (state + module)
  var BOOT_STEPS = [
    { key: "state",       label: "Restoring session state" },
    { key: "world",       label: "world-config.json" },
    { key: "economy",     label: "economy-reference.json" },
    { key: "regions",     label: "region-config.json" },
    { key: "currency",    label: "currency-reference.json" },
    { key: "assets",      label: "assets-cache.json" },
    { key: "shops",       label: "shops-config.json" },
    { key: "regionLore",  label: "region-lore.json" },
    { key: "regionAssets",label: "region-assets-cache.json" },
    { key: "shell",       label: "Initialising shell" },
    { key: "module",      label: "Loading active module" },
  ];
  var TOTAL = BOOT_STEPS.length;

  function renderBootScreen(doneCount) {
    var pct = Math.round((doneCount / TOTAL) * 100);
    var stepsHtml = BOOT_STEPS.map(function(s, i) {
      var state = i < doneCount ? "done" : (i === doneCount ? "active" : "");
      var icon  = i < doneCount ? "&#x2713;" : (i === doneCount ? "&#x25B6;" : "&#x25A1;");
      return '<div class="dv-boot-step ' + state + '" id="dv-bstep-' + s.key + '">'
        + '<span class="dv-boot-step-icon">' + icon + '</span>'
        + '<span class="dv-boot-step-label">' + s.label + '</span>'
        + '<span class="dv-boot-step-ms" id="dv-bms-' + s.key + '"></span>'
        + '</div>';
    }).join("");

    C.innerHTML = '<div class="dv-boot-screen">'
      +   '<div class="dv-boot-title">DEVOUR SYSTEM</div>'
      +   '<div class="dv-boot-sub">PRIMAL EXPANSE REGISTRY — BOOT SEQUENCE</div>'
      +   '<div class="dv-boot-bar-wrap"><div class="dv-boot-bar" id="dv-boot-bar" style="width:' + pct + '%"></div></div>'
      +   '<div class="dv-boot-steps">' + stepsHtml + '</div>'
      + '</div>';
  }

  // Advance one step: mark previous done with timing, activate next
  function bootTick(stepKey, ms, isError) {
    var stepEl = C.querySelector("#dv-bstep-" + stepKey);
    var msEl   = C.querySelector("#dv-bms-"   + stepKey);
    if (!stepEl) return;
    stepEl.classList.remove("active");
    stepEl.classList.add(isError ? "error" : "done");
    stepEl.querySelector(".dv-boot-step-icon").innerHTML = isError ? "&#x2717;" : "&#x2713;";
    if (msEl && ms !== null) msEl.textContent = ms + "ms";
    // Advance progress bar
    var doneCount = C.querySelectorAll(".dv-boot-step.done, .dv-boot-step.error").length;
    var barEl = C.querySelector("#dv-boot-bar");
    if (barEl) barEl.style.width = Math.round((doneCount / TOTAL) * 100) + "%";
    // Activate next step
    var nextStep = null;
    for (var i = 0; i < BOOT_STEPS.length; i++) {
      if (BOOT_STEPS[i].key === stepKey && i + 1 < BOOT_STEPS.length) {
        nextStep = BOOT_STEPS[i + 1];
        break;
      }
    }
    if (nextStep) {
      var nextEl = C.querySelector("#dv-bstep-" + nextStep.key);
      if (nextEl) {
        nextEl.classList.add("active");
        nextEl.querySelector(".dv-boot-step-icon").innerHTML = "&#x25B6;";
      }
    }
  }

  // ── Render initial boot screen ────────────────────────────
  renderBootScreen(0);

  // ── Step: restore session state ───────────────────────────
  var t0 = performance.now();
  await loadPersistedOverrides();
  bootTick("state", (performance.now() - t0).toFixed(0));

  // ── Steps: config files (sequential for live progress) ───
  var cfgDefs = [
    { key: "world",        path: "Dataviewjs_Dependacies/World/data/world-config.json"        },
    { key: "economy",      path: "Dataviewjs_Dependacies/World/config/economy-reference.json"    },
    { key: "regions",      path: "Dataviewjs_Dependacies/World/config/region-config.json"        },
    { key: "currency",     path: "Dataviewjs_Dependacies/World/config/currency-reference.json"   },
    { key: "assets",       path: "Dataviewjs_Dependacies/World/data/assets-cache.json"         },
    { key: "shops",        path: "Dataviewjs_Dependacies/World/data/shops-config.json"         },
    { key: "regionLore",   path: "Dataviewjs_Dependacies/World/config/region-lore.json"          },
    { key: "regionAssets", path: "Dataviewjs_Dependacies/World/data/region-assets-cache.json"  },
  ];

  var cfgResults = {};
  for (var ci = 0; ci < cfgDefs.length; ci++) {
    var def = cfgDefs[ci];
    var ct0 = performance.now();
    var r   = await loadJSON(def.path);
    var cms = (performance.now() - ct0).toFixed(0);
    cfgResults[def.key] = r;
    bootTick(def.key, cms, !r);
    console.log("[DEVOUR] Config loaded: " + def.path + " (" + cms + "ms)" + (r ? "" : " ⚠ null"));
  }

  DEVOUR.cfg.world             = cfgResults.world;
  DEVOUR.cfg.economy           = cfgResults.economy;
  DEVOUR.cfg.regions           = cfgResults.regions;
  DEVOUR.cfg.currency          = cfgResults.currency;
  DEVOUR.cfg.assets            = cfgResults.assets            || { svg: {}, webp: {} };
  DEVOUR.cfg.shops             = cfgResults.shops             || { shops: [] };
  DEVOUR.cfg.regionLore        = cfgResults.regionLore        || { regions: [] };
  DEVOUR.cfg.regionAssetsCache = cfgResults.regionAssets      || { global: {}, regions: {} };

  if (!DEVOUR.cfg.world || !DEVOUR.cfg.regions) {
    // Mark shell step as error and show message below screen
    var shellEl = C.querySelector("#dv-bstep-shell");
    if (shellEl) { shellEl.classList.add("error"); shellEl.querySelector(".dv-boot-step-icon").innerHTML = "&#x2717;"; }
    var screen = C.querySelector(".dv-boot-screen");
    if (screen) screen.insertAdjacentHTML("beforeend",
      '<div style="margin-top:18px;padding:10px 14px;border:1px solid #cc2200;border-radius:4px;'
      + 'font-size:10px;color:#e05555;letter-spacing:0.06em;max-width:340px;width:100%">'
      + '&#x26A0; Missing required config files.<br>'
      + 'world-config.json or region-config.json not found.<br>'
      + 'Check your Dataviewjs_Dependacies/World/ folders.</div>');
    return;
  }

  // ── Step: shell init ──────────────────────────────────────
  var st0 = performance.now();
  // Brief yield so the last config tick paints before shell wipes the DOM
  await new Promise(function(res) { setTimeout(res, 40); });
  renderShell(C);
  DEVOUR.utils.initSelectObserver(C);
  bootTick("shell", (performance.now() - st0).toFixed(0));  // won't be visible — DOM replaced

  // ── Step: active module ───────────────────────────────────
  var mt0 = performance.now();
  await mountActiveModule(C);
  // Module step is already inside the new shell DOM (not boot screen), so just log
  console.log("[DEVOUR] Module step: " + (performance.now() - mt0).toFixed(0) + "ms");

  var totalMs = (performance.now() - tBoot).toFixed(1);
  console.log("[DEVOUR] Bootstrap complete (" + totalMs + "ms)");

})(this.container);
```


