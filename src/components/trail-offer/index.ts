import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.cp-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: cp-ofin .35s ease; }
@keyframes cp-ofin { from { opacity: 0; } }
.cp-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.cp-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.cp-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.cp-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.cp-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.cp-of-time b { font-variant-numeric: tabular-nums; }
.cp-of-note { display: block; opacity: .75; font-size: .76rem; }
.cp-of-pic img, .cp-of-pic .cp-ph { width: 100%; height: 100%; object-fit: cover; }

.cp-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 960px; margin-inline: auto; padding: clamp(26px, 5vw, 46px); background: #f5efe0; color: #1d2416; outline: 3px dashed #1d2416; outline-offset: -14px; box-shadow: 8px 8px 0 var(--accent); }
@container (min-width: 760px) { .cp-of-card { grid-template-columns: 220px 1fr; } }
.cp-of-cut { position: absolute; top: -2px; inset-inline-start: 40px; font-size: 1.4rem; background: var(--page); padding: 0 6px; line-height: 1; }
.cp-of-big { display: grid; place-items: center; aspect-ratio: 1; background: var(--accent); color: #fff; font-family: var(--display); font-size: clamp(4rem, 10vw, 6rem); line-height: 1; clip-path: polygon(50% 0, 100% 100%, 0 100%); padding-top: 30%; }
.cp-of-body { display: grid; gap: 10px; justify-items: start; }
.cp-of-kick { color: var(--accent); font-weight: 800; letter-spacing: .1em; font-size: .8rem; }
.cp-of-title { font-family: var(--display); font-weight: 400; font-size: clamp(2.6rem, 6vw, 3.8rem); line-height: .95; }
.cp-of-text { color: #3d4632; }
.cp-of-code { border: 2px solid #1d2416; }
.cp-of-code code { background: #fff; }
.cp-of-code button { background: #1d2416; color: #f5efe0; }
.cp-of-time { font-weight: 800; color: #4b5d3a; }
.cp-of-pic { display: none; }`;

export default class TrailOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "cp-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-trail-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`cp-of-card ${inPop ? "is-pop" : "cp-rev"}`}>
      <span class="cp-of-cut" aria-hidden="true">✂</span>
      ${localizedString(cfg.percent) ? html`<p class="cp-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="cp-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="cp-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="cp-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="cp-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="cp-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="cp-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="cp-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="cp-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`cp-root cp-sec cp-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="cp-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="cp-of-popin"><button type="button" class="cp-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
