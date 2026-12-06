import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-th { position: relative; display: grid; align-items: end; min-height: min(88vh, 760px); padding-block: 120px 46px; overflow: hidden; color: #fff; background: #1d2416; }
.cp-th-bg { position: absolute; inset: 0; }
.cp-th-bg img, .cp-th-bg .cp-ph { width: 100%; height: 100%; object-fit: cover; }
.cp-th::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,18,10,.15) 0%, rgba(14,18,10,.25) 40%, rgba(14,18,10,.88) 100%); }
.cp-th-in { position: relative; z-index: 1; display: grid; gap: 18px; }
.cp-th-kick { display: inline-flex; align-items: center; gap: 10px; width: fit-content; padding: 6px 14px; border: 1px solid rgba(255,255,255,.4); font-size: .82rem; letter-spacing: .06em; }
.cp-th-kick::before { content: ""; width: 0; height: 0; border-inline: 6px solid transparent; border-bottom: 10px solid #d9772b; }
.cp-th-title { max-width: 14ch; font-family: var(--display); font-weight: 400; font-size: clamp(3.6rem, 10vw, 7.4rem); line-height: .9; }
.cp-th-title em { font-style: normal; color: #f0a35e; }
.cp-th-text { max-width: 52ch; opacity: .88; }
.cp-th-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; margin-top: 10px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,.22); }
.cp-th-specs { display: flex; flex-wrap: wrap; gap: 26px; }
.cp-th-specs div { display: grid; line-height: 1.2; }
.cp-th-specs b { font-family: var(--display); font-weight: 400; font-size: 2.4rem; line-height: 1; color: #f0a35e; }
.cp-th-specs small { font-size: .78rem; opacity: .8; }
.cp-th-buy { display: flex; align-items: center; gap: 16px; }
.cp-th-buy strong { font-size: 1.5rem; }`;

export default class TrailHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-trail-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const specs = rows<Record<string, any>>(cfg, "specs").map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) })).filter((row) => row.value);
    return html`<section class=${`cp-root cp-th ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-th-bg">${img(cfg.image, title)}</div>
      <div class="cp-wrap cp-th-in">
        ${localizedString(cfg.kicker) ? html`<span class="cp-th-kick cp-rev">${localizedString(cfg.kicker)}</span>` : nothing}
        <h1 class="cp-th-title cp-rev">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
        ${localizedString(cfg.text) ? html`<p class="cp-th-text cp-rev">${localizedString(cfg.text)}</p>` : nothing}
        <div class="cp-th-row cp-rev" style="--i:1">
          ${specs.length ? html`<div class="cp-th-specs">${specs.map((row) => html`<div><b>${row.value}</b><small>${row.label}</small></div>`)}</div>` : nothing}
          <div class="cp-th-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
      </div>
    </section>`;
  }
}
