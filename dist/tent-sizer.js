var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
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
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "cp-btn ghost" : tone === "light" ? "cp-btn light" : "cp-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="cp-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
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
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
const css = `.cp-ts { display: grid; gap: 22px; align-items: stretch; }
@container (min-width: 900px) { .cp-ts { grid-template-columns: 1fr 1fr; } }
.cp-ts-ctrl { display: grid; gap: 20px; align-content: start; padding: clamp(22px, 4vw, 36px); background: var(--ink); color: var(--page); }
.cp-ts-ctrl output { font-family: var(--display); font-size: 4.4rem; line-height: .9; color: var(--accent); }
.cp-ts-ctrl input[type=range] { width: 100%; accent-color: var(--accent); height: 28px; }
.cp-ts-ctrl label.cp-ts-sw { display: flex; align-items: center; gap: 12px; cursor: pointer; }
.cp-ts-ctrl label.cp-ts-sw input { width: 22px; height: 22px; accent-color: var(--accent); }
.cp-ts-floor { display: grid; grid-template-columns: repeat(var(--cols), 1fr); gap: 6px; padding: 18px; background: repeating-linear-gradient(45deg, transparent 0 10px, rgba(255,255,255,.05) 10px 20px); border: 2px dashed rgba(255,255,255,.35); clip-path: polygon(8% 0, 92% 0, 100% 100%, 0 100%); }
.cp-ts-floor i { height: 54px; border-radius: 22px 22px 6px 6px; background: var(--accent-2); }
.cp-ts-floor i.is-gear { background: rgba(255,255,255,.25); border-radius: 4px; }
.cp-ts-pick { display: grid; grid-template-rows: auto 1fr; overflow: hidden; background: var(--card); border: 1px solid var(--line); }
.cp-ts-pick figure { aspect-ratio: 16 / 10; overflow: hidden; background: var(--soft); }
.cp-ts-pick img { width: 100%; height: 100%; object-fit: cover; }
.cp-ts-info { display: grid; gap: 10px; align-content: start; padding: 22px; }
.cp-ts-info h3 { font-family: var(--display); font-weight: 400; font-size: 2.6rem; line-height: 1; }
.cp-ts-info dl { display: flex; flex-wrap: wrap; gap: 20px; margin: 0; }
.cp-ts-info dt { font-size: .76rem; color: var(--muted); }
.cp-ts-info dd { margin: 0; font-weight: 700; }
.cp-ts-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 6px; }
.cp-ts-buy strong { font-size: 1.4rem; }`, _TentSizer = class _TentSizer extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.people = 0, this.roomy = !1;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "cp-tent-sizer", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), tents = rows(cfg, "tents").map((row) => ({ name: localizedString(row.name), sleeps: numOf(row.sleeps, 2), area: localizedString(row.area), weight: localizedString(row.weight), price: numOf(row.price), image: row.image })).filter((row) => row.name).sort((a, b) => a.sleeps - b.sleeps), max = Math.max(2, numOf(cfg.max_people, 8)), people = Math.min(max, Math.max(1, this.people || numOf(cfg.start, 3))), need = people + (this.roomy ? 1 : 0), tent = tents.find((row) => row.sleeps >= need) || tents[tents.length - 1], cols = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(need))));
    return html`<section id="sizer" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        <div class="cp-ts">
          <div class="cp-ts-ctrl cp-rev">
            <label><span>${t({ ar: "عدد الأشخاص", en: "People" })}</span><br /><output>${localDigits(people)}</output>
              <input type="range" min="1" max=${max} .value=${String(people)} @input=${(e) => {
      this.people = Number(e.target.value);
    }} /></label>
            <label class="cp-ts-sw"><input type="checkbox" .checked=${this.roomy} @change=${() => {
      this.roomy = !this.roomy;
    }} />${localizedString(cfg.roomy_label) || t({ ar: "مساحة إضافية للأغراض", en: "Extra room for gear" })}</label>
            <div class="cp-ts-floor" style=${`--cols:${cols}`} aria-hidden="true">${Array.from({ length: need }, (_, i) => html`<i class=${i >= people ? "is-gear" : ""}></i>`)}</div>
          </div>
          ${tent ? html`<article class="cp-ts-pick cp-rev" style="--i:1" aria-live="polite">
            <figure>${img(tent.image, tent.name)}</figure>
            <div class="cp-ts-info">
              <span class="cp-kicker">${t({ ar: "الخيمة المناسبة", en: "Your tent" })}</span>
              <h3>${tent.name}</h3>
              <dl>
                <div><dt>${t({ ar: "تتسع", en: "Sleeps" })}</dt><dd>${localDigits(tent.sleeps)}</dd></div>
                ${tent.area ? html`<div><dt>${t({ ar: "المساحة", en: "Floor" })}</dt><dd>${tent.area}</dd></div>` : nothing}
                ${tent.weight ? html`<div><dt>${t({ ar: "الوزن", en: "Weight" })}</dt><dd>${tent.weight}</dd></div>` : nothing}
              </dl>
              <div class="cp-ts-buy">${tent.price ? html`<strong>${priceText(tent.price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
            </div>
          </article>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
};
__name(_TentSizer, "TentSizer");
let TentSizer = _TentSizer;
__decorateClass([
  property({ type: Object })
], TentSizer.prototype, "config");
__decorateClass([
  state()
], TentSizer.prototype, "people");
__decorateClass([
  state()
], TentSizer.prototype, "roomy");
typeof TentSizer < "u" && TentSizer.registerSallaComponent("salla-tent-sizer");
export {
  TentSizer as default
};
