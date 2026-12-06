import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-tp { display: grid; gap: 26px; }
@container (min-width: 880px) { .cp-tp { grid-template-columns: 1fr 1.3fr; } }
.cp-tp-copy p { margin-top: 12px; color: var(--ink-soft); }
.cp-tp-table { display: grid; }
.cp-tp-row { display: grid; grid-template-columns: 40px 1fr auto; align-items: center; gap: 16px; padding: 16px 4px; border-bottom: 1px solid var(--line); color: var(--ink); }
.cp-tp-row:first-child { border-top: 3px solid var(--ink); }
.cp-tp-row > span { font-family: var(--display); font-size: 1.8rem; color: var(--accent); line-height: 1; }
.cp-tp-row img { max-height: 34px; width: auto; }
.cp-tp-row small { color: var(--muted); font-size: .8rem; }`;

export default class TrailPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-trail-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number], at: number) => html`<span>${localDigits(String(at + 1).padStart(2, "0"))}</span>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}<small>${row.role}</small>`;
    return html`<section id="partners" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap cp-tp">
        <div class="cp-tp-copy cp-rev">
          ${localizedString(cfg.kicker) ? html`<p class="cp-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="cp-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="cp-tp-table cp-rev" style="--i:1">${items.map((row, at) => row.url
          ? html`<a class="cp-tp-row" href=${row.url}>${inner(row, at)}</a>`
          : html`<div class="cp-tp-row">${inner(row, at)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
