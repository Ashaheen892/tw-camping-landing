var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "cp-dark" : scheme === "light" ? "cp-light" : "cp-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Jomhuria&family=Mada:wght@400;500;600;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("cp-kit-font", on), document.getElementById("cp-fonts")) return;
  const link = document.createElement("link");
  link.id = "cp-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("cp-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--cp-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".cp-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".cp-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#1d2416; --ink-soft:#3d4632; --muted:#7a7c68; --line:#ddd5c2; --page:#f1ece1; --card:#faf7f0; --soft:#e6dfcd; --soft-2:#d8cfb8; --accent:#d9772b; --accent-2:#4b5d3a;", DARK = "--ink:#ece6d6; --ink-soft:#cfc8b4; --muted:#9b9a86; --line:rgba(236,230,214,.14); --page:#15180f; --card:#1e2317; --soft:#272d1e; --soft-2:#313828; --accent:#ec8c3f; --accent-2:#8fa877;", baseCss = `
html[data-lp-editing="0"] .cp-empty, html[data-lp-editing="0"] .cp-hint { display: none !important; }
.cp-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.cp-host) { background: #f1ece1; }
html.cp-mode-light { ${LIGHT} }
html.cp-mode-dark { ${DARK} }
html.cp-mode-dark body:has(.cp-host) { background: #15180f; }
.component-card:has(> .cp-host:not(:empty)) { min-height: 0; }
.cp-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--cp-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.cp-kit-font .cp-root { --display:'Jomhuria', serif; --sans:'Mada', system-ui, sans-serif; font-family: var(--sans); }
.cp-root.cp-light { ${LIGHT} }
.cp-root.cp-dark, html.cp-mode-dark .cp-root.cp-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.cp-mode-light) body:has(.cp-host) { background: #15180f; }
  html:not(.cp-mode-light) .cp-root.cp-auto { ${DARK} }
}
.cp-root *, .cp-root *::before, .cp-root *::after { box-sizing: border-box; }
.cp-root img { max-width: 100%; display: block; }
.cp-root :where(a) { color: inherit; text-decoration: none; }
.cp-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.cp-root :where(ul, ol) { padding: 0; list-style: none; }
.cp-root :where(button, a, input, select, textarea) { font: inherit; }
.cp-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.cp-sec { padding-block: clamp(56px, 8vw, 112px); }
.cp-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.cp-head.is-start { margin-inline: 0; text-align: start; }
.cp-lead { color: var(--muted); margin-top: 10px; }
.cp-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.cp-root a.cp-btn, .cp-root button.cp-btn { color: var(--color-primary-reverse, #fff); }
.cp-root a.cp-btn.ghost, .cp-root button.cp-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.cp-root a.cp-btn.ghost:hover, .cp-root button.cp-btn.ghost:hover { border-color: var(--ink); }
.cp-root a.cp-btn.light, .cp-root button.cp-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.cp-btn:focus-visible, .cp-root a:focus-visible, .cp-root button:focus-visible, .cp-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.cp-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.cp-rev.in { opacity: 1; transform: none; }
.cp-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.cp-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.cp-hint { font-size: .72rem; color: var(--muted); }
.cp-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--accent); font-size: .82rem; font-weight: 800; letter-spacing: .08em; }
.cp-kicker::before { content: ""; width: 12px; height: 10px; background: currentColor; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.cp-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(3rem, 7vw, 4.8rem); line-height: .95; }
.cp-btn { border-radius: 0; padding-inline: 28px; font-weight: 800; box-shadow: 4px 4px 0 var(--ink); }
.cp-btn:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--ink); }
.cp-card { background: var(--card); }
@media (prefers-reduced-motion: reduce) {
  .cp-rev { opacity: 1; transform: none; transition: none; }
  .cp-root *, .cp-root *::before, .cp-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function emptyCopy() {
  return html`<p class="cp-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="cp-head ${extra}">
    ${kicker ? html`<p class="cp-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="cp-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="cp-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="cp-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function mount(host, id, css2) {
  host.classList.add("cp-host"), injectFonts(), injectStyles("cp-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.cp-sl { display: grid; gap: 16px; }
@container (min-width: 760px) { .cp-sl { grid-template-columns: repeat(2, 1fr); } }
@container (min-width: 1080px) { .cp-sl { grid-template-columns: repeat(3, 1fr); } }
.cp-sl-item { position: relative; display: grid; align-content: end; min-height: 340px; padding: 20px; overflow: hidden; color: #fff; background: #1d2416; }
.cp-sl-item figure { position: absolute; inset: 0; }
.cp-sl-item img, .cp-sl-item .cp-ph { width: 100%; height: 100%; object-fit: cover; transition: transform .6s; }
.cp-sl-item:hover img { transform: scale(1.05); }
.cp-sl-item::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 35%, rgba(10,12,8,.85)); }
.cp-sl-body { position: relative; z-index: 1; display: grid; gap: 6px; }
.cp-sl-pin { display: inline-flex; align-items: center; gap: 8px; font-size: .8rem; color: #f0a35e; font-weight: 700; }
.cp-sl-pin::before { content: ""; width: 12px; height: 12px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: currentColor; }
.cp-sl-body h3 { font-family: var(--display); font-weight: 400; font-size: 2.4rem; line-height: 1; }
.cp-sl-meta { display: flex; flex-wrap: wrap; gap: 8px; }
.cp-sl-meta span { padding: 3px 10px; border: 1px solid rgba(255,255,255,.35); font-size: .75rem; }`, _SpotList = class _SpotList extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "cp-spot-list", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), region: localizedString(row.region), distance: localizedString(row.distance), season: localizedString(row.season), image: row.image })).filter((row) => row.name);
    return html`<section id="spots" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cp-sl">${items.map((row, i) => html`<article class="cp-sl-item cp-rev" style=${`--i:${i % 3}`}>
          <figure>${img(row.image, row.name)}</figure>
          <div class="cp-sl-body">
            ${row.region ? html`<span class="cp-sl-pin">${row.region}</span>` : nothing}
            <h3>${row.name}</h3>
            <div class="cp-sl-meta">${row.distance ? html`<span>${row.distance}</span>` : nothing}${row.season ? html`<span>${row.season}</span>` : nothing}</div>
          </div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_SpotList, "SpotList");
let SpotList = _SpotList;
__decorateClass([
  property({ type: Object })
], SpotList.prototype, "config");
typeof SpotList < "u" && SpotList.registerSallaComponent("salla-spot-list");
export {
  SpotList as default
};
