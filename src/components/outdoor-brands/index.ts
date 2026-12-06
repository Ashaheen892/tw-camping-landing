import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.cp-ob { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 16px; }
.cp-ob-item { display: grid; justify-items: center; gap: 8px; padding: 18px 12px; border-radius: 18px; background: var(--accent-2); color: #f5efe0; text-align: center; outline: 2px dashed rgba(255,255,255,.5); outline-offset: -8px; transition: transform .3s; }
.cp-ob-item:nth-child(3n+2) { background: var(--accent); }
.cp-ob-item:nth-child(3n) { background: var(--ink); color: var(--page); }
.cp-ob-item:hover { transform: rotate(-2deg); }
.cp-ob-item figure { width: 72px; height: 72px; border-radius: 50%; overflow: hidden; background: rgba(255,255,255,.15); }
.cp-ob-item img { width: 100%; height: 100%; object-fit: cover; }
.cp-ob-item figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.4rem; }
.cp-ob-item b { font-size: .95rem; }
.cp-ob-item small { opacity: .8; font-size: .76rem; }`;

export default class OutdoorBrands extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "cp-outdoor-brands", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`cp-root cp-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="cp-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="cp-ob">${items.map((row, at) => row.url
          ? html`<a class="cp-ob-item cp-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="cp-ob-item cp-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
