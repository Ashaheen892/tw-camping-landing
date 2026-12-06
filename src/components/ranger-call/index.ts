import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.cp-rc { position: relative; display: grid; gap: 26px; align-items: center; padding: clamp(26px, 5vw, 56px); background: var(--accent-2); color: #f5efe0; overflow: hidden; }
@container (min-width: 880px) { .cp-rc { grid-template-columns: 1.2fr 1fr; } }
.cp-rc::before { content: ""; position: absolute; inset-inline-end: -60px; top: -60px; width: 260px; height: 260px; border-radius: 50%; border: 2px solid rgba(255,255,255,.18); box-shadow: 0 0 0 30px rgba(255,255,255,.05), 0 0 0 60px rgba(255,255,255,.04); }
.cp-rc .cp-h2, .cp-rc .cp-kicker { color: inherit; }
.cp-rc-text { margin-top: 10px; opacity: .9; }
.cp-rc-hours { display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; font-weight: 700; font-size: .86rem; }
.cp-rc-hours::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: #9be37a; box-shadow: 0 0 0 4px rgba(155,227,122,.3); }
.cp-rc-acts { position: relative; z-index: 1; display: grid; gap: 10px; }
.cp-rc-acts a { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2px 14px; padding: 14px 18px; background: #f5efe0; color: #1d2416; border-inline-start: 6px solid var(--accent); }
.cp-rc-acts small { grid-column: 1; color: var(--accent); font-weight: 800; font-size: .74rem; letter-spacing: .06em; }
.cp-rc-acts b { grid-column: 1; overflow-wrap: anywhere; }
.cp-rc-acts a::after { content: "→"; grid-column: 2; grid-row: 1 / span 2; font-size: 1.2rem; }
html[dir="rtl"] .cp-rc-acts a::after { content: "←"; }`;

export default class RangerCall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-ranger-call", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="cp-wrap">
        <div class="cp-rc cp-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="cp-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="cp-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="cp-rc-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="cp-rc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="cp-rc-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
